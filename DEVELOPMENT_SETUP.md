# Development Setup Guide

This guide will help you set up the Drakenstein Performance Management System for local development.

## Prerequisites

Before you begin, ensure you have the following installed:

- **Node.js**: Version 20.x LTS or higher
- **npm**: Version 10.x or higher
- **PostgreSQL**: Version 16 or higher
- **Redis**: Version 7.x or higher
- **Docker** (optional): For containerized development
- **Git**: For version control

## Quick Start

### Option 1: Local Development (Without Docker)

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd drakenstein-performance-management
   ```

2. **Install root dependencies**
   ```bash
   npm install
   ```

3. **Set up Backend**
   ```bash
   cd backend
   npm install
   cp .env.example .env
   # Edit .env with your database credentials
   ```

4. **Set up Database**
   ```bash
   # Make sure PostgreSQL is running
   npm run prisma:migrate:dev
   npm run seed
   ```

5. **Set up Frontend**
   ```bash
   cd ../frontend
   npm install
   cp .env.example .env
   # Edit .env if needed
   ```

6. **Start Development Servers**
   
   From the root directory:
   ```bash
   npm run dev
   ```
   
   This will start both backend (port 3001) and frontend (port 3000) concurrently.

   Or start them separately:
   ```bash
   # Terminal 1 - Backend
   npm run dev:backend
   
   # Terminal 2 - Frontend
   npm run dev:frontend
   ```

7. **Access the Application**
   - Frontend: http://localhost:3000
   - Backend API: http://localhost:3001
   - API Documentation: http://localhost:3001/api/docs (when implemented)

### Option 2: Docker Development

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd drakenstein-performance-management
   ```

2. **Create environment file**
   ```bash
   cp .env.example .env
   # Edit .env with your configuration
   ```

3. **Start all services**
   ```bash
   npm run docker:up
   ```

4. **View logs**
   ```bash
   npm run docker:logs
   ```

5. **Stop services**
   ```bash
   npm run docker:down
   ```

## Project Structure

```
drakenstein-performance-management/
├── .github/                    # GitHub Actions workflows
│   └── workflows/
│       └── ci.yml             # CI/CD pipeline
├── backend/                    # NestJS backend
│   ├── src/                   # Source code
│   ├── test/                  # E2E tests
│   ├── prisma/                # Database schema and migrations
│   ├── Dockerfile             # Production Dockerfile
│   ├── Dockerfile.dev         # Development Dockerfile
│   └── package.json
├── frontend/                   # React frontend
│   ├── src/                   # Source code
│   ├── public/                # Static assets
│   ├── Dockerfile             # Production Dockerfile
│   ├── Dockerfile.dev         # Development Dockerfile
│   └── package.json
├── docker-compose.yml         # Docker Compose configuration
├── .prettierrc                # Prettier configuration
├── package.json               # Root package.json (monorepo)
└── README.md                  # Project documentation
```

## Available Scripts

### Root Level

- `npm run dev` - Start both backend and frontend in development mode
- `npm run build` - Build both backend and frontend for production
- `npm run test` - Run tests for both backend and frontend
- `npm run lint` - Lint both backend and frontend
- `npm run format` - Format all code with Prettier
- `npm run docker:up` - Start Docker containers
- `npm run docker:down` - Stop Docker containers
- `npm run docker:logs` - View Docker logs
- `npm run prisma:studio` - Open Prisma Studio
- `npm run prisma:migrate` - Run database migrations

### Backend

- `npm run start:dev` - Start backend in development mode with hot reload
- `npm run build` - Build backend for production
- `npm test` - Run unit tests
- `npm run test:e2e` - Run E2E tests
- `npm run test:cov` - Generate test coverage report
- `npm run lint` - Lint backend code
- `npm run format` - Format backend code

### Frontend

- `npm run dev` - Start frontend development server
- `npm run build` - Build frontend for production
- `npm test` - Run tests
- `npm run test:watch` - Run tests in watch mode
- `npm run test:coverage` - Generate test coverage report
- `npm run lint` - Lint frontend code

## Database Management

### Migrations

```bash
# Create a new migration
cd backend
npm run prisma:migrate:dev

# Apply migrations to production
npm run prisma:migrate:deploy

# Reset database (WARNING: deletes all data)
npx prisma migrate reset
```

### Prisma Studio

```bash
# Open Prisma Studio (database GUI)
npm run prisma:studio
```

### Seed Data

```bash
# Seed the database with initial data
npm run seed
```

## Environment Variables

### Backend (.env)

```env
DATABASE_URL="postgresql://user:password@localhost:5432/drakenstein_pms"
JWT_SECRET="your-secret-key"
JWT_EXPIRES_IN="1h"
PORT=3001
NODE_ENV=development
REDIS_HOST=localhost
REDIS_PORT=6379
```

### Frontend (.env)

```env
VITE_API_BASE_URL=http://localhost:3001/api/v1
VITE_APP_NAME="Drakenstein Performance Management System"
```

## Code Quality

### Linting

The project uses ESLint for code linting:

```bash
# Lint all code
npm run lint

# Lint and fix
npm run lint:backend
npm run lint:frontend
```

### Formatting

The project uses Prettier for code formatting:

```bash
# Format all code
npm run format
```

### Git Hooks

Husky is configured to run pre-commit hooks:

- Linting staged files
- Formatting staged files
- Running type checks

## Testing

### Backend Tests

```bash
cd backend

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run E2E tests
npm run test:e2e

# Generate coverage report
npm run test:cov
```

### Frontend Tests

```bash
cd frontend

# Run all tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with UI
npm run test:ui

# Generate coverage report
npm run test:coverage
```

## Troubleshooting

### Port Already in Use

If you get an error that port 3000 or 3001 is already in use:

```bash
# Find and kill the process using the port
# On macOS/Linux:
lsof -ti:3000 | xargs kill -9
lsof -ti:3001 | xargs kill -9

# On Windows:
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### Database Connection Issues

1. Ensure PostgreSQL is running
2. Check your DATABASE_URL in .env
3. Verify database credentials
4. Try resetting the database: `npx prisma migrate reset`

### Node Modules Issues

If you encounter dependency issues:

```bash
# Clean install
rm -rf node_modules backend/node_modules frontend/node_modules
rm package-lock.json backend/package-lock.json frontend/package-lock.json
npm install
cd backend && npm install
cd ../frontend && npm install
```

### Docker Issues

```bash
# Rebuild containers
npm run docker:build

# Remove all containers and volumes
docker-compose down -v

# Clean Docker system
docker system prune -a
```

## Development Workflow

1. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

2. **Make your changes**
   - Write code
   - Write tests
   - Update documentation

3. **Test your changes**
   ```bash
   npm test
   npm run lint
   ```

4. **Commit your changes**
   ```bash
   git add .
   git commit -m "feat: your feature description"
   ```
   
   Follow [Conventional Commits](https://www.conventionalcommits.org/) format.

5. **Push and create a pull request**
   ```bash
   git push origin feature/your-feature-name
   ```

## Additional Resources

- [NestJS Documentation](https://docs.nestjs.com/)
- [React Documentation](https://react.dev/)
- [Prisma Documentation](https://www.prisma.io/docs/)
- [Material-UI Documentation](https://mui.com/)
- [Redux Toolkit Documentation](https://redux-toolkit.js.org/)

## Support

For issues or questions:
- Create an issue in the repository
- Contact the development team
- Check the project documentation

---

**Happy Coding! 🚀**
