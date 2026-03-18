# Technical Specifications & Developer Guide
## Drakenstein Municipality Performance Management System

**Version:** 1.0  
**Date:** February 2026  
**Audience:** Development Team, Technical Architects

---

## Table of Contents

1. Development Environment Setup
2. Code Standards & Conventions
3. API Development Guidelines
4. Database Development Guidelines
5. Frontend Development Guidelines
6. Security Implementation Guidelines
7. Testing Requirements
8. Deployment Procedures
9. Troubleshooting Guide

---

## 1. Development Environment Setup

### 1.1 Prerequisites

**Required Software:**
```bash
# Node.js and npm
node --version  # v20.x LTS
npm --version   # v10.x

# PostgreSQL
psql --version  # 16.x

# Redis
redis-cli --version  # 7.x

# Docker
docker --version  # 24.x
docker-compose --version  # 2.x

# Git
git --version  # 2.x
```

### 1.2 Local Development Setup

**Step 1: Clone Repository**
```bash
git clone https://github.com/drakenstein/performance-management.git
cd performance-management
```

**Step 2: Install Dependencies**
```bash
# Backend
cd backend
npm install

# Frontend
cd ../frontend
npm install
```

**Step 3: Environment Configuration**

Create `.env` files:

**Backend `.env`:**
```env
# Database
DATABASE_URL=postgresql://perfmgmt:password@localhost:5432/perfmgmt_dev
DATABASE_POOL_MIN=2
DATABASE_POOL_MAX=10

# Redis
REDIS_URL=redis://localhost:6379
REDIS_TTL=3600

# JWT
JWT_SECRET=your-super-secret-jwt-key-change-in-production
JWT_EXPIRY=1h
REFRESH_TOKEN_EXPIRY=7d

# LDAP
LDAP_URL=ldap://ad.drakenstein.gov.za
LDAP_BIND_DN=CN=service_account,DC=drakenstein,DC=gov,DC=za
LDAP_BIND_PASSWORD=your-ldap-password
LDAP_BASE_DN=DC=drakenstein,DC=gov,DC=za

# Email
SMTP_HOST=smtp.office365.com
SMTP_PORT=587
SMTP_USER=noreply@drakenstein.gov.za
SMTP_PASSWORD=your-email-password
SMTP_FROM=noreply@drakenstein.gov.za

# AWS S3 (for document storage)
AWS_REGION=af-south-1
AWS_ACCESS_KEY_ID=your-access-key
AWS_SECRET_ACCESS_KEY=your-secret-key
AWS_S3_BUCKET=drakenstein-perfmgmt-dev

# Application
NODE_ENV=development
PORT=4000
API_PREFIX=/api/v1
CORS_ORIGIN=http://localhost:3000

# Logging
LOG_LEVEL=debug
```

**Frontend `.env`:**
```env
VITE_API_URL=http://localhost:4000/api/v1
VITE_APP_NAME=Drakenstein Performance Management
VITE_APP_VERSION=1.0.0
```

**Step 4: Database Setup**
```bash
# Create database
createdb perfmgmt_dev

# Run migrations
cd backend
npm run migration:run

# Seed initial data
npm run seed
```

**Step 5: Start Development Servers**
```bash
# Terminal 1: Backend
cd backend
npm run start:dev

# Terminal 2: Frontend
cd frontend
npm run dev

# Terminal 3: Redis (if not running as service)
redis-server

# Terminal 4: PostgreSQL (if not running as service)
postgres -D /usr/local/var/postgres
```

### 1.3 Docker Development Setup

**Using Docker Compose:**
```bash
# Start all services
docker-compose up -d

# View logs
docker-compose logs -f

# Stop all services
docker-compose down

# Rebuild after code changes
docker-compose up -d --build
```


---

## 2. Code Standards & Conventions

### 2.1 General Principles

