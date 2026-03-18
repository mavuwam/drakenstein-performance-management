# Design Document
## Drakenstein Municipality Performance Management System

**Project:** Web-based Performance Management and Support Services  
**Version:** 1.0  
**Date:** February 2026  
**Spec ID:** d35f1d9d-9039-431a-9949-8f8d4732b657

---

## Overview

The Drakenstein Municipality Performance Management System is a comprehensive web-based platform designed to manage organizational performance (OPMS), individual performance (IPMS), and compliance tracking for a municipality serving 2,500 concurrent users. This design document defines the technical architecture, implementation patterns, API contracts, and database schema required to build a system that complies with South African municipal regulations (MFMA, mSCOA) and POPIA data protection requirements.

### System Objectives

The system enables:
- **Organizational Performance Management (OPMS)**: SDBIP creation, KPI tracking, and statutory reporting (Section 52, 72, 46)
- **Individual Performance Management (IPMS)**: Performance planning, evaluation, moderation, and personal development plans
- **Compliance Management**: Regulatory requirement tracking and evidence management
- **Integrated Reporting**: Real-time dashboards, analytics, and automated report generation

### Design Principles

- **Cloud-Native Architecture**: Built for scalability and high availability on AWS/Azure
- **Microservices Pattern**: Loosely coupled services with clear boundaries
- **API-First Design**: RESTful APIs for all integrations and frontend communication
- **Security-First**: POPIA compliant with enterprise-grade security controls
- **Performance-Optimized**: Sub-3-second response times with caching and optimization
- **Audit-Ready**: Complete audit trails for all transactions and data changes

---

## Architecture

### High-Level Architecture

The system follows a layered microservices architecture:

```
┌─────────────────────────────────────────────────────────────┐
│                     Presentation Layer                       │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │   Web    │  │  Mobile  │  │  Admin   │  │ Reports  │   │
│  │   App    │  │   Web    │  │ Console  │  │Dashboard │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                     API Gateway Layer                        │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Authentication │ Rate Limiting │ Load Balancing     │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   Application Services Layer                 │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │   OPMS   │  │   IPMS   │  │Compliance│  │ Workflow │   │
│  │ Service  │  │ Service  │  │ Service  │  │  Engine  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │Reporting │  │Notification│ │  Audit   │  │Analytics │   │
│  │ Service  │  │  Service  │  │ Service  │  │ Service  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      Data Access Layer                       │
│  ┌──────────────────────────────────────────────────────┐  │
│  │  Prisma ORM │ Redis Cache │ Connection Pool          │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      Data Storage Layer                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐                  │
│  │PostgreSQL│  │  Redis   │  │ AWS S3/  │                  │
│  │    16    │  │  Cache   │  │Azure Blob│                  │
│  └──────────┘  └──────────┘  └──────────┘                  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   External Integrations                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │Financial │  │   LDAP/  │  │  Email   │  │   SMS    │   │
│  │ (mSCOA)  │  │    AD    │  │ Gateway  │  │ Gateway  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
```

### Service Architecture

The system is composed of the following microservices:

**Core Services:**
1. **Authentication Service**: User authentication, authorization, JWT token management, LDAP/AD integration
2. **OPMS Service**: SDBIP management, KPI tracking, performance reporting, statutory reports
3. **IPMS Service**: Performance plans, evaluations, moderation, personal development plans
4. **Compliance Service**: Compliance requirement tracking, evidence management, compliance reporting
5. **Workflow Service**: Business process automation, task management, approval workflows
6. **Reporting Service**: Report generation, data visualization, scheduled reports
7. **Notification Service**: Email, SMS, and in-app notifications with template management
8. **Audit Service**: Comprehensive audit logging, compliance tracking, audit reports
9. **Integration Service**: External system integrations (mSCOA, LDAP, email, SMS)

**Service Communication:**
- **Synchronous**: REST APIs over HTTPS for request-response patterns
- **Asynchronous**: Message queue (Redis Pub/Sub or RabbitMQ) for event-driven workflows
- **Real-time**: WebSocket connections for live dashboard updates

### Technology Stack

**Frontend:**
- Framework: React 18 with TypeScript 5
- State Management: Redux Toolkit 2.x
- UI Library: Material-UI 5.x
- Build Tool: Vite 5.x
- HTTP Client: Axios 1.x
- Forms: React Hook Form 7.x
- Charts: Chart.js / D3.js
- Testing: Jest + React Testing Library

**Backend:**
- Runtime: Node.js 20 LTS
- Framework: NestJS 10.x with TypeScript 5
- ORM: Prisma 5.x
- Validation: class-validator + class-transformer
- Authentication: Passport.js + JWT
- API Documentation: Swagger/OpenAPI 3.0
- Testing: Jest + Supertest

**Database & Storage:**
- Primary Database: PostgreSQL 16
- Cache: Redis 7.x
- File Storage: AWS S3 / Azure Blob Storage
- Backup: Automated daily backups with 7-year retention

**Infrastructure:**
- Cloud Platform: AWS / Azure
- Containers: Docker
- Orchestration: Kubernetes
- CI/CD: GitHub Actions / GitLab CI
- Monitoring: Prometheus + Grafana
- Logging: ELK Stack (Elasticsearch, Logstash, Kibana)
- Load Balancer: Nginx / AWS ALB
- CDN: CloudFront / Azure CDN

---

## Components and Interfaces

### Backend Module Structure

The NestJS backend follows a modular architecture with clear separation of concerns:

```
backend/
├── src/
│   ├── auth/                    # Authentication module
│   │   ├── auth.controller.ts
│   │   ├── auth.service.ts
│   │   ├── strategies/
│   │   │   ├── jwt.strategy.ts
│   │   │   └── ldap.strategy.ts
│   │   └── guards/
│   │       ├── jwt-auth.guard.ts
│   │       └── roles.guard.ts
│   ├── opms/                    # OPMS module
│   │   ├── sdbip/
│   │   │   ├── sdbip.controller.ts
│   │   │   ├── sdbip.service.ts
│   │   │   └── dto/
│   │   ├── kpi/
│   │   │   ├── kpi.controller.ts
│   │   │   ├── kpi.service.ts
│   │   │   └── dto/
│   │   └── performance/
│   │       ├── performance.controller.ts
│   │       ├── performance.service.ts
│   │       └── dto/
│   ├── ipms/                    # IPMS module
│   │   ├── plans/
│   │   │   ├── plans.controller.ts
│   │   │   ├── plans.service.ts
│   │   │   └── dto/
│   │   ├── evaluations/
│   │   │   ├── evaluations.controller.ts
│   │   │   ├── evaluations.service.ts
│   │   │   └── dto/
│   │   └── moderation/
│   │       ├── moderation.controller.ts
│   │       ├── moderation.service.ts
│   │       └── dto/
│   ├── compliance/              # Compliance module
│   │   ├── compliance.controller.ts
│   │   ├── compliance.service.ts
│   │   └── dto/
│   ├── reporting/               # Reporting module
│   │   ├── reporting.controller.ts
│   │   ├── reporting.service.ts
│   │   └── templates/
│   ├── notifications/           # Notification module
│   │   ├── notifications.service.ts
│   │   ├── email.service.ts
│   │   └── sms.service.ts
│   ├── audit/                   # Audit module
│   │   ├── audit.service.ts
│   │   └── interceptors/
│   │       └── audit.interceptor.ts
│   ├── common/                  # Shared utilities
│   │   ├── decorators/
│   │   ├── filters/
│   │   ├── interceptors/
│   │   ├── pipes/
│   │   └── utils/
│   └── prisma/                  # Prisma service
│       ├── prisma.service.ts
│       └── schema.prisma
```

### Frontend Component Structure

The React frontend follows a feature-based structure:

```
frontend/
├── src/
│   ├── features/
│   │   ├── auth/
│   │   │   ├── components/
│   │   │   │   ├── LoginForm.tsx
│   │   │   │   └── PasswordReset.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useAuth.ts
│   │   │   └── authSlice.ts
│   │   ├── opms/
│   │   │   ├── components/
│   │   │   │   ├── SDBIPList.tsx
│   │   │   │   ├── SDBIPForm.tsx
│   │   │   │   ├── KPICard.tsx
│   │   │   │   └── PerformanceReport.tsx
│   │   │   ├── hooks/
│   │   │   │   ├── useSDBIP.ts
│   │   │   │   └── useKPI.ts
│   │   │   └── opmsSlice.ts
│   │   ├── ipms/
│   │   │   ├── components/
│   │   │   │   ├── PerformancePlan.tsx
│   │   │   │   ├── EvaluationForm.tsx
│   │   │   │   └── ModerationPanel.tsx
│   │   │   ├── hooks/
│   │   │   │   └── useEvaluation.ts
│   │   │   └── ipmsSlice.ts
│   │   ├── compliance/
│   │   │   ├── components/
│   │   │   │   └── ComplianceTracker.tsx
│   │   │   └── complianceSlice.ts
│   │   ├── reporting/
│   │   │   ├── components/
│   │   │   │   ├── ReportBuilder.tsx
│   │   │   │   └── Dashboard.tsx
│   │   │   └── reportingSlice.ts
│   │   └── dashboard/
│   │       └── components/
│   │           └── MainDashboard.tsx
│   ├── components/              # Shared components
│   │   ├── layout/
│   │   │   ├── Header.tsx
│   │   │   ├── Sidebar.tsx
│   │   │   └── Footer.tsx
│   │   ├── common/
│   │   │   ├── Button.tsx
│   │   │   ├── DataTable.tsx
│   │   │   ├── Modal.tsx
│   │   │   └── FileUpload.tsx
│   │   └── charts/
│   │       ├── LineChart.tsx
│   │       └── BarChart.tsx
│   ├── hooks/                   # Shared hooks
│   │   ├── useApi.ts
│   │   └── useNotification.ts
│   ├── services/                # API services
│   │   ├── api.ts
│   │   ├── authService.ts
│   │   ├── opmsService.ts
│   │   └── ipmsService.ts
│   ├── store/                   # Redux store
│   │   └── store.ts
│   ├── routes/                  # Routing
│   │   └── AppRoutes.tsx
│   └── utils/                   # Utilities
│       ├── validation.ts
│       └── formatters.ts
```

### API Interface Contracts

All API endpoints follow RESTful conventions with consistent request/response patterns:

**Standard Response Format:**
```typescript
interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: {
    code: string;
    message: string;
    details?: any[];
  };
  metadata?: {
    page?: number;
    pageSize?: number;
    totalCount?: number;
    totalPages?: number;
  };
}
```

**Authentication Endpoints:**
```typescript
POST   /api/v1/auth/login
  Request: { email: string; password: string; mfaCode?: string }
  Response: { access_token: string; refresh_token: string; user: User }

POST   /api/v1/auth/refresh
  Request: { refresh_token: string }
  Response: { access_token: string }

POST   /api/v1/auth/logout
  Request: { refresh_token: string }
  Response: { success: true }
```

**OPMS Endpoints:**
```typescript
// SDBIP Management
GET    /api/v1/opms/sdbip?financialYear=2026/2027&departmentId=uuid
POST   /api/v1/opms/sdbip
  Request: CreateSDBIPDto
  Response: SDBIP

PUT    /api/v1/opms/sdbip/:id
  Request: UpdateSDBIPDto
  Response: SDBIP

POST   /api/v1/opms/sdbip/:id/approve
  Response: SDBIP

// KPI Management
GET    /api/v1/opms/kpis?sdbipId=uuid
POST   /api/v1/opms/kpis
  Request: CreateKPIDto
  Response: KPI

// Performance Reporting
POST   /api/v1/opms/performance
  Request: CreatePerformanceDto
  Response: KPIPerformance
```

**IPMS Endpoints:**
```typescript
// Performance Plans
GET    /api/v1/ipms/plans?employeeId=uuid&financialYear=2026/2027
POST   /api/v1/ipms/plans
  Request: CreatePerformancePlanDto
  Response: PerformancePlan

// Evaluations
POST   /api/v1/ipms/evaluations
  Request: CreateEvaluationDto
  Response: Evaluation

// Moderation
POST   /api/v1/ipms/moderations
  Request: CreateModerationDto
  Response: Moderation
```

### Data Transfer Objects (DTOs)

**CreateSDBIPDto:**
```typescript
class CreateSDBIPDto {
  @IsString()
  @Matches(/^\d{4}\/\d{4}$/)
  financial_year: string;

  @IsUUID()
  department_id: string;

  @IsBoolean()
  @IsOptional()
  is_top_level?: boolean;

  @IsEnum(['draft', 'submitted', 'approved'])
  @IsOptional()
  status?: string;
}
```

**CreateKPIDto:**
```typescript
class CreateKPIDto {
  @IsUUID()
  sdbip_id: string;

  @IsString()
  @MaxLength(100)
  code: string;

  @IsString()
  description: string;

  @IsString()
  annual_target: string;

  @IsEnum(['number', 'percentage', 'currency'])
  measurement_unit: string;

  @IsEnum(['monthly', 'quarterly', 'annual'])
  frequency: string;

  @IsUUID()
  @IsOptional()
  strategic_objective_id?: string;

  @IsUUID()
  responsible_user_id: string;

  @IsNumber()
  @Min(0)
  @Max(100)
  @IsOptional()
  weight?: number;

  // mSCOA segments
  @IsString()
  @IsOptional()
  mscoa_function?: string;

  @IsString()
  @IsOptional()
  mscoa_funding?: string;
}
```

