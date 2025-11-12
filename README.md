# Career Portal

A full-stack web application for managing campus placements and job applications, built with modern web technologies and deployed on AWS using a three-tier architecture.

## Project Overview

Career Portal is a comprehensive platform that streamlines the campus recruitment process. It enables students to browse job opportunities, submit applications, and track their application status, while administrators can manage job postings, review applications, and oversee the entire recruitment workflow.

**Project Type:** Full-Stack Web Application with Cloud Infrastructure

**Architecture:** Three-Tier Architecture on AWS

---

## Project Structure

```
Career_Portal/
├── client/                 # React + TypeScript frontend
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── README.md
│
└── server/                 # Node.js + Express backend  
    ├── config/
    ├── controllers/
    ├── middleware/
    ├── models/
    ├── routes/
    ├── services/
    ├── scripts/
    ├── package.json
    └── README.md
```

---

## AWS Three-Tier Architecture

This application is deployed on AWS using a scalable, highly available three-tier architecture.

### Tier 1: Frontend (Presentation Layer)
**Service:** Amazon S3 with Static Website Hosting
- **CDN:** Amazon CloudFront for global content delivery
- **SSL/TLS:** AWS Certificate Manager (ACM)
- **DNS:** Amazon Route 53 for domain management
- **Monitoring:** CloudWatch metrics for S3 requests and errors

### Tier 2: Backend (Application Layer)
**Service:** Amazon EC2 instances in Auto Scaling Group
- **Load Balancer:** Application Load Balancer (ALB)
- **Network:** Private subnets across multiple Availability Zones
- **Security:** Security Groups with least-privilege access
- **Scaling:** Auto Scaling based on CPU/memory thresholds
- **Monitoring:** CloudWatch Agent for system and application logs

### Tier 3: Database (Data Layer)
**Service:** Amazon Aurora (PostgreSQL-compatible) via Amazon RDS
- **High Availability:** Multi-AZ deployment
- **Network:** Private subnets with no public access
- **Backup:** Automated backups and point-in-time recovery
- **Performance:** Read replicas for scaling read operations
- **Monitoring:** CloudWatch metrics for connections and performance

### Monitoring & Observability
**Service:** Amazon CloudWatch (integrated across all tiers)
- **Metrics:** EC2 CPU/Memory, RDS connections, S3 requests
- **Logs:** Application logs, system logs, database logs
- **Alarms:** SNS notifications for critical thresholds
- **Dashboards:** Custom CloudWatch dashboards for unified view

### Networking Infrastructure
- **VPC:** Custom VPC spanning 2 Availability Zones
- **Subnets:** Public subnets (ALB, NAT Gateway), Private subnets (EC2, Aurora)
- **Internet Access:** NAT Gateway for private subnet internet access
- **Security:** Network ACLs and Security Groups for defense in depth

---

## Features

### For Students
- Browse active job opportunities
- View detailed job descriptions and requirements
- Submit applications with profile information
- Track application status
- Duplicate application prevention

### For Administrators
- Secure authentication with JWT
- Create and manage job postings
- Review and process applications
- Update application status (Pending, Shortlisted, Selected, Rejected)
- View analytics (active jobs count, applicants count)
- Toggle job status (Active/Inactive)
- Delete jobs with cascading application removal

---

## Technology Stack

### Frontend
- **Framework:** React 18 with TypeScript
- **Build Tool:** Vite
- **Styling:** Tailwind CSS v4
- **Routing:** React Router v6
- **HTTP Client:** Axios
- **State Management:** Context API
- **Notifications:** Sonner
- **Icons:** Lucide React

### Backend
- **Runtime:** Node.js
- **Framework:** Express.js
- **Language:** JavaScript
- **Authentication:** JWT with HTTP-only cookies
- **Security:** Helmet, XSS protection, Rate limiting
- **Password Hashing:** bcrypt

### Database
- **Database:** PostgreSQL 12+
- **Driver:** node-postgres (pg)
- **Schema:** UUID-based primary keys
- **Cloud:** Amazon Aurora (PostgreSQL-compatible)

---

## Quick Start

### Prerequisites
- Node.js 16+ and npm/yarn
- PostgreSQL 12+
- AWS Account (for deployment)
- AWS CLI configured