- **DRY (Don't Repeat Yourself)**: Avoid code duplication
- **SOLID Principles**: Follow object-oriented design principles
- **KISS (Keep It Simple, Stupid)**: Prefer simple solutions
- **YAGNI (You Aren't Gonna Need It)**: Don't add unnecessary features
- **Clean Code**: Write self-documenting, readable code

### 2.2 TypeScript Standards

**Naming Conventions:**
```typescript
// Classes: PascalCase
class UserService {}
class SDBIPController {}

// Interfaces: PascalCase with 'I' prefix (optional)
interface IUser {}
interface CreateSDBIPDto {}

// Functions/Methods: camelCase
function calculatePerformance() {}
async getUserById(id: string) {}

// Variables: camelCase
const userName = 'John';
let performanceScore = 95;

// Constants: UPPER_SNAKE_CASE
const MAX_LOGIN_ATTEMPTS = 5;
const DEFAULT_PAGE_SIZE = 20;

// Enums: PascalCase
enum UserRole {
  Admin = 'admin',
  Manager = 'manager',
  Employee = 'employee'
}

// Type aliases: PascalCase
type UserId = string;
type PerformanceStatus = 'on-track' | 'at-risk' | 'off-track';
```

**File Naming:**
```
// Controllers: kebab-case.controller.ts
sdbip.controller.ts
performance-plan.controller.ts

// Services: kebab-case.service.ts
user.service.ts
kpi.service.ts

// DTOs: kebab-case.dto.ts
create-sdbip.dto.ts
update-user.dto.ts

// Entities: kebab-case.entity.ts
user.entity.ts
performance-plan.entity.ts

// Tests: same-name.spec.ts
user.service.spec.ts
sdbip.controller.spec.ts
```

### 2.3 Code Formatting

**Use Prettier with these settings:**
```json
{
  "semi": true,
  "trailingComma": "all",
  "singleQuote": true,
  "printWidth": 100,
  "tabWidth": 2,
  "arrowParens": "always"
}
```

**Use ESLint with these rules:**
```json
{
  "extends": [
    "eslint:recommended",
    "plugin:@typescript-eslint/recommended",
    "prettier"
  ],
  "rules": {
    "no-console": "warn",
    "no-unused-vars": "error",
    "@typescript-eslint/explicit-function-return-type": "warn",
    "@typescript-eslint/no-explicit-any": "error"
  }
}
```

### 2.4 Comment Standards

```typescript
/**
 * Calculates the performance percentage based on target and actual values
 * 
 * @param target - The target value for the KPI
 * @param actual - The actual achieved value
 * @returns The performance percentage (0-100+)
 * 
 * @example
 * calculatePerformancePercentage('85%', '90%') // returns 105.88
 */
function calculatePerformancePercentage(target: string, actual: string): number {
  // Parse percentage strings
  const targetValue = parseFloat(target.replace('%', ''));
  const actualValue = parseFloat(actual.replace('%', ''));
  
  // Calculate percentage
  return (actualValue / targetValue) * 100;
}
```

### 2.5 Git Commit Standards

**Commit Message Format:**
```
<type>(<scope>): <subject>

<body>

<footer>
```

**Types:**
- `feat`: New feature
- `fix`: Bug fix
- `docs`: Documentation changes
- `style`: Code style changes (formatting)
- `refactor`: Code refactoring
- `test`: Adding or updating tests
- `chore`: Maintenance tasks

**Examples:**
```bash
feat(opms): add SDBIP approval workflow

Implemented the approval workflow for SDBIP documents including:
- Email notifications to approvers
- Status tracking
- Audit logging

Closes #123

fix(ipms): correct performance score calculation

The weighted score calculation was not considering competency weights correctly.
Fixed the formula to properly calculate final scores.

Fixes #456
```


---

## 3. API Development Guidelines

### 3.1 RESTful API Design

**Resource Naming:**
```
✓ Good:
GET    /api/v1/opms/sdbip
POST   /api/v1/opms/sdbip
GET    /api/v1/opms/sdbip/:id
PUT    /api/v1/opms/sdbip/:id
DELETE /api/v1/opms/sdbip/:id

✗ Bad:
GET    /api/v1/getSDBIP
POST   /api/v1/createSDBIP
GET    /api/v1/sdbip/get/:id
```

**HTTP Methods:**
- `GET`: Retrieve resources (idempotent, cacheable)
- `POST`: Create new resources
- `PUT`: Update entire resource (idempotent)
- `PATCH`: Partial update
- `DELETE`: Remove resource (idempotent)

### 3.2 Request/Response Format

**Standard Success Response:**
```typescript
{
  "success": true,
  "data": {
    // Resource data
  },
  "message": "Operation completed successfully",
  "meta": {
    "timestamp": "2026-02-22T10:30:00Z",
    "version": "1.0"
  }
}
```

**Paginated Response:**
```typescript
{
  "success": true,
  "data": [
    // Array of resources
  ],
  "pagination": {
    "page": 1,
    "pageSize": 20,
    "totalPages": 5,
    "totalItems": 95,
    "hasNext": true,
    "hasPrevious": false
  }
}
```

**Error Response:**
```typescript
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      {
        "field": "financial_year",
        "message": "Financial year format must be YYYY/YYYY",
        "value": "2026"
      }
    ]
  },
  "timestamp": "2026-02-22T10:30:00Z",
  "path": "/api/v1/opms/sdbip"
}
```

### 3.3 NestJS Controller Example

```typescript
import { Controller, Get, Post, Put, Delete, Body, Param, Query, UseGuards } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse, ApiBearerAuth } from '@nestjs/swagger';
import { JwtAuthGuard } from '../auth/guards/jwt-auth.guard';
import { RolesGuard } from '../auth/guards/roles.guard';
import { Roles } from '../auth/decorators/roles.decorator';
import { SDBIPService } from './sdbip.service';
import { CreateSDBIPDto, UpdateSDBIPDto, SDBIPQueryDto } from './dto';
import { SDBIP } from './entities/sdbip.entity';

@ApiTags('OPMS - SDBIP')
@ApiBearerAuth()
@Controller('opms/sdbip')
@UseGuards(JwtAuthGuard, RolesGuard)
export class SDBIPController {
  constructor(private readonly sdbipService: SDBIPService) {}

  @Post()
  @Roles('admin', 'performance_officer')
  @ApiOperation({ summary: 'Create new SDBIP' })
  @ApiResponse({ status: 201, description: 'SDBIP created successfully' })
  @ApiResponse({ status: 400, description: 'Invalid input data' })
  @ApiResponse({ status: 401, description: 'Unauthorized' })
  async create(@Body() createDto: CreateSDBIPDto): Promise<SDBIP> {
    return this.sdbipService.create(createDto);
  }

  @Get()
  @ApiOperation({ summary: 'Get all SDBIPs' })
  @ApiResponse({ status: 200, description: 'SDBIPs retrieved successfully' })
  async findAll(@Query() query: SDBIPQueryDto) {
    return this.sdbipService.findAll(query);
  }

  @Get(':id')
  @ApiOperation({ summary: 'Get SDBIP by ID' })
  @ApiResponse({ status: 200, description: 'SDBIP retrieved successfully' })
  @ApiResponse({ status: 404, description: 'SDBIP not found' })
  async findOne(@Param('id') id: string): Promise<SDBIP> {
    return this.sdbipService.findOne(id);
  }

  @Put(':id')
  @Roles('admin', 'performance_officer')
  @ApiOperation({ summary: 'Update SDBIP' })
  @ApiResponse({ status: 200, description: 'SDBIP updated successfully' })
  @ApiResponse({ status: 404, description: 'SDBIP not found' })
  async update(
    @Param('id') id: string,
    @Body() updateDto: UpdateSDBIPDto,
  ): Promise<SDBIP> {
    return this.sdbipService.update(id, updateDto);
  }

  @Delete(':id')
  @Roles('admin')
  @ApiOperation({ summary: 'Delete SDBIP' })
  @ApiResponse({ status: 204, description: 'SDBIP deleted successfully' })
  @ApiResponse({ status: 404, description: 'SDBIP not found' })
  async remove(@Param('id') id: string): Promise<void> {
    return this.sdbipService.remove(id);
  }
}
```

### 3.4 DTO Validation Example

```typescript
import { IsString, IsUUID, IsEnum, IsOptional, IsBoolean, Matches } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateSDBIPDto {
  @ApiProperty({
    description: 'Financial year in format YYYY/YYYY',
    example: '2026/2027',
  })
  @IsString()
  @Matches(/^\d{4}\/\d{4}$/, {
    message: 'Financial year must be in format YYYY/YYYY',
  })
  financial_year: string;

  @ApiProperty({
    description: 'Department UUID',
    example: '123e4567-e89b-12d3-a456-426614174000',
  })
  @IsUUID()
  department_id: string;

  @ApiProperty({
    description: 'SDBIP status',
    enum: ['draft', 'submitted', 'approved', 'active', 'archived'],
    default: 'draft',
  })
  @IsEnum(['draft', 'submitted', 'approved', 'active', 'archived'])
  @IsOptional()
  status?: string;

  @ApiProperty({
    description: 'Is this a top-level SDBIP?',
    default: false,
  })
  @IsBoolean()
  @IsOptional()
  is_top_level?: boolean;
}
```


---

## 4. Database Development Guidelines

### 4.1 Prisma Schema Example

```prisma
// schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

model User {
  id              String    @id @default(uuid()) @db.Uuid
  employeeNumber  String    @unique @map("employee_number") @db.VarChar(50)
  email           String    @unique @db.VarChar(255)
  firstName       String    @map("first_name") @db.VarChar(100)
  lastName        String    @map("last_name") @db.VarChar(100)
  idNumber        String?   @map("id_number") @db.VarChar(13)
  jobTitle        String?   @map("job_title") @db.VarChar(200)
  departmentId    String?   @map("department_id") @db.Uuid
  managerId       String?   @map("manager_id") @db.Uuid
  isActive        Boolean   @default(true) @map("is_active")
  lastLogin       DateTime? @map("last_login")
  createdAt       DateTime  @default(now()) @map("created_at")
  updatedAt       DateTime  @updatedAt @map("updated_at")
  
  // Relations
  department      Department? @relation("UserDepartment", fields: [departmentId], references: [id])
  manager         User?       @relation("UserManager", fields: [managerId], references: [id])
  subordinates    User[]      @relation("UserManager")
  roles           UserRole[]
  
  @@map("users")
  @@index([email])
  @@index([employeeNumber])
  @@index([departmentId])
}

model SDBIP {
  id             String    @id @default(uuid()) @db.Uuid
  financialYear  String    @map("financial_year") @db.VarChar(9)
  version        Int       @default(1)
  status         String    @db.VarChar(50)
  approvalDate   DateTime? @map("approval_date") @db.Date
  approvedById   String?   @map("approved_by") @db.Uuid
  departmentId   String    @map("department_id") @db.Uuid
  isTopLevel     Boolean   @default(false) @map("is_top_level")
  createdAt      DateTime  @default(now()) @map("created_at")
  updatedAt      DateTime  @updatedAt @map("updated_at")
  createdById    String    @map("created_by") @db.Uuid
  
  // Relations
  department     Department @relation(fields: [departmentId], references: [id])
  approvedBy     User?      @relation("SDBIPApprover", fields: [approvedById], references: [id])
  createdBy      User       @relation("SDBIPCreator", fields: [createdById], references: [id])
  kpis           KPI[]
  
  @@unique([financialYear, departmentId, version])
  @@map("sdbip")
  @@index([financialYear])
  @@index([departmentId])
  @@index([status])
}
```

### 4.2 Database Migrations

**Creating a Migration:**
```bash
# Generate migration from schema changes
npx prisma migrate dev --name add_sdbip_table

# Apply migrations to production
npx prisma migrate deploy

# Reset database (development only)
npx prisma migrate reset
```

**Migration Best Practices:**
- Always test migrations on a copy of production data
- Make migrations reversible when possible
- Use transactions for data migrations
- Document complex migrations
- Never modify existing migrations after deployment

### 4.3 Query Optimization

**Use Indexes:**
```sql
-- Add index for frequently queried columns
CREATE INDEX idx_kpi_performance_period ON kpi_performance(reporting_period);
CREATE INDEX idx_users_department ON users(department_id);

-- Composite index for common query patterns
CREATE INDEX idx_sdbip_year_dept ON sdbip(financial_year, department_id);
```

**Use Query Optimization:**
```typescript
// ✓ Good: Select only needed fields
const users = await prisma.user.findMany({
  select: {
    id: true,
    firstName: true,
    lastName: true,
    email: true,
  },
});

// ✗ Bad: Select all fields when not needed
const users = await prisma.user.findMany();

// ✓ Good: Use pagination
const users = await prisma.user.findMany({
  skip: (page - 1) * pageSize,
  take: pageSize,
});

// ✓ Good: Use includes wisely
const sdbip = await prisma.sDBIP.findUnique({
  where: { id },
  include: {
    kpis: {
      where: { isActive: true },
      select: {
        id: true,
        code: true,
        description: true,
      },
    },
  },
});
```

### 4.4 Transaction Handling

```typescript
// Use transactions for multiple related operations
async createPerformancePlan(data: CreatePerformancePlanDto) {
  return await this.prisma.$transaction(async (tx) => {
    // Create performance plan
    const plan = await tx.performancePlan.create({
      data: {
        employeeId: data.employeeId,
        financialYear: data.financialYear,
        status: 'draft',
      },
    });

    // Create KPIs
    await tx.performancePlanKPI.createMany({
      data: data.kpis.map((kpi) => ({
        performancePlanId: plan.id,
        description: kpi.description,
        target: kpi.target,
        weight: kpi.weight,
      })),
    });

    // Create audit log
    await tx.auditLog.create({
      data: {
        userId: data.userId,
        action: 'create',
        entityType: 'performance_plan',
        entityId: plan.id,
      },
    });

    return plan;
  });
}
```


---

## 5. Frontend Development Guidelines

### 5.1 React Component Structure

**Folder Structure:**
```
src/
├── components/
│   ├── common/           # Reusable components
│   │   ├── Button/
│   │   ├── Input/
│   │   ├── Table/
│   │   └── Modal/
│   ├── opms/            # OPMS-specific components
│   │   ├── SDBIPList/
│   │   ├── KPICard/
│   │   └── PerformanceChart/
│   └── ipms/            # IPMS-specific components
│       ├── PerformancePlanForm/
│       └── EvaluationCard/
├── pages/               # Page components
│   ├── Dashboard/
│   ├── OPMS/
│   └── IPMS/
├── hooks/               # Custom hooks
│   ├── useAuth.ts
│   ├── useSDBIP.ts
│   └── usePerformancePlan.ts
├── services/            # API services
│   ├── api.ts
│   ├── auth.service.ts
│   └── sdbip.service.ts
├── store/               # Redux store
│   ├── slices/
│   │   ├── authSlice.ts
│   │   └── sdbipSlice.ts
│   └── store.ts
├── types/               # TypeScript types
│   ├── user.types.ts
│   └── sdbip.types.ts
└── utils/               # Utility functions
    ├── formatters.ts
    └── validators.ts
```

### 5.2 Component Example

```typescript
// components/opms/KPICard/KPICard.tsx
import React from 'react';
import { Card, CardContent, Typography, Chip, Box } from '@mui/material';
import { KPI } from '../../../types/kpi.types';
import { formatPercentage, getStatusColor } from '../../../utils/formatters';

interface KPICardProps {
  kpi: KPI;
  onClick?: (kpi: KPI) => void;
}

export const KPICard: React.FC<KPICardProps> = ({ kpi, onClick }) => {
  const statusColor = getStatusColor(kpi.status);
  
  return (
    <Card 
      onClick={() => onClick?.(kpi)}
      sx={{ 
        cursor: onClick ? 'pointer' : 'default',
        '&:hover': onClick ? { boxShadow: 3 } : {},
      }}
    >
      <CardContent>
        <Box display="flex" justifyContent="space-between" alignItems="center" mb={2}>
          <Typography variant="h6" component="h3">
            {kpi.code}
          </Typography>
          <Chip 
            label={kpi.status} 
            color={statusColor}
            size="small"
          />
        </Box>
        
        <Typography variant="body2" color="text.secondary" mb={2}>
          {kpi.description}
        </Typography>
        
        <Box display="flex" justifyContent="space-between">
          <Box>
            <Typography variant="caption" color="text.secondary">
              Target
            </Typography>
            <Typography variant="body1" fontWeight="bold">
              {kpi.target}
            </Typography>
          </Box>
          
          <Box>
            <Typography variant="caption" color="text.secondary">
              Actual
            </Typography>
            <Typography variant="body1" fontWeight="bold">
              {kpi.actual || '-'}
            </Typography>
          </Box>
          
          <Box>
            <Typography variant="caption" color="text.secondary">
              Performance
            </Typography>
            <Typography 
              variant="body1" 
              fontWeight="bold"
              color={statusColor}
            >
              {kpi.performancePercentage 
                ? formatPercentage(kpi.performancePercentage)
                : '-'
              }
            </Typography>
          </Box>
        </Box>
      </CardContent>
    </Card>
  );
};
```

### 5.3 Custom Hook Example

```typescript
// hooks/useSDBIP.ts
import { useState, useEffect } from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { sdbipService } from '../services/sdbip.service';
import { setSDBIPs, setLoading, setError } from '../store/slices/sdbipSlice';
import { RootState } from '../store/store';
import { SDBIP, SDBIPQueryParams } from '../types/sdbip.types';

export const useSDBIP = (params?: SDBIPQueryParams) => {
  const dispatch = useDispatch();
  const { sdbips, loading, error } = useSelector((state: RootState) => state.sdbip);
  
  const fetchSDBIPs = async () => {
    try {
      dispatch(setLoading(true));
      const data = await sdbipService.getAll(params);
      dispatch(setSDBIPs(data));
    } catch (err) {
      dispatch(setError(err.message));
    } finally {
      dispatch(setLoading(false));
    }
  };
  
  const createSDBIP = async (data: Partial<SDBIP>) => {
    try {
      dispatch(setLoading(true));
      const newSDBIP = await sdbipService.create(data);
      await fetchSDBIPs(); // Refresh list
      return newSDBIP;
    } catch (err) {
      dispatch(setError(err.message));
      throw err;
    } finally {
      dispatch(setLoading(false));
    }
  };
  
  const updateSDBIP = async (id: string, data: Partial<SDBIP>) => {
    try {
      dispatch(setLoading(true));
      const updated = await sdbipService.update(id, data);
      await fetchSDBIPs(); // Refresh list
      return updated;
    } catch (err) {
      dispatch(setError(err.message));
      throw err;
    } finally {
      dispatch(setLoading(false));
    }
  };
  
  useEffect(() => {
    fetchSDBIPs();
  }, [params]);
  
  return {
    sdbips,
    loading,
    error,
    fetchSDBIPs,
    createSDBIP,
    updateSDBIP,
  };
};
```

### 5.4 API Service Example

```typescript
// services/sdbip.service.ts
import { api } from './api';
import { SDBIP, SDBIPQueryParams, CreateSDBIPDto } from '../types/sdbip.types';

export const sdbipService = {
  async getAll(params?: SDBIPQueryParams): Promise<SDBIP[]> {
    const response = await api.get('/opms/sdbip', { params });
    return response.data.data;
  },
  
  async getById(id: string): Promise<SDBIP> {
    const response = await api.get(`/opms/sdbip/${id}`);
    return response.data.data;
  },
  
  async create(data: CreateSDBIPDto): Promise<SDBIP> {
    const response = await api.post('/opms/sdbip', data);
    return response.data.data;
  },
  
  async update(id: string, data: Partial<SDBIP>): Promise<SDBIP> {
    const response = await api.put(`/opms/sdbip/${id}`, data);
    return response.data.data;
  },
  
  async delete(id: string): Promise<void> {
    await api.delete(`/opms/sdbip/${id}`);
  },
  
  async approve(id: string): Promise<SDBIP> {
    const response = await api.post(`/opms/sdbip/${id}/approve`);
    return response.data.data;
  },
};
```

### 5.5 Form Validation Example

```typescript
// Using React Hook Form with Yup validation
import { useForm } from 'react-hook-form';
import { yupResolver } from '@hookform/resolvers/yup';
import * as yup from 'yup';

const sdbipSchema = yup.object({
  financial_year: yup
    .string()
    .required('Financial year is required')
    .matches(/^\d{4}\/\d{4}$/, 'Format must be YYYY/YYYY'),
  department_id: yup
    .string()
    .required('Department is required')
    .uuid('Invalid department ID'),
  is_top_level: yup
    .boolean()
    .default(false),
});

type SDBIPFormData = yup.InferType<typeof sdbipSchema>;

export const SDBIPForm: React.FC = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SDBIPFormData>({
    resolver: yupResolver(sdbipSchema),
  });
  
  const onSubmit = async (data: SDBIPFormData) => {
    try {
      await sdbipService.create(data);
      // Handle success
    } catch (error) {
      // Handle error
    }
  };
  
  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      {/* Form fields */}
    </form>
  );
};
```


---

## 6. Security Implementation Guidelines

### 6.1 Authentication Implementation

**JWT Strategy:**
```typescript
// auth/strategies/jwt.strategy.ts
import { Injectable, UnauthorizedException } from '@nestjs/common';
import { PassportStrategy } from '@nestjs/passport';
import { ExtractJwt, Strategy } from 'passport-jwt';
import { ConfigService } from '@nestjs/config';
import { UserService } from '../../user/user.service';

@Injectable()
export class JwtStrategy extends PassportStrategy(Strategy) {
  constructor(
    private configService: ConfigService,
    private userService: UserService,
  ) {
    super({
      jwtFromRequest: ExtractJwt.fromAuthHeaderAsBearerToken(),
      ignoreExpiration: false,
      secretOrKey: configService.get('JWT_SECRET'),
    });
  }

  async validate(payload: any) {
    const user = await this.userService.findById(payload.sub);
    
    if (!user || !user.isActive) {
      throw new UnauthorizedException('User not found or inactive');
    }
    
    return {
      userId: payload.sub,
      email: payload.email,
      roles: payload.roles,
    };
  }
}
```

**Role-Based Access Control:**
```typescript
// auth/guards/roles.guard.ts
import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { ROLES_KEY } from '../decorators/roles.decorator';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredRoles = this.reflector.getAllAndOverride<string[]>(ROLES_KEY, [
      context.getHandler(),
      context.getClass(),
    ]);
    
    if (!requiredRoles) {
      return true;
    }
    
    const { user } = context.switchToHttp().getRequest();
    return requiredRoles.some((role) => user.roles?.includes(role));
  }
}

// auth/decorators/roles.decorator.ts
import { SetMetadata } from '@nestjs/common';

export const ROLES_KEY = 'roles';
export const Roles = (...roles: string[]) => SetMetadata(ROLES_KEY, roles);
```

### 6.2 Input Validation & Sanitization

```typescript
// Always validate and sanitize user input
import { IsString, IsEmail, MinLength, MaxLength, Matches } from 'class-validator';
import { Transform } from 'class-transformer';

export class CreateUserDto {
  @IsEmail()
  @Transform(({ value }) => value.toLowerCase().trim())
  email: string;

  @IsString()
  @MinLength(8)
  @MaxLength(100)
  @Matches(/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]/, {
    message: 'Password must contain uppercase, lowercase, number and special character',
  })
  password: string;

  @IsString()
  @Transform(({ value }) => value.trim())
  @MaxLength(100)
  firstName: string;
}
```

### 6.3 SQL Injection Prevention

```typescript
// ✓ Good: Use parameterized queries (Prisma handles this)
const user = await prisma.user.findUnique({
  where: { email: userEmail },
});

// ✓ Good: Use Prisma's query builder
const users = await prisma.user.findMany({
  where: {
    department: {
      name: {
        contains: searchTerm,
      },
    },
  },
});

// ✗ Bad: Never use raw SQL with string concatenation
// const users = await prisma.$queryRaw`SELECT * FROM users WHERE email = '${email}'`;

// ✓ Good: If raw SQL is necessary, use parameterized queries
const users = await prisma.$queryRaw`SELECT * FROM users WHERE email = ${email}`;
```

### 6.4 XSS Prevention

```typescript
// Backend: Sanitize HTML input
import * as sanitizeHtml from 'sanitize-html';

export class CreateCommentDto {
  @IsString()
  @Transform(({ value }) => sanitizeHtml(value, {
    allowedTags: ['b', 'i', 'em', 'strong', 'p', 'br'],
    allowedAttributes: {},
  }))
  content: string;
}

// Frontend: Use React's built-in XSS protection
// ✓ Good: React escapes by default
<div>{userInput}</div>

// ✗ Bad: Never use dangerouslySetInnerHTML with unsanitized input
<div dangerouslySetInnerHTML={{ __html: userInput }} />

// ✓ Good: If HTML is needed, sanitize first
import DOMPurify from 'dompurify';
<div dangerouslySetInnerHTML={{ __html: DOMPurify.sanitize(userInput) }} />
```

### 6.5 CSRF Protection

```typescript
// Enable CSRF protection in NestJS
import { NestFactory } from '@nestjs/core';
import * as csurf from 'csurf';

async function bootstrap() {
  const app = await NestFactory.create(AppModule);
  
  // Enable CSRF protection
  app.use(csurf());
  
  await app.listen(4000);
}
```

### 6.6 Rate Limiting

```typescript
// Implement rate limiting
import { ThrottlerModule } from '@nestjs/throttler';

@Module({
  imports: [
    ThrottlerModule.forRoot({
      ttl: 60,
      limit: 100, // 100 requests per minute
    }),
  ],
})
export class AppModule {}

// Apply to specific routes
import { Throttle } from '@nestjs/throttler';

@Controller('auth')
export class AuthController {
  @Post('login')
  @Throttle(5, 900) // 5 requests per 15 minutes
  async login(@Body() loginDto: LoginDto) {
    // Login logic
  }
}
```

### 6.7 Secure Password Handling

```typescript
import * as bcrypt from 'bcrypt';

export class AuthService {
  private readonly saltRounds = 12;

  async hashPassword(password: string): Promise<string> {
    return bcrypt.hash(password, this.saltRounds);
  }

  async comparePasswords(password: string, hash: string): Promise<boolean> {
    return bcrypt.compare(password, hash);
  }
}
```


---

## 7. Testing Requirements

### 7.1 Unit Testing

**Backend Unit Test Example:**
```typescript
// sdbip.service.spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { SDBIPService } from './sdbip.service';
import { PrismaService } from '../prisma/prisma.service';

describe('SDBIPService', () => {
  let service: SDBIPService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        SDBIPService,
        {
          provide: PrismaService,
          useValue: {
            sDBIP: {
              create: jest.fn(),
              findMany: jest.fn(),
              findUnique: jest.fn(),
              update: jest.fn(),
              delete: jest.fn(),
            },
          },
        },
      ],
    }).compile();

    service = module.get<SDBIPService>(SDBIPService);
    prisma = module.get<PrismaService>(PrismaService);
  });

  describe('create', () => {
    it('should create a new SDBIP', async () => {
      const createDto = {
        financial_year: '2026/2027',
        department_id: 'uuid-123',
        status: 'draft',
      };

      const expectedResult = {
        id: 'uuid-456',
        ...createDto,
        version: 1,
        is_top_level: false,
        created_at: new Date(),
      };

      jest.spyOn(prisma.sDBIP, 'create').mockResolvedValue(expectedResult as any);

      const result = await service.create(createDto);

      expect(result).toEqual(expectedResult);
      expect(prisma.sDBIP.create).toHaveBeenCalledWith({
        data: createDto,
      });
    });

    it('should throw error for invalid financial year format', async () => {
      const createDto = {
        financial_year: '2026',
        department_id: 'uuid-123',
        status: 'draft',
      };

      await expect(service.create(createDto)).rejects.toThrow();
    });
  });

  describe('findAll', () => {
    it('should return array of SDBIPs', async () => {
      const expectedResult = [
        { id: 'uuid-1', financial_year: '2026/2027' },
        { id: 'uuid-2', financial_year: '2026/2027' },
      ];

      jest.spyOn(prisma.sDBIP, 'findMany').mockResolvedValue(expectedResult as any);

      const result = await service.findAll();

      expect(result).toEqual(expectedResult);
      expect(result).toHaveLength(2);
    });
  });
});
```

**Frontend Unit Test Example:**
```typescript
// KPICard.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import { KPICard } from './KPICard';

describe('KPICard', () => {
  const mockKPI = {
    id: '1',
    code: 'KPI-001',
    description: 'Test KPI',
    target: '85%',
    actual: '90%',
    performancePercentage: 105.88,
    status: 'on-track',
  };

  it('should render KPI details correctly', () => {
    render(<KPICard kpi={mockKPI} />);

    expect(screen.getByText('KPI-001')).toBeInTheDocument();
    expect(screen.getByText('Test KPI')).toBeInTheDocument();
    expect(screen.getByText('85%')).toBeInTheDocument();
    expect(screen.getByText('90%')).toBeInTheDocument();
    expect(screen.getByText('105.88%')).toBeInTheDocument();
  });

  it('should call onClick when card is clicked', () => {
    const handleClick = jest.fn();
    render(<KPICard kpi={mockKPI} onClick={handleClick} />);

    fireEvent.click(screen.getByText('KPI-001'));

    expect(handleClick).toHaveBeenCalledWith(mockKPI);
  });

  it('should display "-" for missing actual value', () => {
    const kpiWithoutActual = { ...mockKPI, actual: null };
    render(<KPICard kpi={kpiWithoutActual} />);

    const actualElements = screen.getAllByText('-');
    expect(actualElements.length).toBeGreaterThan(0);
  });
});
```

### 7.2 Integration Testing

```typescript
// sdbip.controller.e2e-spec.ts
import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication } from '@nestjs/common';
import * as request from 'supertest';
import { AppModule } from '../src/app.module';

describe('SDBIP Controller (e2e)', () => {
  let app: INestApplication;
  let authToken: string;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    // Login and get token
    const loginResponse = await request(app.getHttpServer())
      .post('/api/v1/auth/login')
      .send({
        email: 'test@example.com',
        password: 'Test@1234',
      });

    authToken = loginResponse.body.data.access_token;
  });

  afterAll(async () => {
    await app.close();
  });

  describe('/api/v1/opms/sdbip (POST)', () => {
    it('should create a new SDBIP', () => {
      return request(app.getHttpServer())
        .post('/api/v1/opms/sdbip')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          financial_year: '2026/2027',
          department_id: 'uuid-123',
          status: 'draft',
        })
        .expect(201)
        .expect((res) => {
          expect(res.body.success).toBe(true);
          expect(res.body.data.financial_year).toBe('2026/2027');
          expect(res.body.data.id).toBeDefined();
        });
    });

    it('should return 400 for invalid financial year', () => {
      return request(app.getHttpServer())
        .post('/api/v1/opms/sdbip')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          financial_year: '2026',
          department_id: 'uuid-123',
        })
        .expect(400);
    });

    it('should return 401 without auth token', () => {
      return request(app.getHttpServer())
        .post('/api/v1/opms/sdbip')
        .send({
          financial_year: '2026/2027',
          department_id: 'uuid-123',
        })
        .expect(401);
    });
  });
});
```

### 7.3 Test Coverage Requirements

**Minimum Coverage Targets:**
- Overall: 80%
- Statements: 80%
- Branches: 75%
- Functions: 80%
- Lines: 80%

**Run Coverage:**
```bash
# Backend
npm run test:cov

# Frontend
npm run test -- --coverage
```

### 7.4 Performance Testing

```bash
# Using k6 for load testing
k6 run performance-test.js
```

**Performance Test Script:**
```javascript
// performance-test.js
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '2m', target: 100 },  // Ramp up to 100 users
    { duration: '5m', target: 100 },  // Stay at 100 users
    { duration: '2m', target: 500 },  // Ramp up to 500 users
    { duration: '5m', target: 500 },  // Stay at 500 users
    { duration: '2m', target: 0 },    // Ramp down to 0 users
  ],
  thresholds: {
    http_req_duration: ['p(95)<3000'], // 95% of requests must complete below 3s
    http_req_failed: ['rate<0.01'],    // Error rate must be below 1%
  },
};

export default function () {
  const BASE_URL = 'http://localhost:4000/api/v1';
  
  // Login
  const loginRes = http.post(`${BASE_URL}/auth/login`, JSON.stringify({
    email: 'test@example.com',
    password: 'Test@1234',
  }), {
    headers: { 'Content-Type': 'application/json' },
  });
  
  check(loginRes, {
    'login successful': (r) => r.status === 200,
  });
  
  const token = loginRes.json('data.access_token');
  
  // Get SDBIPs
  const sdbipRes = http.get(`${BASE_URL}/opms/sdbip`, {
    headers: { 'Authorization': `Bearer ${token}` },
  });
  
  check(sdbipRes, {
    'get SDBIPs successful': (r) => r.status === 200,
    'response time OK': (r) => r.timings.duration < 3000,
  });
  
  sleep(1);
}
```


---

## 8. Deployment Procedures

### 8.1 Build Process

**Backend Build:**
```bash
# Install dependencies
npm ci

# Run linter
npm run lint

# Run tests
npm run test

# Build TypeScript
npm run build

# Output: dist/ folder
```

**Frontend Build:**
```bash
# Install dependencies
npm ci

# Run linter
npm run lint

# Run tests
npm run test

# Build for production
npm run build

# Output: dist/ folder
```

### 8.2 Docker Build

**Backend Dockerfile:**
```dockerfile
# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM node:20-alpine

WORKDIR /app

COPY package*.json ./
RUN npm ci --only=production

COPY --from=builder /app/dist ./dist
COPY --from=builder /app/prisma ./prisma

RUN npx prisma generate

EXPOSE 4000

CMD ["node", "dist/main.js"]
```

**Frontend Dockerfile:**
```dockerfile
# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
RUN npm run build

# Production stage
FROM nginx:alpine

COPY --from=builder /app/dist /usr/share/nginx/html
COPY nginx.conf /etc/nginx/conf.d/default.conf

EXPOSE 80

CMD ["nginx", "-g", "daemon off;"]
```

### 8.3 CI/CD Pipeline (GitHub Actions)

```yaml
# .github/workflows/deploy.yml
name: Deploy to Production

on:
  push:
    branches: [main]

jobs:
  test:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run linter
        run: npm run lint
      
      - name: Run tests
        run: npm run test:cov
      
      - name: Check coverage
        run: |
          COVERAGE=$(cat coverage/coverage-summary.json | jq '.total.lines.pct')
          if (( $(echo "$COVERAGE < 80" | bc -l) )); then
            echo "Coverage is below 80%"
            exit 1
          fi

  build:
    needs: test
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Configure AWS credentials
        uses: aws-actions/configure-aws-credentials@v2
        with:
          aws-access-key-id: ${{ secrets.AWS_ACCESS_KEY_ID }}
          aws-secret-access-key: ${{ secrets.AWS_SECRET_ACCESS_KEY }}
          aws-region: af-south-1
      
      - name: Login to Amazon ECR
        id: login-ecr
        uses: aws-actions/amazon-ecr-login@v1
      
      - name: Build and push Docker image
        env:
          ECR_REGISTRY: ${{ steps.login-ecr.outputs.registry }}
          ECR_REPOSITORY: drakenstein-perfmgmt
          IMAGE_TAG: ${{ github.sha }}
        run: |
          docker build -t $ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG .
          docker push $ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG
          docker tag $ECR_REGISTRY/$ECR_REPOSITORY:$IMAGE_TAG $ECR_REGISTRY/$ECR_REPOSITORY:latest
          docker push $ECR_REGISTRY/$ECR_REPOSITORY:latest

  deploy:
    needs: build
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v3
      
      - name: Deploy to ECS
        run: |
          aws ecs update-service \
            --cluster drakenstein-perfmgmt-cluster \
            --service drakenstein-perfmgmt-service \
            --force-new-deployment
```

### 8.4 Database Migration in Production

```bash
# Run migrations
npm run migration:deploy

# Rollback if needed
npm run migration:rollback

# Check migration status
npm run migration:status
```

### 8.5 Environment Variables Management

**Production Environment Variables:**
```bash
# Use AWS Secrets Manager or similar
aws secretsmanager create-secret \
  --name drakenstein-perfmgmt/prod \
  --secret-string file://secrets.json

# Retrieve secrets in application
import { SecretsManager } from 'aws-sdk';

const secretsManager = new SecretsManager({ region: 'af-south-1' });
const secret = await secretsManager.getSecretValue({
  SecretId: 'drakenstein-perfmgmt/prod'
}).promise();

const config = JSON.parse(secret.SecretString);
```

### 8.6 Health Checks

```typescript
// health.controller.ts
import { Controller, Get } from '@nestjs/common';
import { HealthCheck, HealthCheckService, PrismaHealthIndicator } from '@nestjs/terminus';

@Controller('health')
export class HealthController {
  constructor(
    private health: HealthCheckService,
    private db: PrismaHealthIndicator,
  ) {}

  @Get()
  @HealthCheck()
  check() {
    return this.health.check([
      () => this.db.pingCheck('database'),
    ]);
  }
}
```

### 8.7 Rollback Procedure

```bash
# Identify previous stable version
aws ecr describe-images \
  --repository-name drakenstein-perfmgmt \
  --query 'sort_by(imageDetails,& imagePushedAt)[-2].imageTags[0]'

# Update ECS service to previous version
aws ecs update-service \
  --cluster drakenstein-perfmgmt-cluster \
  --service drakenstein-perfmgmt-service \
  --task-definition drakenstein-perfmgmt:PREVIOUS_VERSION

# Rollback database migrations if needed
npm run migration:rollback
```

---

## 9. Troubleshooting Guide

### 9.1 Common Issues

**Issue: Database connection fails**
```bash
# Check database is running
pg_isready -h localhost -p 5432

# Check connection string
echo $DATABASE_URL

# Test connection
psql $DATABASE_URL

# Solution: Verify credentials and network access
```

**Issue: Redis connection fails**
```bash
# Check Redis is running
redis-cli ping

# Should return: PONG

# Check Redis URL
echo $REDIS_URL

# Solution: Start Redis or update connection string
redis-server
```

**Issue: JWT token expired**
```typescript
// Frontend: Implement token refresh
const refreshToken = async () => {
  try {
    const response = await api.post('/auth/refresh-token', {
      refresh_token: localStorage.getItem('refresh_token'),
    });
    
    localStorage.setItem('access_token', response.data.access_token);
    return response.data.access_token;
  } catch (error) {
    // Redirect to login
    window.location.href = '/login';
  }
};

// Add interceptor to retry failed requests
api.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status === 401) {
      const newToken = await refreshToken();
      error.config.headers.Authorization = `Bearer ${newToken}`;
      return api.request(error.config);
    }
    return Promise.reject(error);
  }
);
```

### 9.2 Performance Issues

**Slow Database Queries:**
```sql
-- Enable query logging
ALTER DATABASE perfmgmt SET log_statement = 'all';
ALTER DATABASE perfmgmt SET log_duration = on;

-- Find slow queries
SELECT query, mean_exec_time, calls
FROM pg_stat_statements
ORDER BY mean_exec_time DESC
LIMIT 10;

-- Add missing indexes
CREATE INDEX idx_missing ON table_name(column_name);

-- Analyze query plan
EXPLAIN ANALYZE SELECT * FROM users WHERE email = 'test@example.com';
```

**High Memory Usage:**
```bash
# Check Node.js memory usage
node --max-old-space-size=4096 dist/main.js

# Monitor memory
pm2 monit

# Identify memory leaks
node --inspect dist/main.js
# Open chrome://inspect in Chrome
```

### 9.3 Debugging Tools

**Backend Debugging:**
```json
// .vscode/launch.json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "node",
      "request": "launch",
      "name": "Debug NestJS",
      "runtimeArgs": [
        "-r",
        "ts-node/register",
        "-r",
        "tsconfig-paths/register"
      ],
      "args": ["${workspaceFolder}/src/main.ts"],
      "env": {
        "NODE_ENV": "development"
      },
      "sourceMaps": true,
      "cwd": "${workspaceFolder}",
      "protocol": "inspector"
    }
  ]
}
```

**Frontend Debugging:**
```json
// .vscode/launch.json
{
  "version": "0.2.0",
  "configurations": [
    {
      "type": "chrome",
      "request": "launch",
      "name": "Debug React",
      "url": "http://localhost:3000",
      "webRoot": "${workspaceFolder}/src",
      "sourceMapPathOverrides": {
        "webpack:///src/*": "${webRoot}/*"
      }
    }
  ]
}
```

---

## 10. Additional Resources

### 10.1 Documentation Links

- **NestJS**: https://docs.nestjs.com
- **React**: https://react.dev
- **Prisma**: https://www.prisma.io/docs
- **Material-UI**: https://mui.com
- **PostgreSQL**: https://www.postgresql.org/docs
- **Redis**: https://redis.io/documentation
- **Docker**: https://docs.docker.com
- **AWS**: https://docs.aws.amazon.com

### 10.2 Team Communication

- **Slack Channel**: #perfmgmt-dev
- **Daily Standup**: 9:00 AM (15 minutes)
- **Sprint Planning**: Every 2 weeks (Monday)
- **Code Review**: Required for all PRs
- **Documentation**: Update as you code

### 10.3 Support Contacts

- **Technical Lead**: tech-lead@vendor.com
- **DevOps**: devops@vendor.com
- **Security**: security@vendor.com
- **On-call**: +27 XX XXX XXXX

---

**End of Technical Specifications & Developer Guide**