**CreatePerformancePlanDto:**
```typescript
class CreatePerformancePlanDto {
  @IsUUID()
  employee_id: string;

  @IsString()
  @Matches(/^\d{4}\/\d{4}$/)
  financial_year: string;

  @IsEnum(['H1', 'H2', 'Annual'])
  evaluation_period: string;

  @IsNumber()
  @Min(0)
  @Max(100)
  @IsOptional()
  overall_weight_kpis?: number;

  @IsNumber()
  @Min(0)
  @Max(100)
  @IsOptional()
  overall_weight_competencies?: number;

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PerformancePlanKPIDto)
  kpis: PerformancePlanKPIDto[];

  @IsArray()
  @ValidateNested({ each: true })
  @Type(() => PerformancePlanCompetencyDto)
  competencies: PerformancePlanCompetencyDto[];
}
```

---

## Data Models

### Prisma Schema

The complete database schema using Prisma ORM:

```prisma
// schema.prisma

generator client {
  provider = "prisma-client-js"
}

datasource db {
  provider = "postgresql"
  url      = env("DATABASE_URL")
}

// ============================================================================
// User Management Models
// ============================================================================

model User {
  id              String    @id @default(uuid())
  employeeNumber  String    @unique @map("employee_number")
  email           String    @unique
  passwordHash    String    @map("password_hash")
  firstName       String    @map("first_name")
  lastName        String    @map("last_name")
  idNumber        String?   @map("id_number")
  jobTitle        String?   @map("job_title")
  departmentId    String?   @map("department_id")
  managerId       String?   @map("manager_id")
  isActive        Boolean   @default(true) @map("is_active")
  lastLogin       DateTime? @map("last_login")
  createdAt       DateTime  @default(now()) @map("created_at")
  updatedAt       DateTime  @updatedAt @map("updated_at")
  createdBy       String?   @map("created_by")
  updatedBy       String?   @map("updated_by")

  // Relations
  department      Department?  @relation("UserDepartment", fields: [departmentId], references: [id])
  manager         User?        @relation("UserManager", fields: [managerId], references: [id])
  subordinates    User[]       @relation("UserManager")
  roles           UserRole[]
  sdbips          SDBIP[]      @relation("SDBIPCreator")
  kpis            KPI[]        @relation("KPIResponsible")
  performancePlans PerformancePlan[] @relation("EmployeePlans")
  managedPlans    PerformancePlan[] @relation("ManagerPlans")
  evaluations     Evaluation[]
  moderations     Moderation[]
  auditLogs       AuditLog[]
  notifications   Notification[]

  @@map("users")
}

model Department {
  id          String    @id @default(uuid())
  code        String    @unique
  name        String
  parentId    String?   @map("parent_id")
  directorId  String?   @map("director_id")
  cluster     String?
  isActive    Boolean   @default(true) @map("is_active")
  createdAt   DateTime  @default(now()) @map("created_at")
  updatedAt   DateTime  @updatedAt @map("updated_at")

  // Relations
  parent      Department?  @relation("DepartmentHierarchy", fields: [parentId], references: [id])
  children    Department[] @relation("DepartmentHierarchy")
  users       User[]       @relation("UserDepartment")
  sdbips      SDBIP[]
  complianceRequirements ComplianceRequirement[]

  @@map("departments")
}

model Role {
  id          String   @id @default(uuid())
  name        String   @unique
  description String?
  permissions Json
  isActive    Boolean  @default(true) @map("is_active")
  createdAt   DateTime @default(now()) @map("created_at")

  // Relations
  users       UserRole[]

  @@map("roles")
}

model UserRole {
  userId     String   @map("user_id")
  roleId     String   @map("role_id")
  assignedAt DateTime @default(now()) @map("assigned_at")
  assignedBy String?  @map("assigned_by")

  // Relations
  user       User     @relation(fields: [userId], references: [id], onDelete: Cascade)
  role       Role     @relation(fields: [roleId], references: [id], onDelete: Cascade)

  @@id([userId, roleId])
  @@map("user_roles")
}

// ============================================================================
// OPMS (Organizational Performance) Models
// ============================================================================

model SDBIP {
  id            String    @id @default(uuid())
  financialYear String    @map("financial_year")
  version       Int       @default(1)
  status        String    // draft, approved, active, archived
  approvalDate  DateTime? @map("approval_date")
  approvedBy    String?   @map("approved_by")
  departmentId  String?   @map("department_id")
  isTopLevel    Boolean   @default(false) @map("is_top_level")
  createdAt     DateTime  @default(now()) @map("created_at")
  updatedAt     DateTime  @updatedAt @map("updated_at")
  createdBy     String    @map("created_by")

  // Relations
  department    Department? @relation(fields: [departmentId], references: [id])
  creator       User        @relation("SDBIPCreator", fields: [createdBy], references: [id])
  kpis          KPI[]

  @@unique([financialYear, departmentId, version])
  @@map("sdbip")
}

model StrategicObjective {
  id          String    @id @default(uuid())
  code        String
  description String
  level       String?   // national, provincial, local
  parentId    String?   @map("parent_id")
  isActive    Boolean   @default(true) @map("is_active")
  createdAt   DateTime  @default(now()) @map("created_at")

  // Relations
  parent      StrategicObjective?  @relation("ObjectiveHierarchy", fields: [parentId], references: [id])
  children    StrategicObjective[] @relation("ObjectiveHierarchy")
  kpis        KPI[]

  @@map("strategic_objectives")
}

model KPI {
  id                    String    @id @default(uuid())
  sdbipId               String    @map("sdbip_id")
  code                  String
  description           String
  strategicObjectiveId  String?   @map("strategic_objective_id")
  baseline              String?
  annualTarget          String    @map("annual_target")
  measurementUnit       String    @map("measurement_unit") // number, percentage, currency
  calculationType       String?   @map("calculation_type")
  frequency             String    // monthly, quarterly, annual
  responsibleUserId     String    @map("responsible_user_id")
  weight                Decimal?  @db.Decimal(5, 2)
  
  // mSCOA segments
  mscoaFunction         String?   @map("mscoa_function")
  mscoaFunding          String?   @map("mscoa_funding")
  mscoaItem             String?   @map("mscoa_item")
  mscoaRegional         String?   @map("mscoa_regional")
  mscoaProject          String?   @map("mscoa_project")
  mscoaCosting          String?   @map("mscoa_costing")
  
  c88IndicatorCode      String?   @map("c88_indicator_code")
  isActive              Boolean   @default(true) @map("is_active")
  createdAt             DateTime  @default(now()) @map("created_at")
  updatedAt             DateTime  @updatedAt @map("updated_at")

  // Relations
  sdbip                 SDBIP     @relation(fields: [sdbipId], references: [id], onDelete: Cascade)
  strategicObjective    StrategicObjective? @relation(fields: [strategicObjectiveId], references: [id])
  responsibleUser       User      @relation("KPIResponsible", fields: [responsibleUserId], references: [id])
  targets               KPITarget[]
  performance           KPIPerformance[]
  performancePlanKPIs   PerformancePlanKPI[]

  @@map("kpis")
}

model KPITarget {
  id          String   @id @default(uuid())
  kpiId       String   @map("kpi_id")
  periodType  String   @map("period_type") // Q1, Q2, Q3, Q4, M01-M12
  targetValue String   @map("target_value")
  budgetAmount Decimal? @db.Decimal(15, 2) @map("budget_amount")
  createdAt   DateTime @default(now()) @map("created_at")

  // Relations
  kpi         KPI      @relation(fields: [kpiId], references: [id], onDelete: Cascade)

  @@map("kpi_targets")
}

model KPIPerformance {
  id                    String    @id @default(uuid())
  kpiId                 String    @map("kpi_id")
  reportingPeriod       String    @map("reporting_period")
  reportingDate         DateTime  @map("reporting_date")
  actualValue           String?   @map("actual_value")
  actualExpenditure     Decimal?  @db.Decimal(15, 2) @map("actual_expenditure")
  performancePercentage Decimal?  @db.Decimal(5, 2) @map("performance_percentage")
  status                String?   // on-track, at-risk, off-track
  comments              String?
  correctiveMeasures    String?   @map("corrective_measures")
  evidenceDocuments     Json?     @map("evidence_documents")
  reportedBy            String    @map("reported_by")
  reportedAt            DateTime  @default(now()) @map("reported_at")
  approvedBy            String?   @map("approved_by")
  approvedAt            DateTime? @map("approved_at")

  // Relations
  kpi                   KPI       @relation(fields: [kpiId], references: [id], onDelete: Cascade)

  @@map("kpi_performance")
}

// ============================================================================
// IPMS (Individual Performance) Models
// ============================================================================

model PerformancePlan {
  id                        String    @id @default(uuid())
  employeeId                String    @map("employee_id")
  managerId                 String    @map("manager_id")
  financialYear             String    @map("financial_year")
  evaluationPeriod          String    @map("evaluation_period") // H1, H2, Annual
  status                    String    // draft, submitted, approved, active, completed
  submissionDate            DateTime? @map("submission_date")
  approvalDate              DateTime? @map("approval_date")
  approvedBy                String?   @map("approved_by")
  overallWeightKpis         Decimal   @default(70.00) @db.Decimal(5, 2) @map("overall_weight_kpis")
  overallWeightCompetencies Decimal   @default(30.00) @db.Decimal(5, 2) @map("overall_weight_competencies")
  createdAt                 DateTime  @default(now()) @map("created_at")
  updatedAt                 DateTime  @updatedAt @map("updated_at")

  // Relations
  employee                  User      @relation("EmployeePlans", fields: [employeeId], references: [id], onDelete: Cascade)
  manager                   User      @relation("ManagerPlans", fields: [managerId], references: [id])
  kpis                      PerformancePlanKPI[]
  competencies              PerformancePlanCompetency[]
  evaluations               Evaluation[]
  pdps                      PersonalDevelopmentPlan[]

  @@unique([employeeId, financialYear, evaluationPeriod])
  @@map("performance_plans")
}

model PerformancePlanKPI {
  id                String   @id @default(uuid())
  performancePlanId String   @map("performance_plan_id")
  source            String   // sdbip, non-sdbip, custom
  sdbipKpiId        String?  @map("sdbip_kpi_id")
  description       String
  target            String
  measurementCriteria String? @map("measurement_criteria")
  weight            Decimal  @db.Decimal(5, 2)
  sequenceOrder     Int      @map("sequence_order")
  createdAt         DateTime @default(now()) @map("created_at")

  // Relations
  performancePlan   PerformancePlan @relation(fields: [performancePlanId], references: [id], onDelete: Cascade)
  sdbipKpi          KPI?            @relation(fields: [sdbipKpiId], references: [id])
  evaluationScores  EvaluationKPIScore[]

  @@map("performance_plan_kpis")
}

model Competency {
  id          String    @id @default(uuid())
  code        String    @unique
  name        String
  description String?
  category    String?   // core, functional, leadership
  level       String?   // basic, intermediate, advanced, expert
  isActive    Boolean   @default(true) @map("is_active")
  createdAt   DateTime  @default(now()) @map("created_at")

  // Relations
  performancePlanCompetencies PerformancePlanCompetency[]

  @@map("competencies")
}

model PerformancePlanCompetency {
  id                String   @id @default(uuid())
  performancePlanId String   @map("performance_plan_id")
  competencyId      String   @map("competency_id")
  weight            Decimal  @db.Decimal(5, 2)
  sequenceOrder     Int      @map("sequence_order")
  createdAt         DateTime @default(now()) @map("created_at")

  // Relations
  performancePlan   PerformancePlan @relation(fields: [performancePlanId], references: [id], onDelete: Cascade)
  competency        Competency      @relation(fields: [competencyId], references: [id])
  evaluationScores  EvaluationCompetencyScore[]

  @@map("performance_plan_competencies")
}

model Evaluation {
  id                String    @id @default(uuid())
  performancePlanId String    @map("performance_plan_id")
  evaluationType    String    @map("evaluation_type") // self, manager, moderation
  evaluatorId       String    @map("evaluator_id")
  evaluationDate    DateTime  @map("evaluation_date")
  status            String    // in-progress, submitted, approved
  overallScore      Decimal?  @db.Decimal(5, 2) @map("overall_score")
  kpiScore          Decimal?  @db.Decimal(5, 2) @map("kpi_score")
  competencyScore   Decimal?  @db.Decimal(5, 2) @map("competency_score")
  finalRating       String?   @map("final_rating") // outstanding, exceeds, meets, below, unsatisfactory
  comments          String?
  submittedAt       DateTime? @map("submitted_at")
  createdAt         DateTime  @default(now()) @map("created_at")
  updatedAt         DateTime  @updatedAt @map("updated_at")

  // Relations
  performancePlan   PerformancePlan @relation(fields: [performancePlanId], references: [id], onDelete: Cascade)
  evaluator         User            @relation(fields: [evaluatorId], references: [id])
  kpiScores         EvaluationKPIScore[]
  competencyScores  EvaluationCompetencyScore[]
  moderations       Moderation[]

  @@map("performance_evaluations")
}

model EvaluationKPIScore {
  id                    String   @id @default(uuid())
  evaluationId          String   @map("evaluation_id")
  performancePlanKpiId  String   @map("performance_plan_kpi_id")
  achievement           String
  score                 Decimal  @db.Decimal(5, 2)
  weightedScore         Decimal  @db.Decimal(5, 2) @map("weighted_score")
  comments              String?
  createdAt             DateTime @default(now()) @map("created_at")

  // Relations
  evaluation            Evaluation         @relation(fields: [evaluationId], references: [id], onDelete: Cascade)
  performancePlanKpi    PerformancePlanKPI @relation(fields: [performancePlanKpiId], references: [id])

  @@map("evaluation_kpi_scores")
}

model EvaluationCompetencyScore {
  id                          String   @id @default(uuid())
  evaluationId                String   @map("evaluation_id")
  performancePlanCompetencyId String   @map("performance_plan_competency_id")
  rating                      Int      // 1-5 scale
  score                       Decimal  @db.Decimal(5, 2)
  weightedScore               Decimal  @db.Decimal(5, 2) @map("weighted_score")
  comments                    String?
  createdAt                   DateTime @default(now()) @map("created_at")

  // Relations
  evaluation                  Evaluation                @relation(fields: [evaluationId], references: [id], onDelete: Cascade)
  performancePlanCompetency   PerformancePlanCompetency @relation(fields: [performancePlanCompetencyId], references: [id])

  @@map("evaluation_competency_scores")
}

model Moderation {
  id              String    @id @default(uuid())
  evaluationId    String    @map("evaluation_id")
  moderationLevel Int       @map("moderation_level") // 1, 2, 3
  moderatorId     String    @map("moderator_id")
  moderationDate  DateTime  @map("moderation_date")
  originalScore   Decimal   @db.Decimal(5, 2) @map("original_score")
  moderatedScore  Decimal   @db.Decimal(5, 2) @map("moderated_score")
  scoreChanged    Boolean   @default(false) @map("score_changed")
  comments        String?
  status          String    // pending, approved, rejected
  createdAt       DateTime  @default(now()) @map("created_at")

  // Relations
  evaluation      Evaluation @relation(fields: [evaluationId], references: [id])
  moderator       User       @relation(fields: [moderatorId], references: [id])

  @@map("performance_moderations")
}

model PersonalDevelopmentPlan {
  id                String    @id @default(uuid())
  performancePlanId String    @map("performance_plan_id")
  developmentArea   String    @map("development_area")
  developmentAction String    @map("development_action")
  targetDate        DateTime? @map("target_date")
  responsiblePerson String?   @map("responsible_person")
  status            String    // planned, in-progress, completed, cancelled
  completionDate    DateTime? @map("completion_date")
  comments          String?
  createdAt         DateTime  @default(now()) @map("created_at")
  updatedAt         DateTime  @updatedAt @map("updated_at")

  // Relations
  performancePlan   PerformancePlan @relation(fields: [performancePlanId], references: [id])

  @@map("personal_development_plans")
}

// ============================================================================
// Compliance Management Models
// ============================================================================

model ComplianceRequirement {
  id                    String    @id @default(uuid())
  code                  String    @unique
  title                 String
  description           String?
  legislationReference  String?   @map("legislation_reference")
  category              String    // legal, regulatory, policy
  frequency             String    // daily, weekly, monthly, quarterly, annual
  responsibleDepartmentId String? @map("responsible_department_id")
  responsibleUserId     String?   @map("responsible_user_id")
  dueDate               DateTime? @map("due_date")
  isActive              Boolean   @default(true) @map("is_active")
  createdAt             DateTime  @default(now()) @map("created_at")
  updatedAt             DateTime  @updatedAt @map("updated_at")

  // Relations
  responsibleDepartment Department? @relation(fields: [responsibleDepartmentId], references: [id])
  actions               ComplianceAction[]

  @@map("compliance_requirements")
}

model ComplianceAction {
  id                      String    @id @default(uuid())
  complianceRequirementId String    @map("compliance_requirement_id")
  actionDate              DateTime  @map("action_date")
  actionTaken             String    @map("action_taken")
  status                  String    // compliant, non-compliant, partial, not-applicable
  evidenceDocuments       Json?     @map("evidence_documents")
  comments                String?
  recordedBy              String    @map("recorded_by")
  verifiedBy              String?   @map("verified_by")
  verificationDate        DateTime? @map("verification_date")
  createdAt               DateTime  @default(now()) @map("created_at")

  // Relations
  complianceRequirement   ComplianceRequirement @relation(fields: [complianceRequirementId], references: [id], onDelete: Cascade)

  @@map("compliance_actions")
}

// ============================================================================
// System Models
// ============================================================================

model Document {
  id            String    @id @default(uuid())
  fileName      String    @map("file_name")
  fileType      String?   @map("file_type")
  fileSize      BigInt?   @map("file_size")
  storagePath   String    @map("storage_path")
  storageBucket String?   @map("storage_bucket")
  entityType    String?   @map("entity_type")
  entityId      String?   @map("entity_id")
  uploadedBy    String    @map("uploaded_by")
  uploadedAt    DateTime  @default(now()) @map("uploaded_at")
  isDeleted     Boolean   @default(false) @map("is_deleted")
  deletedAt     DateTime? @map("deleted_at")
  deletedBy     String?   @map("deleted_by")

  @@map("documents")
}

model AuditLog {
  id          String   @id @default(uuid())
  userId      String?  @map("user_id")
  action      String   // create, read, update, delete, login, logout
  entityType  String?  @map("entity_type")
  entityId    String?  @map("entity_id")
  oldValues   Json?    @map("old_values")
  newValues   Json?    @map("new_values")
  ipAddress   String?  @map("ip_address")
  userAgent   String?  @map("user_agent")
  createdAt   DateTime @default(now()) @map("created_at")

  // Relations
  user        User?    @relation(fields: [userId], references: [id])

  @@map("audit_logs")
}

model SystemConfig {
  id          String   @id @default(uuid())
  configKey   String   @unique @map("config_key")
  configValue Json     @map("config_value")
  description String?
  isEncrypted Boolean  @default(false) @map("is_encrypted")
  updatedBy   String?  @map("updated_by")
  updatedAt   DateTime @updatedAt @map("updated_at")

  @@map("system_config")
}

model Notification {
  id        String    @id @default(uuid())
  userId    String    @map("user_id")
  type      String    // email, sms, in-app
  title     String
  message   String
  priority  String    // low, medium, high, urgent
  status    String    // pending, sent, failed, read
  sentAt    DateTime? @map("sent_at")
  readAt    DateTime? @map("read_at")
  createdAt DateTime  @default(now()) @map("created_at")

  // Relations
  user      User      @relation(fields: [userId], references: [id])

  @@map("notifications")
}

model WorkflowTask {
  id          String    @id @default(uuid())
  taskType    String    @map("task_type")
  entityType  String?   @map("entity_type")
  entityId    String?   @map("entity_id")
  assignedTo  String    @map("assigned_to")
  assignedBy  String?   @map("assigned_by")
  dueDate     DateTime? @map("due_date")
  priority    String?   // low, medium, high, urgent
  status      String    // pending, in-progress, completed, cancelled
  completedAt DateTime? @map("completed_at")
  comments    String?
  createdAt   DateTime  @default(now()) @map("created_at")

  @@map("workflow_tasks")
}
```

