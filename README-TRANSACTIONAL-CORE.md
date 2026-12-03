# Library Management System — Transactional Core

This is an additive API patch based on the previously supplied backend-core bundle. Copy the contents of `api/` into your existing repository `api/` folder, allowing the updated `schema.prisma` and `src/app.module.ts` to replace their earlier versions. Existing auth/roles/Prisma files are included for reference and consistency.

## Install / migrate

From `api/`:

```bash
npm install
npx prisma format
npx prisma migrate dev --name add_borrowing_and_space_bookings
npx prisma generate
npm run start:dev
```

Ensure `DATABASE_URL` and `JWT_SECRET` are set. Optional `FINE_RATE_PER_DAY` defaults to `5` currency units per overdue calendar day. Seed at least one `Space` row before testing bookings (create it with Prisma Studio or a seed script).

## API

- `POST /borrow-requests` (Bearer JWT): `{ "bookIds": [1, 2] }`; creates one request per selected reading-list book for the authenticated patron.
- `GET /borrow-requests` (LIBRARIAN JWT): lists requests.
- `PATCH /borrow-requests/:id` (LIBRARIAN JWT): `{ "status": "APPROVED" }`, `{ "status": "BORROWED", "dueDate": "2026-12-10T12:00:00.000Z" }`, or `{ "status": "RETURNED" }`. On return, late fine is calculated automatically.
- `POST /bookings` (Bearer JWT): `{ "spaceId": 1, "date": "2026-12-05T00:00:00.000Z", "startTime": "2026-12-05T09:00:00.000Z", "endTime": "2026-12-05T10:00:00.000Z" }`. Overlapping non-cancelled bookings for the same space are rejected with HTTP 409.
- `GET /bookings` (LIBRARIAN JWT): lists bookings.

The conflict check is performed server-side with Prisma `findFirst`. For high-concurrency production booking, enforce the same rule with a PostgreSQL exclusion constraint or serializable transaction; a read-then-create check alone can race under simultaneous requests.

## Fine calculator test

From `api/`, run `npm test -- fine-calculator.spec.ts` (assuming the project's Jest script is configured). The pure function returns zero for on-time/early returns and charges `ceil(overdue milliseconds / 24 hours) * ratePerDay` for late returns.

## Important integration notes

- The project JWT strategy places the authenticated user object on `req.user`; this implementation uses `req.user.id`.
- The existing `Roles` decorator uses the `AppRole` union; if its current definition is a TypeScript enum instead, use the matching `Role.LIBRARIAN` enum value.
- The `date`, `startTime`, and `endTime` values are ISO-8601 timestamps with timezone. Store and compare timestamps consistently in UTC.
- The reading list is client-side state; the client submits its book IDs. The API validates every ID and derives the patron identity from the JWT, never from the request body.
- This patch does not include the optional admin React pages.
