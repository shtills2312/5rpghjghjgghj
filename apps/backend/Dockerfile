FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
COPY apps/backend/package.json apps/backend/package.json
RUN npm i
COPY . .
RUN npm --workspace @gta5rp/backend run prisma:generate && npm --workspace @gta5rp/backend run build
EXPOSE 4000
CMD ["npm", "--workspace", "@gta5rp/backend", "run", "start"]