### Database Indexes

Critical indexes for performance optimization:

```prisma
// Add to schema.prisma

@@index([email])
@@index([employeeNumber])
@@index([departmentId])
@@index([managerId])
@@index([financialYear])
@@index([sdbipId])
@@index([kpiId])
@@index([employeeId])
@@index([performancePlanId])
@@index([evaluationId])
@@index([userId, createdAt])
@@index([entityType, entityId])
```

---

## Correctness Properties

*A property is a characteristic or behavior that should hold true across all valid executions of a system—essentially, a formal statement about what the system should do. Properties serve as the bridge between human-readable specifications and machine-verifiable correctness guarantees.*

The following properties define the correctness criteria for the Performance Management System. Each property is universally quantified and references the specific requirements it validates.

### Property 1: Authentication Response Time

*For any* valid user credentials, authentication SHALL complete within 2 seconds under normal system load.

**Validates: Requirements 1.1**

### Property 2: Invalid Credentials Rejection

*For any* invalid credentials (wrong password, non-existent user, malformed input), the authentication service SHALL reject the attempt and create an audit log entry.

**Validates: Requirements 1.2**

### Property 3: Account Lockout After Failed Attempts

*For any* user account, after 5 failed authentication attempts within a 15-minute window, the account SHALL be locked for 30 minutes.

**Validates: Requirements 1.3**

### Property 4: Password Complexity Enforcement

*For any* password input, the system SHALL accept it only if it contains at least 8 characters including uppercase, lowercase, number, and special character.

**Validates: Requirements 1.6**

### Property 5: Password Expiry Enforcement

*For any* user with a password older than 90 days, the system SHALL require password change before allowing access.

**Validates: Requirements 1.7**

### Property 6: Password History Prevention

*For any* password change attempt, the system SHALL reject the new password if it matches any of the user's last 5 passwords.

**Validates: Requirements 1.8**

### Property 7: Authorization Check on Resource Access

*For any* resource access attempt, the system SHALL verify the user has the required permissions before granting access.

**Validates: Requirements 2.3**

### Property 8: Unauthorized Access Response

*For any* resource access attempt where the user lacks required permissions, the system SHALL deny access and return HTTP 403 status.

**Validates: Requirements 2.4**

### Property 9: SDBIP Uniqueness Constraint

*For any* department and financial year combination, the system SHALL enforce that only one active SDBIP exists.

**Validates: Requirements 3.2**

### Property 10: SDBIP Soft Delete

*For any* SDBIP deletion operation, the system SHALL archive the SDBIP (soft delete) rather than permanently removing it from the database.

**Validates: Requirements 3.9**

### Property 11: Quarterly Target Validation

*For any* KPI with quarterly targets defined, the sum of Q1, Q2, Q3, and Q4 targets SHALL equal the annual target.

**Validates: Requirements 4.6**

### Property 12: Weight Sum Validation

*For any* collection of weighted items (KPIs in SDBIP, KPIs in performance plan, competencies in performance plan), the sum of all weights SHALL equal exactly 100%.

**Validates: Requirements 4.8, 7.6, 7.7**

### Property 13: Performance Percentage Calculation

*For any* KPI performance record with actual value and target value, the performance percentage SHALL be calculated as (actual / target) × 100.

**Validates: Requirements 5.2**

### Property 14: Performance Status Classification

*For any* KPI performance percentage:
- If percentage ≥ 90%, status SHALL be "on-track"
- If percentage is 70-89%, status SHALL be "at-risk"
- If percentage < 70%, status SHALL be "off-track"

**Validates: Requirements 5.3, 5.4, 5.5**

### Property 15: Performance Plan Uniqueness

*For any* employee and evaluation period combination, the system SHALL enforce that only one performance plan exists.

**Validates: Requirements 7.2**

### Property 16: KPI Score Calculation

*For any* evaluation KPI with achievement and target values, the KPI score SHALL be calculated as (achievement / target) × 100.

**Validates: Requirements 8.3**

### Property 17: Weighted Score Calculation

*For any* score with an associated weight, the weighted score SHALL be calculated as score × weight / 100.

**Validates: Requirements 8.4**

### Property 18: Competency Score Calculation

*For any* competency rating on a 1-5 scale, the competency score SHALL be calculated as (rating / 5) × 100.

**Validates: Requirements 8.6**

### Property 19: Overall Score Calculation

*For any* evaluation, the overall score SHALL equal the sum of the weighted KPI score and weighted competency score.

**Validates: Requirements 8.8**

### Property 20: Performance Rating Classification

*For any* overall evaluation score:
- If score ≥ 90%, suggested rating SHALL be "outstanding"
- If score is 80-89%, suggested rating SHALL be "exceeds_expectations"
- If score is 70-79%, suggested rating SHALL be "meets_expectations"
- If score is 60-69%, suggested rating SHALL be "below_expectations"
- If score < 60%, suggested rating SHALL be "unsatisfactory"

**Validates: Requirements 9.5, 9.6, 9.7, 9.8, 9.9**

### Property 21: Moderation Score Adjustment Limit

*For any* moderation action at a given level, the score adjustment SHALL not exceed 10% of the original score.

**Validates: Requirements 10.3**

### Property 22: Document Size Validation

*For any* document upload attempt, the system SHALL reject files exceeding 50MB in size.

**Validates: Requirements 13.2**

### Property 23: Document Soft Delete

*For any* document deletion operation, the system SHALL soft-delete the document and retain it for 7 years.

**Validates: Requirements 13.7**

### Property 24: Audit Trail Completeness

*For any* data modification operation (create, update, delete), the system SHALL record an audit log entry containing old values and new values.

**Validates: Requirements 15.2**

### Property 25: TLS Encryption Enforcement

*For any* data transmission between client and server, the connection SHALL use TLS 1.3 or higher.

**Validates: Requirements 20.1**

### Property 26: XSS Prevention

*For any* user input that is rendered in HTML, the system SHALL sanitize the input to prevent XSS attacks.

**Validates: Requirements 20.5**

### Property 27: SQL Injection Prevention

*For any* database query, the system SHALL use parameterized queries to prevent SQL injection attacks.

**Validates: Requirements 20.6**

### Property 28: Validation Error Messages

*For any* invalid data submission, the system SHALL return field-level error messages identifying which fields failed validation and why.

**Validates: Requirements 23.1**

### Property 29: Format Validation

*For any* input field with a specific format requirement (email, date, phone), the system SHALL validate the format using appropriate patterns and reject invalid formats.

**Validates: Requirements 23.3**

### Property 30: Bulk Import Validation

*For any* bulk import operation, the system SHALL validate all records before importing any records, and report all validation errors.

**Validates: Requirements 25.3**

### Property 31: Bulk Import Size Limit

*For any* bulk import operation, the system SHALL reject imports containing more than 1,000 records.

**Validates: Requirements 25.7**

---

## Error Handling

### Error Response Format

All API errors follow a consistent JSON structure:

```typescript
interface ErrorResponse {
  success: false;
  error: {
    code: string;           // Machine-readable error code
    message: string;        // Human-readable error message
    details?: Array<{       // Optional field-level details
      field: string;
      message: string;
      value?: any;
    }>;
    timestamp: string;      // ISO 8601 timestamp
    path: string;           // Request path
    requestId: string;      // Unique request identifier for tracing
  };
}
```

