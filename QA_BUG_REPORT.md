# Admin Panel – QA Bug Verification Report

Scope: `Deposits-Back-Admin-Panel` (frontend) checked against `Deposit-Back-Backend` (API + response shapes).
Paths are relative to `src/` in the admin panel. "BE" = backend change needed (outside frontend scope).
Nothing has been changed in the code yet; this is analysis only.

## Summary

| # | Title | Verdict | Fix lives in |
|---|-------|---------|--------------|
| 1 | Notification button does nothing | Confirmed | FE (needs a product decision) |
| 2 | Count-card text fixed at "last 7 days" | Confirmed | FE |
| 3 | Graph changes with filter/tab, always 12 bars | Confirmed (cause differs) | FE; real data needs BE |
| 4 | Dashboard status not capitalised | Confirmed | FE |
| 5 | Revenue table search/filter not working | Confirmed | FE |
| 6 | Clear (X) button on search bars | Valid improvement | FE |
| 7 | Download Report does nothing | Confirmed | FE button + BE report API (see the backend doc, Bug 7) |
| 8 | Pagination not reset on search/filter | Confirmed | FE |
| 9 | No-data fallback message | Valid improvement | FE |
| 10 | Newest/Oldest on Properties | Confirmed | FE and BE |
| 11 | Date range stops at 2024-2025 | Confirmed | FE |
| 12 | Rent status Unpaid vs Pending mismatch | Confirmed (cause: dummy data) | FE; BE for a proper fix |
| 13 | Rent history identical everywhere | Confirmed (hard-coded) | FE (API already exists) |
| 14 | Reviews static and identical | Confirmed | FE and BE; data-model caveat |
| 15 | Empty space right of Tenants table | Confirmed | FE |
| 16 | "newest" lowercase | Confirmed | FE |
| 17 | Back goes to Dashboard | Confirmed | FE |
| 18 | Landlord status not capitalised | Confirmed | FE |
| 19 | Properties missing on details screens | Partly: the section exists but is hidden by default filters | FE |
| 20 | All tenants "Inactive" | Confirmed, backend logic | BE |
| 21 | "Remove from block list" opens Block dialog | Confirmed | FE |
| 22 | Blank subscription name/price | Confirmed | FE (BE has a related issue) |
| 23 | "Type" column missing | Partly: header exists, data is empty | BE and FE |
| 24 | Delete popup text and sent notifications | Confirmed | FE (BE endpoint should also be blocked) |

---

## Dashboard

### Bug 1 – Notification button does nothing — Confirmed
- **Where:** `components/layout/Navbar.jsx`. The bell is a plain `<div>` with no `onClick`. The red badge "2" and the name "Maya Carter" are hard-coded.
- **Backend:** `GET /notification` returns the logged-in user's own `Notification` rows, and an admin has none. The only admin notifications are the push messages sent from the panel (`GET /admin/notifications`). There is no read/unread state for them.
- **Fix:** Make the bell a button that opens a small dropdown with the latest 5 admin notifications (title, description, date) and a "View all" link to `/notification`. Remove the fake "2" badge. Close the dropdown on outside click.
- **Decision needed:** is "notifications" here the admin-sent push list (my assumption), or should the backend start generating admin alerts?

### Bug 2 – Count cards always say "from last 7 days" — Confirmed
- **Where:** `components/app/dashboard/DashboardStats.jsx`. The text is hard-coded in all 5 cards, and the component never receives the filter.
- **Fix:** Pass `filter` from `Dashboard.jsx` and map it to a label: 7d → "last 7 days", 30d → "last 30 days", 1y → "last year", all → "all time".
- **Related bug found:** the "All" button sends `filter=All`, but the backend validator only accepts lowercase `all` (`validators/AdminValidators.js` → `DashboardValidator`). So choosing "All" returns HTTP 400 and the dashboard silently shows stale data. The fix sends `filter.toLowerCase()`.
- **Remark:** the backend date filter only applies to the five counts. "Total deposit" and "Lease completed" are always all-time, which is why those two cards have no "from last…" text.