### Local Development Setup

#### 1. Server Setup
```bash
cd server
npm install
```

Create `.env` file:
```env
PORT=3000
DATABASE_URL=postgresql://username:password@localhost:5432/career_portal
JWT_SECRET=your-secret-key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

Initialize database:
```bash
node scripts/setupDatabase.js
```

Start server:
```bash
npm run dev
```

Server runs at `http://localhost:3000`

#### 2. Client Setup
```bash
cd client
npm install
```

Create `.env` file:
```env
VITE_API_URL=http://localhost:3000/api
```

Start development server:
```bash
npm run dev
```

Client runs at `http://localhost:5173`

#### 3. Create Admin Account

After server is running, create an admin:

```bash
POST http://localhost:3000/api/admin/create-admin
Content-Type: application/json

{
  "name": "Admin",
  "email": "admin@example.com",
  "password": "SecurePassword123"
}
```

---

## Architecture and Deployment

This project is deployed on AWS using a three-tier architecture:

- Frontend: Amazon S3 (static hosting) via CloudFront
- Backend: Amazon EC2 behind an Application Load Balancer
- Database: Amazon Aurora (PostgreSQL compatible) on Amazon RDS
- Monitoring: Amazon CloudWatch across all tiers

For the complete step-by-step deployment and monitoring guide, see [DEPLOYMENT_AWS.md](./DEPLOYMENT_AWS.md).

---

## Tech Stack

## API Documentation

Detailed API documentation is available in the server directory:
- [API Documentation](./server/API_DOCUMENTATION.md)

---

## Environment Variables

### Server (.env)
```env
PORT=3000
DATABASE_URL=postgresql://username:password@host:5432/career_portal
JWT_SECRET=your-secret-key
CLIENT_URL=http://localhost:5173
NODE_ENV=development
```

**Production (AWS):**
```env
PORT=3000
DATABASE_URL=postgresql://admin:password@aurora-endpoint.rds.amazonaws.com:5432/career_portal
JWT_SECRET=your-production-secret
CLIENT_URL=https://career-portal.example.com
NODE_ENV=production
```

### Client (.env)
```env
VITE_API_URL=http://localhost:3000/api
```

**Production:**
```env
VITE_API_URL=https://api.career-portal.example.com/api
```

---

## Security Features

- JWT authentication with HTTP-only cookies
- Password hashing with bcrypt (10 rounds)
- XSS protection and input sanitization
- CORS configuration for frontend origin only
- Rate limiting (100 requests per 15 minutes)
- Security headers via Helmet
- SQL injection prevention with parameterized queries
- AWS Security Groups for network isolation
- Private subnets for backend and database
- Secrets management via AWS Secrets Manager
- HTTPS enforcement via CloudFront and ALB

---

## Development

### Frontend Development
```bash
cd client
npm run dev       # Start dev server
npm run build     # Build for production
npm run preview   # Preview production build
npm run lint      # Run ESLint
```

### Backend Development
```bash
cd server
npm run dev       # Start with nodemon (auto-reload)
npm start         # Start production server
```

---

## Documentation

- **Client Documentation:** `client/README.md`
- **Server Documentation:** `server/README.md`
- **API Documentation:** `server/API_DOCUMENTATION.md`

---

## Troubleshooting

### Port already in use
```bash
# Windows
netstat -ano | findstr :3000
taskkill /PID <PID> /F

# Linux/Mac
lsof -i :3000
kill -9 <PID>
```

### Cannot connect to database
- Ensure PostgreSQL is running
- Check DATABASE_URL in `.env`
- Verify network/firewall settings
- For AWS: Check Security Group rules

### CORS errors
- Verify CLIENT_URL in server `.env`
- Ensure credentials are enabled in Axios
- Check VITE_API_URL in client `.env`

### AWS Deployment Issues
- Check CloudWatch Logs for errors
- Verify Security Group configurations
- Ensure IAM roles have correct permissions
- Check ALB health checks
- Verify environment variables on EC2

---

## License

ISC

---

## Contact

For questions or support, please contact the development team.

---

## Acknowledgments

- Built with modern web technologies
- Deployed on AWS cloud infrastructure
- Designed for scalability and high availability
- Monitored with Amazon CloudWatch for full observability