### Error Categories and HTTP Status Codes

**Client Errors (4xx):**

```typescript
// 400 Bad Request - Invalid input data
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
  }
}

// 401 Unauthorized - Missing or invalid authentication
{
  "success": false,
  "error": {
    "code": "UNAUTHORIZED",
    "message": "Authentication required"
  }
}

// 403 Forbidden - Insufficient permissions
{
  "success": false,
  "error": {
    "code": "FORBIDDEN",
    "message": "You do not have permission to access this resource"
  }
}

// 404 Not Found - Resource not found
{
  "success": false,
  "error": {
    "code": "NOT_FOUND",
    "message": "SDBIP not found",
    "details": [{ "field": "id", "value": "uuid-123" }]
  }
}

// 409 Conflict - Resource conflict
{
  "success": false,
  "error": {
    "code": "CONFLICT",
    "message": "An active SDBIP already exists for this department and financial year"
  }
}

// 422 Unprocessable Entity - Business rule violation
{
  "success": false,
  "error": {
    "code": "BUSINESS_RULE_VIOLATION",
    "message": "KPI weights must sum to 100%",
    "details": [{ "field": "weights", "message": "Current sum is 95%" }]
  }
}

// 429 Too Many Requests - Rate limit exceeded
{
  "success": false,
  "error": {
    "code": "RATE_LIMIT_EXCEEDED",
    "message": "Too many requests. Please try again later.",
    "details": [{ "field": "retry_after", "value": 60 }]
  }
}
```

**Server Errors (5xx):**

```typescript
// 500 Internal Server Error - Unexpected server error
{
  "success": false,
  "error": {
    "code": "INTERNAL_SERVER_ERROR",
    "message": "An unexpected error occurred. Please try again later.",
    "requestId": "req-abc-123"  // For support team investigation
  }
}

// 503 Service Unavailable - Service temporarily unavailable
{
  "success": false,
  "error": {
    "code": "SERVICE_UNAVAILABLE",
    "message": "Service is temporarily unavailable. Please try again later."
  }
}
```

### Error Handling Strategy

**Backend Error Handling:**

```typescript
// Global exception filter (NestJS)
@Catch()
export class GlobalExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost) {
    const ctx = host.switchToHttp();
    const response = ctx.getResponse();
    const request = ctx.getRequest();

    let status = HttpStatus.INTERNAL_SERVER_ERROR;
    let errorResponse: ErrorResponse;

    if (exception instanceof HttpException) {
      status = exception.getStatus();
      const exceptionResponse = exception.getResponse();
      
      errorResponse = {
        success: false,
        error: {
          code: this.getErrorCode(exception),
          message: exception.message,
          details: this.extractDetails(exceptionResponse),
          timestamp: new Date().toISOString(),
          path: request.url,
          requestId: request.id
        }
      };
    } else if (exception instanceof PrismaClientKnownRequestError) {
      // Handle database errors
      errorResponse = this.handleDatabaseError(exception, request);
      status = errorResponse.error.code === 'NOT_FOUND' ? 404 : 400;
    } else {
      // Unknown error - log and return generic message
      this.logger.error('Unexpected error:', exception);
      errorResponse = {
        success: false,
        error: {
          code: 'INTERNAL_SERVER_ERROR',
          message: 'An unexpected error occurred',
          timestamp: new Date().toISOString(),
          path: request.url,
          requestId: request.id
        }
      };
    }

    // Log error for monitoring
    this.auditService.logError(errorResponse, exception);

    response.status(status).json(errorResponse);
  }
}
```

**Frontend Error Handling:**

```typescript
// API client with error handling
class ApiClient {
  async request<T>(config: AxiosRequestConfig): Promise<T> {
    try {
      const response = await axios.request<ApiResponse<T>>(config);
      return response.data.data;
    } catch (error) {
      if (axios.isAxiosError(error)) {
        const errorResponse = error.response?.data as ErrorResponse;
        
        // Handle specific error codes
        switch (errorResponse?.error?.code) {
          case 'UNAUTHORIZED':
            // Redirect to login
            this.authService.logout();
            window.location.href = '/login';
            break;
          
          case 'FORBIDDEN':
            // Show permission denied message
            this.notificationService.error('You do not have permission to perform this action');
            break;
          
          case 'VALIDATION_ERROR':
            // Return validation errors for form handling
            throw new ValidationError(errorResponse.error.details);
          
          case 'RATE_LIMIT_EXCEEDED':
            // Show rate limit message
            this.notificationService.warning('Too many requests. Please wait before trying again.');
            break;
          
          default:
            // Show generic error message
            this.notificationService.error(
              errorResponse?.error?.message || 'An error occurred. Please try again.'
            );
        }
      }
      throw error;
    }
  }
}
```

### Validation Error Handling

**Backend Validation:**

```typescript
// DTO validation with class-validator
class CreateSDBIPDto {
  @IsString()
  @Matches(/^\d{4}\/\d{4}$/, {
    message: 'Financial year must be in format YYYY/YYYY'
  })
  financial_year: string;

  @IsUUID('4', {
    message: 'Department ID must be a valid UUID'
  })
  department_id: string;

  @IsBoolean()
  @IsOptional()
  is_top_level?: boolean;
}

// Validation pipe configuration
app.useGlobalPipes(
  new ValidationPipe({
    whitelist: true,           // Strip unknown properties
    forbidNonWhitelisted: true, // Throw error on unknown properties
    transform: true,            // Transform payloads to DTO instances
    transformOptions: {
      enableImplicitConversion: true
    },
    exceptionFactory: (errors) => {
      // Custom error format
      const details = errors.map(error => ({
        field: error.property,
        message: Object.values(error.constraints || {}).join(', '),
        value: error.value
      }));
      
      return new BadRequestException({
        code: 'VALIDATION_ERROR',
        message: 'Invalid input data',
        details
      });
    }
  })
);
```

**Frontend Validation:**

```typescript
// React Hook Form with validation
const schema = yup.object({
  financial_year: yup
    .string()
    .required('Financial year is required')
    .matches(/^\d{4}\/\d{4}$/, 'Financial year must be in format YYYY/YYYY'),
  department_id: yup
    .string()
    .required('Department is required')
    .uuid('Invalid department selection'),
  is_top_level: yup.boolean()
}).required();

function SDBIPForm() {
  const { register, handleSubmit, formState: { errors } } = useForm({
    resolver: yupResolver(schema)
  });

  const onSubmit = async (data) => {
    try {
      await opmsService.createSDBIP(data);
      notificationService.success('SDBIP created successfully');
    } catch (error) {
      if (error instanceof ValidationError) {
        // Display field-level errors
        error.details.forEach(detail => {
          setError(detail.field, { message: detail.message });
        });
      }
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <TextField
        {...register('financial_year')}
        error={!!errors.financial_year}
        helperText={errors.financial_year?.message}
      />
      {/* Other fields */}
    </form>
  );
}
```

### Database Error Handling

```typescript
// Handle Prisma database errors
function handleDatabaseError(error: PrismaClientKnownRequestError): ErrorResponse {
  switch (error.code) {
    case 'P2002':
      // Unique constraint violation
      return {
        success: false,
        error: {
          code: 'CONFLICT',
          message: 'A record with this value already exists',
          details: [{
            field: error.meta?.target as string,
            message: 'This value must be unique'
          }]
        }
      };
    
    case 'P2025':
      // Record not found
      return {
        success: false,
        error: {
          code: 'NOT_FOUND',
          message: 'Record not found'
        }
      };
    
    case 'P2003':
      // Foreign key constraint violation
      return {
        success: false,
        error: {
          code: 'INVALID_REFERENCE',
          message: 'Referenced record does not exist',
          details: [{
            field: error.meta?.field_name as string,
            message: 'Invalid reference'
          }]
        }
      };
    
    default:
      return {
        success: false,
        error: {
          code: 'DATABASE_ERROR',
          message: 'A database error occurred'
        }
      };
  }
}
```

### Logging and Monitoring

**Error Logging:**

```typescript
// Structured error logging
class ErrorLogger {
  logError(error: Error, context: any) {
    const logEntry = {
      timestamp: new Date().toISOString(),
      level: 'ERROR',
      message: error.message,
      stack: error.stack,
      context: {
        userId: context.userId,
        requestId: context.requestId,
        path: context.path,
        method: context.method,
        ip: context.ip,
        userAgent: context.userAgent
      },
      environment: process.env.NODE_ENV
    };

    // Log to console in development
    if (process.env.NODE_ENV === 'development') {
      console.error(JSON.stringify(logEntry, null, 2));
    }

    // Send to logging service (ELK, CloudWatch, etc.)
    this.loggingService.send(logEntry);

    // Alert on critical errors
    if (this.isCriticalError(error)) {
      this.alertingService.sendAlert(logEntry);
    }
  }

  isCriticalError(error: Error): boolean {
    return error instanceof DatabaseConnectionError ||
           error instanceof AuthenticationServiceError ||
           error.message.includes('CRITICAL');
  }
}
```

---

## Testing Strategy

### Testing Approach

The system employs a comprehensive dual testing approach combining unit tests for specific examples and property-based tests for universal correctness guarantees:

**Unit Tests**: Verify specific examples, edge cases, error conditions, and integration points between components.

**Property-Based Tests**: Verify universal properties across all inputs through randomized testing with minimum 100 iterations per property.

Together, these approaches provide comprehensive coverage where unit tests catch concrete bugs and property tests verify general correctness.

### Testing Pyramid

```
                    ┌─────────────┐
                    │   Manual    │  5%
                    │   Testing   │
                ┌───┴─────────────┴───┐
                │   E2E Tests         │  15%
                │   (Playwright)      │
            ┌───┴─────────────────────┴───┐
            │   Integration Tests         │  30%
            │   (Jest + Supertest)        │
        ┌───┴─────────────────────────────┴───┐
        │   Unit + Property Tests             │  50%
        │   (Jest + fast-check)               │
        └─────────────────────────────────────┘
```

### Property-Based Testing

**Library Selection**: fast-check (TypeScript/JavaScript property-based testing library)

**Configuration**: Each property test runs minimum 100 iterations with randomized inputs to ensure comprehensive coverage.

**Property Test Structure**:

```typescript
import fc from 'fast-check';

describe('Performance Management System Properties', () => {
  
  /**
   * Feature: performance-management-system, Property 13: Performance Percentage Calculation
   * For any KPI performance record with actual value and target value,
   * the performance percentage SHALL be calculated as (actual / target) × 100
   */
  it('Property 13: calculates performance percentage correctly for all inputs', () => {
    fc.assert(
      fc.property(
        fc.float({ min: 0, max: 1000000 }), // actual value
        fc.float({ min: 0.01, max: 1000000 }), // target value (non-zero)
        (actual, target) => {
          const result = calculatePerformancePercentage(actual, target);
          const expected = (actual / target) * 100;
          
          // Allow small floating point tolerance
          expect(Math.abs(result - expected)).toBeLessThan(0.01);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Feature: performance-management-system, Property 14: Performance Status Classification
   * For any KPI performance percentage, status is correctly classified
   */
  it('Property 14: classifies performance status correctly for all percentages', () => {
    fc.assert(
      fc.property(
        fc.float({ min: 0, max: 200 }), // performance percentage
        (percentage) => {
          const status = classifyPerformanceStatus(percentage);
          
          if (percentage >= 90) {
            expect(status).toBe('on-track');
          } else if (percentage >= 70) {
            expect(status).toBe('at-risk');
          } else {
            expect(status).toBe('off-track');
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Feature: performance-management-system, Property 12: Weight Sum Validation
   * For any collection of weighted items, the sum of all weights SHALL equal exactly 100%
   */
  it('Property 12: validates that weights sum to 100%', () => {
    fc.assert(
      fc.property(
        fc.array(fc.record({
          id: fc.uuid(),
          weight: fc.float({ min: 0, max: 100 })
        }), { minLength: 1, maxLength: 20 }),
        (items) => {
          const totalWeight = items.reduce((sum, item) => sum + item.weight, 0);
          const isValid = validateWeights(items);
          
          if (Math.abs(totalWeight - 100) < 0.01) {
            expect(isValid).toBe(true);
          } else {
            expect(isValid).toBe(false);
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Feature: performance-management-system, Property 4: Password Complexity Enforcement
   * For any password input, the system SHALL accept it only if it meets complexity requirements
   */
  it('Property 4: enforces password complexity for all inputs', () => {
    fc.assert(
      fc.property(
        fc.string({ minLength: 0, maxLength: 50 }),
        (password) => {
          const isValid = validatePasswordComplexity(password);
          
          const hasMinLength = password.length >= 8;
          const hasUppercase = /[A-Z]/.test(password);
          const hasLowercase = /[a-z]/.test(password);
          const hasNumber = /[0-9]/.test(password);
          const hasSpecial = /[!@#$%^&*(),.?":{}|<>]/.test(password);
          
          const meetsRequirements = hasMinLength && hasUppercase && 
                                   hasLowercase && hasNumber && hasSpecial;
          
          expect(isValid).toBe(meetsRequirements);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Feature: performance-management-system, Property 20: Performance Rating Classification
   * For any overall evaluation score, the suggested rating is correctly determined
   */
  it('Property 20: classifies performance ratings correctly for all scores', () => {
    fc.assert(
      fc.property(
        fc.float({ min: 0, max: 100 }),
        (score) => {
          const rating = suggestPerformanceRating(score);
          
          if (score >= 90) {
            expect(rating).toBe('outstanding');
          } else if (score >= 80) {
            expect(rating).toBe('exceeds_expectations');
          } else if (score >= 70) {
            expect(rating).toBe('meets_expectations');
          } else if (score >= 60) {
            expect(rating).toBe('below_expectations');
          } else {
            expect(rating).toBe('unsatisfactory');
          }
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Feature: performance-management-system, Property 19: Overall Score Calculation
   * For any evaluation, the overall score SHALL equal the sum of weighted components
   */
  it('Property 19: calculates overall score as sum of weighted components', () => {
    fc.assert(
      fc.property(
        fc.float({ min: 0, max: 100 }), // KPI score
        fc.float({ min: 0, max: 100 }), // Competency score
        fc.float({ min: 0, max: 100 }), // KPI weight
        (kpiScore, competencyScore, kpiWeight) => {
          const competencyWeight = 100 - kpiWeight;
          const weightedKpiScore = (kpiScore * kpiWeight) / 100;
          const weightedCompetencyScore = (competencyScore * competencyWeight) / 100;
          const expected = weightedKpiScore + weightedCompetencyScore;
          
          const result = calculateOverallScore(kpiScore, competencyScore, kpiWeight);
          
          expect(Math.abs(result - expected)).toBeLessThan(0.01);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Feature: performance-management-system, Property 26: XSS Prevention
   * For any user input that is rendered in HTML, the system SHALL sanitize it
   */
  it('Property 26: sanitizes all user inputs to prevent XSS', () => {
    const xssPayloads = [
      '<script>alert("XSS")</script>',
      '<img src=x onerror=alert("XSS")>',
      '<svg onload=alert("XSS")>',
      'javascript:alert("XSS")',
      '<iframe src="javascript:alert(\'XSS\')">',
    ];

    fc.assert(
      fc.property(
        fc.constantFrom(...xssPayloads),
        fc.string(),
        (xssPayload, normalText) => {
          const input = normalText + xssPayload;
          const sanitized = sanitizeInput(input);
          
          // Ensure no script tags or event handlers remain
          expect(sanitized).not.toMatch(/<script/i);
          expect(sanitized).not.toMatch(/onerror=/i);
          expect(sanitized).not.toMatch(/onload=/i);
          expect(sanitized).not.toMatch(/javascript:/i);
        }
      ),
      { numRuns: 100 }
    );
  });

  /**
   * Feature: performance-management-system, Property 27: SQL Injection Prevention
   * For any database query, the system SHALL use parameterized queries
   */
  it('Property 27: prevents SQL injection through parameterized queries', () => {
    const sqlInjectionPayloads = [
      "' OR '1'='1",
      "'; DROP TABLE users; --",
      "' UNION SELECT * FROM users --",
      "admin'--",
      "' OR 1=1--",
    ];

    fc.assert(
      fc.property(
        fc.constantFrom(...sqlInjectionPayloads),
        async (maliciousInput) => {
          // Attempt to query with malicious input
          const result = await userService.findByEmail(maliciousInput);
          
          // Should return null/empty, not execute SQL injection
          expect(result).toBeNull();
          
          // Verify database integrity
          const userCount = await userService.count();
          expect(userCount).toBeGreaterThan(0); // Users table still exists
        }
      ),
      { numRuns: 100 }
    );
  });
});
```

