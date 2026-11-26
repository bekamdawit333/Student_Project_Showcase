# Student Project Showcase

**A reviewed gallery of student work.**

Student Project Showcase is a backend API where students present their course, club, and personal projects to the wider campus after moderator review.

---

## Features

- **Accounts & Role-Based Access**: Registration, hashed-token session authentication with sliding expiration/renewal, and role permissions for **Visitors**, **Students**, and **Moderators**.
- **Project Lifecycle & Moderation**: Students create drafts with tags (up to 5) and links, submit them for review (`DRAFT` → `PENDING_REVIEW`), and moderators approve, reject, or unpublish them (`PUBLISHED` / `REJECTED`) with recorded review history.
- **Public Browsing & Search**: Visitors and signed-in users can browse and search published projects.
- **Likes & Comments**: Students and moderators can like and comment on published projects; moderators can remove comments while preserving an audit reason.
- **Weekly Trending**: Dynamically ranks projects based on likes and comments from the last 7 days.
- **Featured Project of the Week**: Moderators can select one featured project per week and maintain a history of past featured projects.

---

## Tech Stack

- **Runtime**: Node.js (ES Modules)
- **Database**: PostgreSQL
- **ORM / Migrations**: Prisma (`prisma-client` with `@prisma/adapter-pg`)
- **Dev & Test Runner**: `tsx`, built-in `node --test`

---

## Project Structure

```text
.
└── backend/
    ├── docs/
    │   ├── Student_Project_Showcase_SRS.md
    │   ├── Student_Project_Showcase_Backlog.md
    │   └── openapi.yaml
    ├── prisma/
    │   ├── migrations/
    │   ├── schema.prisma
    │   └── seed.js
    ├── src/
    │   ├── lib/            # Prisma client, token/text/error helpers
    │   ├── middleware/     # authenticate, authorize, validate, errorHandler
    │   ├── modules/        # auth, browse, comments, featured, likes, projects, reviews, trending
    │   ├── app.js
    │   └── server.js
    ├── .env.example
    ├── package.json
    └── prisma.config.js
```

---

## Getting Started

### Prerequisites

- Node.js (with ES module and `--env-file` support)
- PostgreSQL

### Setup

1. Navigate to the backend directory and install dependencies:

   ```bash
   cd backend
   npm install
   ```

2. Create your environment file from the example:

   ```bash
   cp .env.example .env
   ```

   Update `.env` with your PostgreSQL connection string and settings:

   ```env
   DATABASE_URL="postgresql://postgres:pw@localhost:5432/student_project_showcase"
   PORT=3000
   SESSION_TTL_MINUTES=30
   ```

3. Generate the Prisma client and run database migrations:

   ```bash
   npm run db:generate
   npm run db:migrate
   ```

4. *(Optional)* Seed the database:

   ```bash
   npm run db:seed
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

---

## Available Scripts

Run these commands from the `backend/` directory:

| Script | Command | Description |
| :--- | :--- | :--- |
| `npm run dev` | `tsx watch --env-file=.env src/server.js` | Start server in watch mode |
| `npm start` | `tsx --env-file=.env src/server.js` | Start server |
| `npm test` | `node --test` | Run test suite |
| `npm run db:generate` | `prisma generate` | Generate Prisma client |
| `npm run db:migrate` | `prisma migrate dev` | Run Prisma migrations |
| `npm run db:seed` | `tsx --env-file=.env prisma/seed.js` | Run database seed script |
| `npm run db:studio` | `prisma studio` | Open Prisma Studio |
| `npm run db:reset` | `prisma migrate reset` | Reset database and re-run migrations |

---

## Documentation

- [Software Requirements Specification](backend/docs/Student_Project_Showcase_SRS.md)
- [Product Backlog](backend/docs/Student_Project_Showcase_Backlog.md)
- [OpenAPI Specification](backend/docs/openapi.yaml)
