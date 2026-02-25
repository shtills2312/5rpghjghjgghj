FROM node:20-alpine
WORKDIR /app
COPY package.json package-lock.json* ./
COPY apps/frontend/package.json apps/frontend/package.json
RUN npm i
COPY . .
RUN npm --workspace @gta5rp/frontend run build
EXPOSE 3000
CMD ["npm", "--workspace", "@gta5rp/frontend", "run", "start"]