### Bug 3 – Graph changes with the main filter / tab and always has 12 bars — Confirmed, with a different cause
- **Where:** `components/app/dashboard/DashboardBarChart.jsx`. It takes no props and does not use the filter. But `values = getRandomNumbers(...)` runs on every render. `Dashboard.jsx` re-renders whenever `filter`, `activeTab`, `page` or `search` change, so the random bars regenerate each time. The graph is entirely dummy data (0–6 random).
- **Backend:** no endpoint returns monthly revenue. `/admin/dashboard` accepts `year`, but the frontend sends a hard-coded `year=2025` that the backend ignores.
- **Fix (FE):** generate values only when the chart's own year dropdown changes (`useMemo` keyed on the selected year), and wrap it in `React.memo` so parent state never re-renders it. 12 bars is correct for a month-by-month yearly graph.
- **BE needed:** a monthly revenue series, for example `monthlyRevenue: [12 numbers]` for `?year=`. Until then the graph is still placeholder data.
- **Remark:** the QA text mentions a "1d" filter, but the UI has only 7d / 30d / 1y / All.

### Bug 4 – Dashboard table status not capitalised — Confirmed
- **Where:** `components/app/dashboard/LandLoad.jsx` and `components/app/dashboard/Tenant.jsx`. They print raw `subscriptionStatus`. The backend enum is `pending | active | past_due | cancelled | unpaid | expired | paused`. Only `active` and `cancelled` get colours.
- **Fix:** a shared helper `formatStatus` ("past_due" → "Past due"), plus colours for the other statuses.

### Bug 5 – Revenue Generated table search/filter not working — Confirmed
- **Where:** `components/app/dashboard/FilterToolBar.jsx`. `search` is local state that never reaches `Dashboard.jsx`. The Monthly/Weekly/Yearly dropdown and the filter icon have no handlers.
- **Backend:** `/admin/dashboard` already supports `search` (name, email, phone, subscription product/status) and `startDate`/`endDate`.
- **Related bug:** the table has no pagination UI, so only 5 rows are ever visible. `Dashboard.jsx` also reads `response.data.revenue.pagination`, but the real path is `response.data.data.revenue.pagination`.
- **Fix:** lift the search to `Dashboard.jsx` (debounced), and fix the pagination path and render `Pagination`. Make the filter button a small panel with a date range (sends `startDate`/`endDate`). The Monthly/Weekly/Yearly dropdown has no backend meaning, so I'd wire it to the date range or remove it. Please confirm which.

### Bug 7 – Download Report does nothing — Confirmed
- **Where:** `components/app/dashboard/DashboardBar.jsx`. The button has no `onClick`. There is no report or export endpoint in the backend.
- **Fix (FE + BE):** the report must come from the backend. The button calls `GET /admin/dashboard/report` (same filters, `format=csv`, blob response) and saves the file with the name from `Content-Disposition`. The endpoint is specified in the backend doc (section 8).
- **Optional BE:** a proper export endpoint if a PDF/XLSX report is wanted.
- **Related bug:** `DashboardBar` calls `setFilter(activeButton)` during render (a React anti-pattern). I'd move it into the click handler.

---

## Cross-cutting

### Bug 6 – Clear (X) button on all search bars — Valid improvement
- **Search bars found (7):** `dashboard/FilterToolBar`, `properties/Filter`, `tenant/Filter` (also used by the Landlord list), `landload/Filter` (details pages), `notification/NotificationFilter`, `block/BlockFilter`, `subscription/SubscriptionFilter`. `profile/ProfileFilter` has its search commented out.
- **Problem:** most are uncontrolled inputs (`onChange` only, no `value`), so they can't be cleared programmatically.
- **Fix:** one shared `components/global/SearchInput.jsx` (controlled value, X shown when non-empty, clears and calls `onChange("")`). Replace all 7 usages.
- **Related bugs found:**
  - `landload/Filter` and `SubscriptionFilter` search inputs are not connected to anything. `landload/Filter` never calls `setSearch`. `Subscription.jsx` effect only depends on `page`.
  - The Block page keeps `search` but never sends it.
  - The backend `GetBlocksController` has `const blockRecords` reassigned inside `if (search)`, so it would throw if the search were ever sent.
  - These are wired as part of Bug 6 where possible. The Block search needs the backend fix first.

