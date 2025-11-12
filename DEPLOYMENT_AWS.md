# AWS 3‑Tier Deployment and Monitoring

This project is deployed as a 3‑tier architecture on AWS. It describes both the web application and the cloud setup.

- Frontend: Amazon S3 (static hosting) served via CloudFront
- Backend: Amazon EC2 instances behind an Application Load Balancer (ALB)
- Database: Amazon Aurora (PostgreSQL compatible) via Amazon RDS
- Observability: Amazon CloudWatch across all tiers (as of 2025‑11‑09)

## CloudWatch coverage

Integrate CloudWatch in all tiers for a unified operational view:

- Frontend (S3 + CloudFront): S3 request metrics (requests, errors, latency). Enable per‑bucket Request Metrics for 1‑minute granularity. CloudFront also exposes edge metrics (requests, 4xx/5xx, cache hit ratio, latency).
- Backend (EC2 + ALB): Native EC2 metrics (CPU, network, disk, status checks). ALB target health and latency.
- Database (Aurora on RDS): CPUUtilization, FreeableMemory, DatabaseConnections, Read/Write IOPS, deadlocks, and more.

## Step‑by‑step deployment guide

The guide is organized in three phases: infrastructure, application deployment, and monitoring.

### Phase 1: Provision infrastructure

1. Create VPC and subnets
   - Create a VPC spanning at least two Availability Zones (high availability).
   - Create public subnets (for ALB and NAT Gateway) and private subnets (for EC2 backend and Aurora DB).
   - Place the Aurora cluster in private subnets only (no public access).

2. Set up S3 for the frontend
   - Create an S3 bucket (for example, `career-portal-frontend`) with static website hosting or to be used as a CloudFront origin.
   - Upload the built frontend assets to the bucket.

3. Configure CloudFront (recommended)
   - Create a CloudFront distribution with the S3 bucket as origin.
   - Issue a certificate in AWS Certificate Manager (ACM) and attach it to the distribution for HTTPS.
   - Map your custom domain (Route 53) to the CloudFront distribution.

4. Set up the backend on EC2
   - Launch EC2 instances inside private subnets (recommended). If instances need outbound internet, add a NAT Gateway in a public subnet.
   - Install and run the backend (Node.js/Express) on the instances.
   - Create an Application Load Balancer in public subnets and target the EC2 instances via a target group.
   - Configure an Auto Scaling Group (ASG) for elasticity.
   - Security groups:
     - ALB allows inbound 80/443 from the internet.
     - ALB can reach EC2 target group on the app port (for example, 3000).
     - EC2 instances can reach the DB on port 5432.
     - No public access to the DB.

5. Provision Aurora PostgreSQL
   - In Amazon RDS, create an Aurora PostgreSQL cluster across at least two AZs (writer + reader if needed).
   - Place it in private subnets and use a security group that allows inbound 5432 from the backend EC2 security group.
   - Capture the cluster endpoint for application configuration.

6. Networking and DNS
   - If backend instances require outbound internet (package updates, external APIs), provision a NAT Gateway.
   - Use Route 53 to map the frontend domain to CloudFront and the API domain (for example, `api.example.com`) to the ALB.

### Phase 2: Deploy the application

1. Frontend deployment
   - Build the frontend (Vite) to produce the `dist/` folder.
   - Upload `dist/` to the S3 bucket.
   - Invalidate CloudFront cache after each release to serve the latest version.

2. Backend deployment
   - Deploy application code to EC2 instances (CI/CD or SSH).
   - Install dependencies and run the Node.js server (PM2 or systemd recommended).
   - Configure environment variables to point to the Aurora cluster endpoint, DB credentials, and JWT secret.
   - Expose the service via the ALB listener (HTTP 80 and/or HTTPS 443 with ACM cert).

3. Database configuration
   - In the backend config, set `POSTGRES_URI` to the Aurora cluster endpoint.
   - Initialize schema and seed data as required.

4. Domains and TLS
   - Issue certificates in ACM for both the frontend and API domains.
   - For the frontend: attach the cert to CloudFront.
   - For the backend: attach the cert to the ALB listener (HTTPS 443).

5. Security and IAM
   - Use IAM roles for EC2 if the application needs to access AWS services.
   - Store secrets securely in AWS Secrets Manager or SSM Parameter Store.
   - Follow least privilege for roles, security groups, and KMS access (if used).

### Phase 3: Monitoring and alerts with CloudWatch

1. Enable default metrics
   - EC2: consider enabling Detailed Monitoring for 1‑minute metrics.
   - RDS/Aurora: out‑of‑the‑box metrics include CPUUtilization, FreeableMemory, DatabaseConnections, and others.
   - S3: enable Request Metrics for 1‑minute per‑bucket metrics; monitor 4xx/5xx via CloudFront as well.

2. Install the CloudWatch Agent on EC2
   - Use the unified CloudWatch Agent to collect system metrics (memory, disk) and ship application logs.

3. Centralize logs
   - Create CloudWatch Log Groups for application logs.
   - Ship backend logs (app and access logs) and relevant system logs (for example, `/var/log/syslog`).
   - For RDS, enable export of engine logs to CloudWatch if needed.

4. Dashboards
   - Build a dashboard covering: EC2 CPU and memory, ALB target response time and 5xxs, DB connections and latency, S3/CloudFront errors, API latency.

5. Alarms and notifications
   - EC2: alarms for CPU > 80% for sustained periods, StatusCheckFailed > 0.
   - Aurora: alarms for low FreeableMemory, high DatabaseConnections/CPU, replication lag if applicable.
   - S3/CloudFront: alarms for elevated 5xx errors, unusual request volume.
   - Notify via Amazon SNS (email/SMS/ChatOps).

6. Optional capabilities
   - CloudWatch Logs Insights for querying application errors and latency.
   - Metric filters and anomaly detection for proactive detection.
   - CloudWatch Synthetics and/or RUM to track frontend performance and user experience.

7. Retention and cost control
   - Set log retention policies (for example, 30 days for high‑resolution logs; archive older data to S3/Glacier if required).
   - Monitor CloudWatch usage and cost for custom metrics and logs.

## Summary and next steps

- Provision VPC, subnets, S3 + CloudFront, EC2 + ALB, and Aurora.
- Deploy frontend to S3 and backend to EC2; connect backend to Aurora.
- Enable CloudWatch across all tiers, install the CloudWatch Agent on EC2, centralize logs, create dashboards, and set alarms.
- Iterate by adding application‑specific custom metrics (API call counts, latency, error rates) and refine dashboards/alerts.

For local setup and code‑level details, see `client/README.md` and `server/README.md`.
