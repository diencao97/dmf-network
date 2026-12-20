FROM node:22.14.0-alpine AS build
WORKDIR /app
RUN corepack enable && corepack prepare pnpm@10.18.0 --activate
COPY package.json pnpm-lock.yaml* ./
RUN pnpm install --frozen-lockfile=false
COPY . .
RUN pnpm build
RUN pnpm exec tsc -p tsconfig.server.build.json --outDir dist-server

FROM node:22.14.0-alpine AS runtime
WORKDIR /app
ENV NODE_ENV=production
RUN corepack enable && corepack prepare pnpm@10.18.0 --activate
COPY --from=build /app/package.json /app/pnpm-lock.yaml* ./
RUN pnpm install --prod --frozen-lockfile=false
COPY --from=build /app/dist-server ./dist-server
COPY --from=build /app/server/db/migrations ./dist-server/db/migrations
COPY --from=build /app/dist-dmf-next ./dist-dmf-next
COPY --from=build /app/trangchu ./trangchu
COPY --from=build /app/legal.html ./legal.html
EXPOSE 8787
CMD ["node", "dist-server/index.js"]
