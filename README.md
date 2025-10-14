# Zero Starter

## Notable Issues

These issues can easily be ran into by running `bun run dotenvx run -f ../../.env -- vite dev;` from apps/web. You can run `bun dev` to run the full setup with Cloudflare-vite-plugin through Alchemy.

### Maximum call stack size exceeded

```ts
RangeError: Maximum call stack size exceeded
    at renderElement (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/react-dom_server.js:3996:29)
    ... 8 lines matching cause stack trace ...
    at retryNode (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/react-dom_server.js:4946:43) {
  cause: RangeError: Maximum call stack size exceeded
      at renderElement (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/react-dom_server.js:3996:29)
      at retryNode (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/react-dom_server.js:4946:43)
      at renderNodeDestructive (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/react-dom_server.js:4906:270)
      at finishFunctionComponent (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/react-dom_server.js:3993:238)
      at renderElement (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/react-dom_server.js:4270:13)
      at retryNode (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/react-dom_server.js:4946:43)
      at renderNodeDestructive (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/react-dom_server.js:4906:270)
      at finishFunctionComponent (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/react-dom_server.js:3993:238)
      at renderElement (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/react-dom_server.js:4270:13)
      at retryNode (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/react-dom_server.js:4946:43),
  status: 500,
  statusText: undefined,
  headers: undefined,
  data: undefined,
  body: undefined,
  unhandled: true
}

```

### Vite Pre-bundle Errors

[Optimizer behaviour change leading to errors](https://github.com/vitejs/vite/issues/20867)

- `Error: There is a new version of the pre-bundle for "/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/@rocicorp_zero_react.js?v=dd13f336", a page reload is going to ask for it.` - need to downgrade to vite `7.1.2` if this persists.

### Others

- `import { Slot } from '@radix-ui/react-slot'` prefered over `import { Slot } from 'radix-ui'` - there are type issues using the `radix-ui` package with React 19

## Getting Started

First, install the dependencies:

```bash
bun install
```

Copy the `.env.example` file to `.env` and update the variables.

```bash
cp .env.example .env
```

Run the Docker PostgreSQL database and Frontend:

```bash
# Under the hood, this will run both alchemy.run.ts files in apps/web and packages/core
bun dev

# If you want to run just the frontend app and docker database separately, run:
bun dev:web
bun dev:backend
```

## Database Setup

This project uses PostgreSQL with Drizzle ORM.

1. Make sure you have a PostgreSQL database set up.
2. Update your `apps/server/.env` file with your PostgreSQL connection details.

3. Apply the schema to your database:

```bash
bun db:push
```

Then, run the development server:

```bash
bun dev
```

Open [http://localhost:3001](http://localhost:3001) in your browser to see the web application.
The API is running at [http://localhost:3000](http://localhost:3000).

## Deployment (Alchemy)

- Web dev: cd apps/web && bun dev
- Web deploy: cd apps/web && bun deploy
- Web destroy: cd apps/web && bun destroy

## Project Structure

```
zero-starter/
├── apps/
│   ├── web/         # Frontend application (React + TanStack Start)
│   └── server/      # Backend API (Hono)
├── packages/
│   ├── api/         # API layer / business logic
```

## Available Scripts

Development

- `bun dev`: Start all applications in development mode

- `bun dev:ui`: Start the web application
- `bun dev:zero`: Start Zero Cache server

Database:

- `bun docker:start`: Start the database
- `bun docker:stop`: Stop the database
- `bun docker:down`: Down the database
- `bun docker:watch`: Watch for database changes

- `bun db:generate`: Generate Drizzle files
- `bun db:migrate`: Run database migrations
- `bun db:push`: Push schema changes to database
- `bun db:studio`: Open database studio UI

Build

- `bun build`: Build all applications

Other

- `bun check-types`: Check TypeScript types across all apps
- `bun check`: Run Biome formatting and linting