### Unit Testing

**Backend Unit Tests (NestJS + Jest):**

```typescript
describe('SDBIPService', () => {
  let service: SDBIPService;
  let prisma: PrismaService;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        SDBIPService,
        {
          provide: PrismaService,
          useValue: {
            sDBIP: {
              create: jest.fn(),
              findUnique: jest.fn(),
              findMany: jest.fn(),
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
      const createDto: CreateSDBIPDto = {
        financial_year: '2026/2027',
        department_id: 'dept-uuid',
        is_top_level: false,
      };

      const expectedResult = {
        id: 'sdbip-uuid',
        ...createDto,
        version: 1,
        status: 'draft',
        createdAt: new Date(),
      };

      jest.spyOn(prisma.sDBIP, 'create').mockResolvedValue(expectedResult as any);

      const result = await service.create(createDto, 'user-uuid');

      expect(result).toEqual(expectedResult);
      expect(prisma.sDBIP.create).toHaveBeenCalledWith({
        data: {
          ...createDto,
          createdBy: 'user-uuid',
          status: 'draft',
          version: 1,
        },
      });
    });

    it('should throw ConflictException when active SDBIP exists', async () => {
      const createDto: CreateSDBIPDto = {
        financial_year: '2026/2027',
        department_id: 'dept-uuid',
        is_top_level: false,
      };

      jest.spyOn(prisma.sDBIP, 'findMany').mockResolvedValue([
        { id: 'existing-uuid', status: 'active' } as any,
      ]);

      await expect(service.create(createDto, 'user-uuid')).rejects.toThrow(
        ConflictException
      );
    });
  });

  describe('calculatePerformancePercentage', () => {
    it('should calculate percentage correctly', () => {
      expect(service.calculatePerformancePercentage(90, 100)).toBe(90);
      expect(service.calculatePerformancePercentage(100, 100)).toBe(100);
      expect(service.calculatePerformancePercentage(110, 100)).toBe(110);
    });

    it('should handle zero target gracefully', () => {
      expect(() => service.calculatePerformancePercentage(50, 0)).toThrow();
    });
  });
});
```

**Frontend Unit Tests (React + Jest + React Testing Library):**

```typescript
describe('SDBIPForm', () => {
  it('renders form fields correctly', () => {
    render(<SDBIPForm />);

    expect(screen.getByLabelText(/financial year/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/department/i)).toBeInTheDocument();
    expect(screen.getByRole('button', { name: /save/i })).toBeInTheDocument();
  });

  it('validates financial year format', async () => {
    render(<SDBIPForm />);

    const input = screen.getByLabelText(/financial year/i);
    await userEvent.type(input, '2026');
    await userEvent.click(screen.getByRole('button', { name: /save/i }));

    expect(await screen.findByText(/format must be YYYY\/YYYY/i)).toBeInTheDocument();
  });

  it('submits form with valid data', async () => {
    const mockCreate = jest.fn().mockResolvedValue({ id: 'sdbip-uuid' });
    jest.spyOn(opmsService, 'createSDBIP').mockImplementation(mockCreate);

    render(<SDBIPForm />);

    await userEvent.type(screen.getByLabelText(/financial year/i), '2026/2027');
    await userEvent.selectOptions(screen.getByLabelText(/department/i), 'dept-uuid');
    await userEvent.click(screen.getByRole('button', { name: /save/i }));

    await waitFor(() => {
      expect(mockCreate).toHaveBeenCalledWith({
        financial_year: '2026/2027',
        department_id: 'dept-uuid',
        is_top_level: false,
      });
    });
  });

  it('displays error message on submission failure', async () => {
    jest.spyOn(opmsService, 'createSDBIP').mockRejectedValue(
      new Error('Network error')
    );

    render(<SDBIPForm />);

    await userEvent.type(screen.getByLabelText(/financial year/i), '2026/2027');
    await userEvent.click(screen.getByRole('button', { name: /save/i }));

    expect(await screen.findByText(/error occurred/i)).toBeInTheDocument();
  });
});
```

### Integration Testing

**API Integration Tests:**

```typescript
describe('SDBIP API (e2e)', () => {
  let app: INestApplication;
  let prisma: PrismaService;
  let authToken: string;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();
    prisma = app.get<PrismaService>(PrismaService);
    
    await app.init();

    // Seed test data
    await seedTestData(prisma);

    // Get auth token
    const loginResponse = await request(app.getHttpServer())
      .post('/api/v1/auth/login')
      .send({ email: 'test@example.com', password: 'Test@1234' });
    
    authToken = loginResponse.body.data.access_token;
  });

  afterAll(async () => {
    await cleanupTestData(prisma);
    await app.close();
  });

  describe('POST /api/v1/opms/sdbip', () => {
    it('creates a new SDBIP', async () => {
      const createDto = {
        financial_year: '2026/2027',
        department_id: 'dept-uuid',
        is_top_level: false,
      };

      const response = await request(app.getHttpServer())
        .post('/api/v1/opms/sdbip')
        .set('Authorization', `Bearer ${authToken}`)
        .send(createDto)
        .expect(201);

      expect(response.body.success).toBe(true);
      expect(response.body.data).toMatchObject(createDto);
      expect(response.body.data.id).toBeDefined();
      expect(response.body.data.status).toBe('draft');
    });

    it('returns 400 for invalid financial year format', async () => {
      const response = await request(app.getHttpServer())
        .post('/api/v1/opms/sdbip')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          financial_year: '2026',
          department_id: 'dept-uuid',
        })
        .expect(400);

      expect(response.body.success).toBe(false);
      expect(response.body.error.code).toBe('VALIDATION_ERROR');
    });

    it('returns 409 when active SDBIP exists', async () => {
      // Create first SDBIP
      await request(app.getHttpServer())
        .post('/api/v1/opms/sdbip')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          financial_year: '2026/2027',
          department_id: 'dept-uuid',
        });

      // Attempt to create duplicate
      const response = await request(app.getHttpServer())
        .post('/api/v1/opms/sdbip')
        .set('Authorization', `Bearer ${authToken}`)
        .send({
          financial_year: '2026/2027',
          department_id: 'dept-uuid',
        })
        .expect(409);

      expect(response.body.error.code).toBe('CONFLICT');
    });

    it('returns 401 without authentication', async () => {
      await request(app.getHttpServer())
        .post('/api/v1/opms/sdbip')
        .send({
          financial_year: '2026/2027',
          department_id: 'dept-uuid',
        })
        .expect(401);
    });
  });
});
```

### End-to-End Testing

**E2E Tests (Playwright):**

```typescript
import { test, expect } from '@playwright/test';

test.describe('SDBIP Management', () => {
  test.beforeEach(async ({ page }) => {
    // Login
    await page.goto('/login');
    await page.fill('[name="email"]', 'test@example.com');
    await page.fill('[name="password"]', 'Test@1234');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('creates a new SDBIP', async ({ page }) => {
    // Navigate to SDBIP page
    await page.click('text=OPMS');
    await page.click('text=SDBIP Management');
    
    // Click new SDBIP button
    await page.click('button:has-text("New SDBIP")');
    
    // Fill form
    await page.fill('[name="financial_year"]', '2026/2027');
    await page.selectOption('[name="department_id"]', 'Corporate Services');
    
    // Submit
    await page.click('button:has-text("Save")');
    
    // Verify success
    await expect(page.locator('text=SDBIP created successfully')).toBeVisible();
    await expect(page).toHaveURL(/\/opms\/sdbip\/[a-f0-9-]+/);
  });

  test('validates financial year format', async ({ page }) => {
    await page.goto('/opms/sdbip/new');
    
    await page.fill('[name="financial_year"]', '2026');
    await page.click('button:has-text("Save")');
    
    await expect(page.locator('text=format must be YYYY/YYYY')).toBeVisible();
  });

  test('prevents duplicate active SDBIP', async ({ page }) => {
    // Create first SDBIP
    await page.goto('/opms/sdbip/new');
    await page.fill('[name="financial_year"]', '2026/2027');
    await page.selectOption('[name="department_id"]', 'Corporate Services');
    await page.click('button:has-text("Save")');
    await expect(page.locator('text=SDBIP created successfully')).toBeVisible();
    
    // Attempt to create duplicate
    await page.goto('/opms/sdbip/new');
    await page.fill('[name="financial_year"]', '2026/2027');
    await page.selectOption('[name="department_id"]', 'Corporate Services');
    await page.click('button:has-text("Save")');
    
    await expect(page.locator('text=already exists')).toBeVisible();
  });
});

test.describe('Performance Evaluation', () => {
  test('completes full evaluation workflow', async ({ page }) => {
    await page.goto('/login');
    await page.fill('[name="email"]', 'employee@example.com');
    await page.fill('[name="password"]', 'Test@1234');
    await page.click('button[type="submit"]');
    
    // Navigate to evaluations
    await page.click('text=IPMS');
    await page.click('text=My Evaluations');
    
    // Start self-evaluation
    await page.click('button:has-text("Start Self-Evaluation")');
    
    // Fill KPI scores
    await page.fill('[data-testid="kpi-achievement-0"]', '95');
    await page.fill('[data-testid="kpi-achievement-1"]', '88');
    
    // Fill competency ratings
    await page.selectOption('[data-testid="competency-rating-0"]', '4');
    await page.selectOption('[data-testid="competency-rating-1"]', '5');
    
    // Submit
    await page.click('button:has-text("Submit Evaluation")');
    
    // Verify submission
    await expect(page.locator('text=Evaluation submitted successfully')).toBeVisible();
    await expect(page.locator('[data-testid="evaluation-status"]')).toHaveText('Submitted');
  });
});
```

### Performance Testing

**Load Testing (k6):**

```javascript
import http from 'k6/http';
import { check, sleep } from 'k6';

export const options = {
  stages: [
    { duration: '2m', target: 500 },   // Ramp up to 500 users
    { duration: '5m', target: 2500 },  // Ramp up to 2500 users
    { duration: '10m', target: 2500 }, // Stay at 2500 users
    { duration: '2m', target: 0 },     // Ramp down
  ],
  thresholds: {
    http_req_duration: ['p(95)<3000'], // 95% of requests under 3s
    http_req_failed: ['rate<0.01'],    // Error rate under 1%
  },
};

export default function () {
  // Login
  const loginRes = http.post('https://api.example.com/api/v1/auth/login', {
    email: 'test@example.com',
    password: 'Test@1234',
  });

  check(loginRes, {
    'login successful': (r) => r.status === 200,
  });

  const token = loginRes.json('data.access_token');

  // Get dashboard
  const dashboardRes = http.get('https://api.example.com/api/v1/dashboard', {
    headers: { Authorization: `Bearer ${token}` },
  });

  check(dashboardRes, {
    'dashboard loaded': (r) => r.status === 200,
    'response time OK': (r) => r.timings.duration < 3000,
  });

  sleep(1);
}
```