### Bug 8 – Pagination not reset on search/filter — Confirmed
- **Where:** `Dashboard`, `Properties`, `Tenant`, `Landlord`, `PushNotification`, `Block` and `Subscription` pages. They change `search`/`filter` but never `setPage(1)`.
- **Pagination component** (`components/global/Pagination.jsx`): with page 3 and no results, the backend returns `currentPage: 3, totalPages: 0`. The component turns that into `totalPages = 1`, and the checks `currentPage === 1` / `currentPage === totalPages` are both false. So both arrows stay enabled.
- **Fix:** reset the page to 1 whenever search or filter changes. Disable prev when `currentPage <= 1` and next when `currentPage >= totalPages`. Hide pagination when there are 0 results.

### Bug 9 – No-data fallback message — Valid improvement
- **Where:** every list renders nothing when empty. Only the tenant/landlord detail pages have "No properties found".
- **Fix:** a shared `EmptyState` component with "No matching records found. Try changing your search or filter.", used in all list components. When no search/filter is active I'd show a plainer "No data available".

### Bug 11 – Date range stops at 2024-2025 — Confirmed
- **Where:** `DashboardBarChart.jsx` (`years` is a hard-coded list of 3 entries, default `years[1]`). `properties/RentHistory.jsx` has a static "2024-2025" button that is not a dropdown.
- **Fix:** generate the list dynamically from 2022 up to the current year (today 2026-12-03 → includes 2025-2026 and 2026-2027), default to the current range. The rent-history dropdown becomes real (see Bug 13).

---

## Properties

### Bug 10 – Newest/Oldest not working — Confirmed
- **Where:** `components/app/properties/Filter.jsx`. The dropdown only updates local `date` state and never reaches `Properties.jsx` or the request.
- **Backend:** `GET /admin/property` has no sort parameter and always sorts `createdAt: -1`.
- **Fix:** FE sends `sortBy=Newest|Oldest` (and resets the page). BE: honour `sortBy` in `GetPropertiesAdminController`, the same way the Tenant list does. Client-side sorting of a single page would be wrong with pagination.
- **Related bug found (BE):** the backend compares `status == "Vaccant"` but the UI sends `Vacant`, so the Vacant filter returns every property.

