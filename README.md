# Prisma + MySQL + Express (JavaScript)

Quick starter to run an Express server using Prisma with MySQL.

Setup

1. Install dependencies:

```bash
npm install
```

2. Configure your database connection in `.env` (set `DATABASE_URL`):

```
DATABASE_URL="mysql://user:password@host:3306/database"
```

3. Generate Prisma client and push schema to the database:

```bash
npx prisma generate
npx prisma db push
```

4. Start the server:

```bash
npm start
# or
npm run dev
```

Endpoints

- `POST /tickets` — create ticket { title, content }
- `GET /tickets` — list tickets
- `GET /tickets/:id` — get a ticket by id

Notes

- After setting `DATABASE_URL`, you can use `npx prisma studio` to inspect data.
- For schema changes, use `npx prisma migrate dev --name <desc>` if you want migrations instead of `db push`.