### Test Coverage Requirements

**Coverage Targets:**
- Overall code coverage: >80%
- Critical business logic: >90%
- API endpoints: 100%
- Error handling paths: >85%

**Coverage Reporting:**
```bash
# Generate coverage report
npm run test:cov

# View coverage report
open coverage/lcov-report/index.html
```

### Continuous Integration

**CI Pipeline (GitHub Actions):**

```yaml
name: CI

on: [push, pull_request]

jobs:
  test:
    runs-on: ubuntu-latest
    
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_PASSWORD: postgres
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
      
      redis:
        image: redis:7
        options: >-
          --health-cmd "redis-cli ping"
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: npm ci
      
      - name: Run linter
        run: npm run lint
      
      - name: Run unit tests
        run: npm run test:unit
      
      - name: Run property-based tests
        run: npm run test:property
      
      - name: Run integration tests
        run: npm run test:integration
        env:
          DATABASE_URL: postgresql://postgres:postgres@localhost:5432/test
          REDIS_URL: redis://localhost:6379
      
      - name: Generate coverage report
        run: npm run test:cov
      
      - name: Upload coverage to Codecov
        uses: codecov/codecov-action@v3
        with:
          files: ./coverage/lcov.info
      
      - name: Check coverage thresholds
        run: |
          COVERAGE=$(cat coverage/coverage-summary.json | jq '.total.lines.pct')
          if (( $(echo "$COVERAGE < 80" | bc -l) )); then
            echo "Coverage $COVERAGE% is below 80% threshold"
            exit 1
          fi
```

---

## Security Design

### Authentication Implementation

**JWT Token Strategy:**

```typescript
// JWT configuration
const jwtConfig = {
  secret: process.env.JWT_SECRET,
  signOptions: {
    expiresIn: '1h',           // Access token expires in 1 hour
    algorithm: 'HS256',
    issuer: 'performance-mgmt-system',
    audience: 'performance-mgmt-api',
  },
};

// Refresh token configuration
const refreshTokenConfig = {
  secret: process.env.REFRESH_TOKEN_SECRET,
  expiresIn: '7d',             // Refresh token expires in 7 days
};

// JWT payload structure
interface JwtPayload {
  sub: string;                 // User ID
  email: string;
  roles: string[];
  permissions: string[];
  iat: number;                 // Issued at
  exp: number;                 // Expiration
}
```

**Authentication Service:**

```typescript
@Injectable()
export class AuthService {
  constructor(
    private prisma: PrismaService,
    private jwtService: JwtService,
    private ldapService: LdapService,
    private auditService: AuditService,
  ) {}

  async login(email: string, password: string, ip: string): Promise<AuthResponse> {
    // Check for account lockout
    const lockout = await this.checkAccountLockout(email);
    if (lockout.isLocked) {
      throw new UnauthorizedException('Account is locked. Try again later.');
    }

    // Authenticate user
    const user = await this.validateUser(email, password);
    if (!user) {
      await this.recordFailedAttempt(email, ip);
      throw new UnauthorizedException('Invalid credentials');
    }

    // Check password expiry
    if (this.isPasswordExpired(user.passwordUpdatedAt)) {
      return {
        requiresPasswordChange: true,
        userId: user.id,
      };
    }

    // Generate tokens
    const tokens = await this.generateTokens(user);

    // Update last login
    await this.prisma.user.update({
      where: { id: user.id },
      data: { lastLogin: new Date() },
    });

    // Log successful login
    await this.auditService.log({
      userId: user.id,
      action: 'login',
      ipAddress: ip,
    });

    return {
      access_token: tokens.accessToken,
      refresh_token: tokens.refreshToken,
      user: this.sanitizeUser(user),
    };
  }

  async validateUser(email: string, password: string): Promise<User | null> {
    const user = await this.prisma.user.findUnique({
      where: { email },
      include: { roles: { include: { role: true } } },
    });

    if (!user || !user.isActive) {
      return null;
    }

    // Verify password
    const isValid = await bcrypt.compare(password, user.passwordHash);
    if (!isValid) {
      return null;
    }

    return user;
  }

  async generateTokens(user: User): Promise<Tokens> {
    const payload: JwtPayload = {
      sub: user.id,
      email: user.email,
      roles: user.roles.map(r => r.role.name),
      permissions: this.extractPermissions(user.roles),
      iat: Math.floor(Date.now() / 1000),
      exp: Math.floor(Date.now() / 1000) + 3600,
    };

    const accessToken = this.jwtService.sign(payload);
    const refreshToken = this.jwtService.sign(
      { sub: user.id },
      { secret: refreshTokenConfig.secret, expiresIn: refreshTokenConfig.expiresIn }
    );

    // Store refresh token
    await this.storeRefreshToken(user.id, refreshToken);

    return { accessToken, refreshToken };
  }

  async checkAccountLockout(email: string): Promise<LockoutStatus> {
    const attempts = await this.prisma.loginAttempt.findMany({
      where: {
        email,
        createdAt: { gte: new Date(Date.now() - 15 * 60 * 1000) }, // Last 15 minutes
      },
    });

    const failedAttempts = attempts.filter(a => !a.success).length;

    if (failedAttempts >= 5) {
      const lastAttempt = attempts[attempts.length - 1];
      const lockoutEnd = new Date(lastAttempt.createdAt.getTime() + 30 * 60 * 1000);
      
      return {
        isLocked: new Date() < lockoutEnd,
        lockoutEnd,
        failedAttempts,
      };
    }

    return { isLocked: false, failedAttempts };
  }

  isPasswordExpired(passwordUpdatedAt: Date): boolean {
    const daysSinceUpdate = (Date.now() - passwordUpdatedAt.getTime()) / (1000 * 60 * 60 * 24);
    return daysSinceUpdate > 90;
  }
}
```

**LDAP/Active Directory Integration:**

```typescript
@Injectable()
export class LdapService {
  private client: Client;

  constructor() {
    this.client = createClient({
      url: process.env.LDAP_URL,
      tlsOptions: {
        rejectUnauthorized: true,
      },
    });
  }

  async authenticate(username: string, password: string): Promise<LdapUser | null> {
    try {
      // Bind with service account
      await this.client.bind(
        process.env.LDAP_BIND_DN,
        process.env.LDAP_BIND_PASSWORD
      );

      // Search for user
      const searchResult = await this.client.search(
        process.env.LDAP_USER_SEARCH_BASE,
        {
          filter: `(sAMAccountName=${username})`,
          scope: 'sub',
          attributes: ['mail', 'givenName', 'sn', 'employeeNumber', 'department'],
        }
      );

      if (searchResult.length === 0) {
        return null;
      }

      const userDn = searchResult[0].dn;

      // Authenticate user
      await this.client.bind(userDn, password);

      return {
        email: searchResult[0].mail,
        firstName: searchResult[0].givenName,
        lastName: searchResult[0].sn,
        employeeNumber: searchResult[0].employeeNumber,
        department: searchResult[0].department,
      };
    } catch (error) {
      return null;
    } finally {
      await this.client.unbind();
    }
  }

  async syncUsers(): Promise<void> {
    // Daily sync of user data from LDAP
    const ldapUsers = await this.getAllUsers();
    
    for (const ldapUser of ldapUsers) {
      await this.prisma.user.upsert({
        where: { email: ldapUser.email },
        update: {
          firstName: ldapUser.firstName,
          lastName: ldapUser.lastName,
          jobTitle: ldapUser.jobTitle,
          department: ldapUser.department,
        },
        create: {
          email: ldapUser.email,
          employeeNumber: ldapUser.employeeNumber,
          firstName: ldapUser.firstName,
          lastName: ldapUser.lastName,
          jobTitle: ldapUser.jobTitle,
          department: ldapUser.department,
          isActive: true,
        },
      });
    }
  }
}
```

### Authorization Implementation

**Role-Based Access Control (RBAC):**

```typescript
// Permission definitions
enum Permission {
  // OPMS permissions
  SDBIP_CREATE = 'sdbip:create',
  SDBIP_READ = 'sdbip:read',
  SDBIP_UPDATE = 'sdbip:update',
  SDBIP_DELETE = 'sdbip:delete',
  SDBIP_APPROVE = 'sdbip:approve',
  
  KPI_CREATE = 'kpi:create',
  KPI_READ = 'kpi:read',
  KPI_UPDATE = 'kpi:update',
  KPI_DELETE = 'kpi:delete',
  
  PERFORMANCE_REPORT = 'performance:report',
  PERFORMANCE_APPROVE = 'performance:approve',
  
  // IPMS permissions
  PLAN_CREATE = 'plan:create',
  PLAN_READ = 'plan:read',
  PLAN_UPDATE = 'plan:update',
  PLAN_APPROVE = 'plan:approve',
  
  EVALUATION_CREATE = 'evaluation:create',
  EVALUATION_READ = 'evaluation:read',
  EVALUATION_UPDATE = 'evaluation:update',
  EVALUATION_APPROVE = 'evaluation:approve',
  
  MODERATION_PERFORM = 'moderation:perform',
  
  // Admin permissions
  USER_MANAGE = 'user:manage',
  ROLE_MANAGE = 'role:manage',
  SYSTEM_CONFIG = 'system:config',
  
  // Reporting permissions
  REPORT_GENERATE = 'report:generate',
  REPORT_EXPORT = 'report:export',
}

// Role definitions
const rolePermissions = {
  Administrator: [
    Permission.USER_MANAGE,
    Permission.ROLE_MANAGE,
    Permission.SYSTEM_CONFIG,
    Permission.SDBIP_CREATE,
    Permission.SDBIP_READ,
    Permission.SDBIP_UPDATE,
    Permission.SDBIP_DELETE,
    Permission.REPORT_GENERATE,
    Permission.REPORT_EXPORT,
  ],
  
  Municipal_Manager: [
    Permission.SDBIP_READ,
    Permission.SDBIP_APPROVE,
    Permission.PERFORMANCE_APPROVE,
    Permission.REPORT_GENERATE,
    Permission.REPORT_EXPORT,
  ],
  
  Director: [
    Permission.SDBIP_CREATE,
    Permission.SDBIP_READ,
    Permission.SDBIP_UPDATE,
    Permission.SDBIP_APPROVE,
    Permission.KPI_CREATE,
    Permission.KPI_READ,
    Permission.KPI_UPDATE,
    Permission.PERFORMANCE_REPORT,
    Permission.PERFORMANCE_APPROVE,
    Permission.EVALUATION_APPROVE,
    Permission.MODERATION_PERFORM,
    Permission.REPORT_GENERATE,
  ],
  
  Manager: [
    Permission.SDBIP_READ,
    Permission.KPI_READ,
    Permission.PERFORMANCE_REPORT,
    Permission.PLAN_CREATE,
    Permission.PLAN_READ,
    Permission.PLAN_UPDATE,
    Permission.PLAN_APPROVE,
    Permission.EVALUATION_CREATE,
    Permission.EVALUATION_READ,
    Permission.EVALUATION_UPDATE,
    Permission.REPORT_GENERATE,
  ],
  
  Employee: [
    Permission.SDBIP_READ,
    Permission.KPI_READ,
    Permission.PLAN_READ,
    Permission.PLAN_UPDATE,
    Permission.EVALUATION_CREATE,
    Permission.EVALUATION_READ,
    Permission.EVALUATION_UPDATE,
  ],
  
  Performance_Officer: [
    Permission.SDBIP_CREATE,
    Permission.SDBIP_READ,
    Permission.SDBIP_UPDATE,
    Permission.KPI_CREATE,
    Permission.KPI_READ,
    Permission.KPI_UPDATE,
    Permission.PERFORMANCE_REPORT,
    Permission.REPORT_GENERATE,
    Permission.REPORT_EXPORT,
  ],
  
  Auditor: [
    Permission.SDBIP_READ,
    Permission.KPI_READ,
    Permission.PERFORMANCE_READ,
    Permission.PLAN_READ,
    Permission.EVALUATION_READ,
    Permission.REPORT_GENERATE,
    Permission.REPORT_EXPORT,
  ],
};

// Authorization guard
@Injectable()
export class PermissionsGuard implements CanActivate {
  constructor(private reflector: Reflector) {}

  canActivate(context: ExecutionContext): boolean {
    const requiredPermissions = this.reflector.get<Permission[]>(
      'permissions',
      context.getHandler()
    );

    if (!requiredPermissions) {
      return true;
    }

    const request = context.switchToHttp().getRequest();
    const user = request.user;

    return requiredPermissions.every(permission =>
      user.permissions.includes(permission)
    );
  }
}

// Usage in controllers
@Controller('opms/sdbip')
@UseGuards(JwtAuthGuard, PermissionsGuard)
export class SDBIPController {
  @Post()
  @Permissions(Permission.SDBIP_CREATE)
  async create(@Body() createDto: CreateSDBIPDto, @User() user: JwtPayload) {
    return this.sdbipService.create(createDto, user.sub);
  }

  @Get()
  @Permissions(Permission.SDBIP_READ)
  async findAll(@Query() query: QuerySDBIPDto) {
    return this.sdbipService.findAll(query);
  }

  @Put(':id')
  @Permissions(Permission.SDBIP_UPDATE)
  async update(@Param('id') id: string, @Body() updateDto: UpdateSDBIPDto) {
    return this.sdbipService.update(id, updateDto);
  }

  @Post(':id/approve')
  @Permissions(Permission.SDBIP_APPROVE)
  async approve(@Param('id') id: string, @User() user: JwtPayload) {
    return this.sdbipService.approve(id, user.sub);
  }
}
```

