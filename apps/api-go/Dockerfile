# M16: Optimized multi-stage build with pinned base images.
# Build stage — static binary, stripped symbols, no CGO.
FROM golang:1.23.8-alpine3.21 AS builder

RUN apk add --no-cache git ca-certificates

WORKDIR /build

# Cache dependency downloads separately from source copy.
COPY go.mod go.sum ./
RUN go mod download && go mod verify

COPY . .

ARG TARGETOS=linux
ARG TARGETARCH=arm64
ARG VERSION=dev

RUN CGO_ENABLED=0 GOOS=${TARGETOS} GOARCH=${TARGETARCH} \
    go build -trimpath -ldflags="-s -w -X main.version=${VERSION}" \
    -o api-server ./cmd/api && \
    CGO_ENABLED=0 GOOS=${TARGETOS} GOARCH=${TARGETARCH} \
    go build -trimpath -ldflags="-s -w" -o bootstrap-admin ./cmd/bootstrap-admin && \
    CGO_ENABLED=0 GOOS=${TARGETOS} GOARCH=${TARGETARCH} \
    go build -trimpath -ldflags="-s -w" -o life-feed-sync ./cmd/life-feed-sync && \
    CGO_ENABLED=0 GOOS=${TARGETOS} GOARCH=${TARGETARCH} \
    go build -trimpath -ldflags="-s -w" -o kanji-illustrations-ingest ./cmd/kanji-illustrations-ingest && \
    CGO_ENABLED=0 GOOS=${TARGETOS} GOARCH=${TARGETARCH} \
    go build -trimpath -ldflags="-s -w" -o asset-ingest ./cmd/asset-ingest && \
    CGO_ENABLED=0 GOOS=${TARGETOS} GOARCH=${TARGETARCH} \
    go build -trimpath -ldflags="-s -w" -o search-reindex ./cmd/search-reindex

# Runtime includes FFmpeg for validating assets before ingest publishes them.
FROM alpine:3.21.3

RUN apk add --no-cache ca-certificates tzdata ffmpeg && \
    addgroup -S appgroup && \
    adduser -S appuser -G appgroup

WORKDIR /app

COPY --from=builder /build/api-server .
# One-off first-operator provisioning: docker exec -e BOOTSTRAP_ADMIN_* oci-api-1 ./bootstrap-admin
COPY --from=builder /build/bootstrap-admin .
COPY --from=builder /build/life-feed-sync .
COPY --from=builder /build/kanji-illustrations-ingest .
COPY --from=builder /build/asset-ingest .
# Full search rebuild, run by the "Rebuild search index on Oracle" workflow.
COPY --from=builder /build/search-reindex .

USER appuser

EXPOSE 4001

ENTRYPOINT ["./api-server"]
