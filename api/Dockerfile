# Release: compile TypeScript, then ship only dist/ and production dependencies.
FROM node:26-alpine AS build
WORKDIR /api
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build

FROM node:26-alpine
WORKDIR /api
ENV NODE_ENV=production
COPY package*.json ./
RUN npm ci --omit=dev
COPY --from=build /api/dist ./dist
USER node
EXPOSE 3000
CMD ["node", "."]
