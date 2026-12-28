# Mádela frontend

Turborepo monorepo for the Mádela frontend apps. They use the .NET API in `../server`.

## Requirements

- Node.js 24+
- pnpm 12.16+

## Getting started

```sh
pnpm install
pnpm dev   # http://localhost:3000
```

The API's CORS settings allow `http://localhost:3000`, so keep the two in sync if you change the port.

## Structure

| Folder | Contents |
| --- | --- |
| `apps/backoffice` | Backoffice app (Vite + React) |
| `packages/api` | API connection: requests, session and TanStack Query hooks |
| `packages/ui` | Shared UI components |
| `packages/shared` | Backend enums, plus theme and form hooks and helpers |
| `config/tailwind-config` | Tailwind CSS theme |
| `config/typescript-config` | Base TypeScript configs |

## Backoffice structure

| Folder in `apps/backoffice/src` | Contents |
| --- | --- |
| `routes` | One folder per screen |
| `assets` | All files used by the screens: `icons`, `images/products`, `images/textures`, `logos` |
| `components` | Components used by several route groups |
| `constants` | Fixed values used across the app, such as the menu links |
| `stores` | Zustand stores |
| `context` | Types for the data the router gives every route |
| `lib` | Route guards and environment |

### Routes

Every screen is a folder with an `index.tsx`. The `_` folders group screens and do not appear in the address:

| Group | Screens | Access |
| --- | --- | --- |
| `_auth` | Sign in, password recovery | Signed out |
| `_app` | The backoffice | Signed in |
| `_workshop` | The workshop tablet | Signed in |
| `_error` | Page not found | Everyone |

Code that only one screen uses stays in its folder, in folders starting with `-` (the router ignores them):

```text
routes/_auth/
  route.tsx              layout and access rule of the group
  -components/           used by several screens of the group
  sign-in/
    index.tsx            the page: /sign-in
    -components/
    -hooks/
    -schemas/
```

The menu is in `src/components/sidebar`. `desktop-sidebar` and `mobile-header` both show `app-sidebar`. Add new links in `src/constants/navigation.ts`; `src/stores/sidebar-store.ts` (Zustand) remembers in the browser whether the menu is collapsed.

Do not declare constants at the top of components, hooks, schemas or helpers. Use the value where it is needed or, when it needs a name, put it in a file about its subject in a `constants` folder (`-constants` inside `routes`), such as `field-limits.ts` or `http-status.ts`.

### Tables

Every table uses `DataTable`, from `packages/ui/src/components/data-table`. Give it the `title`, `data`, `columns` and `getRowId`; the other parts appear only when their prop is set:

| Prop | Adds |
| --- | --- |
| `searchLabel` | Search field, which ignores accents and capital letters |
| `filters` | One menu per column, with the values found in the data |
| `toolbar` | Buttons or links beside the title |
| `renderActions` | The "Ações" column; use `DataTableAction` for its buttons |
| `renderSelection` | Checkboxes and a bar with buttons for the selected rows |
| `pageSize` | Total and page buttons |
| `view` and `onViewChange` | Search, filters and page kept by the screen instead of the grid |

Declare the columns in the screen's `-constants` folder, as in `batch-columns.tsx`. On phones each row becomes a card, with the first column as its heading. Search, filters and pages run in the browser, over all the `data` received.

Keep the grid's search, filters and page in the URL, so people find it as they left it. `orders` is the example: `ordersSearchSchema` reads the URL, `use-orders-view.ts` connects it to the grid, and links to a record use `search={true}` to carry it along for the way back.

### Permissions

The API decides what each person can do and sends the list in `/auth/me`. The names exist only in the backend's `Permission` enum; there is no copy here. The app only uses it to choose what to show, so never rely on it to protect data: the endpoint must have its own `[RequirePermission]`.

- **Screens:** add `beforeLoad: requirePermission("ORDERS_VIEW")` to the route. `"SETTINGS_*"` accepts any permission that starts with `SETTINGS_`. A misspelled name keeps the screen closed.
- **Menu:** give the link the same permission in `src/constants/navigation.ts`.
- **Parts of a screen:** wrap them in `<PermissionGate permission="FINANCE_VIEW">`, from `src/components`.

Move something up only when a second place needs it: screen, then group, then `src`, then `packages`.

TanStack Router generates `src/routeTree.gen.ts` while `pnpm dev` or `pnpm build` runs: commit it, but do not edit it.

## API package

| Folder in `packages/api/src` | Contents |
| --- | --- |
| `client` | `configureApi`, `apiRequest` (adds and renews the session), `sendRequest` and `ApiError` |
| `query` | The TanStack Query client and its defaults |
| `connection` | Whether the API is available. While it is down, the app shows a toast, keeps the session and waits on `/sign-in` |
| `auth` | Sign in, sign out and password recovery, plus the session store (Zustand) and its renewal |
| `orders` | Open orders, one order, products to produce, and creating, changing, shipping and canceling |
| `products` | Products and their stock. Changes to orders or products use `useStockMutation`, which loads both again |

Give each API area its own folder, organized like `auth`:

```text
auth/
  hooks/      TanStack Query hooks, one per file: use-sign-in.ts
  queries/    query options shared by hooks and routes
  requests/   functions that call the API
  schemas/    Zod schemas and their types
  session/    the session store and its renewal (only in auth)
```

Each backend enum has a file in `packages/shared/src/enums`, with its values and their names in Portuguese. When an enum changes in the backend, change it there too.

Data from the API stays in TanStack Query; Zustand only holds state that belongs to the browser, such as the session. Screens import the hooks and never call `fetch`.

### Environment

`VITE_API_URL` is the API address. `.env.development` sets it for `pnpm dev`. For `pnpm build` and `pnpm preview`, set it in the environment or in `apps/backoffice/.env.production.local`; the app does not start without it.

## Scripts

| Command | Description |
| --- | --- |
| `pnpm dev` | Run the app in watch mode |
| `pnpm build` | Build for production |
| `pnpm preview` | Build, then serve the production build |
| `pnpm check-types` | Type-check every package |
| `pnpm lint` / `pnpm format` | Ultracite (Biome) check / fix |
