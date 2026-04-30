# Cafe Passport

A split-stack app with a Next.js frontend and Express backend that generates a curated cafe passport for any city.

## Run locally

1. Copy `.env.example` to `.env` in the project root and fill in the API keys.
2. Install dependencies in both apps:
   - `cd client && npm install`
   - `cd ../server && npm install`
3. Start the backend on port `8787`:
   - `npm run dev:server`
4. Start the frontend on port `3000`:
   - `npm run dev:client`

## Architecture

- `client/`: Next.js App Router UI
- `server/`: Express API proxy and orchestration pipeline
- `server/routes/passport.js`: end-to-end city search pipeline
