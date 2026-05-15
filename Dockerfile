# ── Stage 1 : Build frontend ────────────────────────────────────────────────
FROM node:20-alpine AS frontend-builder

WORKDIR /app

# Cache layer: install deps before copying source
COPY package*.json ./
RUN npm ci

# Build (VITE_API_URL left empty → fetch uses relative paths, served by Express)
COPY . .
RUN npm run build


# ── Stage 2 : Production server ─────────────────────────────────────────────
FROM node:20-alpine AS production

WORKDIR /app

# Backend production dependencies only
COPY server/package*.json ./server/
RUN cd server && npm ci --omit=dev

# Backend source
COPY server/src/ ./server/src/

# Built frontend from stage 1
COPY --from=frontend-builder /app/dist ./dist

# Persistent SQLite data directory (mount a volume here)
RUN mkdir -p /app/data

EXPOSE 3001

ENV NODE_ENV=production

HEALTHCHECK --interval=30s --timeout=5s --retries=3 \
  CMD wget -qO- http://localhost:3001/api/health || exit 1

CMD ["node", "server/src/server.js"]
