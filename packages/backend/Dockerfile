FROM oven/bun:1

WORKDIR /app

COPY package.json bun.lock ./
RUN bun install --frozen-lockfile

COPY . .

# Generate Prisma Client
RUN bun x prisma generate

EXPOSE 3000

# Script to wait for DB and push schema could be added, 
# but for simplicity we rely on manual db push or a command override in compose.
# We will use a command in docker-compose to handle migration.
CMD ["bun", "run", "src/index.ts"]
