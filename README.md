# Ava Morgan Portfolio

A full-stack personal portfolio built with semantic HTML, CSS, vanilla JavaScript, Node.js, Express, and PostgreSQL.

## Run locally

1. Install Node.js 18 or newer.
2. Install dependencies:

   ```bash
   npm install
   ```

3. Start the app:

   ```bash
   npm start
   ```

4. Visit `http://localhost:3000`.

The app runs without configuration using the sample data in `data/projects.json`. Contact messages are written to a local ignored file at `data/messages.json` during local development.

## PostgreSQL setup

Create a PostgreSQL database, then set `DATABASE_URL` in a `.env` file based on `.env.example`. Run `schema.sql` against that database to create the `projects` and `messages` tables and seed the sample projects. When `DATABASE_URL` exists, the API uses PostgreSQL automatically.

## API

- `GET /api/health` checks the service.
- `GET /api/projects` returns projects from PostgreSQL or the local fallback.
- `POST /api/contact` stores a message. Body: `{ "name", "email", "message" }`.

## Deploy to Vercel

1. Push this folder to a GitHub repository.
2. Import the repository in Vercel.
3. Add `DATABASE_URL` as an environment variable.
4. Run `schema.sql` once against your hosted PostgreSQL database.
5. Deploy. `vercel.json` routes the Express app as a Node function.

For PostgreSQL hosting, use Neon, Supabase, Railway, or Render. Netlify users can deploy the static `public` folder, but the Express API should remain on a Node host unless it is converted to a Netlify Function.
