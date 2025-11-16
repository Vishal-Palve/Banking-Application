# Banking Application Setup Guide

This guide provides detailed instructions for setting up the Banking Application in different environments.

## Table of Contents
1. [Development Setup](#development-setup)
2. [Production Setup](#production-setup)
3. [Docker Setup](#docker-setup)
4. [Database Setup](#database-setup)
5. [Environment Configuration](#environment-configuration)
6. [Testing](#testing)
7. [Deployment](#deployment)

## Development Setup

### Prerequisites
- Java Development Kit (JDK) 17 or higher
- Apache Maven 3.6 or higher
- Node.js 18 or higher
- npm or yarn package manager
- Git
- IDE (IntelliJ IDEA, Eclipse, or VS Code)

### Step 1: Clone the Repository
```bash
git clone https://github.com/Vishal-Palve/banking-application.git
cd banking-application
```

### Step 2: Backend Setup

#### Navigate to Backend Directory
```bash
cd backend
```

#### Install Dependencies
```bash
mvn clean install
```

#### Run in Development Mode
```bash
mvn spring-boot:run -Dspring.profiles.active=dev
```

The backend will start on `http://localhost:8080` with H2 in-memory database.

#### Access H2 Console
- URL: `http://localhost:8080/h2-console`
- JDBC URL: `jdbc:h2:mem:bankingdb`
- Username: `sa`
- Password: (leave empty)

### Step 3: Frontend Setup

#### Navigate to Frontend Directory
```bash
cd ../frontend
```

#### Install Dependencies
```bash
npm install
```

#### Start Development Server
```bash
npm start
```

The frontend will start on `http://localhost:3000`.

#### Development Features
- Hot reloading
- Proxy configuration to backend
- ESLint and Prettier integration
- React Developer Tools support

## Production Setup

### Prerequisites
- PostgreSQL 12 or higher
- Production server (cloud or on-premise)
- SSL certificate (recommended)
- Domain name (recommended)

### Step 1: Database Setup

#### Install PostgreSQL
```bash
# Ubuntu/Debian
sudo apt-get update
sudo apt-get install postgresql postgresql-contrib

# CentOS/RHEL
sudo yum install postgresql-server postgresql-contrib
sudo postgresql-setup initdb
```

#### Create Database and User
```bash
sudo -u postgres psql
```

```sql
CREATE DATABASE banking_prod;
CREATE USER banking_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE banking_prod TO banking_user;
\q
```

#### Configure PostgreSQL
Edit `/etc/postgresql/15/main/postgresql.conf`:
```conf
listen_addresses = 'localhost'
port = 5432
```

Edit `/etc/postgresql/15/main/pg_hba.conf`:
```conf
# IPv4 local connections:
host    all             all             127.0.0.1/32            md5
```

#### Import Database Schema
```bash
psql -U banking_user -d banking_prod -f database-schema.sql
```

### Step 2: Backend Production Build

#### Navigate to Backend Directory
```bash
cd backend
```

#### Update Application Properties
Edit `src/main/resources/application-prod.properties`:
```properties
spring.datasource.url=jdbc:postgresql://localhost:5432/banking_prod
spring.datasource.username=banking_user
spring.datasource.password=your_secure_password

app.jwt.secret=your_very_long_secure_jwt_secret_at_least_32_characters
app.jwt.expiration=86400000
```

#### Build Production JAR
```bash
mvn clean package -Dspring.profiles.active=prod
```

#### Run Backend
```bash
java -jar target/banking-application-1.0.0.jar --spring.profiles.active=prod
```

### Step 3: Frontend Production Build

#### Navigate to Frontend Directory
```bash
cd ../frontend
```

#### Create Production Environment File
Create `.env.production`:
```env
REACT_APP_API_URL=https://your-api-domain.com/api
```

#### Build Production Bundle
```bash
npm run build
```

#### Serve with Nginx
Install Nginx:
```bash
# Ubuntu/Debian
sudo apt-get install nginx

# CentOS/RHEL
sudo yum install nginx
```

Configure Nginx:
```nginx
server {
    listen 80;
    server_name your-domain.com;
    
    location / {
        root /var/www/banking-frontend;
        index index.html;
        try_files $uri $uri/ /index.html;
    }
    
    location /api {
        proxy_pass http://localhost:8080;
        proxy_set_header Host $host;
        proxy_set_header X-Real-IP $remote_addr;
        proxy_set_header X-Forwarded-For $proxy_add_x_forwarded_for;
        proxy_set_header X-Forwarded-Proto $scheme;
    }
}
```

Copy build files:
```bash
sudo cp -r build/* /var/www/banking-frontend/
```

## Docker Setup

### Prerequisites
- Docker Engine 20.10 or higher
- Docker Compose 2.0 or higher

### Step 1: Build and Run with Docker Compose

#### Single Command Deployment
```bash
docker-compose up -d
```

#### Individual Service Deployment
```bash
# Build backend
docker build -t banking-backend ./backend

# Build frontend
docker build -t banking-frontend ./frontend

# Run with docker-compose
docker-compose up -d
```

### Step 2: Verify Deployment
```bash
# Check running containers
docker-compose ps

# View logs
docker-compose logs -f

# Stop services
docker-compose down
```

### Step 3: Production Docker Configuration

#### Create Production Docker Compose
Create `docker-compose.prod.yml`:
```yaml
version: '3.8'

services:
  postgres:
    image: postgres:15-alpine
    container_name: banking-postgres-prod
    environment:
      POSTGRES_DB: banking_prod
      POSTGRES_USER: banking_user
      POSTGRES_PASSWORD: ${POSTGRES_PASSWORD}
    volumes:
      - postgres_prod_data:/var/lib/postgresql/data
    networks:
      - banking-prod-network

  backend:
    build: ./backend
    container_name: banking-backend-prod
    environment:
      SPRING_PROFILES_ACTIVE: prod
      DATABASE_URL: jdbc:postgresql://postgres:5432/banking_prod
      DATABASE_USERNAME: banking_user
      DATABASE_PASSWORD: ${POSTGRES_PASSWORD}
      JWT_SECRET: ${JWT_SECRET}
    ports:
      - "8080:8080"
    depends_on:
      - postgres
    networks:
      - banking-prod-network

  frontend:
    build: ./frontend
    container_name: banking-frontend-prod
    ports:
      - "80:80"
    depends_on:
      - backend
    networks:
      - banking-prod-network

volumes:
  postgres_prod_data:

networks:
  banking-prod-network:
    driver: bridge
```

#### Environment Variables File
Create `.env.prod`:
```env
POSTGRES_PASSWORD=your_secure_postgres_password
JWT_SECRET=your_very_long_secure_jwt_secret_key
```

#### Deploy Production Stack
```bash
docker-compose -f docker-compose.prod.yml --env-file .env.prod up -d
```

## Database Setup

### Development Database (H2)
Automatically configured when running with `dev` profile.

### Production Database (PostgreSQL)

#### Manual Setup
```bash
# Install PostgreSQL
sudo apt-get install postgresql postgresql-contrib

# Start PostgreSQL service
sudo systemctl start postgresql
sudo systemctl enable postgresql

# Access PostgreSQL console
sudo -u postgres psql

# Create database and user
CREATE DATABASE banking_prod;
CREATE USER banking_user WITH PASSWORD 'your_secure_password';
GRANT ALL PRIVILEGES ON DATABASE banking_prod TO banking_user;
\q
```

#### Database Migration
```bash
# Run schema script
psql -U banking_user -d banking_prod -f database-schema.sql

# Verify tables
psql -U banking_user -d banking_prod -c "\dt"
```

#### Database Backup and Restore
```bash
# Backup database
pg_dump -U banking_user banking_prod > banking_backup.sql

# Restore database
psql -U banking_user -d banking_prod < banking_backup.sql
```

## Environment Configuration

### Backend Environment Variables

#### Development (.env.dev)
```properties
# Database
spring.datasource.url=jdbc:h2:mem:bankingdb
spring.datasource.driverClassName=org.h2.Driver
spring.datasource.username=sa
spring.datasource.password=

# JPA
spring.jpa.hibernate.ddl-auto=create-drop
spring.jpa.show-sql=true
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.H2Dialect

# JWT
app.jwt.secret=dev_secret_key_for_jwt_token_generation
app.jwt.expiration=86400000

# Logging
logging.level.com.banking=DEBUG
logging.level.org.springframework.security=DEBUG
```

#### Production (.env.prod)
```properties
# Database
spring.datasource.url=jdbc:postgresql://localhost:5432/banking_prod
spring.datasource.username=banking_user
spring.datasource.password=${POSTGRES_PASSWORD}
spring.datasource.driver-class-name=org.postgresql.Driver

# JPA
spring.jpa.hibernate.ddl-auto=validate
spring.jpa.show-sql=false
spring.jpa.properties.hibernate.dialect=org.hibernate.dialect.PostgreSQLDialect

# JWT
app.jwt.secret=${JWT_SECRET}
app.jwt.expiration=86400000

# Logging
logging.level.com.banking=INFO
logging.level.org.springframework.security=INFO
logging.level.root=WARN
```

### Frontend Environment Variables

#### Development (.env)
```env
REACT_APP_API_URL=http://localhost:8080/api
```

#### Production (.env.prod)
```env
REACT_APP_API_URL=https://your-api-domain.com/api
```

## Testing

### Backend Testing

#### Unit Tests
```bash
cd backend
mvn test
```

#### Integration Tests
```bash
mvn verify
```

#### Test Coverage
```bash
mvn jacoco:report
# Report available at target/site/jacoco/index.html
```

### Frontend Testing

#### Unit Tests
```bash
cd frontend
npm test
```

#### Test Coverage
```bash
npm test -- --coverage
```

#### End-to-End Tests
```bash
# Install Cypress
npm install --save-dev cypress

# Run Cypress tests
npx cypress open
```

## Deployment

### Cloud Deployment Options

#### AWS Deployment
```bash
# Build and push Docker images
aws ecr get-login-password --region us-west-2 | docker login --username AWS --password-stdin 123456789012.dkr.ecr.us-west-2.amazonaws.com

docker tag banking-backend:latest 123456789012.dkr.ecr.us-west-2.amazonaws.com/banking-backend:latest
docker push 123456789012.dkr.ecr.us-west-2.amazonaws.com/banking-backend:latest

docker tag banking-frontend:latest 123456789012.dkr.ecr.us-west-2.amazonaws.com/banking-frontend:latest
docker push 123456789012.dkr.ecr.us-west-2.amazonaws.com/banking-frontend:latest
```

#### Google Cloud Deployment
```bash
# Build and push to Google Container Registry
gcloud auth configure-docker
docker tag banking-backend:latest gcr.io/your-project-id/banking-backend:latest
docker push gcr.io/your-project-id/banking-backend:latest
```

#### Azure Deployment
```bash
# Build and push to Azure Container Registry
az acr login --name yourregistry
docker tag banking-backend:latest yourregistry.azurecr.io/banking-backend:latest
docker push yourregistry.azurecr.io/banking-backend:latest
```

### CI/CD Pipeline

#### GitHub Actions (.github/workflows/deploy.yml)
```yaml
name: Deploy Banking Application

on:
  push:
    branches: [ main ]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    
    - name: Set up JDK 17
      uses: actions/setup-java@v3
      with:
        java-version: '17'
        distribution: 'temurin'
    
    - name: Run backend tests
      run: |
        cd backend
        mvn test
    
    - name: Set up Node.js
      uses: actions/setup-node@v3
      with:
        node-version: '18'
    
    - name: Run frontend tests
      run: |
        cd frontend
        npm ci
        npm test

  deploy:
    needs: test
    runs-on: ubuntu-latest
    steps:
    - uses: actions/checkout@v3
    
    - name: Build and push Docker images
      run: |
        docker-compose -f docker-compose.prod.yml build
        docker-compose -f docker-compose.prod.yml push
    
    - name: Deploy to production
      run: |
        # Add your deployment commands here
        echo "Deploying to production..."
```

## Monitoring and Maintenance

### Health Checks
```bash
# Backend health
curl http://localhost:8080/actuator/health

# Database connectivity
curl http://localhost:8080/actuator/health/db
```

### Log Management
```bash
# View Docker logs
docker-compose logs -f backend
docker-compose logs -f frontend

# View application logs
docker exec -it banking-backend tail -f /app/logs/application.log
```

### Backup Strategy
```bash
# Database backup
docker exec banking-postgres pg_dump -U banking_user banking_prod > backup_$(date +%Y%m%d).sql

# Application data backup
docker exec banking-backend tar -czf /tmp/app_backup_$(date +%Y%m%d).tar.gz /app/data
docker cp banking-backend:/tmp/app_backup_$(date +%Y%m%d).tar.gz ./
```

## Troubleshooting

### Common Issues

1. **Port Conflicts**
   ```bash
   # Check port usage
   netstat -tlnp | grep :8080
   netstat -tlnp | grep :3000
   
   # Kill processes
   kill -9 <PID>
   ```

2. **Database Connection Issues**
   ```bash
   # Check PostgreSQL status
   sudo systemctl status postgresql
   
   # Check connection
   telnet localhost 5432
   
   # Check logs
   sudo tail -f /var/log/postgresql/postgresql-15-main.log
   ```

3. **Memory Issues**
   ```bash
   # Check memory usage
   free -h
   
   # Increase Docker memory limit
   # Edit Docker Desktop settings
   ```

4. **SSL Certificate Issues**
   ```bash
   # Generate self-signed certificate for testing
   openssl req -x509 -newkey rsa:4096 -keyout key.pem -out cert.pem -days 365 -nodes
   ```

### Performance Optimization

1. **Database Optimization**
   - Add indexes on frequently queried columns
   - Configure connection pooling
   - Enable query caching

2. **Frontend Optimization**
   - Enable gzip compression
   - Implement lazy loading
   - Optimize images and assets

3. **Backend Optimization**
   - Enable response caching
   - Implement database connection pooling
   - Use CDN for static assets

## Support

For additional support:
- Check the [Issues](https://github.com/Vishal-Palve/banking-application/issues) page
- Review application logs
- Consult the documentation
- Contact the development team

## Next Steps

After successful setup:
1. Create your first user account
2. Set up initial bank accounts
3. Test transaction functionality
4. Configure monitoring and alerts
5. Set up automated backups
6. Review security configurations