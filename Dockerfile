FROM node:24-trixie-slim

WORKDIR /app

COPY package*.json ./

RUN npm ci --omit=dev

COPY server.js ./
COPY public ./public

RUN mkdir -p /app/data && chown -R node:node /app

ENV NODE_ENV=production
ENV PORT=3000
ENV DB_PATH=/app/data/notes.db

USER node

EXPOSE 3000

CMD ["npm", "start"]