### Bug 12 – Unpaid in the table vs Pending in the details — Confirmed
- **Where:** the table (`PropertiesList.jsx`) shows the real `property.paymentStatus`. The details view has no live status: `properties/RentHistory.jsx` is hard-coded dummy data with "Pending"/"Paid" rows. So the two never match.
- **Fix:** resolved together with Bug 13 (real rent history). For a true "last renting status", BE should also return `paymentStatus` in `GET /admin/property/:id` (it doesn't now), and the details header should show it with the same badge colours as the table.
- **Remark:** `property.paymentStatus` is a stored field, while the rent-history endpoint computes status per month. They can still differ on edge cases until the backend returns the stored value.

### Bug 13 – Rent history identical for every property — Confirmed
- **Where:** `RentHistory.jsx` renders a hard-coded array (Eleanor Pena, etc.) and never receives the property id.
- **Backend:** `GET /admin/rent-history/:id?year=YYYY` exists and is unused. It returns `data: [{ month, tenantName, amount, paidOn, paymentStatus, dueDate }]`. It has no tenant avatar.
- **Fix:** fetch by property id and selected year (dropdown from Bug 11), map the fields, loading/empty states, and show initials or a placeholder instead of the avatar.

### Bug 14 – Reviews static and identical — Confirmed, with a caveat
- **Where:** `properties/ReviewModal.jsx` is fully static (4.5, "419 Reviews", lorem ipsum, fixed bars, fake Hide/Show). In `properties/Reviews.jsx` the average/count come from the API, but the stars are hard-coded.
- **Backend / data-model caveat:** reviews belong to the landlord (`ReviewModel` has `tenant`, `landlord`, `rating`, `comment`; no `property`). `GET /admin/property/:id` returns `avgRating` and `reviewCount` for the property's landlord. So two properties of the same landlord legitimately share reviews. Per-property reviews are not possible without a model change. This is a product decision for QA.
- **Fix:** use `GET /reviews?landlordId=&page=&limit=`. It returns `reviewSummary` (per-star counts, `avgRating`, `totalReviews`) and `reviews[]` (`rating`, `comment`, `isAnonymous`, `tenantName`, `createdAt`). Render real stars, bars and list. This route is behind `ProtectRoute` without a role restriction, so an admin token should work, but I'll verify at runtime. The property API must expose the landlord id, which it already does (`property.landlord._id`). Remove the fake Hide/Show.

---

## Tenants / Landlords

### Bug 15 – Empty space right of the Tenants table — Confirmed
- **Where:** `components/app/tenant/TenantList.jsx`. Header and rows use `grid-cols-7` but only 6 columns are rendered.
- **Fix:** `grid-cols-6`. The Landlord table has 7 columns and 7 cells, so it is fine.

### Bug 16 – "newest" lowercase — Confirmed
- **Where:** `components/app/tenant/Filter.jsx` (used by both Tenants and Landlord): `useState("newest")`.
- **Related bug:** the page state starts as `filter = {}`, so the first request sends `sortBy=[object Object]`. The backend treats anything other than `Newest` as ascending, so the list is initially oldest-first while the label says "newest". The fix sets the default to `"Newest"` in both the label and the page state.
- **Remark (BE):** `/admin/landlord` ignores `sortBy` entirely (always newest first), so Oldest does nothing on the Landlord screen.

### Bug 17 – Back goes to the Dashboard — Confirmed
- **Where:** `components/app/landload/BackBar.jsx` (used by both the tenant and landlord details pages): `navigate("/dashboard")`, with a hard-coded breadcrumb.
- **Fix:** `navigate(-1)`, falling back to `/tenants` or `/landlords` if there is no history (page opened directly). That also returns to the Dashboard when the user came from the dashboard table or the Block list. Breadcrumb text updated.

### Bug 18 – Landlord status not capitalised — Confirmed
- **Where:** `components/app/landload/LandLordList.jsx` prints `landlord.status`, which the backend returns as `approved | pending | rejected`. The colour helper checks `"Active"`/`"Inactive"`, so every badge is grey.
- **Fix:** capitalise with the shared helper from Bug 4 and add colours for approved/pending/rejected.
- **Remark:** the landlord list shows an approval status, while the tenant list shows Active/Inactive. This is inconsistent, but it is how the data is defined.

### Bug 19 – Properties missing on details screens — Partly confirmed
- **Where:** the section exists (`PropertieList` on both details pages). It is empty because the filters default to `type = "House"` and `rentStatus = "Paid"`, so a user with only Apartments or Unpaid properties sees "No properties found". Also:
  - Landlord details `Filter` search input is not wired.
  - Landlord details never sends `page` or `sortBy`.
  - The landlord and tenant rent filter only offers Paid/Unpaid, while the backend also has Pending.
- **Fix:** default both filters to "All" (the backend only filters when a value is sent), add a Pending option, wire the search, and add the empty state. I would also show a count of properties.

### Bug 20 – All tenants "Inactive" — Confirmed, backend
- **Where:** `controllers/AdminController.js`, `GetTenantsController`: `status: user.propertyUsed > 0 ? "Active" : "Inactive"`. `propertyUsed` is only incremented for landlords (`PropertyController.js`, `$inc` on `req.landlord`), so it is always 0 for tenants.
- **Fix (BE):** derive tenant status from real data, e.g. active if the tenant has a linked property (`PropertyModel.exists({ tenant: id })`) or an active subscription. There is no frontend-only fix; the frontend only displays what it receives.

### Bug 21 – "Remove from block list" opens the Block dialog — Confirmed
- **Where:** `components/app/tenant/HeaderDetail.jsx` and `components/app/landload/HeaderDetail.jsx`. Both buttons call the same `setIsOpen(!isOpen)`, which opens `BlockModal`. The details pages have no unblock handler. The property page (`About.jsx` with `BlockDeletedModal`) does it correctly.
- **Related bug:** `LandLordDetails.jsx` doesn't refetch after blocking, so the button doesn't flip to "Remove from Block list" until a reload. `TenantDetails.jsx` does refetch.
- **Fix:** add `unblockUser` to both pages (`POST /admin/block/:id` with `{ isBlocked: false, type }`), open a confirmation modal for unblock, refetch after both actions.
- **Extra:** `BlockModal` labels any user with a name as "Tenant" (a property would also show "Tenant"). The Block Types select is never sent to the API. I can fix the label; the type has no backend field.

### Bug 22 – Blank subscription name/price — Confirmed
- **Where:** `components/app/tenant/TenantContact.jsx` and `components/app/landload/LandLordContact.jsx`. The name and price render empty (the landlord price prints just "$").
- **Backend remark:** the details endpoints return the literal `"Monthly Plan (Basic)"` whenever any `subscriptionProduct` exists, instead of the real plan. The plan name is therefore inaccurate for every subscribed user, which is a BE fix.
- **Fix (FE):** when there is no subscription, show "No Subscription" and hide the price (or "--").

---

## Notifications

### Bug 23 – "Type" column missing — Partly confirmed
- **Where:** `NotificationList.jsx` already renders a "Type" header and `item.type`, but the cell is empty. `NotificationContentModel` has no `type` field, and `createNotification` never stores the target (`tenant`/`landlord`/`all`), so the API can't return it. The header also has an awkward `pl-20`.
- **Fix:** BE stores the target (e.g. `metaData.target` or a new `type` field) and returns it. FE shows it as a capitalised badge with "--" as a fallback, and fixes the column alignment. Records created before this change will show "--".

### Bug 24 – Delete popup wording and deleting sent notifications — Confirmed
- **Where:** `components/app/notification/DeleteModal.jsx`: heading "Delete Data" (QA's "delete date"), body is lorem ipsum.
- **Remark:** every admin notification is sent at creation (`createNotification` sends the push immediately). There is no draft or scheduled state. So under the "sent notifications must never be deleted" rule, nothing in this list can be deleted.
- **Fix:**
  - FE: remove the delete action for sent notifications (all of them today), and give `DeleteModal` a proper heading ("Delete Notification") and real text, so it is right if drafts are ever added.
  - BE: block `DELETE /admin/deleteNotification/:id` for sent notifications.
- **Decision needed:** confirm removing the delete icon completely.

---

## Other issues found (not in the QA list)
- `DashboardBar` and `ProfileFilter` call `setFilter`/`setStatus` during render.
- Navbar shows a hard-coded user name "Maya Carter" and initials.
- `server.js` in the backend requires a missing `controllers/Ride/ConnectionSocket` (already noted).

## Proposed order of work
1. Shared pieces: `SearchInput` (6), `EmptyState` (9), `Pagination` fix (8), `formatStatus` helper (4, 18).
2. Dashboard: 2, 4, 5, 7, 3 (FE part), 11.
3. Lists: 8, 10 (FE), 15, 16, 17, 18, 19.
4. Details: 12, 13, 14, 21, 22.
5. Notifications and navbar: 1, 23 (FE), 24.

## Backend items to hand over
| Item | Bug |
|------|-----|
| Tenant status derivation | 20 |
| `sortBy` on `/admin/property` (and `/admin/landlord`) | 10, 16 |
| Fix `"Vaccant"` typo in `GetPropertiesAdminController` | 10 |
| Monthly revenue series for the chart | 3 |
| Return stored `paymentStatus` from `/admin/property/:id` | 12 |
| Property-level reviews (needs a model change) | 14 |
| Store and return notification target/type | 23 |
| Block deleting sent notifications | 24 |
| Return the real plan name instead of the literal "Monthly Plan (Basic)" | 22 |
| `const blockRecords` reassignment in `GetBlocksController` (crashes with `search`) | 6 |

---

# Implementation status (frontend done)

All frontend work for the 24 items is done. `vite build` passes. The changed components were rendered with sample data, including empty and edge cases. I could not log in to the real panel, so a QA pass in a browser is still needed.

| # | Status | Notes |
|---|--------|-------|
| 1 | Done (removed) | Bell icon removed from the navbar at your request. |
| 2 | Done | Card text follows the filter. "All" is now sent as `all`. |
| 3 | Done (FE) | The chart is isolated from the filter and tabs. It loads `GET /admin/dashboard/revenue?year=`, which does not exist yet (backend doc, Bug 3). Until then it shows "Revenue data is not available yet." instead of fake numbers. |
| 4 | Done | Shared `StatusBadge`. |
| 5 | Done | Search is connected (debounced). The filter icon is now a date-range filter. Pagination is added and its path fixed. |
| 6 | Done | Shared `SearchInput` with an X button, used on every working search bar. |
| 7 | Done (FE) | Button calls `GET /admin/dashboard/report` and saves the file. It does not work until BE-16 ships. |
| 8 | Done | Every list resets to page 1 on search/filter/tab change. Pagination buttons are disabled correctly and hidden with no data. |
| 9 | Done | Shared `EmptyState`. |
| 10 | Done (FE) | Sends `sortBy`. It has no effect until the backend sort and Vacant fixes ship (Bug 10). |
| 11 | Done | Year ranges are generated, so 2025-2026 and later appear automatically. |
| 12 | Done (FE) | Dummy data removed. The property header shows the rent status when the backend sends it (backend doc, Bug 12). |
| 13 | Done | Rent history is loaded per property and per year from `/admin/rent-history/:id`. |
| 14 | Done (FE) | Real rating, bars and review list from `GET /reviews?landlordId=`. Reviews stay per landlord (backend doc, Bug 14). |
| 15 | Done | Tenants table is now 6 columns. |
| 16 | Done | Default is "Newest". The page state matches the label. |
| 17 | Done | Goes back to the page the user came from, with a fallback to the list. |
| 18 | Done | Landlord status capitalised and coloured. |
| 19 | Done | Filters default to "All". Search is wired. Pending was added to the rent filter. Pagination is added. |
| 20 | Backend only | See the backend doc, Bug 20. |
| 21 | Done | Unblock confirmation on both details pages. The landlord page now refreshes after a block. |
| 22 | Done | Shows "No Subscription". |
| 23 | Done (FE) | Type column renders `type` from the API (backend doc, Bug 23). |
| 24 | Done | Dialog text fixed. Delete is shown only for notifications with `status: "draft"`, so it is hidden for all current ones. |

## Removed from the UI (non-working or fake controls)
| Removed | Why | Restore when |
|---------|-----|--------------|
| Navbar bell and the fake "2" badge | Requested | – |
| Revenue table "Monthly / Weekly / Yearly" dropdown | It did nothing and has no backend meaning | – |
| Notifications "Date" (Newest/Oldest) dropdown | It did nothing; the API has no `sortBy` | `sortBy` on notifications (backend doc, Bug 27); the dropdown is back |
| Block list search bar and "Date" dropdown | They did nothing, and the backend crashes if `search` is sent | Bug 32 (backend doc) |
| Subscriptions search bar and status dropdown | They did nothing; the API ignores `search`/`status` | Bug 30 (backend doc) |
| Notification delete icon and "Action" column | Every admin notification is already sent | Only reappears for `status: "draft"` |
| Random chart numbers | They were fake data | Replaced by the revenue endpoint (backend doc, Bug 3) |
| Hide/Show buttons and lorem text in the reviews modal | Fake | – |
| Dummy rent history rows and the dummy landlord array | Fake | – |

## Extra fixes made along the way
- Blocking without a reason failed silently (the API rejects an empty reason). The dialog now asks for a reason.
- Block dialog showed "Tenant" for properties. It now shows the right role.
- Block list, property tab: the name was blank, View Details crashed, and Unblock sent the block record id instead of the property id.
- The Block list tab state was set during render. It is now controlled by the page.
- Unblock toast on the property page said "House unblocked successfully". It now says "Property unblocked successfully".
- Errors on these pages now show a toast (via `processError`) instead of only `console.log`.
- Stale responses are ignored when filters change quickly.
- Search text is no longer built into URLs by hand (special characters like `&` broke it).

## Batch 2 (Bugs 25-49)

Frontend fixes are done. The backend part of each bug is listed by bug number in `Deposit-Back-Backend/docs/ADMIN_PANEL_BACKEND_TASKS.md`.
