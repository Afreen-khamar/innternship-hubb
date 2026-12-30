# EdVyro Task 3 — Internship Hub REST API

A Node.js + Express REST API with PostgreSQL persistence, request validation, pagination, search, and consistent JSON responses. The backend is separate from the existing single-file `index.html` frontend.

## Requirements
- Node.js 20+
- A PostgreSQL database (Neon is a convenient hosted option for Vercel)
- npm

## Run locally
1. Open this `backend` folder in Antigravity or VS Code.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and set `DATABASE_URL`.
4. Create the table: `npm run db:setup`.
5. Optional sample data: run the SQL in `sql/seed.sql` in your PostgreSQL SQL editor.
6. Start the API: `npm run dev`.
7. Check `http://localhost:5000/api/health`.

## Endpoints

| Method | URL | Description |
|---|---|---|
| GET | `/api/health` | Health check |
| GET | `/api/internships?page=1&limit=10&search=python` | List, paginate and search |
| GET | `/api/internships/:id` | Get one record |
| POST | `/api/internships` | Create a record |
| PUT | `/api/internships/:id` | Update a record |
| DELETE | `/api/internships/:id` | Delete a record |

### Example POST body
```json
{
  "title": "Backend Developer Intern",
  "company": "Example Technologies",
  "location": "Chennai, India",
  "work_mode": "Hybrid",
  "internship_type": "Engineering",
  "stipend": "₹15,000/month",
  "duration": "3 months",
  "description": "Help build and test REST APIs.",
  "eligibility": "Basic JavaScript and Node.js.",
  "application_url": "https://example.com/apply",
  "deadline": "2027-03-31"
}
```

### Response format
Success:
```json
{ "success": true, "data": {}, "message": "Optional message", "meta": {} }
```
Error:
```json
{ "success": false, "error": { "code": "VALIDATION_ERROR", "message": "Readable explanation", "details": [] } }
```

## Test
Run `npm test` for the included payload validation tests. For endpoint/database testing, start the API and use Postman, Thunder Client, or the curl examples below.

```bash
curl http://localhost:5000/api/health
curl "http://localhost:5000/api/internships?page=1&limit=10"
curl http://localhost:5000/api/internships/1
```

POST example (bash):
```bash
curl -X POST http://localhost:5000/api/internships \
  -H "Content-Type: application/json" \
  -d '{"title":"Backend Intern","company":"Example Co","work_mode":"Remote"}'
```

## Deploy backend to Vercel
1. Push this folder to GitHub.
2. In Vercel, import the repository and set **Root Directory** to `backend` (if backend is a subfolder in your repository).
3. Add `DATABASE_URL` and `CORS_ORIGIN` in Vercel Environment Variables.
4. Deploy. Your API base URL will be `https://your-project.vercel.app/api`.
5. Set `CORS_ORIGIN` to your deployed frontend origin instead of `*` for production.

Important: use hosted PostgreSQL. Do not store the database file inside the Vercel deployment filesystem.

## Frontend connection later
Your existing single-file `index.html` can call the API with `fetch()`. Replace `API_BASE_URL` with your deployed API URL:
```js
const API_BASE_URL = "http://localhost:5000/api";
const response = await fetch(`${API_BASE_URL}/internships?page=1&limit=10`);
const result = await response.json();
```

## Notes
- The sample seed records are fictional demonstration data.
- The internship field names are a practical starting schema. Compare them with the exact EdVyro sample SQL and adjust if its required field list differs.
- Never commit `.env` or database credentials to GitHub.
