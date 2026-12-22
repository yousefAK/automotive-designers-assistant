FROM node:22-alpine AS stageBuild
WORKDIR /app

# Copy package.json and package-lock.json into app folder
COPY package*.json ./

# Installs dependencies using the lockfile
RUN npm ci

COPY . .
RUN npm run build

FROM node:22-alpine
WORKDIR /app
ENV NODE_ENV=local
COPY --from=stageBuild /app/package.json ./
COPY --from=stageBuild /app/node_modules ./node_modules
COPY --from=stageBuild /app/dist ./dist

# Runs the application as the predefined node user.
USER node


CMD ["node", "dist/main"]