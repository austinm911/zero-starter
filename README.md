# Zero Starter

## Notable Issues

These issues can easily be ran into by running `bun run dotenvx run -f ../../.env -- vite dev;` from apps/web. You can run `bun dev` to run the full setup with Cloudflare-vite-plugin through Alchemy.

### __filename is not defined

[__filename not defined on dev with vite-plugin](https://github.com/cloudflare/workers-sdk/issues/9027)

This error appears due to `apps/web/src/routes/api/mutate.ts` importing `PushProcessor` or something else related to `@rocicorp/zero/pg` or `@rocicorp/zero-sqlite3`.

```ts
// Go to vite.config.ts and turn off the define
[vite] Internal server error: __filename is not defined
      at async ProxyServer.fetch (file:///Users/am/Coding/starters/zero-starter/node_modules/.bun/miniflare@4.20251008.0/node_modules/miniflare/src/workers/core/proxy.worker.ts:174:11)

//  With the define turned on  there will be a larger stack trace of the error
9:25:37 AM [vite] vite.config.ts changed, restarting server...
Using vars defined in process.env
The latest compatibility date supported by the installed Cloudflare Workers Runtime is "2025-10-08",
but you've requested "2025-10-11". Falling back to "2025-10-08"...
9:25:37 AM [vite] server restarted.
Error: Could not find module root given file: "/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/chunk-67FOXOHE.js?v=8b65a7ba". Do you have a `package.json` file? 
    at bindings.getRoot (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/chunk-67FOXOHE.js:500:17)
    ... 8 lines matching cause stack trace ...
    at CustomModuleRunner.cachedRequest (workers/runner-worker.js:1113:73) {
  cause: Error: Could not find module root given file: "/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/chunk-67FOXOHE.js?v=8b65a7ba". Do you have a `package.json` file? 
      at bindings.getRoot (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/chunk-67FOXOHE.js:500:17)
      at bindings (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/chunk-67FOXOHE.js:427:37)
      at ../../node_modules/.bun/@rocicorp+zero-sqlite3@1.0.11/node_modules/@rocicorp/zero-sqlite3/lib/database.js (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/chunk-67FOXOHE.js:1052:57)
      at __require2 (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/chunk-E5EEIGMK.js:17:50)
      at ../../node_modules/.bun/@rocicorp+zero-sqlite3@1.0.11/node_modules/@rocicorp/zero-sqlite3/lib/index.js (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/chunk-67FOXOHE.js:1070:23)
      at __require2 (/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/chunk-E5EEIGMK.js:17:50)
      at /Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/chunk-67FOXOHE.js:13161:35
      at Object.runInlinedModule (workers/runner-worker.js:1403:4)
      at CustomModuleRunner.directRequest (workers/runner-worker.js:1206:59)
      at CustomModuleRunner.cachedRequest (workers/runner-worker.js:1113:73),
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

- `Error: There is a new version of the pre-bundle for "/Users/am/Coding/starters/zero-starter/apps/web/node_modules/.vite/deps_ssr/@rocicorp_zero_react.js?v=dd13f336", a page reload is going to ask for it.` - need to downgrade to vite `7.1.2`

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
