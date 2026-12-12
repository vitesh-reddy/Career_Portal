# Career Portal

A campus placement portal for a college placement cell. Admins post jobs with eligibility rules and move each applicant through pending, shortlisted, selected or rejected. Students browse and search open jobs and apply through one form. The front end is React with TypeScript, the API is Node.js with Express and PostgreSQL, and the app deploys to AWS in three tiers.

![Job listings as a student sees them](docs/images/job-listings.png)

## Features

Students use the portal without signing up. They can:

- browse active jobs, newest first, and search across title, company, location, job type and skills
- open a job to see its description, skills, stipend or CTC, bond, eligibility (batch, branches, minimum CGPA, backlogs) and selection process
- apply with name, email, phone, CGPA and a profile link. The form warns when the CGPA is below the job's minimum, and the database turns away a second application from the same email for the same job.

The placement cell's admins log in with email and password, and the API keeps the session in an HTTP-only JWT cookie for 24 hours. Admins can:

- see the total number of openings and page through every job, 10 at a time
- create and edit a job in sections for basic details, compensation, eligibility, selection process and skills
- switch a job between active and inactive, or delete it along with its applications
- review each job's applicants and set their status

| Job details | Applying |
|---|---|
| ![Job details page](docs/images/job-details.png) | ![Application form](docs/images/apply.png) |

## Architecture

The app deploys to AWS in three tiers inside a VPC that spans two Availability Zones.

![Career Portal on AWS, from the browser to the database](docs/images/aws_architecture.png)

1. The browser loads the React app from CloudFront, which serves it over HTTPS with an ACM certificate. Route 53 points the app's domain at CloudFront.
2. CloudFront fetches the build files from an S3 bucket.
3. The app calls the API on its own domain, which Route 53 points at an Application Load Balancer in the public subnets.
4. The load balancer forwards each request to an EC2 instance in an Auto Scaling group in the private subnets.
5. The API reads and writes Aurora PostgreSQL, also in the private subnets. The database's security group accepts port 5432 only from the API's instances, and the server turns on TLS for any `POSTGRES_URI` on an `rds.amazonaws.com` host [[CP1](server/config/postgres.js#L13-L31)].
6. The instances reach the internet outbound only, through a NAT gateway.

CloudWatch collects metrics and logs from CloudFront, S3, the load balancer, EC2 and Aurora, and its alarms notify through SNS.

Two settings in the API exist for this setup. `trust proxy` is on, so the rate limiter sees each client's own IP and not the load balancer's [[CP2](server/server.js#L40)]. In production the session cookie is `Secure` with `SameSite=None`, so the browser sends it from the app's domain to the API's domain [[CP3](server/controllers/adminController.js#L13-L27)].

[DEPLOYMENT_AWS.md](DEPLOYMENT_AWS.md) is the step-by-step guide for building this setup and its monitoring. [docs/ARCHITECTURE.md](docs/ARCHITECTURE.md) covers how the code is laid out, and [the API reference](server/API_DOCUMENTATION.md) lists every endpoint.

## Tech stack

| Part | Built with |
|---|---|
| Front end | React 18, TypeScript, Vite, Tailwind CSS v4, React Router 6, Axios, React Context, Sonner, Lucide icons |
| API | Node.js, Express 4, node-postgres, jsonwebtoken, bcryptjs, Zod, Helmet, express-rate-limit, xss, Morgan |
| Database | PostgreSQL (Aurora PostgreSQL on AWS), UUID keys, JSONB eligibility, text-array skills |
| AWS | S3, CloudFront, ACM, Route 53, Application Load Balancer, EC2 Auto Scaling, NAT gateway, Aurora, CloudWatch, SNS |

## Run it locally

You need Node.js 18 or newer and a PostgreSQL database with the `uuid-ossp` extension available.

Start the API first.

```bash
cd server
cp .env.example .env    # set POSTGRES_URI and JWT_SECRET, keep CLIENT_URL=http://localhost:5175
npm install
npm run setup-db        # creates the admins, jobs and applications tables
npm run dev             # serves http://localhost:3000
```

With `NODE_ENV=development`, the first start fills the database with sample jobs and mock applications. Then create the first admin.

```bash
curl -X POST http://localhost:3000/api/admin/create-admin \
  -H 'Content-Type: application/json' \
  -d '{"name": "Placement Cell", "email": "admin@example.com", "password": "choose-a-password"}'
```

Then start the web app.

```bash
cd client
cp .env.example .env    # VITE_API_BASE_URL=http://localhost:3000
npm install
npm run dev             # serves http://localhost:5175
```

Open http://localhost:5175 and pick "Continue as Job Seeker", or switch to Admin and log in with the account you created. [server/README.md](server/README.md) and [client/README.md](client/README.md) list the remaining scripts and settings.

## Project layout

```text
client/                 React + TypeScript app
  src/pages/user/       job listings, job details, apply
  src/pages/admin/      dashboard, create and edit job, applicants
  src/contexts/         auth and job state, and most API calls
server/                 Express API
  routes/               admin, job and application routes
  services/             job and application logic
  models/               SQL for admins, jobs and applications
  config/schema.sql     tables, indexes and triggers
  seed/                 sample jobs and mock applications
DEPLOYMENT_AWS.md       AWS deployment and monitoring guide
docs/                   architecture notes and README images
```

Built by [Vitesh Reddy](https://github.com/vitesh-reddy).
