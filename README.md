# Banking Application

A comprehensive, production-ready banking application built with Java Spring Boot backend and React frontend.

## 🏦 Features

### Core Banking Features
- **User Authentication & Authorization**: Secure login, registration, and role-based access control
- **Account Management**: Create and manage multiple account types (Checking, Savings, Business)
- **Transaction Processing**: Transfer funds, view transaction history, and account statements
- **Dashboard**: Overview of accounts, recent transactions, and financial insights
- **Security**: JWT authentication, bcrypt password encoding, input validation

### Technical Features
- **Backend**: Java Spring Boot with REST APIs
- **Frontend**: React with modern UI components and state management
- **Database**: PostgreSQL for production, H2 for development
- **Security**: Spring Security, JWT tokens, comprehensive error handling
- **Deployment**: Docker containerization with docker-compose

## 🛠 Technology Stack

### Backend
- **Framework**: Spring Boot 3.1.5
- **Language**: Java 17
- **Security**: Spring Security with JWT
- **Database**: PostgreSQL / H2
- **Build Tool**: Maven
- **Documentation**: OpenAPI/Swagger

### Frontend
- **Framework**: React 18
- **Language**: JavaScript (ES6+)
- **State Management**: Context API
- **Styling**: Styled Components
- **HTTP Client**: Axios
- **Routing**: React Router v6
- **Notifications**: React Toastify

### Infrastructure
- **Containerization**: Docker
- **Orchestration**: Docker Compose
- **Reverse Proxy**: Nginx
- **Database**: PostgreSQL 15

## 📁 Project Structure

```
banking-application/
├── backend/                 # Spring Boot Backend
│   ├── src/main/java/com/banking/
│   │   ├── entity/         # JPA Entities
│   │   ├── repository/     # Spring Data Repositories
│   │   ├── service/        # Business Logic
│   │   ├── controller/     # REST Controllers
│   │   ├── security/       # JWT Security
│   │   ├── config/         # Configuration
│   │   ├── dto/            # Data Transfer Objects
│   │   ├── mapper/         # Entity Mappers
│   │   └── exception/      # Exception Handling
│   ├── src/main/resources/
│   │   ├── application.properties
│   │   ├── application-dev.properties
│   │   └── application-prod.properties
│   ├── Dockerfile
│   └── pom.xml
├── frontend/               # React Frontend
│   ├── src/
│   │   ├── components/     # Reusable Components
│   │   ├── pages/          # Page Components
│   │   ├── services/       # API Services
│   │   ├── context/        # React Context
│   │   ├── styles/         # Styling
│   │   └── utils/          # Utility Functions
│   ├── public/
│   ├── Dockerfile
│   ├── nginx.conf
│   └── package.json
├── docker-compose.yml
├── database-schema.sql
├── requirements.md
└── README.md
```

## 🚀 Getting Started

### Prerequisites
- Java 17 or higher
- Node.js 18 or higher
- Maven 3.6+
- PostgreSQL 12+ (for production)
- Docker & Docker Compose (optional)

### Local Development Setup

#### 1. Clone the Repository
```bash
git clone https://github.com/Vishal-Palve/banking-application.git
cd banking-application
```

#### 2. Backend Setup
```bash
cd backend
mvn clean install
mvn spring-boot:run -Dspring.profiles.active=dev
```

#### 3. Frontend Setup
```bash
cd frontend
npm install
npm start
```

#### 4. Database Setup
For development, H2 in-memory database is used automatically.
For production, create a PostgreSQL database:
```sql
CREATE DATABASE banking_db;
CREATE USER postgres WITH PASSWORD 'postgres';
GRANT ALL PRIVILEGES ON DATABASE banking_db TO postgres;
```

### Docker Deployment

#### 1. Build and Run with Docker Compose
```bash
docker-compose up -d
```

#### 2. Access the Application
- Frontend: http://localhost
- Backend API: http://localhost:8080
- Database: localhost:5432

#### 3. Stop the Services
```bash
docker-compose down
```

## 🔐 Authentication

The application uses JWT (JSON Web Tokens) for authentication:

