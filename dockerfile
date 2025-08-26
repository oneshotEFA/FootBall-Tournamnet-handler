FROM node:lts-alpine AS base

# Install build deps for native modules like lightningcss
RUN apk add --no-cache python3 make g++


# Stage 1: Install dependencies
FROM base AS deps
WORKDIR /app
COPY package.json ./
RUN corepack enable pnpm && pnpm install --frozen-lockfile


# Stage 2: Build the application
FROM base AS builder
WORKDIR /app
COPY --from=deps /app/node_modules ./node_modules
COPY . .
RUN corepack enable pnpm && pnpm run build


# Stage 3: Production server
FROM base AS runner
WORKDIR /app
ENV NODE_ENV=production

# Copy standalone output
COPY --from=builder /app/.next/standalone ./
COPY --from=builder /app/.next/static ./.next/static
RUN if [ -d "/app/public" ]; then cp -r /app/public ./public; fi

EXPOSE 3000
CMD ["node", "server.js"]
