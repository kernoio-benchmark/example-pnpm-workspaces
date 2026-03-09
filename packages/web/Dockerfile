FROM node:20-alpine
RUN apk add --no-cache curl

# Build context is the workspace root
WORKDIR /app

# Copy root lockfile and workspace config (cache-friendly layer)
COPY pnpm-lock.yaml pnpm-workspace.yaml package.json ./

# Copy package manifests before source for layer caching
COPY packages/shared/package.json ./packages/shared/
COPY packages/web/package.json ./packages/web/

# Install pnpm and install all workspace deps using the root lockfile
RUN npm install -g pnpm@9 && pnpm install --frozen-lockfile

# Copy source
COPY packages/shared/src/ ./packages/shared/src/
COPY packages/web/src/ ./packages/web/src/

EXPOSE 3000
CMD ["node", "packages/web/src/index.js"]
