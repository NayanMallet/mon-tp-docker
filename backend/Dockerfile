# --- BUILD ---
FROM node:22-alpine AS builder

WORKDIR /app

COPY package*.json ./

# on installe toutes les dépendances (y compris les devDependencies pour TypeScript)
RUN npm ci

COPY . .
RUN npm run build

# --- PRODUCTION ---
FROM node:22-alpine

WORKDIR /app

COPY package*.json ./

# on installe uniquement les dep de production
RUN npm ci --omit=dev

COPY --from=builder /app/dist ./dist

EXPOSE 3000

CMD ["npm", "run", "start"]