package realtime

import (
	"context"
	"encoding/json"
	"math/rand/v2"
	"regexp"
	"strings"
	"sync"
	"time"
)

func (s *PostgresBattleStore) PartyVocabulary(ctx context.Context) ([][3]string, error) {
	rows, err := s.db.Query(ctx, `SELECT headword, short_meaning_vi, jlpt_level FROM content.lexeme
 WHERE status='active' AND jlpt_level ~ '^N[1-5]$' AND short_meaning_vi IS NOT NULL`)
	if err != nil {
		return nil, err
	}
	defer rows.Close()
	var out [][3]string
	for rows.Next() {
		var v [3]string
		if err := rows.Scan(&v[0], &v[1], &v[2]); err != nil {
			return nil, err
		}
		out = append(out, v)
	}
	return out, rows.Err()
}

func (s *PostgresBattleStore) SaveParty(ctx context.Context, id string, data json.RawMessage) error {
	_, err := s.db.Exec(ctx, `INSERT INTO learning.battle_party_session(room_id,standings)
 VALUES($1,$2) ON CONFLICT(room_id) DO NOTHING`, id, data)
	return err
}

type partyWord struct{ word, meaning, level string }
type partyPool struct {
	words  []partyWord
	levels map[string][]string
}

var partyJapanese = regexp.MustCompile(`^[ぁ-ヿ一-鿿々]{1,4}$`)
var partyVietnamese = regexp.MustCompile(`^\p{Latin}+( \p{Latin}+)*$`)
var partyLevel = regexp.MustCompile(`^N[1-5]$`)

func filterParty(rows [][3]string) partyPool {
	words, meanings := map[string]int{}, map[string]int{}
	var candidates []partyWord
	for _, r := range rows {
		w := partyWord{r[0], strings.TrimSpace(r[1]), r[2]}
		if !partyJapanese.MatchString(w.word) || !partyLevel.MatchString(w.level) {
			continue
		}
		words[w.word]++
		// Count alternate glosses too, even when their entry cannot be a prompt.
		for _, part := range strings.FieldsFunc(w.meaning, func(r rune) bool { return strings.ContainsRune(";,/", r) }) {
			meanings[strings.ToLower(strings.TrimSpace(part))]++
		}
		if partyVietnamese.MatchString(w.meaning) && len([]rune(w.meaning)) <= 40 {
			candidates = append(candidates, w)
		}
	}
	p := partyPool{levels: map[string][]string{}}
	var unique []partyWord
	for _, w := range candidates {
		if words[w.word] == 1 && meanings[strings.ToLower(w.meaning)] == 1 {
			unique = append(unique, w)
			p.levels[w.level] = append(p.levels[w.level], w.word)
		}
	}
	for _, w := range unique {
		if len(p.levels[w.level]) >= 4 {
			p.words = append(p.words, w)
		}
	}
	return p
}

// Cache immutable snapshots independently of the battle lock.
type partyCache struct {
	sync.Mutex
	pool       partyPool
	expires    time.Time
	err        error
	refreshing chan struct{}
}

func (c *partyCache) load(store BattleStore) (partyPool, error) {
	if store == nil {
		return partyPool{}, ErrBattleNoQuestions
	}
	ctx, cancel := context.WithTimeout(context.Background(), 4*time.Second)
	defer cancel()
	c.Lock()
	if time.Now().Before(c.expires) {
		p, err := c.pool, c.err
		c.Unlock()
		return p, err
	}
	if pending := c.refreshing; pending != nil {
		c.Unlock()
		select {
		case <-ctx.Done():
			return partyPool{}, ctx.Err()
		case <-pending:
			c.Lock()
			defer c.Unlock()
			return c.pool, c.err
		}
	}
	c.refreshing = make(chan struct{})
	c.Unlock()

	p, err := loadPartyPool(ctx, store)
	ttl := 10 * time.Minute
	if err != nil {
		ttl = time.Second
	} // suppress retry storms during a database outage
	c.Lock()
	c.pool, c.err, c.expires = p, err, time.Now().Add(ttl)
	close(c.refreshing)
	c.refreshing = nil
	c.Unlock()
	return p, err
}

func loadPartyPool(ctx context.Context, store BattleStore) (partyPool, error) {
	rows, err := store.PartyVocabulary(ctx)
	if err != nil {
		return partyPool{}, err
	}
	p := filterParty(rows)
	if len(p.words) < 8 {
		return partyPool{}, ErrBattleNoQuestions
	}

	return p, nil
}

type partyCard struct {
	prompt  string
	options [4]string
	correct int
}

func (p partyPool) deck() (cards [8]partyCard) {
	for i, n := range rand.Perm(len(p.words))[:8] {
		w := p.words[n]
		card := partyCard{prompt: w.meaning, correct: rand.IntN(4)}
		choices := p.levels[w.level]
		j := 0
		for _, k := range rand.Perm(len(choices)) {
			if choices[k] == w.word {
				continue
			}
			if j == card.correct {
				j++
			}
			if j == 4 {
				break
			}
			card.options[j] = choices[k]
			j++
		}
		card.options[card.correct] = w.word
		cards[i] = card
	}
	return cards
}
