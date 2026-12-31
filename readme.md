Internship Hub
A responsive internship-discovery website backed by a Node.js and Express REST API with PostgreSQL persistence. Internship Hub lets students browse sample internship opportunities, search and filter listings, and view key details such as company, location, work mode, stipend, duration, eligibility, and application deadline.
Live project
Frontend: https://innternship-hubb.vercel.app/
Backend API: https://innternship-hubb-2jt8.vercel.app
API health check: https://innternship-hubb-2jt8.vercel.app/api/health
Internship records API: https://innternship-hubb-2jt8.vercel.app/api/internships
The frontend and backend are deployed separately. The frontend requests internship data from the deployed backend API.
Main user experience
The current frontend is a single-page website (index.html) with these sections and interactions:
Header and navigation: Internship Hub branding and responsive navigation.
Hero section: Introductory content and summary statistics.
Internship discovery: Internship cards populated from the REST API rather than a hardcoded frontend list.
Search: Search internships using available listing information such as role, company, location, and description.
Domain filter: Filter listings by their internship category.
Clear filters: Reset the current search and filter selection.
Responsive layout: Layout and navigation adapt to smaller screens.
Each listing can show the role, company, location, work mode, category, stipend, duration, description, eligibility, application link, and deadline when those fields are provided by the API.
Technology stack
Layer
Technology
Frontend
HTML5, CSS3, vanilla JavaScript
Backend
Node.js, Express.js
Database
PostgreSQL hosted on Neon
Validation
Zod
API deployment
Vercel
Frontend deployment
Vercel
Version control
Git and GitHub
Architecture
Browser
  |
  | Loads index.html
  v
Frontend (HTML, CSS, JavaScript)
  |
  | HTTP requests to /api/internships
  v
Express REST API (Vercel serverless function)
  |
  | SQL queries
  v
Neon PostgreSQL
  |
  v
Internship records
The frontend and backend are kept in the same GitHub repository but deployed as separate Vercel projects. The backend reads its database connection string from an environment variable; credentials are not stored in source code.
Repository structure
internship-board/
├── index.html
└── edvyro-task3-backend/
    ├── api/
    │   └── index.js
    ├── sql/
    │   ├── schema.sql
    │   └── seed.sql
    ├── src/
    │   ├── app.js
    │   ├── db.js
    │   ├── server.js
    │   ├── setup-db.js
    │   ├── middleware/
    │   │   └── errors.js
    │   └── routes/
    │       └── internships.js
    ├── tests/
    │   └── validation.test.js
    ├── .env.example
    ├── .gitignore
    ├── package.json
    ├── package-lock.json
    ├── README.md
    └── vercel.json
REST API
Base URL:
https://innternship-hubb-2jt8.vercel.app
Method
Endpoint
Purpose
GET
/api/health
Check whether the API is running
GET
/api/internships
List internships; supports search and pagination
GET
/api/internships/:id
Retrieve one internship
POST
/api/internships
Create an internship
PUT
/api/internships/:id
Update an internship
DELETE
/api/internships/:id
Delete an internship
Example: health check
GET /api/health
Example response:
{
  "success": true,
  "message": "Internship Hub API is running."
}
Example: list internships
GET /api/internships
The list response includes a data array and pagination metadata (page, limit, total, and totalPages).
Internship data model
An internship record can contain:
id
title
company
location
work_mode
internship_type
stipend
duration
description
eligibility
application_url
deadline
created_at
updated_at
The SQL schema and sample seed records are maintained in edvyro-task3-backend/sql/.
Run locally
Prerequisites
Node.js and npm
A PostgreSQL database (Neon can be used)
Visual Studio Code or another code editor
1. Clone the repository
git clone https://github.com/Afreen-khamar/innternship-hubb.git
cd innternship-hubb
2. Install backend dependencies
cd edvyro-task3-backend
npm install
3. Configure environment variables
Create a .env file inside edvyro-task3-backend/ using .env.example as a reference.
DATABASE_URL=your_postgresql_connection_string
PORT=5000
NODE_ENV=development
CORS_ORIGIN=*
Use your own PostgreSQL connection string for DATABASE_URL. Never commit .env or publish database credentials.
4. Set up the database
Run the database setup script:
npm run db:setup
The SQL schema and seed files are also available separately:
sql/schema.sql
sql/seed.sql
5. Start the backend
npm run dev
The local API runs at:
http://localhost:5000
Check:
http://localhost:5000/api/health
http://localhost:5000/api/internships
6. Open the frontend
Open the root index.html with the VS Code Live Server extension or another local static web server. For local development, make sure the frontend API URL points to http://localhost:5000/api/internships. For the deployed website, it should point to the deployed backend URL.
Testing and verification
Run the backend test suite from edvyro-task3-backend/:
npm test
Useful manual checks:
Open /api/health and confirm the success response.
Open /api/internships and confirm that internship records are returned.
Load the frontend and confirm that records are displayed.
Try searching and changing the domain filter.
Test the CRUD endpoints with an API client using non-production/test records.
Check the layout and navigation at mobile and desktop viewport sizes.
Verification note: The deployed health endpoint and internship-list endpoint have been manually opened and returned successful responses. The automated test file currently focuses on request/data validation; it should not be described as a complete end-to-end database or CRUD test suite. Accessibility, performance, and security audits should be run and recorded separately before claiming those audits have passed.
Engineering decisions
Separate frontend and backend: The static frontend and API can be deployed independently while remaining in one repository.
PostgreSQL persistence: Internship records are stored in a relational database instead of being embedded in frontend JavaScript.
Environment-based configuration: Database credentials and deployment-specific settings are supplied through environment variables.
RESTful resource design: Internship records are exposed through standard HTTP methods for listing, reading, creating, updating, and deleting.
Centralized request validation and error handling: The API validates incoming data and uses shared error middleware to keep responses consistent.
Health endpoint: /api/health provides a simple endpoint for checking API availability.
Seed data: SQL seed records make it easier to initialize a development/demo database.
Security and configuration notes
Keep .env out of Git; .env.example contains placeholders only.
Configure DATABASE_URL in the backend deployment's environment variables.
Do not expose database credentials in screenshots, commits, or issue reports.
Use a restricted CORS_ORIGIN value for production when the frontend domain is fixed, rather than leaving a wildcard.
Review dependency audit findings and apply safe dependency updates before production use.
Future improvements
Add a dedicated admin interface for managing internship records.
Add authentication and role-based authorization if administrative write operations are exposed to users.
Add automated API integration tests against a disposable test database.
Add automated accessibility and performance checks to the development workflow.
Add structured request logging and monitoring for production diagnostics.
Author
Afreen M.
GitHub: Afreen-khamar