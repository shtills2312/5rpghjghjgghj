FROM node:20-alpine
WORKDIR /app
COPY package.json tsconfig.json nest-cli.json ./
COPY prisma ./prisma
RUN npm install
RUN npx prisma generate
COPY src ./src
CMD sh -c "npx prisma migrate deploy && npm run seed && npm run build && npm run start"