1. Users register with username, email, and password
2. Passwords are encrypted using BCrypt
3. Successful login returns a JWT token
4. Token is stored in localStorage and sent with each API request
5. Backend validates token for protected routes

### Default Admin User
For testing purposes, you can create an admin user:
```sql
INSERT INTO users (username, email, password, first_name, last_name, role, is_active)
VALUES ('admin', 'admin@bank.com', '$2a$10$N.zmdr9k7uOCQb376NoUnuTJ8iAt6Z5EHsM8lE9lBOsl7iOEcalwu', 'Admin', 'User', 'ADMIN', true);
```
Default password: `admin123`

## 📊 API Endpoints

### Authentication
- `POST /api/auth/signup` - User registration
- `POST /api/auth/signin` - User login

### Users
- `GET /api/users` - Get all users (Admin only)
- `GET /api/users/{id}` - Get user by ID
- `PUT /api/users/{id}` - Update user
- `DELETE /api/users/{id}` - Delete user (Admin only)

### Accounts
- `GET /api/accounts` - Get all accounts (Admin only)
- `GET /api/accounts/user/{userId}` - Get user's accounts
- `POST /api/accounts` - Create new account
- `GET /api/accounts/{id}` - Get account by ID
- `PUT /api/accounts/{id}` - Update account
- `DELETE /api/accounts/{id}` - Delete account

### Transactions
- `GET /api/transactions` - Get all transactions (Admin only)
- `GET /api/transactions/account/{accountNumber}` - Get account transactions
- `GET /api/transactions/user/{userId}` - Get user transactions
- `POST /api/transactions/transfer` - Transfer funds
- `POST /api/transactions` - Create transaction (Admin only)

## 🧪 Testing

### Backend Testing
```bash
cd backend
mvn test
```

### Frontend Testing
```bash
cd frontend
npm test
```

## 🚀 Production Deployment

### Environment Variables
Create a `.env` file in the root directory:
```env
# Database
DATABASE_URL=jdbc:postgresql://localhost:5432/banking_prod
DATABASE_USERNAME=postgres
DATABASE_PASSWORD=your_secure_password

# JWT
JWT_SECRET=your_very_long_secure_jwt_secret_key
JWT_EXPIRATION=86400000

# Frontend
REACT_APP_API_URL=http://your-api-domain.com/api
```

### Production Build
```bash
# Backend
cd backend
mvn clean package -Dspring.profiles.active=prod

# Frontend
cd frontend
npm run build
```

### Cloud Deployment
The application is ready for deployment to cloud platforms:
- **AWS**: ECS, EKS, or EC2
- **Google Cloud**: GKE or App Engine
- **Azure**: AKS or App Service
- **Heroku**: Container deployment

## 🔒 Security Best Practices

1. **Password Security**: BCrypt encryption with salt rounds
2. **JWT Security**: Secure secret keys and token expiration
3. **Input Validation**: Comprehensive validation on both frontend and backend
4. **CORS Configuration**: Properly configured for production
5. **SQL Injection Prevention**: Using JPA repositories and parameterized queries
6. **XSS Prevention**: Input sanitization and validation
7. **Rate Limiting**: Implement rate limiting for API endpoints
8. **HTTPS**: Always use HTTPS in production

## 📈 Monitoring & Logging

### Backend Logging
- Application logs configured with Logback
- Security events logged
- Database query logging in development
- Structured JSON logs in production

### Health Checks
- Spring Boot Actuator endpoints
- Database connectivity checks
- External service health checks

## 🐛 Troubleshooting

### Common Issues

1. **Port Already in Use**
   - Change ports in application.properties
   - Kill existing processes using the ports

2. **Database Connection Issues**
   - Check PostgreSQL is running
   - Verify credentials in application.properties
   - Check firewall settings

3. **CORS Issues**
   - Verify frontend API URL configuration
   - Check backend CORS configuration

4. **JWT Token Issues**
   - Clear browser localStorage
   - Check token expiration
   - Verify JWT secret configuration

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 📞 Support

For support, please open an issue in the GitHub repository or contact the development team.

## 🔄 Changelog

### Version 1.0.0
- Initial release
- User authentication and authorization
- Account management
- Transaction processing
- Basic dashboard
- Docker containerization
- Production-ready configuration