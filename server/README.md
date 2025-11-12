# Career Portal — Server (Backend API)

Node.js/Express backend for the Career Portal. Provides authentication, job management, and application handling with PostgreSQL.

## Tech stack

- Node.js + Express
- PostgreSQL (`pg`)
- Authentication with JWT
- Security: Helmet, CORS, express-rate-limit, XSS protection
- Validation with Zod
- Environment config with dotenv
- Logging with morgan

## Project structure

```
server/
  config/             # Database connection, schema
  controllers/        # Request handlers (admin, jobs, applications)
  middleware/         # Auth, security middleware
  models/             # Query layers and data models
  routes/             # Express routers
  scripts/            # Setup helpers (e.g., setupDatabase)
  seed/               # Seeders (jobs, applications)
  services/           # Business logic services
  server.js           # App entrypoint
  API_DOCUMENTATION.md
```

See [API_DOCUMENTATION.md](./API_DOCUMENTATION.mdAPI_DOCUMENTATION.md) for route details and payloads.

## Environment variables

Create `server/.env` from [server/.env.example](./.env.example) and set the values for your environment:

```
PORT=3000
NODE_ENV=development

# PostgreSQL connection (local or Aurora/RDS)
POSTGRES_URI=postgresql://postgres:password@localhost:5432/career_portal

# JWT secret for auth tokens
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production

# Frontend origin for CORS
CLIENT_URL=http://localhost:5175

# Initial admin (optional bootstrap)
ADMIN_EMAIL=admin@careerportal.com
ADMIN_PASSWORD=Admin@123
```

For production on AWS, prefer storing secrets in AWS Secrets Manager or SSM Parameter Store.

## Scripts

- `npm start` — start the server
- `npm run dev` — start with nodemon (development)
- `npm run setup-db` — run `scripts/setupDatabase.js` to create tables
- `npm run init-db` — run `initDb.js` for initial admin bootstrap

Optional seed data (run manually):

- `node seed/seedJobs.js`
- `node seed/seedApplications.js`

## Local development

1. Install Node.js 18 or newer.
2. From `server/`, install dependencies: `npm install`.
3. Configure `server/.env` with DB credentials and secrets.
4. Ensure PostgreSQL is running and accessible via `POSTGRES_URI`.
5. Initialize schema: `npm run setup-db`.
6. Start the server: `npm run dev` (default port `3000`).

## Database

- Uses PostgreSQL locally and Amazon Aurora (PostgreSQL compatible) in production.
- Connection string is provided via `POSTGRES_URI`.
- Run `scripts/setupDatabase.js` to create required tables.
- Use the seed scripts to populate sample jobs and applications.

## Security

- CORS restricted to `CLIENT_URL`.
- Helmet for secure headers, rate limiting enabled.
- JWT for authentication; keep `JWT_SECRET` confidential.

## Deployment notes

- Run on EC2 instances behind an Application Load Balancer.
- Configure environment variables via instance profile/SSM/Secrets Manager.
- Connect to Aurora cluster endpoint.
- Send application logs to CloudWatch Logs (via CloudWatch Agent or Winston transport).

For full AWS 3‑tier architecture and CloudWatch setup, see [DEPLOYMENT_AWS.md](../DEPLOYMENT_AWS.md).

## Troubleshooting

- DB connection errors: verify `POSTGRES_URI`, security groups, and VPC routing.
- 401/403 responses: validate JWT and CORS configuration.
- High latency: check ALB target health, EC2 metrics, and DB performance in CloudWatch.