### Data Encryption

**Encryption at Rest:**

```typescript
// Encrypt sensitive fields before storing
@Injectable()
export class EncryptionService {
  private algorithm = 'aes-256-gcm';
  private key: Buffer;

  constructor() {
    this.key = Buffer.from(process.env.ENCRYPTION_KEY, 'hex');
  }

  encrypt(text: string): string {
    const iv = crypto.randomBytes(16);
    const cipher = crypto.createCipheriv(this.algorithm, this.key, iv);
    
    let encrypted = cipher.update(text, 'utf8', 'hex');
    encrypted += cipher.final('hex');
    
    const authTag = cipher.getAuthTag();
    
    return `${iv.toString('hex')}:${authTag.toString('hex')}:${encrypted}`;
  }

  decrypt(encryptedText: string): string {
    const [ivHex, authTagHex, encrypted] = encryptedText.split(':');
    
    const iv = Buffer.from(ivHex, 'hex');
    const authTag = Buffer.from(authTagHex, 'hex');
    const decipher = crypto.createDecipheriv(this.algorithm, this.key, iv);
    
    decipher.setAuthTag(authTag);
    
    let decrypted = decipher.update(encrypted, 'hex', 'utf8');
    decrypted += decipher.final('utf8');
    
    return decrypted;
  }
}

// Usage in models
@Injectable()
export class UserService {
  constructor(
    private prisma: PrismaService,
    private encryption: EncryptionService,
  ) {}

  async create(data: CreateUserDto): Promise<User> {
    // Encrypt sensitive fields
    const encryptedIdNumber = data.idNumber
      ? this.encryption.encrypt(data.idNumber)
      : null;

    return this.prisma.user.create({
      data: {
        ...data,
        idNumber: encryptedIdNumber,
        passwordHash: await bcrypt.hash(data.password, 12),
      },
    });
  }

  async findById(id: string): Promise<User> {
    const user = await this.prisma.user.findUnique({ where: { id } });
    
    if (user && user.idNumber) {
      user.idNumber = this.encryption.decrypt(user.idNumber);
    }
    
    return user;
  }
}
```

**Encryption in Transit:**

```typescript
// TLS configuration (server.ts)
import * as https from 'https';
import * as fs from 'fs';

const httpsOptions = {
  key: fs.readFileSync(process.env.SSL_KEY_PATH),
  cert: fs.readFileSync(process.env.SSL_CERT_PATH),
  minVersion: 'TLSv1.3',
  ciphers: [
    'TLS_AES_256_GCM_SHA384',
    'TLS_CHACHA20_POLY1305_SHA256',
    'TLS_AES_128_GCM_SHA256',
  ].join(':'),
};

const server = https.createServer(httpsOptions, app);
```

### Input Validation and Sanitization

**XSS Prevention:**

```typescript
import * as DOMPurify from 'isomorphic-dompurify';

@Injectable()
export class SanitizationService {
  sanitizeHtml(dirty: string): string {
    return DOMPurify.sanitize(dirty, {
      ALLOWED_TAGS: ['b', 'i', 'em', 'strong', 'p', 'br'],
      ALLOWED_ATTR: [],
    });
  }

  sanitizeInput(input: string): string {
    // Remove any HTML tags
    return input.replace(/<[^>]*>/g, '');
  }

  sanitizeObject(obj: any): any {
    if (typeof obj === 'string') {
      return this.sanitizeInput(obj);
    }
    
    if (Array.isArray(obj)) {
      return obj.map(item => this.sanitizeObject(item));
    }
    
    if (typeof obj === 'object' && obj !== null) {
      const sanitized: any = {};
      for (const key in obj) {
        sanitized[key] = this.sanitizeObject(obj[key]);
      }
      return sanitized;
    }
    
    return obj;
  }
}

// Global sanitization interceptor
@Injectable()
export class SanitizationInterceptor implements NestInterceptor {
  constructor(private sanitization: SanitizationService) {}

  intercept(context: ExecutionContext, next: CallHandler): Observable<any> {
    const request = context.switchToHttp().getRequest();
    
    if (request.body) {
      request.body = this.sanitization.sanitizeObject(request.body);
    }
    
    return next.handle();
  }
}
```

**SQL Injection Prevention:**

```typescript
// Prisma automatically uses parameterized queries
// Example of safe query
async findByEmail(email: string): Promise<User | null> {
  // This is safe - Prisma parameterizes the query
  return this.prisma.user.findUnique({
    where: { email },
  });
}

// Raw queries should use parameterization
async customQuery(departmentId: string): Promise<any[]> {
  // Safe - uses parameterized query
  return this.prisma.$queryRaw`
    SELECT * FROM users
    WHERE department_id = ${departmentId}
  `;
}

// NEVER do this (vulnerable to SQL injection):
// const query = `SELECT * FROM users WHERE email = '${email}'`;
```

### Rate Limiting

```typescript
import { ThrottlerModule, ThrottlerGuard } from '@nestjs/throttler';

// Global rate limiting configuration
@Module({
  imports: [
    ThrottlerModule.forRoot({
      ttl: 60,           // Time window in seconds
      limit: 100,        // Max requests per window
    }),
  ],
})
export class AppModule {}

// Apply rate limiting to specific endpoints
@Controller('auth')
@UseGuards(ThrottlerGuard)
export class AuthController {
  @Post('login')
  @Throttle(5, 900)    // 5 requests per 15 minutes
  async login(@Body() loginDto: LoginDto) {
    return this.authService.login(loginDto);
  }

  @Post('forgot-password')
  @Throttle(3, 3600)   // 3 requests per hour
  async forgotPassword(@Body() dto: ForgotPasswordDto) {
    return this.authService.forgotPassword(dto);
  }
}
```

### POPIA Compliance Implementation

```typescript
@Injectable()
export class PopiaService {
  constructor(private prisma: PrismaService) {}

  // Data subject access request
  async exportUserData(userId: string): Promise<UserDataExport> {
    const user = await this.prisma.user.findUnique({
      where: { id: userId },
      include: {
        performancePlans: true,
        evaluations: true,
        auditLogs: true,
      },
    });

    return {
      personalInfo: {
        email: user.email,
        firstName: user.firstName,
        lastName: user.lastName,
        idNumber: user.idNumber,
        jobTitle: user.jobTitle,
      },
      performanceData: user.performancePlans,
      evaluations: user.evaluations,
      auditTrail: user.auditLogs,
      exportDate: new Date(),
    };
  }

  // Data deletion request (where legally permitted)
  async anonymizeUserData(userId: string): Promise<void> {
    await this.prisma.$transaction([
      // Anonymize personal information
      this.prisma.user.update({
        where: { id: userId },
        data: {
          email: `deleted-${userId}@anonymized.local`,
          firstName: 'Deleted',
          lastName: 'User',
          idNumber: null,
          isActive: false,
        },
      }),
      
      // Keep performance data but anonymize
      this.prisma.performancePlan.updateMany({
        where: { employeeId: userId },
        data: {
          // Keep records for compliance but mark as anonymized
        },
      }),
    ]);

    // Log the anonymization
    await this.auditService.log({
      userId,
      action: 'data_anonymization',
      details: 'User data anonymized per POPIA request',
    });
  }

  // Consent management
  async recordConsent(userId: string, consentType: string): Promise<void> {
    await this.prisma.consent.create({
      data: {
        userId,
        consentType,
        consentGiven: true,
        consentDate: new Date(),
      },
    });
  }

  async checkConsent(userId: string, consentType: string): Promise<boolean> {
    const consent = await this.prisma.consent.findFirst({
      where: {
        userId,
        consentType,
        consentGiven: true,
      },
    });

    return !!consent;
  }
}
```

---

## Deployment Architecture

### Container Configuration

**Docker Compose (Development):**

```yaml
version: '3.8'

services:
  frontend:
    build:
      context: ./frontend
      dockerfile: Dockerfile.dev
    ports:
      - "3000:3000"
    volumes:
      - ./frontend:/app
      - /app/node_modules
    environment:
      - VITE_API_URL=http://localhost:4000
      - VITE_WS_URL=ws://localhost:4000
    depends_on:
      - backend

  backend:
    build:
      context: ./backend
      dockerfile: Dockerfile.dev
    ports:
      - "4000:4000"
    volumes:
      - ./backend:/app
      - /app/node_modules
    environment:
      - NODE_ENV=development
      - DATABASE_URL=postgresql://postgres:postgres@db:5432/perfmgmt
      - REDIS_URL=redis://redis:6379
      - JWT_SECRET=${JWT_SECRET}
      - ENCRYPTION_KEY=${ENCRYPTION_KEY}
    depends_on:
      - db
      - redis

  db:
    image: postgres:16-alpine
    ports:
      - "5432:5432"
    environment:
      - POSTGRES_DB=perfmgmt
      - POSTGRES_USER=postgres
      - POSTGRES_PASSWORD=postgres
    volumes:
      - postgres_data:/var/lib/postgresql/data
      - ./scripts/init-db.sql:/docker-entrypoint-initdb.d/init.sql

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data
    command: redis-server --appendonly yes

  nginx:
    image: nginx:alpine
    ports:
      - "80:80"
      - "443:443"
    volumes:
      - ./nginx/nginx.conf:/etc/nginx/nginx.conf
      - ./nginx/ssl:/etc/nginx/ssl
    depends_on:
      - frontend
      - backend

volumes:
  postgres_data:
  redis_data:
```

**Production Dockerfile (Backend):**

```dockerfile
# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./
COPY prisma ./prisma/

# Install dependencies
RUN npm ci --only=production && \
    npm cache clean --force

# Copy source code
COPY . .

# Generate Prisma client
RUN npx prisma generate

# Build application
RUN npm run build

# Production stage
FROM node:20-alpine

WORKDIR /app

# Install dumb-init for proper signal handling
RUN apk add --no-cache dumb-init

# Create non-root user
RUN addgroup -g 1001 -S nodejs && \
    adduser -S nodejs -u 1001

# Copy built application
COPY --from=builder --chown=nodejs:nodejs /app/dist ./dist
COPY --from=builder --chown=nodejs:nodejs /app/node_modules ./node_modules
COPY --from=builder --chown=nodejs:nodejs /app/prisma ./prisma
COPY --from=builder --chown=nodejs:nodejs /app/package*.json ./

# Switch to non-root user
USER nodejs

# Expose port
EXPOSE 4000

# Health check
HEALTHCHECK --interval=30s --timeout=3s --start-period=40s \
  CMD node -e "require('http').get('http://localhost:4000/health', (r) => {process.exit(r.statusCode === 200 ? 0 : 1)})"

# Start application
ENTRYPOINT ["dumb-init", "--"]
CMD ["node", "dist/main.js"]
```

**Production Dockerfile (Frontend):**

```dockerfile
# Build stage
FROM node:20-alpine AS builder

WORKDIR /app

# Copy package files
COPY package*.json ./

# Install dependencies
RUN npm ci && npm cache clean --force

# Copy source code
COPY . .

# Build application
RUN npm run build

# Production stage
FROM nginx:alpine

# Copy built files
COPY --from=builder /app/dist /usr/share/nginx/html

# Copy nginx configuration
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Expose port
EXPOSE 80

# Health check
HEALTHCHECK --interval=30s --timeout=3s \
  CMD wget --quiet --tries=1 --spider http://localhost/health || exit 1

# Start nginx
CMD ["nginx", "-g", "daemon off;"]
```

### Kubernetes Deployment

**Backend Deployment:**

```yaml
apiVersion: apps/v1
kind: Deployment
metadata:
  name: backend
  namespace: performance-mgmt
spec:
  replicas: 3
  selector:
    matchLabels:
      app: backend
  template:
    metadata:
      labels:
        app: backend
    spec:
      containers:
      - name: backend
        image: performance-mgmt/backend:latest
        ports:
        - containerPort: 4000
        env:
        - name: NODE_ENV
          value: "production"
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: database-secret
              key: url
        - name: REDIS_URL
          valueFrom:
            secretKeyRef:
              name: redis-secret
              key: url
        - name: JWT_SECRET
          valueFrom:
            secretKeyRef:
              name: jwt-secret
              key: secret
        resources:
          requests:
            memory: "512Mi"
            cpu: "500m"
          limits:
            memory: "1Gi"
            cpu: "1000m"
        livenessProbe:
          httpGet:
            path: /health
            port: 4000
          initialDelaySeconds: 30
          periodSeconds: 10
        readinessProbe:
          httpGet:
            path: /health
            port: 4000
          initialDelaySeconds: 10
          periodSeconds: 5
---
apiVersion: v1
kind: Service
metadata:
  name: backend-service
  namespace: performance-mgmt
spec:
  selector:
    app: backend
  ports:
  - protocol: TCP
    port: 4000
    targetPort: 4000
  type: ClusterIP
```

**Horizontal Pod Autoscaler:**

```yaml
apiVersion: autoscaling/v2
kind: HorizontalPodAutoscaler
metadata:
  name: backend-hpa
  namespace: performance-mgmt
spec:
  scaleTargetRef:
    apiVersion: apps/v1
    kind: Deployment
    name: backend
  minReplicas: 3
  maxReplicas: 15
  metrics:
  - type: Resource
    resource:
      name: cpu
      target:
        type: Utilization
        averageUtilization: 70
  - type: Resource
    resource:
      name: memory
      target:
        type: Utilization
        averageUtilization: 80
  behavior:
    scaleDown:
      stabilizationWindowSeconds: 300
      policies:
      - type: Percent
        value: 50
        periodSeconds: 60
    scaleUp:
      stabilizationWindowSeconds: 0
      policies:
      - type: Percent
        value: 100
        periodSeconds: 30
      - type: Pods
        value: 2
        periodSeconds: 30
      selectPolicy: Max
```

