FROM node:22-alpine AS stageBuild

# openSSL is required from Prisma to connect to the database
RUN apk add --no-cache openssl

WORKDIR /app

# Copy package.json and package-lock.json into app folder
COPY package*.json ./

# Installs dependencies using the lockfile
RUN npm ci

COPY . .

# Generates Prisma client
RUN npx prisma generate

RUN npm run build


FROM node:22-alpine
RUN apk add --no-cache openssl
WORKDIR /app
ENV NODE_ENV=local
COPY --from=stageBuild /app/package.json ./
COPY --from=stageBuild /app/node_modules ./node_modules
COPY --from=stageBuild /app/prisma ./prisma
COPY --from=stageBuild /app/dist ./dist

# Runs the application as the predefined node user.
USER node

# Runs the Prisma migrations and then starts the application.
CMD ["sh", "-c", "./node_modules/.bin/prisma migrate deploy && npm run seed && exec node dist/src/main.js"]