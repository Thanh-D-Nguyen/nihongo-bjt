-- Migration: 007_battle_party_session
CREATE SCHEMA IF NOT EXISTS learning;
CREATE TABLE IF NOT EXISTS learning.battle_party_session (
    room_id UUID PRIMARY KEY,
    standings JSONB NOT NULL CHECK (jsonb_typeof(standings) = 'array' AND jsonb_array_length(standings) = 4),
    finished_at TIMESTAMPTZ(6) NOT NULL DEFAULT now()
);