**Ingress Configuration:**

```yaml
apiVersion: networking.k8s.io/v1
kind: Ingress
metadata:
  name: performance-mgmt-ingress
  namespace: performance-mgmt
  annotations:
    kubernetes.io/ingress.class: nginx
    cert-manager.io/cluster-issuer: letsencrypt-prod
    nginx.ingress.kubernetes.io/ssl-redirect: "true"
    nginx.ingress.kubernetes.io/force-ssl-redirect: "true"
    nginx.ingress.kubernetes.io/rate-limit: "100"
spec:
  tls:
  - hosts:
    - performance.drakenstein.gov.za
    secretName: performance-mgmt-tls
  rules:
  - host: performance.drakenstein.gov.za
    http:
      paths:
      - path: /api
        pathType: Prefix
        backend:
          service:
            name: backend-service
            port:
              number: 4000
      - path: /
        pathType: Prefix
        backend:
          service:
            name: frontend-service
            port:
              number: 80
```

### CI/CD Pipeline

**GitHub Actions Workflow:**

```yaml
name: CI/CD Pipeline

on:
  push:
    branches: [main, develop]
  pull_request:
    branches: [main, develop]

env:
  REGISTRY: ghcr.io
  IMAGE_NAME: ${{ github.repository }}

jobs:
  test:
    runs-on: ubuntu-latest
    
    services:
      postgres:
        image: postgres:16
        env:
          POSTGRES_PASSWORD: postgres
          POSTGRES_DB: test
        options: >-
          --health-cmd pg_isready
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 5432:5432
      
      redis:
        image: redis:7
        options: >-
          --health-cmd "redis-cli ping"
          --health-interval 10s
          --health-timeout 5s
          --health-retries 5
        ports:
          - 6379:6379
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '20'
          cache: 'npm'
      
      - name: Install dependencies
        run: |
          cd backend
          npm ci
      
      - name: Run linter
        run: |
          cd backend
          npm run lint
      
      - name: Run tests
        run: |
          cd backend
          npm run test:cov
        env:
          DATABASE_URL: postgresql://postgres:postgres@localhost:5432/test
          REDIS_URL: redis://localhost:6379
      
      - name: Upload coverage
        uses: codecov/codecov-action@v3
        with:
          files: ./backend/coverage/lcov.info
      
      - name: SonarCloud Scan
        uses: SonarSource/sonarcloud-github-action@master
        env:
          GITHUB_TOKEN: ${{ secrets.GITHUB_TOKEN }}
          SONAR_TOKEN: ${{ secrets.SONAR_TOKEN }}

  build:
    needs: test
    runs-on: ubuntu-latest
    if: github.event_name == 'push'
    
    permissions:
      contents: read
      packages: write
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Log in to Container Registry
        uses: docker/login-action@v2
        with:
          registry: ${{ env.REGISTRY }}
          username: ${{ github.actor }}
          password: ${{ secrets.GITHUB_TOKEN }}
      
      - name: Extract metadata
        id: meta
        uses: docker/metadata-action@v4
        with:
          images: ${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}
      
      - name: Build and push Backend image
        uses: docker/build-push-action@v4
        with:
          context: ./backend
          push: true
          tags: ${{ steps.meta.outputs.tags }}-backend
          labels: ${{ steps.meta.outputs.labels }}
      
      - name: Build and push Frontend image
        uses: docker/build-push-action@v4
        with:
          context: ./frontend
          push: true
          tags: ${{ steps.meta.outputs.tags }}-frontend
          labels: ${{ steps.meta.outputs.labels }}

  deploy-staging:
    needs: build
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/develop'
    environment: staging
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Configure kubectl
        uses: azure/k8s-set-context@v3
        with:
          method: kubeconfig
          kubeconfig: ${{ secrets.KUBE_CONFIG_STAGING }}
      
      - name: Deploy to staging
        run: |
          kubectl set image deployment/backend backend=${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}:develop-backend -n performance-mgmt-staging
          kubectl set image deployment/frontend frontend=${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}:develop-frontend -n performance-mgmt-staging
          kubectl rollout status deployment/backend -n performance-mgmt-staging
          kubectl rollout status deployment/frontend -n performance-mgmt-staging
      
      - name: Run smoke tests
        run: |
          npm run test:e2e:staging

  deploy-production:
    needs: build
    runs-on: ubuntu-latest
    if: github.ref == 'refs/heads/main'
    environment: production
    
    steps:
      - uses: actions/checkout@v3
      
      - name: Configure kubectl
        uses: azure/k8s-set-context@v3
        with:
          method: kubeconfig
          kubeconfig: ${{ secrets.KUBE_CONFIG_PROD }}
      
      - name: Deploy to production (Blue-Green)
        run: |
          # Deploy to green environment
          kubectl set image deployment/backend-green backend=${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}:main-backend -n performance-mgmt
          kubectl set image deployment/frontend-green frontend=${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}:main-frontend -n performance-mgmt
          
          # Wait for rollout
          kubectl rollout status deployment/backend-green -n performance-mgmt
          kubectl rollout status deployment/frontend-green -n performance-mgmt
          
          # Run smoke tests on green
          npm run test:smoke:green
          
          # Switch traffic to green
          kubectl patch service backend-service -p '{"spec":{"selector":{"version":"green"}}}' -n performance-mgmt
          kubectl patch service frontend-service -p '{"spec":{"selector":{"version":"green"}}}' -n performance-mgmt
          
          # Wait and monitor
          sleep 60
          
          # If successful, update blue to match green for next deployment
          kubectl set image deployment/backend-blue backend=${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}:main-backend -n performance-mgmt
          kubectl set image deployment/frontend-blue frontend=${{ env.REGISTRY }}/${{ env.IMAGE_NAME }}:main-frontend -n performance-mgmt
```

### Database Migration Strategy

**Prisma Migration Workflow:**

```typescript
// Migration script (migrate.ts)
import { PrismaClient } from '@prisma/client';
import { exec } from 'child_process';
import { promisify } from 'util';

const execAsync = promisify(exec);
const prisma = new PrismaClient();

async function migrate() {
  try {
    console.log('Starting database migration...');
    
    // Run Prisma migrations
    await execAsync('npx prisma migrate deploy');
    
    console.log('Migration completed successfully');
    
    // Run data migrations if needed
    await runDataMigrations();
    
  } catch (error) {
    console.error('Migration failed:', error);
    process.exit(1);
  } finally {
    await prisma.$disconnect();
  }
}

async function runDataMigrations() {
  // Example: Migrate existing data to new format
  console.log('Running data migrations...');
  
  // Add custom data migration logic here
  
  console.log('Data migrations completed');
}

migrate();
```

**Kubernetes Job for Migrations:**

```yaml
apiVersion: batch/v1
kind: Job
metadata:
  name: db-migration
  namespace: performance-mgmt
spec:
  template:
    spec:
      containers:
      - name: migration
        image: performance-mgmt/backend:latest
        command: ["npm", "run", "migrate"]
        env:
        - name: DATABASE_URL
          valueFrom:
            secretKeyRef:
              name: database-secret
              key: url
      restartPolicy: OnFailure
  backoffLimit: 3
```

### Monitoring and Observability

**Prometheus Configuration:**

```yaml
apiVersion: v1
kind: ConfigMap
metadata:
  name: prometheus-config
  namespace: monitoring
data:
  prometheus.yml: |
    global:
      scrape_interval: 15s
      evaluation_interval: 15s
    
    scrape_configs:
      - job_name: 'backend'
        kubernetes_sd_configs:
          - role: pod
            namespaces:
              names:
                - performance-mgmt
        relabel_configs:
          - source_labels: [__meta_kubernetes_pod_label_app]
            action: keep
            regex: backend
          - source_labels: [__meta_kubernetes_pod_name]
            target_label: pod
          - source_labels: [__meta_kubernetes_namespace]
            target_label: namespace
```

**Grafana Dashboard (JSON):**

```json
{
  "dashboard": {
    "title": "Performance Management System",
    "panels": [
      {
        "title": "Request Rate",
        "targets": [
          {
            "expr": "rate(http_requests_total[5m])"
          }
        ]
      },
      {
        "title": "Response Time (p95)",
        "targets": [
          {
            "expr": "histogram_quantile(0.95, rate(http_request_duration_seconds_bucket[5m]))"
          }
        ]
      },
      {
        "title": "Error Rate",
        "targets": [
          {
            "expr": "rate(http_requests_total{status=~\"5..\"}[5m])"
          }
        ]
      },
      {
        "title": "Active Users",
        "targets": [
          {
            "expr": "active_users"
          }
        ]
      }
    ]
  }
}
```

### Backup and Disaster Recovery

**Automated Backup Script:**

```bash
#!/bin/bash
# backup.sh

set -e

TIMESTAMP=$(date +%Y%m%d_%H%M%S)
BACKUP_DIR="/backups"
S3_BUCKET="s3://performance-mgmt-backups"

# Database backup
echo "Starting database backup..."
pg_dump $DATABASE_URL | gzip > "$BACKUP_DIR/db_backup_$TIMESTAMP.sql.gz"

# Upload to S3
echo "Uploading to S3..."
aws s3 cp "$BACKUP_DIR/db_backup_$TIMESTAMP.sql.gz" "$S3_BUCKET/daily/"

# Keep only last 30 days locally
find $BACKUP_DIR -name "db_backup_*.sql.gz" -mtime +30 -delete

# Archive to Glacier after 30 days
aws s3 ls "$S3_BUCKET/daily/" | while read -r line; do
  createDate=$(echo $line | awk '{print $1" "$2}')
  createDate=$(date -d "$createDate" +%s)
  olderThan=$(date -d "30 days ago" +%s)
  
  if [[ $createDate -lt $olderThan ]]; then
    fileName=$(echo $line | awk '{print $4}')
    aws s3 mv "$S3_BUCKET/daily/$fileName" "$S3_BUCKET/archive/" --storage-class GLACIER
  fi
done

echo "Backup completed successfully"
```

**Kubernetes CronJob for Backups:**

```yaml
apiVersion: batch/v1
kind: CronJob
metadata:
  name: database-backup
  namespace: performance-mgmt
spec:
  schedule: "0 3 * * *"  # Daily at 3 AM
  jobTemplate:
    spec:
      template:
        spec:
          containers:
          - name: backup
            image: postgres:16-alpine
            command: ["/bin/sh", "-c"]
            args:
              - |
                pg_dump $DATABASE_URL | gzip | aws s3 cp - s3://performance-mgmt-backups/daily/backup_$(date +%Y%m%d_%H%M%S).sql.gz
            env:
            - name: DATABASE_URL
              valueFrom:
                secretKeyRef:
                  name: database-secret
                  key: url
            - name: AWS_ACCESS_KEY_ID
              valueFrom:
                secretKeyRef:
                  name: aws-credentials
                  key: access-key-id
            - name: AWS_SECRET_ACCESS_KEY
              valueFrom:
                secretKeyRef:
                  name: aws-credentials
                  key: secret-access-key
          restartPolicy: OnFailure
```

---

## Implementation Roadmap

### Phase 1: Foundation (Months 1-3)

**Deliverables:**
- Development environment setup
- Cloud infrastructure provisioned (AWS/Azure)
- CI/CD pipeline configured
- Database schema implemented
- Authentication service (JWT + LDAP)
- User management module
- Core UI framework with Material-UI

### Phase 2: OPMS Module (Months 4-6)

**Deliverables:**
- SDBIP management (create, edit, approve, version control)
- KPI library and configuration
- mSCOA segment integration
- Performance reporting interface
- Statutory report templates (Section 52, 72, 46)
- Automated notifications and reminders

### Phase 3: IPMS Module (Months 7-9)

**Deliverables:**
- Performance plan creation and approval
- Self-evaluation interface
- Manager evaluation interface
- Three-level moderation process
- Personal Development Plan (PDP) management
- Evaluation reports and analytics

### Phase 4: Integration & Reporting (Months 10-11)

**Deliverables:**
- Financial system integration (mSCOA)
- LDAP/AD synchronization
- Email and SMS gateway integration
- Interactive dashboards
- Custom report builder
- Scheduled report generation

### Phase 5: Testing & Deployment (Month 12)

**Deliverables:**
- Compliance module
- Comprehensive testing (unit, integration, E2E, property-based)
- Performance testing (2,500 concurrent users)
- Security testing and penetration test
- User acceptance testing (UAT)
- Production deployment
- User training and documentation

---

## Conclusion

This design document provides a comprehensive technical blueprint for implementing the Drakenstein Municipality Performance Management System. The architecture is built on modern, scalable technologies with a focus on security, performance, and maintainability.

Key design decisions:
- **Microservices architecture** for scalability and maintainability
- **Property-based testing** for comprehensive correctness validation
- **Security-first approach** with POPIA compliance built-in
- **Cloud-native deployment** for high availability and disaster recovery
- **Comprehensive audit trails** for compliance and accountability

The system is designed to support 2,500 concurrent users with sub-3-second response times while maintaining 95% uptime and full compliance with South African municipal regulations (MFMA, mSCOA, POPIA).

---

## Document Control

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-02-22 | System Architect | Initial design document |

**Approval Required:**
- Project Sponsor
- Business Owner
- Solution Architect
- IT Manager
- Security Officer

---

**End of Design Document**
