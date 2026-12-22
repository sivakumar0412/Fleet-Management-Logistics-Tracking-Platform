# FleetFlow Production Deployment Guide

This guide details deploying FleetFlow to cloud environments (AWS, Azure, DigitalOcean) using Docker Compose or Kubernetes.

---

## 1. Prerequisites
- Server instance (e.g., AWS EC2 t3.medium or Azure Virtual Machine)
- Docker & Docker Compose installed
- Domain configured with SSL/TLS certificate (Nginx / Let's Encrypt)

---

## 2. Docker Compose Deployment

Clone project repository to target server:
```bash
git clone https://github.com/organization/FleetFlow.git
cd FleetFlow
```

Create production environment configuration file `.env`:
```env
SECRET_KEY=production_ultra_secure_jwt_secret_key_fleetflow_2026
POSTGRES_SERVER=postgres
POSTGRES_USER=fleetflow_prod_user
POSTGRES_PASSWORD=SecureProdPassword987!
POSTGRES_DB=fleetflow_production
USE_SQLITE_FALLBACK=False
REDIS_HOST=redis
CELERY_BROKER_URL=redis://redis:6379/0
CELERY_RESULT_BACKEND=redis://redis:6379/0
```

Deploy stack:
```bash
docker-compose up --build -d
```

Run seed script inside container:
```bash
docker exec -it fleetflow_backend python seed_data.py
```

---

## 3. Azure & AWS Readiness

- **Database**: AWS RDS PostgreSQL or Azure Database for PostgreSQL Flexible Server. Update `POSTGRES_SERVER` host to RDS/Azure endpoint.
- **Cache**: AWS ElastiCache for Redis or Azure Cache for Redis.
- **Frontend SPA**: AWS CloudFront + S3 bucket or Azure Static Web Apps.
- **Backend API**: AWS ECS / Fargate or Azure App Service.
