# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project

Admin panel for DepositsBack: a React 19 + Vite 6 SPA (JavaScript/JSX, no TypeScript) styled with Tailwind 3. Manages landlords, tenants, properties, subscriptions, push notifications, legal documents, and user blocking. Deployed on Vercel (`vercel.json` rewrites all paths to `index.html` for SPA routing).

## Commands

```powershell
npm run dev       # Vite dev server
npm run build     # production build
npm run lint      # eslint .
npm run preview   # serve the production build
```

There is no test runner configured.

## Architecture

- **Routing** (`react-router` v7): `src/App.jsx` has two route trees. Protected routes render inside `DashboardLayout` and are guarded by `ProtectedRoute`, which only checks for a `token` cookie. Auth routes live under `/auth/*` in `AuthLayout`. Pages are registered as `{url, page, name}` entries in `src/routes/app/AppRoutes.jsx` and `src/routes/authentication/AuthenticationRoutes.jsx`. Add a new page by adding an entry there, not by editing `App.jsx`. `App.jsx` also has unused page imports.
- **API layer**: `src/axios.js` exports a shared axios instance. The backend base URL is hardcoded there (`baseUrl`), not read from env, although `.env.example` mentions `VITE_APP_API_URL`. The request interceptor adds the `Bearer` token from the `token` cookie. It also aborts with a toast when offline. The response interceptor clears the `token` and `user` cookies on 401 (the redirect is commented out) and toasts on timeout.
- **Data hooks**: `src/hooks/api/{Get,Post,Put,Delete}.jsx` wrap the axios calls. `useUsers(url, page)` in `Get.jsx` expects the response shape `{data, pagination}` and appends `?page=`. Errors go through `processError` in `src/lib/utils.js`.
- **Auth/session state**: `src/context/AppContext.jsx` (`AppContextProvider`) holds the token and user, plus the logout and password-success modal flags. Login and logout write and clear the `token` and `user` cookies (`js-cookie`).
- **Forms**: Formik + Yup. Yup schemas are in `src/schema/{app,authentication}`, and initial values are in `src/init/{app,authentication}`.
- **UI**: Pages are in `src/pages/app/<feature>/`. Feature-specific components are in `src/components/app/<feature>/`. Shared pieces are in `src/components/global` (toasts, pagination, no-internet screen) and `src/components/layout` (Navbar, Sidebar). Shared building blocks to reuse in tables and filters: `SearchInput` (debounced, with clear button), `SelectFilter`, `DateRangeFilter`, `EmptyState`, `StatusBadge` and `Pagination` in `components/global`, `formatStatus` / `getPeriodText` / `getYearRanges` in `lib/helpers.js`, and file-download helpers (`downloadBlob`, `processBlobError`) in `lib/download.js`. `ListToolbar`, `ModalShell` (every popup), `ProfileHeader` and `ContactPanel` (details pages) are also in `components/global`. List pages reset to page 1 whenever search or filters change.

**Design system**: tokens live in `tailwind.config.js` (`brand-*` blue, `ink-*` neutrals, Inter font, `shadow-card`/`shadow-pop`, `animate-rise-in`) and reusable classes in `src/index.css` (`card`, `btn-primary|secondary|dark|danger`, `field`, `th`, `page-title`, `section-title`). Use these instead of arbitrary `[#hex]` values. Do not put a CSS transform animation with a forwards fill on a wrapper of fixed-position popups. Sidebar nav items are defined in `src/static/Sidebar.jsx`. Charts use `recharts` and `chart.js`.
- **Firebase**: `src/firebase/` has FCM token and message helpers. The usage in `AppContext` is currently commented out.
