# Build stage
FROM node:22-alpine AS builder
WORKDIR /usr/src/app

# Copy package files first to leverage caching
COPY package.json package-lock.json ./
RUN npm ci

# Copy only necessary files for build
COPY tsconfig.json vite.config.ts postcss.config.mjs tailwind.config.ts index.html ./
COPY src/ ./src/
COPY public/ ./public/

# Build static assets
ENV NODE_ENV=production
RUN npm run build

# Production stage. The unprivileged image runs as uid 101 and keeps its pid
# file and caches under /tmp, so it works with a read-only root filesystem.
FROM nginxinc/nginx-unprivileged:1.31-alpine AS production

# The base image lags Alpine's security fixes, and the CI vulnerability gate
# fails on fixable high CVEs. Upgrade packages, then drop back to non-root.
USER root
RUN apk upgrade --no-cache

COPY nginx/default.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /usr/src/app/dist /usr/share/nginx/html

# Already the base image's user; stated so scanners and readers can see it.
USER 101

EXPOSE 8080
