# Drakenstein Municipality Performance Management System
## System Design Document

**Project:** Web-based Performance Management and Support Services  
**Version:** 1.0  
**Date:** February 2026  
**Status:** Design Phase

---

## Table of Contents

1. Executive Summary
2. System Architecture
3. Technology Stack
4. Database Design
5. Module Specifications
6. User Interface Design
7. Integration Architecture
8. Security Design
9. Deployment Architecture
10. API Specifications

---

## 1. Executive Summary

### 1.1 System Overview

The Drakenstein Municipality Performance Management System is a comprehensive web-based platform designed to manage:
- Organizational Performance (OPMS) - SDBIP management and reporting
- Individual Performance (IPMS/PMDS) - Employee performance management
- Compliance Management - Legal and regulatory compliance tracking

### 1.2 Key Design Principles

- **Cloud-Native**: Built for cloud deployment with scalability
- **Modular Architecture**: Loosely coupled modules for flexibility
- **API-First**: RESTful APIs for all integrations
- **Mobile-Responsive**: Accessible on all devices
- **Security-First**: POPIA compliant with enterprise-grade security
- **Performance-Optimized**: Sub-3-second page loads
- **Audit-Ready**: Complete audit trails for all transactions

### 1.3 Technical Specifications

| Specification | Requirement |
|---------------|-------------|
| Users | Up to 2,500 concurrent |
| Availability | 95% uptime SLA |
| Response Time | < 3 seconds |
| Data Storage | Scalable cloud storage |
| Security | SSL 256-bit, POPIA compliant |
| Browser Support | Chrome, Edge (latest) |
| Mobile Support | Responsive design |
| Integration | REST APIs, mSCOA compliant |

---

## 2. System Architecture

### 2.1 High-Level Architecture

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
│  │  ORM │ Caching │ Connection Pooling │ Query Builder │  │
│  └──────────────────────────────────────────────────────┘  │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                      Data Storage Layer                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │PostgreSQL│  │  Redis   │  │   S3     │  │ Elastic  │   │
│  │ Database │  │  Cache   │  │ Storage  │  │  Search  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   External Integrations                      │
│  ┌──────────┐  ┌──────────┐  ┌──────────┐  ┌──────────┐   │
│  │Financial │  │   LDAP/  │  │  Email   │  │   SMS    │   │
│  │ System   │  │    AD    │  │ Gateway  │  │ Gateway  │   │
│  └──────────┘  └──────────┘  └──────────┘  └──────────┘   │
└─────────────────────────────────────────────────────────────┘
```


### 2.2 Microservices Architecture

The system follows a microservices architecture pattern:

**Core Services:**
1. **Authentication Service** - User authentication and authorization
2. **OPMS Service** - Organizational performance management
3. **IPMS Service** - Individual performance management
4. **Compliance Service** - Compliance tracking and reporting
5. **Workflow Service** - Business process automation
6. **Reporting Service** - Report generation and analytics
7. **Notification Service** - Email, SMS, and in-app notifications
8. **Audit Service** - Audit logging and compliance
9. **Integration Service** - External system integrations

**Service Communication:**
- Synchronous: REST APIs over HTTPS
- Asynchronous: Message Queue (RabbitMQ/Kafka)
- Event-Driven: Pub/Sub pattern for real-time updates

---

## 3. Technology Stack

### 3.1 Frontend Technologies

| Component | Technology | Version | Purpose |
|-----------|------------|---------|---------|
| Framework | React | 18.x | UI framework |
| State Management | Redux Toolkit | 2.x | Application state |
| UI Library | Material-UI | 5.x | Component library |
| Charts | Chart.js / D3.js | Latest | Data visualization |
| Forms | React Hook Form | 7.x | Form management |
| HTTP Client | Axios | 1.x | API communication |
| Routing | React Router | 6.x | Navigation |
| Build Tool | Vite | 5.x | Build optimization |
| Testing | Jest + React Testing Library | Latest | Unit/Integration tests |

### 3.2 Backend Technologies

| Component | Technology | Version | Purpose |
|-----------|------------|---------|---------|
| Runtime | Node.js | 20 LTS | Server runtime |
| Framework | NestJS | 10.x | Backend framework |
| Language | TypeScript | 5.x | Type-safe development |
| ORM | Prisma | 5.x | Database ORM |
| Validation | class-validator | Latest | Input validation |
| Authentication | Passport.js + JWT | Latest | Auth strategy |
| API Documentation | Swagger/OpenAPI | 3.0 | API docs |
| Testing | Jest + Supertest | Latest | Unit/Integration tests |

### 3.3 Database & Storage

| Component | Technology | Purpose |
|-----------|------------|---------|
| Primary Database | PostgreSQL 16 | Relational data storage |
| Cache | Redis 7.x | Session & data caching |
| File Storage | AWS S3 / Azure Blob | Document storage |
| Search Engine | Elasticsearch 8.x | Full-text search |
| Backup | Automated daily backups | Disaster recovery |

### 3.4 Infrastructure & DevOps

| Component | Technology | Purpose |
|-----------|------------|---------|
| Cloud Platform | AWS / Azure | Cloud hosting |
| Container | Docker | Containerization |
| Orchestration | Kubernetes | Container orchestration |
| CI/CD | GitHub Actions / GitLab CI | Automation |
| Monitoring | Prometheus + Grafana | System monitoring |
| Logging | ELK Stack | Centralized logging |
| Load Balancer | Nginx / AWS ALB | Traffic distribution |
| CDN | CloudFront / Azure CDN | Content delivery |

### 3.5 Security Technologies

| Component | Technology | Purpose |
|-----------|------------|---------|
| SSL/TLS | Let's Encrypt / AWS ACM | Encryption |
| WAF | AWS WAF / Cloudflare | Web application firewall |
| Secrets Management | AWS Secrets Manager | Credential storage |
| Encryption | AES-256 | Data encryption |
| Authentication | OAuth 2.0 / SAML | SSO integration |
| LDAP Integration | Active Directory | User directory |

---

## 4. Database Design

### 4.1 Core Database Schema

#### 4.1.1 User Management Schema

```sql
-- Users table
CREATE TABLE users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_number VARCHAR(50) UNIQUE NOT NULL,
    email VARCHAR(255) UNIQUE NOT NULL,
    first_name VARCHAR(100) NOT NULL,
    last_name VARCHAR(100) NOT NULL,
    id_number VARCHAR(13),
    job_title VARCHAR(200),
    department_id UUID REFERENCES departments(id),
    manager_id UUID REFERENCES users(id),
    is_active BOOLEAN DEFAULT true,
    last_login TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by UUID REFERENCES users(id),
    updated_by UUID REFERENCES users(id)
);

-- Departments table
CREATE TABLE departments (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(200) NOT NULL,
    parent_id UUID REFERENCES departments(id),
    director_id UUID REFERENCES users(id),
    cluster VARCHAR(100),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Roles table
CREATE TABLE roles (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name VARCHAR(100) UNIQUE NOT NULL,
    description TEXT,
    permissions JSONB,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- User Roles junction table
CREATE TABLE user_roles (
    user_id UUID REFERENCES users(id),
    role_id UUID REFERENCES roles(id),
    assigned_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    assigned_by UUID REFERENCES users(id),
    PRIMARY KEY (user_id, role_id)
);
```

#### 4.1.2 OPMS (Organizational Performance) Schema

```sql
-- SDBIP table
CREATE TABLE sdbip (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    financial_year VARCHAR(9) NOT NULL, -- e.g., "2026/2027"
    version INTEGER DEFAULT 1,
    status VARCHAR(50) NOT NULL, -- draft, approved, active, archived
    approval_date DATE,
    approved_by UUID REFERENCES users(id),
    department_id UUID REFERENCES departments(id),
    is_top_level BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    created_by UUID REFERENCES users(id),
    UNIQUE(financial_year, department_id, version)
);

-- Strategic Objectives table
CREATE TABLE strategic_objectives (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(50) NOT NULL,
    description TEXT NOT NULL,
    level VARCHAR(50), -- national, provincial, local
    parent_id UUID REFERENCES strategic_objectives(id),
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- KPIs (Key Performance Indicators) table
CREATE TABLE kpis (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    sdbip_id UUID REFERENCES sdbip(id) ON DELETE CASCADE,
    code VARCHAR(100) NOT NULL,
    description TEXT NOT NULL,
    strategic_objective_id UUID REFERENCES strategic_objectives(id),
    baseline VARCHAR(100),
    annual_target VARCHAR(100),
    measurement_unit VARCHAR(50), -- number, percentage, rand
    calculation_type VARCHAR(50), -- sum, average, percentage, custom
    frequency VARCHAR(50), -- monthly, quarterly, annual
    responsible_user_id UUID REFERENCES users(id),
    weight DECIMAL(5,2),
    
    -- mSCOA segments
    mscoa_function VARCHAR(50),
    mscoa_funding VARCHAR(50),
    mscoa_item VARCHAR(50),
    mscoa_regional VARCHAR(50),
    mscoa_project VARCHAR(50),
    mscoa_costing VARCHAR(50),
    
    -- C88 indicator
    c88_indicator_code VARCHAR(50),
    
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- KPI Targets table (quarterly/monthly breakdown)
CREATE TABLE kpi_targets (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kpi_id UUID REFERENCES kpis(id) ON DELETE CASCADE,
    period_type VARCHAR(20), -- Q1, Q2, Q3, Q4, M01-M12
    target_value VARCHAR(100),
    budget_amount DECIMAL(15,2),
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- KPI Performance table (actual results)
CREATE TABLE kpi_performance (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    kpi_id UUID REFERENCES kpis(id) ON DELETE CASCADE,
    reporting_period VARCHAR(20), -- Q1, Q2, Q3, Q4, M01-M12
    reporting_date DATE NOT NULL,
    actual_value VARCHAR(100),
    actual_expenditure DECIMAL(15,2),
    performance_percentage DECIMAL(5,2),
    status VARCHAR(50), -- on-track, at-risk, off-track
    comments TEXT,
    corrective_measures TEXT,
    evidence_documents JSONB, -- array of document references
    reported_by UUID REFERENCES users(id),
    reported_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    approved_by UUID REFERENCES users(id),
    approved_at TIMESTAMP
);
```


#### 4.1.3 IPMS (Individual Performance) Schema

```sql
-- Performance Plans table
CREATE TABLE performance_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    employee_id UUID REFERENCES users(id) ON DELETE CASCADE,
    manager_id UUID REFERENCES users(id),
    financial_year VARCHAR(9) NOT NULL,
    evaluation_period VARCHAR(50), -- H1, H2, Annual
    status VARCHAR(50) NOT NULL, -- draft, submitted, approved, active, completed
    submission_date DATE,
    approval_date DATE,
    approved_by UUID REFERENCES users(id),
    overall_weight_kpis DECIMAL(5,2) DEFAULT 70.00,
    overall_weight_competencies DECIMAL(5,2) DEFAULT 30.00,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    UNIQUE(employee_id, financial_year, evaluation_period)
);

-- Performance Plan KPIs table
CREATE TABLE performance_plan_kpis (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    performance_plan_id UUID REFERENCES performance_plans(id) ON DELETE CASCADE,
    source VARCHAR(50), -- sdbip, non-sdbip, custom
    sdbip_kpi_id UUID REFERENCES kpis(id),
    description TEXT NOT NULL,
    target VARCHAR(200),
    measurement_criteria TEXT,
    weight DECIMAL(5,2),
    sequence_order INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Competencies library table
CREATE TABLE competencies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(50) UNIQUE NOT NULL,
    name VARCHAR(200) NOT NULL,
    description TEXT,
    category VARCHAR(100), -- core, functional, leadership
    level VARCHAR(50), -- basic, intermediate, advanced, expert
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Performance Plan Competencies table
CREATE TABLE performance_plan_competencies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    performance_plan_id UUID REFERENCES performance_plans(id) ON DELETE CASCADE,
    competency_id UUID REFERENCES competencies(id),
    weight DECIMAL(5,2),
    sequence_order INTEGER,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Performance Evaluations table
CREATE TABLE performance_evaluations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    performance_plan_id UUID REFERENCES performance_plans(id) ON DELETE CASCADE,
    evaluation_type VARCHAR(50), -- self, manager, moderation
    evaluator_id UUID REFERENCES users(id),
    evaluation_date DATE,
    status VARCHAR(50), -- in-progress, submitted, approved
    overall_score DECIMAL(5,2),
    kpi_score DECIMAL(5,2),
    competency_score DECIMAL(5,2),
    final_rating VARCHAR(50), -- outstanding, exceeds, meets, below, unsatisfactory
    comments TEXT,
    submitted_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Evaluation KPI Scores table
CREATE TABLE evaluation_kpi_scores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    evaluation_id UUID REFERENCES performance_evaluations(id) ON DELETE CASCADE,
    performance_plan_kpi_id UUID REFERENCES performance_plan_kpis(id),
    achievement VARCHAR(200),
    score DECIMAL(5,2),
    weighted_score DECIMAL(5,2),
    comments TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Evaluation Competency Scores table
CREATE TABLE evaluation_competency_scores (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    evaluation_id UUID REFERENCES performance_evaluations(id) ON DELETE CASCADE,
    performance_plan_competency_id UUID REFERENCES performance_plan_competencies(id),
    rating INTEGER CHECK (rating BETWEEN 1 AND 5),
    score DECIMAL(5,2),
    weighted_score DECIMAL(5,2),
    comments TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Performance Moderation table
CREATE TABLE performance_moderations (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    evaluation_id UUID REFERENCES performance_evaluations(id),
    moderation_level INTEGER CHECK (moderation_level BETWEEN 1 AND 3),
    moderator_id UUID REFERENCES users(id),
    moderation_date DATE,
    original_score DECIMAL(5,2),
    moderated_score DECIMAL(5,2),
    score_changed BOOLEAN DEFAULT false,
    comments TEXT,
    status VARCHAR(50), -- pending, approved, rejected
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Personal Development Plans table
CREATE TABLE personal_development_plans (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    performance_plan_id UUID REFERENCES performance_plans(id),
    development_area TEXT NOT NULL,
    development_action TEXT NOT NULL,
    target_date DATE,
    responsible_person VARCHAR(200),
    status VARCHAR(50), -- planned, in-progress, completed, cancelled
    completion_date DATE,
    comments TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 4.1.4 Compliance Management Schema

```sql
-- Compliance Requirements table
CREATE TABLE compliance_requirements (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    code VARCHAR(100) UNIQUE NOT NULL,
    title VARCHAR(500) NOT NULL,
    description TEXT,
    legislation_reference VARCHAR(500),
    category VARCHAR(100), -- legal, regulatory, policy
    frequency VARCHAR(50), -- daily, weekly, monthly, quarterly, annual
    responsible_department_id UUID REFERENCES departments(id),
    responsible_user_id UUID REFERENCES users(id),
    due_date DATE,
    is_active BOOLEAN DEFAULT true,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Compliance Actions table
CREATE TABLE compliance_actions (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    compliance_requirement_id UUID REFERENCES compliance_requirements(id) ON DELETE CASCADE,
    action_date DATE NOT NULL,
    action_taken TEXT NOT NULL,
    status VARCHAR(50), -- compliant, non-compliant, partial, not-applicable
    evidence_documents JSONB,
    comments TEXT,
    recorded_by UUID REFERENCES users(id),
    verified_by UUID REFERENCES users(id),
    verification_date DATE,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

#### 4.1.5 Document Management Schema

```sql
-- Documents table
CREATE TABLE documents (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    file_name VARCHAR(500) NOT NULL,
    file_type VARCHAR(50),
    file_size BIGINT,
    storage_path VARCHAR(1000) NOT NULL,
    storage_bucket VARCHAR(200),
    entity_type VARCHAR(100), -- kpi_performance, evaluation, compliance, etc.
    entity_id UUID,
    uploaded_by UUID REFERENCES users(id),
    uploaded_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    is_deleted BOOLEAN DEFAULT false,
    deleted_at TIMESTAMP,
    deleted_by UUID REFERENCES users(id)
);
```

#### 4.1.6 Audit & System Tables

```sql
-- Audit Log table
CREATE TABLE audit_logs (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    action VARCHAR(100) NOT NULL, -- create, read, update, delete, login, logout
    entity_type VARCHAR(100),
    entity_id UUID,
    old_values JSONB,
    new_values JSONB,
    ip_address INET,
    user_agent TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- System Configuration table
CREATE TABLE system_config (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    config_key VARCHAR(200) UNIQUE NOT NULL,
    config_value JSONB,
    description TEXT,
    is_encrypted BOOLEAN DEFAULT false,
    updated_by UUID REFERENCES users(id),
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Notifications table
CREATE TABLE notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    user_id UUID REFERENCES users(id),
    type VARCHAR(50), -- email, sms, in-app
    title VARCHAR(500),
    message TEXT,
    priority VARCHAR(20), -- low, medium, high, urgent
    status VARCHAR(50), -- pending, sent, failed, read
    sent_at TIMESTAMP,
    read_at TIMESTAMP,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Workflow Tasks table
CREATE TABLE workflow_tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    task_type VARCHAR(100) NOT NULL,
    entity_type VARCHAR(100),
    entity_id UUID,
    assigned_to UUID REFERENCES users(id),
    assigned_by UUID REFERENCES users(id),
    due_date DATE,
    priority VARCHAR(20),
    status VARCHAR(50), -- pending, in-progress, completed, cancelled
    completed_at TIMESTAMP,
    comments TEXT,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);
```

### 4.2 Database Indexes

```sql
-- Performance optimization indexes
CREATE INDEX idx_users_email ON users(email);
CREATE INDEX idx_users_employee_number ON users(employee_number);
CREATE INDEX idx_users_department ON users(department_id);
CREATE INDEX idx_users_manager ON users(manager_id);

CREATE INDEX idx_sdbip_financial_year ON sdbip(financial_year);
CREATE INDEX idx_sdbip_department ON sdbip(department_id);
CREATE INDEX idx_sdbip_status ON sdbip(status);

CREATE INDEX idx_kpis_sdbip ON kpis(sdbip_id);
CREATE INDEX idx_kpis_responsible_user ON kpis(responsible_user_id);

CREATE INDEX idx_kpi_performance_kpi ON kpi_performance(kpi_id);
CREATE INDEX idx_kpi_performance_period ON kpi_performance(reporting_period);

CREATE INDEX idx_performance_plans_employee ON performance_plans(employee_id);
CREATE INDEX idx_performance_plans_year ON performance_plans(financial_year);
CREATE INDEX idx_performance_plans_status ON performance_plans(status);

CREATE INDEX idx_evaluations_plan ON performance_evaluations(performance_plan_id);
CREATE INDEX idx_evaluations_evaluator ON performance_evaluations(evaluator_id);

CREATE INDEX idx_audit_logs_user ON audit_logs(user_id);
CREATE INDEX idx_audit_logs_created ON audit_logs(created_at);
CREATE INDEX idx_audit_logs_entity ON audit_logs(entity_type, entity_id);
```

---

## 5. Module Specifications

### 5.1 Authentication & Authorization Module

**Features:**
- Multi-factor authentication (MFA)
- Single Sign-On (SSO) with LDAP/Active Directory
- Role-based access control (RBAC)
- Session management
- Password policies (complexity, expiry, history)
- Account lockout after failed attempts
- Audit logging of all authentication events

**API Endpoints:**
```
POST   /api/auth/login
POST   /api/auth/logout
POST   /api/auth/refresh-token
POST   /api/auth/forgot-password
POST   /api/auth/reset-password
POST   /api/auth/change-password
GET    /api/auth/me
POST   /api/auth/verify-mfa
```

**Security Features:**
- JWT tokens with 1-hour expiry
- Refresh tokens with 7-day expiry
- Rate limiting: 5 login attempts per 15 minutes
- Password hashing: bcrypt with salt rounds 12
- Session timeout: 30 minutes of inactivity


### 5.2 OPMS (Organizational Performance Management) Module

**Features:**
- SDBIP creation and management
- Top-level and departmental SDBIP segregation
- KPI library and templates
- Strategic objective linking (National, Provincial, Local)
- mSCOA segment integration
- C88 indicator incorporation
- Monthly/Quarterly performance reporting
- Automated reminders and notifications
- Performance dashboards and analytics
- Budget vs. actual tracking
- Ward-based reporting

**API Endpoints:**
```
# SDBIP Management
GET    /api/opms/sdbip
POST   /api/opms/sdbip
GET    /api/opms/sdbip/:id
PUT    /api/opms/sdbip/:id
DELETE /api/opms/sdbip/:id
POST   /api/opms/sdbip/:id/approve
POST   /api/opms/sdbip/:id/publish

# KPI Management
GET    /api/opms/kpis
POST   /api/opms/kpis
GET    /api/opms/kpis/:id
PUT    /api/opms/kpis/:id
DELETE /api/opms/kpis/:id
POST   /api/opms/kpis/bulk-import

# Performance Reporting
GET    /api/opms/performance
POST   /api/opms/performance
GET    /api/opms/performance/:id
PUT    /api/opms/performance/:id
POST   /api/opms/performance/:id/submit
POST   /api/opms/performance/:id/approve

# Reports
GET    /api/opms/reports/section-52  # Quarterly
GET    /api/opms/reports/section-72  # Mid-year
GET    /api/opms/reports/section-46  # Annual
GET    /api/opms/reports/dashboard
GET    /api/opms/reports/export
```

**Business Rules:**
- Only one active SDBIP per department per financial year
- KPI weights must sum to 100%
- Performance can only be reported for approved SDBIPs
- Quarterly targets must align with annual targets
- Automated calculation of performance percentages
- Color-coded status indicators (Green: ≥90%, Amber: 70-89%, Red: <70%)

### 5.3 IPMS (Individual Performance Management) Module

**Features:**
- Performance plan creation and management
- KPI import from SDBIP
- Competency library and selection
- Self-evaluation and manager evaluation
- Three-level moderation process
- Performance rating calculation
- Personal Development Plan (PDP) management
- Portfolio of evidence (document attachments)
- Evaluation workflow automation
- Performance analytics and reporting

**API Endpoints:**
```
# Performance Plans
GET    /api/ipms/plans
POST   /api/ipms/plans
GET    /api/ipms/plans/:id
PUT    /api/ipms/plans/:id
DELETE /api/ipms/plans/:id
POST   /api/ipms/plans/:id/submit
POST   /api/ipms/plans/:id/approve
POST   /api/ipms/plans/import-from-sdbip

# Competencies
GET    /api/ipms/competencies
POST   /api/ipms/competencies
GET    /api/ipms/competencies/:id
PUT    /api/ipms/competencies/:id

# Evaluations
GET    /api/ipms/evaluations
POST   /api/ipms/evaluations
GET    /api/ipms/evaluations/:id
PUT    /api/ipms/evaluations/:id
POST   /api/ipms/evaluations/:id/submit
POST   /api/ipms/evaluations/:id/approve

# Moderation
GET    /api/ipms/moderations
POST   /api/ipms/moderations
GET    /api/ipms/moderations/:id
PUT    /api/ipms/moderations/:id
POST   /api/ipms/moderations/:id/approve

# PDPs
GET    /api/ipms/pdps
POST   /api/ipms/pdps
GET    /api/ipms/pdps/:id
PUT    /api/ipms/pdps/:id
DELETE /api/ipms/pdps/:id

# Reports
GET    /api/ipms/reports/status
GET    /api/ipms/reports/scores
GET    /api/ipms/reports/analytics
GET    /api/ipms/reports/export
```

**Business Rules:**
- Performance plans must be approved before evaluation
- Self-evaluation must be completed before manager evaluation
- KPI and competency weights must sum to 100%
- Rating scale: 1-5 (1=Unsatisfactory, 5=Outstanding)
- Final score calculation: (KPI Score × KPI Weight) + (Competency Score × Competency Weight)
- Moderation can adjust scores by maximum 10% per level
- PDPs required for ratings below "Meets Expectations"

### 5.4 Compliance Management Module

**Features:**
- Compliance requirement library
- Automated compliance tracking
- Evidence document management
- Compliance status reporting
- Deadline reminders and alerts
- Compliance dashboard
- Audit trail for all compliance actions

**API Endpoints:**
```
# Compliance Requirements
GET    /api/compliance/requirements
POST   /api/compliance/requirements
GET    /api/compliance/requirements/:id
PUT    /api/compliance/requirements/:id
DELETE /api/compliance/requirements/:id

# Compliance Actions
GET    /api/compliance/actions
POST   /api/compliance/actions
GET    /api/compliance/actions/:id
PUT    /api/compliance/actions/:id
POST   /api/compliance/actions/:id/verify

# Reports
GET    /api/compliance/reports/status
GET    /api/compliance/reports/overdue
GET    /api/compliance/reports/dashboard
GET    /api/compliance/reports/export
```

### 5.5 Reporting & Analytics Module

**Features:**
- Pre-built report templates
- Custom report builder
- Interactive dashboards
- Data visualization (charts, graphs, heatmaps)
- Export to Excel, PDF, CSV
- Scheduled report generation
- Email distribution of reports
- Real-time analytics
- Drill-down capabilities

**Report Types:**
1. **OPMS Reports:**
   - Section 52 (Quarterly Performance)
   - Section 72 (Mid-year Performance)
   - Section 46 (Annual Report)
   - Department Performance Summary
   - KPI Performance Trends
   - Budget vs. Actual Analysis

2. **IPMS Reports:**
   - Performance Plan Status
   - Evaluation Status
   - Performance Score Distribution
   - Competency Analysis
   - PDP Status
   - Moderation Summary

3. **Compliance Reports:**
   - Compliance Status Overview
   - Overdue Compliance Items
   - Compliance Trends
   - Department Compliance Scorecard

**API Endpoints:**
```
GET    /api/reports/templates
GET    /api/reports/generate/:templateId
POST   /api/reports/custom
GET    /api/reports/schedule
POST   /api/reports/schedule
DELETE /api/reports/schedule/:id
GET    /api/reports/export/:reportId
```

### 5.6 Notification & Workflow Module

**Features:**
- Email notifications
- SMS notifications (optional)
- In-app notifications
- Automated workflow triggers
- Deadline reminders
- Escalation workflows
- Task assignment and tracking
- Notification preferences management

**Notification Triggers:**
- SDBIP approval required
- Performance reporting deadline approaching
- Performance plan approval required
- Evaluation deadline approaching
- Moderation required
- Compliance deadline approaching
- Task assignment
- System announcements

**API Endpoints:**
```
GET    /api/notifications
GET    /api/notifications/:id
PUT    /api/notifications/:id/read
PUT    /api/notifications/read-all
DELETE /api/notifications/:id
GET    /api/notifications/preferences
PUT    /api/notifications/preferences

GET    /api/workflow/tasks
GET    /api/workflow/tasks/:id
PUT    /api/workflow/tasks/:id/complete
POST   /api/workflow/tasks/:id/reassign
```

### 5.7 User & Department Management Module

**Features:**
- User profile management
- Department hierarchy management
- Role and permission management
- Organizational structure visualization
- User import/export
- Bulk user operations
- User activity tracking

**API Endpoints:**
```
# Users
GET    /api/users
POST   /api/users
GET    /api/users/:id
PUT    /api/users/:id
DELETE /api/users/:id
POST   /api/users/bulk-import
GET    /api/users/:id/subordinates
GET    /api/users/:id/activity

# Departments
GET    /api/departments
POST   /api/departments
GET    /api/departments/:id
PUT    /api/departments/:id
DELETE /api/departments/:id
GET    /api/departments/hierarchy

# Roles
GET    /api/roles
POST   /api/roles
GET    /api/roles/:id
PUT    /api/roles/:id
DELETE /api/roles/:id
POST   /api/roles/:id/assign-user
DELETE /api/roles/:id/remove-user
```

### 5.8 Document Management Module

**Features:**
- Secure document upload
- Document versioning
- Document categorization
- Full-text search
- Document preview
- Access control
- Retention policies
- Bulk download

**API Endpoints:**
```
POST   /api/documents/upload
GET    /api/documents
GET    /api/documents/:id
GET    /api/documents/:id/download
DELETE /api/documents/:id
GET    /api/documents/search
POST   /api/documents/bulk-download
```

**File Specifications:**
- Maximum file size: 50MB per file
- Supported formats: PDF, Word, Excel, Images (JPG, PNG), Email (MSG, EML)
- Storage: AWS S3 / Azure Blob Storage
- Encryption: AES-256 at rest
- Virus scanning: Automated on upload

---

## 6. User Interface Design

### 6.1 Design System

**Color Palette:**
```
Primary:   #1976D2 (Blue)
Secondary: #388E3C (Green)
Success:   #4CAF50 (Green)
Warning:   #FF9800 (Orange)
Error:     #F44336 (Red)
Info:      #2196F3 (Light Blue)
Background: #F5F5F5 (Light Gray)
Surface:   #FFFFFF (White)
Text:      #212121 (Dark Gray)
```

**Typography:**
- Font Family: Roboto, Arial, sans-serif
- Headings: 24px, 20px, 18px, 16px (H1-H4)
- Body: 14px
- Small: 12px
- Line Height: 1.5

**Spacing:**
- Base unit: 8px
- Spacing scale: 8px, 16px, 24px, 32px, 48px, 64px

**Components:**
- Material-UI component library
- Custom components for domain-specific features
- Responsive grid system (12-column)
- Consistent form layouts
- Standardized buttons and inputs


### 6.2 Key User Interfaces

#### 6.2.1 Dashboard (Home Page)

```
┌─────────────────────────────────────────────────────────────┐
│  [Logo] Drakenstein Performance Management    [User] [Logout]│
├─────────────────────────────────────────────────────────────┤
│  Dashboard │ OPMS │ IPMS │ Compliance │ Reports │ Admin    │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Welcome, John Doe                    [Notifications: 5]     │
│                                                               │
│  ┌──────────────────┐  ┌──────────────────┐  ┌────────────┐│
│  │ My Tasks (12)    │  │ Pending Approvals│  │ Deadlines  ││
│  │ ─────────────    │  │ ──────────────── │  │ ────────── ││
│  │ • SDBIP Review   │  │ • 5 Performance  │  │ • Q2 Report││
│  │ • Evaluation Due │  │   Plans          │  │   Due: 3d  ││
│  │ • Compliance     │  │ • 3 Evaluations  │  │ • Training ││
│  │   Report         │  │ • 2 SDBIPs       │  │   Due: 7d  ││
│  └──────────────────┘  └──────────────────┘  └────────────┘│
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Department Performance Overview                          ││
│  │ ───────────────────────────────────────────────────────  ││
│  │  [Bar Chart: KPI Performance by Department]              ││
│  │                                                           ││
│  └─────────────────────────────────────────────────────────┘│
│                                                               │
│  ┌──────────────────┐  ┌──────────────────┐  ┌────────────┐│
│  │ OPMS Status      │  │ IPMS Status      │  │ Compliance ││
│  │ ──────────────   │  │ ──────────────   │  │ ────────── ││
│  │ On Track:   85%  │  │ Plans: 95%       │  │ Compliant: ││
│  │ At Risk:    10%  │  │ Evals: 78%       │  │   92%      ││
│  │ Off Track:   5%  │  │ PDPs:  65%       │  │ Overdue: 3 ││
│  └──────────────────┘  └──────────────────┘  └────────────┘│
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

#### 6.2.2 SDBIP Management Interface

```
┌─────────────────────────────────────────────────────────────┐
│  SDBIP Management                                             │
├─────────────────────────────────────────────────────────────┤
│  [+ New SDBIP]  [Import]  [Export]  [Templates]              │
│                                                               │
│  Financial Year: [2026/2027 ▼]  Department: [All ▼]          │
│  Status: [All ▼]  Search: [____________] [🔍]                │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Code │ Department      │ Version │ Status   │ Actions   ││
│  ├──────┼─────────────────┼─────────┼──────────┼───────────┤│
│  │ TL01 │ Top Level       │ 1.0     │ Active   │ [View][Edit]│
│  │ CS01 │ Corp Services   │ 1.0     │ Active   │ [View][Edit]│
│  │ FS01 │ Financial Svcs  │ 2.0     │ Draft    │ [View][Edit]│
│  │ ES01 │ Engineering     │ 1.0     │ Approved │ [View][Edit]│
│  │ SC01 │ Safety & Comm   │ 1.0     │ Active   │ [View][Edit]│
│  └─────────────────────────────────────────────────────────┘│
│                                                               │
│  [< Previous]  Page 1 of 5  [Next >]                         │
└─────────────────────────────────────────────────────────────┘
```

#### 6.2.3 KPI Detail View

```
┌─────────────────────────────────────────────────────────────┐
│  KPI Details                                    [Edit] [Delete]│
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Code: KPI-CS-001                                             │
│  Description: Percentage of audit queries resolved within    │
│               30 days                                         │
│                                                               │
│  Strategic Objective: [Good Governance ▼]                     │
│  Responsible Officer: [John Doe ▼]                            │
│  Baseline: 65%        Annual Target: 85%                      │
│  Measurement Unit: [Percentage ▼]                             │
│  Frequency: [Monthly ▼]                                       │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Quarterly Targets                                        ││
│  ├──────┬────────┬────────┬────────┬────────┬──────────────┤│
│  │Period│ Target │ Actual │ % Ach  │ Status │ Budget       ││
│  ├──────┼────────┼────────┼────────┼────────┼──────────────┤│
│  │ Q1   │ 70%    │ 72%    │ 103%   │ 🟢     │ R 250,000    ││
│  │ Q2   │ 75%    │ 68%    │ 91%    │ 🟡     │ R 250,000    ││
│  │ Q3   │ 80%    │ -      │ -      │ ⚪     │ R 250,000    ││
│  │ Q4   │ 85%    │ -      │ -      │ ⚪     │ R 250,000    ││
│  └──────┴────────┴────────┴────────┴────────┴──────────────┘│
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Performance Trend                                        ││
│  │ [Line Chart showing quarterly performance]               ││
│  └─────────────────────────────────────────────────────────┘│
│                                                               │
│  mSCOA Segments:                                              │
│  Function: [4 - Governance ▼]                                 │
│  Funding: [1 - Operating ▼]                                   │
│  Project: [Not Applicable ▼]                                  │
│                                                               │
│  [Save]  [Cancel]                                             │
└─────────────────────────────────────────────────────────────┘
```

#### 6.2.4 Performance Plan Interface

```
┌─────────────────────────────────────────────────────────────┐
│  Performance Plan - John Doe (2026/2027)                      │
├─────────────────────────────────────────────────────────────┤
│  Status: Draft        Manager: Jane Smith                     │
│  Period: Annual       Department: Corporate Services          │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ KPIs (Weight: 70%)                      [+ Add KPI]      ││
│  ├──────┬──────────────────────┬────────┬────────┬─────────┤│
│  │ No.  │ Description          │ Target │ Weight │ Source  ││
│  ├──────┼──────────────────────┼────────┼────────┼─────────┤│
│  │ 1    │ Audit queries        │ 85%    │ 25%    │ SDBIP   ││
│  │      │ resolved             │        │        │         ││
│  │ 2    │ Reports submitted    │ 100%   │ 20%    │ SDBIP   ││
│  │      │ on time              │        │        │         ││
│  │ 3    │ Staff training       │ 95%    │ 15%    │ Custom  ││
│  │      │ completion           │        │        │         ││
│  │ 4    │ Budget variance      │ <5%    │ 10%    │ Custom  ││
│  └──────┴──────────────────────┴────────┴────────┴─────────┘│
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Competencies (Weight: 30%)          [+ Add Competency]  ││
│  ├──────┬──────────────────────┬────────────────┬──────────┤│
│  │ No.  │ Competency           │ Level          │ Weight   ││
│  ├──────┼──────────────────────┼────────────────┼──────────┤│
│  │ 1    │ Communication        │ Advanced       │ 10%      ││
│  │ 2    │ Problem Solving      │ Intermediate   │ 10%      ││
│  │ 3    │ Leadership           │ Advanced       │ 10%      ││
│  └──────┴──────────────────────┴────────────────┴──────────┘│
│                                                               │
│  Total Weight: 100% ✓                                         │
│                                                               │
│  [Save Draft]  [Submit for Approval]  [Cancel]                │
└─────────────────────────────────────────────────────────────┘
```

#### 6.2.5 Evaluation Interface

```
┌─────────────────────────────────────────────────────────────┐
│  Performance Evaluation - John Doe (H1 2026/2027)            │
├─────────────────────────────────────────────────────────────┤
│  Evaluation Type: [Manager Evaluation ▼]                      │
│  Evaluator: Jane Smith                                        │
│  Date: 2026-12-15                                             │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ KPI Evaluation (Weight: 70%)                             ││
│  ├──────┬──────────────┬────────┬────────┬────────┬────────┤│
│  │ KPI  │ Target       │ Actual │ Score  │ Weight │ W.Score││
│  ├──────┼──────────────┼────────┼────────┼────────┼────────┤│
│  │ 1    │ 85%          │ [88%]  │ [103%] │ 25%    │ 25.75  ││
│  │      │ Comments: [Exceeded target consistently]          ││
│  │ 2    │ 100%         │ [95%]  │ [95%]  │ 20%    │ 19.00  ││
│  │      │ Comments: [Minor delays in Q2]                    ││
│  │ 3    │ 95%          │ [100%] │ [105%] │ 15%    │ 15.75  ││
│  │ 4    │ <5%          │ [3%]   │ [100%] │ 10%    │ 10.00  ││
│  └──────┴──────────────┴────────┴────────┴────────┴────────┘│
│  KPI Total Score: 70.50 / 70 (100.7%)                         │
│                                                               │
│  ┌─────────────────────────────────────────────────────────┐│
│  │ Competency Evaluation (Weight: 30%)                      ││
│  ├──────┬──────────────┬────────┬────────┬────────┬────────┤│
│  │ Comp │ Description  │ Rating │ Score  │ Weight │ W.Score││
│  ├──────┼──────────────┼────────┼────────┼────────┼────────┤│
│  │ 1    │Communication │ [4 ▼]  │ 80%    │ 10%    │ 8.00   ││
│  │      │ Comments: [Strong written and verbal skills]      ││
│  │ 2    │Problem Solve │ [5 ▼]  │ 100%   │ 10%    │ 10.00  ││
│  │ 3    │Leadership    │ [4 ▼]  │ 80%    │ 10%    │ 8.00   ││
│  └──────┴──────────────┴────────┴────────┴────────┴────────┘│
│  Competency Total Score: 26.00 / 30 (86.7%)                  │
│                                                               │
│  Overall Score: 96.50 / 100                                   │
│  Final Rating: [Exceeds Expectations ▼]                       │
│                                                               │
│  Overall Comments:                                            │
│  [_________________________________________________________]  │
│  [_________________________________________________________]  │
│                                                               │
│  [Save Draft]  [Submit]  [Cancel]                             │
└─────────────────────────────────────────────────────────────┘
```

### 6.3 Mobile Responsive Design

**Breakpoints:**
- Mobile: < 600px
- Tablet: 600px - 960px
- Desktop: > 960px

**Mobile Features:**
- Collapsible navigation menu
- Touch-optimized buttons and inputs
- Swipe gestures for navigation
- Simplified data tables (card view)
- Bottom navigation bar
- Pull-to-refresh functionality

---

## 7. Integration Architecture

### 7.1 Financial System Integration (mSCOA)

**Integration Method:** REST API / SOAP Web Services

**Data Exchange:**
```
┌──────────────────┐         ┌──────────────────┐
│  Performance     │◄───────►│   Financial      │
│  Management      │  API    │   System         │
│  System          │         │   (mSCOA)        │
└──────────────────┘         └──────────────────┘
```

**Data Flows:**

1. **Budget Data Import (Monthly)**
   - Source: Financial System
   - Destination: Performance System
   - Data: Budget allocations by mSCOA segments
   - Format: JSON/XML
   - Frequency: Monthly

2. **Expenditure Data Import (Monthly)**
   - Source: Financial System
   - Destination: Performance System
   - Data: Actual expenditure by mSCOA segments
   - Format: JSON/XML
   - Frequency: Monthly

3. **Performance Data Export (Quarterly)**
   - Source: Performance System
   - Destination: Financial System
   - Data: KPI performance linked to budget items
   - Format: JSON/XML
   - Frequency: Quarterly

**mSCOA Segment Mapping:**
```json
{
  "kpi_id": "KPI-001",
  "mscoa_segments": {
    "function": "4",
    "funding": "1",
    "item": "3100",
    "regional": "R01",
    "municipal_standard": "M01",
    "project": "P001",
    "costing": "C01"
  },
  "budget_amount": 1000000,
  "actual_expenditure": 850000,
  "variance": 150000,
  "variance_percentage": 15.0
}
```

### 7.2 LDAP/Active Directory Integration

**Integration Method:** LDAP Protocol

**Features:**
- User authentication
- User profile synchronization
- Organizational structure import
- Group membership synchronization

**Sync Schedule:**
- Real-time: Authentication
- Daily: User profile updates
- Weekly: Organizational structure

**LDAP Configuration:**
```json
{
  "server": "ldap://ad.drakenstein.gov.za",
  "port": 389,
  "base_dn": "DC=drakenstein,DC=gov,DC=za",
  "bind_dn": "CN=service_account,OU=Service Accounts,DC=drakenstein,DC=gov,DC=za",
  "user_search_base": "OU=Users,DC=drakenstein,DC=gov,DC=za",
  "group_search_base": "OU=Groups,DC=drakenstein,DC=gov,DC=za",
  "attributes": {
    "username": "sAMAccountName",
    "email": "mail",
    "first_name": "givenName",
    "last_name": "sn",
    "employee_number": "employeeNumber",
    "department": "department",
    "manager": "manager"
  }
}
```

### 7.3 Email Gateway Integration

**Integration Method:** SMTP / Email API

**Email Service Providers:**
- Primary: Microsoft Exchange / Office 365
- Backup: SendGrid / AWS SES

**Email Types:**
1. Transactional emails (password reset, notifications)
2. Workflow emails (approvals, reminders)
3. Report distribution
4. System alerts

**Email Template Engine:**
- Handlebars.js for templating
- HTML + Plain text versions
- Responsive email design
- Personalization tokens

### 7.4 SMS Gateway Integration (Optional)

**Integration Method:** REST API

**SMS Providers:**
- Clickatell
- BulkSMS
- Twilio

**SMS Use Cases:**
- Critical deadline reminders
- Urgent approval requests
- System alerts
- Two-factor authentication

---

## 8. Security Design

### 8.1 Authentication & Authorization

**Authentication Methods:**
1. **Username/Password**
   - Bcrypt hashing (12 rounds)
   - Password complexity requirements
   - Password expiry (90 days)
   - Password history (last 5 passwords)

2. **Single Sign-On (SSO)**
   - LDAP/Active Directory integration
   - SAML 2.0 support
   - OAuth 2.0 support

3. **Multi-Factor Authentication (MFA)**
   - Time-based OTP (TOTP)
   - SMS-based OTP
   - Email-based OTP

**Authorization Model:**
- Role-Based Access Control (RBAC)
- Permission-based access
- Hierarchical roles
- Department-based access
- Data-level security

**Predefined Roles:**
```
1. System Administrator
   - Full system access
   - User management
   - System configuration

2. Municipal Manager
   - View all performance data
   - Approve top-level SDBIP
   - Access all reports

3. Director
   - Manage department SDBIP
   - View department performance
   - Approve subordinate evaluations

4. Manager
   - Create performance plans
   - Conduct evaluations
   - View team performance

5. Employee
   - View own performance plan
   - Complete self-evaluation
   - Upload evidence documents

6. Performance Officer
   - Manage SDBIP
   - Generate reports
   - System support

7. Auditor (Read-only)
   - View all data
   - Export reports
   - Access audit logs
```


### 8.2 Data Security

**Data Encryption:**

1. **Data at Rest:**
   - Database: AES-256 encryption
   - File storage: S3 server-side encryption (SSE-S3)
   - Backup: Encrypted backups
   - Sensitive fields: Application-level encryption (PII, passwords)

2. **Data in Transit:**
   - TLS 1.3 for all communications
   - SSL certificates from trusted CA
   - HTTPS enforced (HTTP redirects)
   - API calls over HTTPS only

3. **Database Security:**
   - Encrypted connections (SSL/TLS)
   - Parameterized queries (SQL injection prevention)
   - Database user permissions (principle of least privilege)
   - Regular security patches

**Data Classification:**
```
Level 1 - Public: System announcements, public reports
Level 2 - Internal: Department performance data
Level 3 - Confidential: Individual performance data, salary info
Level 4 - Restricted: Audit logs, system credentials
```

### 8.3 Network Security

**Infrastructure Security:**
- Virtual Private Cloud (VPC) isolation
- Private subnets for databases
- Public subnets for load balancers
- Network Access Control Lists (NACLs)
- Security Groups (firewall rules)
- DDoS protection (AWS Shield / Cloudflare)

**API Security:**
- API Gateway with rate limiting
- JWT token validation
- API key authentication for integrations
- CORS policy enforcement
- Request size limits
- Input validation and sanitization

**Firewall Rules:**
```
Inbound:
- Port 443 (HTTPS): Allow from 0.0.0.0/0
- Port 80 (HTTP): Allow from 0.0.0.0/0 (redirect to 443)
- Port 22 (SSH): Allow from admin IPs only
- Port 5432 (PostgreSQL): Allow from app servers only

Outbound:
- Port 443 (HTTPS): Allow to all
- Port 25/587 (SMTP): Allow to email servers
- Port 389/636 (LDAP): Allow to AD servers
```

### 8.4 POPIA Compliance

**Protection of Personal Information Act (POPIA) Requirements:**

1. **Lawful Processing:**
   - User consent for data collection
   - Clear privacy policy
   - Purpose specification
   - Data minimization

2. **Data Subject Rights:**
   - Right to access personal information
   - Right to correction
   - Right to deletion (where applicable)
   - Right to object to processing
   - Right to data portability

3. **Security Safeguards:**
   - Access controls and authentication
   - Encryption of personal information
   - Audit trails for data access
   - Regular security assessments
   - Incident response procedures

4. **Data Retention:**
   - Retention policy: 7 years (aligned with MFMA)
   - Automated data archival
   - Secure data disposal
   - Retention schedule documentation

5. **Third-Party Processing:**
   - Data processing agreements
   - Vendor security assessments
   - Cloud provider compliance (AWS/Azure POPIA compliance)

**Personal Information Inventory:**
```
Category          | Data Elements              | Retention
------------------|----------------------------|----------
Identity          | Name, ID number, email     | 7 years
Employment        | Job title, department      | 7 years
Performance       | Evaluations, scores        | 7 years
Contact           | Phone, address             | 7 years
Authentication    | Password hash, MFA tokens  | Active only
Audit             | Access logs, changes       | 7 years
```

### 8.5 Security Monitoring & Incident Response

**Security Monitoring:**
- Real-time intrusion detection (IDS)
- Web Application Firewall (WAF) logging
- Failed login attempt monitoring
- Unusual activity detection
- API abuse monitoring
- Database query monitoring

**Audit Logging:**
- All user actions logged
- Authentication events
- Data modifications (before/after values)
- Permission changes
- System configuration changes
- API calls
- Log retention: 7 years

**Incident Response Plan:**
```
1. Detection & Analysis
   - Automated alerts
   - Security team notification
   - Incident classification

2. Containment
   - Isolate affected systems
   - Block malicious IPs
   - Disable compromised accounts

3. Eradication
   - Remove malware/threats
   - Patch vulnerabilities
   - Reset credentials

4. Recovery
   - Restore from backups
   - Verify system integrity
   - Resume operations

5. Post-Incident
   - Root cause analysis
   - Documentation
   - Process improvements
```

**Security Testing:**
- Quarterly vulnerability scans
- Annual penetration testing
- Code security reviews
- Dependency vulnerability scanning
- OWASP Top 10 compliance

---

## 9. Deployment Architecture

### 9.1 Cloud Infrastructure Design

**Cloud Provider:** AWS (Primary) / Azure (Alternative)

**Architecture Pattern:** Multi-tier, High Availability

**AWS Infrastructure Diagram:**
```
┌─────────────────────────────────────────────────────────────┐
│                        Route 53 (DNS)                         │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                   CloudFront (CDN)                            │
└─────────────────────────────────────────────────────────────┘
                            │
                            ▼
┌─────────────────────────────────────────────────────────────┐
│                Application Load Balancer                      │
│                    (Multi-AZ)                                 │
└─────────────────────────────────────────────────────────────┘
                            │
        ┌───────────────────┼───────────────────┐
        ▼                   ▼                   ▼
┌──────────────┐    ┌──────────────┐    ┌──────────────┐
│   AZ-1a      │    │   AZ-1b      │    │   AZ-1c      │
│              │    │              │    │              │
│ ┌──────────┐ │    │ ┌──────────┐ │    │ ┌──────────┐ │
│ │   ECS    │ │    │ │   ECS    │ │    │ │   ECS    │ │
│ │Container │ │    │ │Container │ │    │ │Container │ │
│ │ Cluster  │ │    │ │ Cluster  │ │    │ │ Cluster  │ │
│ └──────────┘ │    │ └──────────┘ │    │ └──────────┘ │
│              │    │              │    │              │
│ ┌──────────┐ │    │ ┌──────────┐ │    │              │
│ │   RDS    │ │    │ │   RDS    │ │    │              │
│ │ Primary  │◄────►│ │ Standby  │ │    │              │
│ └──────────┘ │    │ └──────────┘ │    │              │
│              │    │              │    │              │
│ ┌──────────┐ │    │ ┌──────────┐ │    │              │
│ │ElastiCache│    │ │ElastiCache│    │              │
│ │  Redis   │ │    │ │  Redis   │ │    │              │
│ └──────────┘ │    │ └──────────┘ │    │              │
└──────────────┘    └──────────────┘    └──────────────┘
        │                   │
        └───────────────────┘
                │
                ▼
        ┌──────────────┐
        │   S3 Bucket  │
        │  (Documents) │
        └──────────────┘
```

### 9.2 Container Orchestration

**Container Platform:** Docker + Amazon ECS / Kubernetes

**Container Strategy:**
```
Frontend Container:
- Base Image: node:20-alpine
- Nginx for serving static files
- Size: ~150MB
- Replicas: 3-10 (auto-scaling)

Backend Container:
- Base Image: node:20-alpine
- NestJS application
- Size: ~200MB
- Replicas: 3-15 (auto-scaling)

Worker Container:
- Base Image: node:20-alpine
- Background jobs (reports, notifications)
- Size: ~180MB
- Replicas: 2-5 (auto-scaling)
```

**Docker Compose Example (Development):**
```yaml
version: '3.8'
services:
  frontend:
    build: ./frontend
    ports:
      - "3000:80"
    environment:
      - REACT_APP_API_URL=http://localhost:4000
    depends_on:
      - backend

  backend:
    build: ./backend
    ports:
      - "4000:4000"
    environment:
      - DATABASE_URL=postgresql://user:pass@db:5432/perfmgmt
      - REDIS_URL=redis://redis:6379
      - JWT_SECRET=${JWT_SECRET}
    depends_on:
      - db
      - redis

  db:
    image: postgres:16-alpine
    ports:
      - "5432:5432"
    environment:
      - POSTGRES_DB=perfmgmt
      - POSTGRES_USER=user
      - POSTGRES_PASSWORD=pass
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7-alpine
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

volumes:
  postgres_data:
  redis_data:
```

### 9.3 Auto-Scaling Configuration

**Horizontal Pod Autoscaler (HPA):**
```yaml
Frontend:
  Min Replicas: 3
  Max Replicas: 10
  Target CPU: 70%
  Target Memory: 80%

Backend:
  Min Replicas: 3
  Max Replicas: 15
  Target CPU: 70%
  Target Memory: 80%
  Custom Metrics:
    - Requests per second > 1000
    - Response time > 2 seconds

Database:
  Read Replicas: 2-5 (based on load)
  Connection Pool: 100-500
```

**Scaling Triggers:**
- CPU utilization > 70%
- Memory utilization > 80%
- Request queue depth > 100
- Response time > 3 seconds
- Active connections > 1000

### 9.4 CI/CD Pipeline

**Pipeline Stages:**
```
1. Source Control (Git)
   ↓
2. Build
   - Install dependencies
   - Run linters
   - Compile TypeScript
   - Build Docker images
   ↓
3. Test
   - Unit tests
   - Integration tests
   - Code coverage (>80%)
   - Security scanning
   ↓
4. Quality Gates
   - SonarQube analysis
   - Dependency vulnerability check
   - Code quality threshold
   ↓
5. Deploy to Staging
   - Database migrations
   - Deploy containers
   - Smoke tests
   ↓
6. Integration Tests (Staging)
   - E2E tests
   - Performance tests
   - Security tests
   ↓
7. Manual Approval
   ↓
8. Deploy to Production
   - Blue-green deployment
   - Database migrations
   - Health checks
   ↓
9. Post-Deployment
   - Smoke tests
   - Monitoring alerts
   - Rollback if needed
```

**CI/CD Tools:**
- Version Control: Git (GitHub/GitLab)
- CI/CD Platform: GitHub Actions / GitLab CI
- Container Registry: AWS ECR / Docker Hub
- Infrastructure as Code: Terraform
- Configuration Management: Ansible
- Secrets Management: AWS Secrets Manager

**Deployment Strategy:**
- Blue-Green Deployment for zero downtime
- Canary releases for gradual rollout
- Automated rollback on failure
- Database migration strategy (forward-compatible)

### 9.5 Backup & Disaster Recovery

**Backup Strategy:**

1. **Database Backups:**
   - Automated daily full backups (3 AM)
   - Transaction log backups every 15 minutes
   - Retention: 30 days online, 7 years archived
   - Backup location: S3 with cross-region replication
   - Encryption: AES-256

2. **File Storage Backups:**
   - S3 versioning enabled
   - Cross-region replication
   - Lifecycle policies for archival
   - Retention: 7 years

3. **Configuration Backups:**
   - Infrastructure as Code (Terraform state)
   - Application configuration
   - Secrets backup (encrypted)
   - Daily snapshots

**Disaster Recovery Plan:**

**RTO (Recovery Time Objective):** 4 hours  
**RPO (Recovery Point Objective):** 15 minutes

**DR Procedures:**
```
Scenario 1: Database Failure
- Automatic failover to standby (< 2 minutes)
- DNS update if needed
- Verify data integrity
- Monitor replication lag

Scenario 2: Availability Zone Failure
- Load balancer redirects to healthy AZs
- Auto-scaling provisions new instances
- No manual intervention required

Scenario 3: Region Failure
- Manual failover to DR region
- Restore from latest backup
- Update DNS records
- Estimated recovery: 4 hours

Scenario 4: Data Corruption
- Identify corruption point
- Restore from point-in-time backup
- Replay transaction logs
- Verify data integrity
```

**DR Testing:**
- Quarterly DR drills
- Annual full failover test
- Backup restoration tests monthly
- Documentation updates after each test

---

## 10. API Specifications

### 10.1 API Design Principles

**RESTful API Standards:**
- Resource-based URLs
- HTTP methods (GET, POST, PUT, DELETE, PATCH)
- JSON request/response format
- Stateless communication
- HATEOAS links for navigation
- Versioning via URL path (/api/v1/)

**API Versioning:**
- Current version: v1
- Version in URL: `/api/v1/resource`
- Backward compatibility for 2 versions
- Deprecation notice: 6 months

### 10.2 API Request/Response Examples

**Example 1: Create SDBIP**

Request:
```http
POST /api/v1/opms/sdbip
Authorization: Bearer {jwt_token}
Content-Type: application/json

{
  "financial_year": "2026/2027",
  "department_id": "uuid-dept-123",
  "is_top_level": false,
  "status": "draft"
}
```

Response (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "uuid-sdbip-456",
    "financial_year": "2026/2027",
    "department_id": "uuid-dept-123",
    "version": 1,
    "status": "draft",
    "is_top_level": false,
    "created_at": "2026-02-22T10:30:00Z",
    "created_by": "uuid-user-789"
  },
  "message": "SDBIP created successfully"
}
```

**Example 2: Get KPI Performance**

Request:
```http
GET /api/v1/opms/performance?kpi_id=uuid-kpi-123&period=Q1
Authorization: Bearer {jwt_token}
```

Response (200 OK):
```json
{
  "success": true,
  "data": {
    "id": "uuid-perf-001",
    "kpi_id": "uuid-kpi-123",
    "kpi_description": "Audit queries resolved within 30 days",
    "reporting_period": "Q1",
    "reporting_date": "2026-09-30",
    "target_value": "70%",
    "actual_value": "72%",
    "performance_percentage": 103,
    "status": "on-track",
    "budget_amount": 250000,
    "actual_expenditure": 235000,
    "comments": "Target exceeded consistently",
    "evidence_documents": [
      {
        "id": "uuid-doc-001",
        "file_name": "Q1_Audit_Report.pdf",
        "uploaded_at": "2026-09-28T14:20:00Z"
      }
    ]
  }
}
```

**Example 3: Submit Performance Evaluation**

Request:
```http
POST /api/v1/ipms/evaluations
Authorization: Bearer {jwt_token}
Content-Type: application/json

{
  "performance_plan_id": "uuid-plan-123",
  "evaluation_type": "manager",
  "evaluation_date": "2026-12-15",
  "kpi_scores": [
    {
      "performance_plan_kpi_id": "uuid-kpi-1",
      "achievement": "88%",
      "score": 103,
      "comments": "Exceeded target consistently"
    }
  ],
  "competency_scores": [
    {
      "performance_plan_competency_id": "uuid-comp-1",
      "rating": 4,
      "comments": "Strong communication skills"
    }
  ],
  "overall_comments": "Excellent performance throughout the period"
}
```

Response (201 Created):
```json
{
  "success": true,
  "data": {
    "id": "uuid-eval-456",
    "performance_plan_id": "uuid-plan-123",
    "evaluation_type": "manager",
    "overall_score": 96.5,
    "kpi_score": 70.5,
    "competency_score": 26.0,
    "final_rating": "exceeds_expectations",
    "status": "submitted",
    "submitted_at": "2026-12-15T16:45:00Z"
  },
  "message": "Evaluation submitted successfully"
}
```

### 10.3 Error Handling

**Standard Error Response:**
```json
{
  "success": false,
  "error": {
    "code": "VALIDATION_ERROR",
    "message": "Invalid input data",
    "details": [
      {
        "field": "financial_year",
        "message": "Financial year format must be YYYY/YYYY"
      }
    ]
  },
  "timestamp": "2026-02-22T10:30:00Z",
  "path": "/api/v1/opms/sdbip"
}
```

**HTTP Status Codes:**
- 200 OK - Successful GET request
- 201 Created - Successful POST request
- 204 No Content - Successful DELETE request
- 400 Bad Request - Invalid input
- 401 Unauthorized - Missing/invalid authentication
- 403 Forbidden - Insufficient permissions
- 404 Not Found - Resource not found
- 409 Conflict - Resource conflict
- 422 Unprocessable Entity - Validation error
- 429 Too Many Requests - Rate limit exceeded
- 500 Internal Server Error - Server error
- 503 Service Unavailable - Service down

### 10.4 API Rate Limiting

**Rate Limits:**
```
Authentication Endpoints:
- Login: 5 requests per 15 minutes per IP
- Password reset: 3 requests per hour per email

Standard API Endpoints:
- Authenticated users: 1000 requests per hour
- Read operations: 100 requests per minute
- Write operations: 50 requests per minute

Report Generation:
- 10 reports per hour per user
- 100 reports per day per user

Bulk Operations:
- 5 bulk imports per hour
- Maximum 1000 records per import
```

**Rate Limit Headers:**
```http
X-RateLimit-Limit: 1000
X-RateLimit-Remaining: 987
X-RateLimit-Reset: 1645531200
```

### 10.5 API Documentation

**Documentation Tools:**
- Swagger/OpenAPI 3.0 specification
- Interactive API documentation at `/api/docs`
- Postman collection available
- Code examples in multiple languages

**API Documentation Sections:**
- Authentication guide
- Endpoint reference
- Request/response examples
- Error codes reference
- Rate limiting information
- Webhook documentation
- Changelog

---

## 11. Testing Strategy

### 11.1 Testing Pyramid

```
                    ┌─────────────┐
                    │   Manual    │  5%
                    │   Testing   │
                ┌───┴─────────────┴───┐
                │   E2E Tests         │  15%
                │   (Cypress)         │
            ┌───┴─────────────────────┴───┐
            │   Integration Tests         │  30%
            │   (Jest + Supertest)        │
        ┌───┴─────────────────────────────┴───┐
        │   Unit Tests                         │  50%
        │   (Jest + React Testing Library)    │
        └─────────────────────────────────────┘
```

### 11.2 Unit Testing

**Frontend Unit Tests:**
- Framework: Jest + React Testing Library
- Coverage target: >80%
- Test files: `*.test.tsx` or `*.spec.tsx`

**Test Categories:**
- Component rendering tests
- User interaction tests
- State management tests
- Utility function tests
- Custom hook tests

**Example Test:**
```typescript
describe('KPICard Component', () => {
  it('should display KPI details correctly', () => {
    const kpi = {
      code: 'KPI-001',
      description: 'Test KPI',
      target: '85%',
      actual: '90%',
      status: 'on-track'
    };
    
    render(<KPICard kpi={kpi} />);
    
    expect(screen.getByText('KPI-001')).toBeInTheDocument();
    expect(screen.getByText('Test KPI')).toBeInTheDocument();
    expect(screen.getByText('90%')).toBeInTheDocument();
  });
});
```

**Backend Unit Tests:**
- Framework: Jest
- Coverage target: >80%
- Test files: `*.spec.ts`

**Test Categories:**
- Service logic tests
- Controller tests
- Validation tests
- Utility function tests
- Database query tests (mocked)

**Example Test:**
```typescript
describe('SDBIPService', () => {
  let service: SDBIPService;
  let repository: Repository<SDBIP>;

  beforeEach(async () => {
    const module = await Test.createTestingModule({
      providers: [
        SDBIPService,
        { provide: getRepositoryToken(SDBIP), useClass: Repository }
      ]
    }).compile();

    service = module.get<SDBIPService>(SDBIPService);
    repository = module.get<Repository<SDBIP>>(getRepositoryToken(SDBIP));
  });

  it('should create SDBIP successfully', async () => {
    const createDto = {
      financial_year: '2026/2027',
      department_id: 'uuid-123',
      status: 'draft'
    };

    jest.spyOn(repository, 'save').mockResolvedValue(createDto as any);

    const result = await service.create(createDto);
    expect(result.financial_year).toBe('2026/2027');
  });
});
```

### 11.3 Integration Testing

**API Integration Tests:**
- Framework: Jest + Supertest
- Test database: PostgreSQL test instance
- Test data: Seeded fixtures

**Test Scenarios:**
- API endpoint functionality
- Database operations
- Authentication/authorization
- Error handling
- Data validation

**Example Test:**
```typescript
describe('SDBIP API (e2e)', () => {
  let app: INestApplication;
  let authToken: string;

  beforeAll(async () => {
    const moduleFixture = await Test.createTestingModule({
      imports: [AppModule]
    }).compile();

    app = moduleFixture.createNestApplication();
    await app.init();

    // Login and get token
    const loginResponse = await request(app.getHttpServer())
      .post('/api/auth/login')
      .send({ email: 'test@example.com', password: 'password' });
    
    authToken = loginResponse.body.data.access_token;
  });

  it('/api/v1/opms/sdbip (POST)', () => {
    return request(app.getHttpServer())
      .post('/api/v1/opms/sdbip')
      .set('Authorization', `Bearer ${authToken}`)
      .send({
        financial_year: '2026/2027',
        department_id: 'uuid-123',
        status: 'draft'
      })
      .expect(201)
      .expect((res) => {
        expect(res.body.success).toBe(true);
        expect(res.body.data.financial_year).toBe('2026/2027');
      });
  });
});
```

### 11.4 End-to-End Testing

**E2E Testing Framework:** Cypress / Playwright

**Test Scenarios:**
1. **User Authentication Flow**
   - Login with valid credentials
   - Login with invalid credentials
   - Password reset flow
   - MFA verification

2. **OPMS Workflows**
   - Create SDBIP
   - Add KPIs to SDBIP
   - Submit performance report
   - Approve SDBIP

3. **IPMS Workflows**
   - Create performance plan
   - Import KPIs from SDBIP
   - Complete self-evaluation
   - Manager evaluation
   - Moderation process

4. **Reporting**
   - Generate Section 52 report
   - Export to Excel/PDF
   - Schedule report

**Example E2E Test:**
```typescript
describe('SDBIP Creation Flow', () => {
  beforeEach(() => {
    cy.login('manager@example.com', 'password');
  });

  it('should create SDBIP successfully', () => {
    cy.visit('/opms/sdbip');
    cy.get('[data-testid="new-sdbip-btn"]').click();
    
    cy.get('[name="financial_year"]').select('2026/2027');
    cy.get('[name="department"]').select('Corporate Services');
    cy.get('[data-testid="save-btn"]').click();
    
    cy.contains('SDBIP created successfully').should('be.visible');
    cy.url().should('include', '/opms/sdbip/');
  });
});
```

### 11.5 Performance Testing

**Performance Testing Tools:**
- Load testing: Apache JMeter / k6
- Stress testing: Locust
- Database performance: pgBench

**Performance Test Scenarios:**

1. **Load Testing:**
   - Concurrent users: 2,500
   - Duration: 1 hour
   - Ramp-up: 10 minutes
   - Success criteria: <3s response time, <1% error rate

2. **Stress Testing:**
   - Concurrent users: 5,000 (2x capacity)
   - Duration: 30 minutes
   - Success criteria: Graceful degradation, no crashes

3. **Spike Testing:**
   - Normal load: 500 users
   - Spike: 3,000 users for 5 minutes
   - Success criteria: System recovers within 2 minutes

4. **Endurance Testing:**
   - Concurrent users: 1,500
   - Duration: 24 hours
   - Success criteria: No memory leaks, stable performance

**Performance Metrics:**
- Response time: p50, p95, p99
- Throughput: requests per second
- Error rate: percentage
- Resource utilization: CPU, memory, disk I/O

### 11.6 Security Testing

**Security Testing Activities:**

1. **Vulnerability Scanning:**
   - OWASP ZAP automated scans
   - Dependency vulnerability scanning (npm audit, Snyk)
   - Container image scanning
   - Frequency: Weekly

2. **Penetration Testing:**
   - External penetration test
   - Internal penetration test
   - Social engineering test
   - Frequency: Annually

3. **Security Code Review:**
   - Static code analysis (SonarQube)
   - Manual code review for sensitive areas
   - Secrets scanning (GitGuardian)
   - Frequency: Every release

**OWASP Top 10 Testing:**
- Injection attacks (SQL, NoSQL, Command)
- Broken authentication
- Sensitive data exposure
- XML external entities (XXE)
- Broken access control
- Security misconfiguration
- Cross-site scripting (XSS)
- Insecure deserialization
- Using components with known vulnerabilities
- Insufficient logging and monitoring

---

## 12. Monitoring & Logging

### 12.1 Application Monitoring

**Monitoring Stack:**
- Metrics: Prometheus
- Visualization: Grafana
- APM: New Relic / Datadog
- Uptime: Pingdom / UptimeRobot

**Key Metrics:**

1. **Application Metrics:**
   - Request rate (requests/second)
   - Response time (p50, p95, p99)
   - Error rate (%)
   - Active users
   - API endpoint performance

2. **Infrastructure Metrics:**
   - CPU utilization (%)
   - Memory utilization (%)
   - Disk I/O (IOPS)
   - Network throughput (Mbps)
   - Container health

3. **Database Metrics:**
   - Query performance
   - Connection pool usage
   - Slow queries (>1s)
   - Replication lag
   - Database size

4. **Business Metrics:**
   - SDBIPs created per day
   - Performance reports submitted
   - Evaluations completed
   - User login frequency
   - Report generation time

### 12.2 Logging Strategy

**Logging Stack:**
- Log aggregation: ELK Stack (Elasticsearch, Logstash, Kibana)
- Alternative: AWS CloudWatch Logs
- Log shipping: Fluentd / Filebeat

**Log Levels:**
```
ERROR   - Application errors, exceptions
WARN    - Warning conditions, deprecated features
INFO    - General informational messages
DEBUG   - Detailed debugging information
TRACE   - Very detailed trace information
```

**Log Categories:**

1. **Application Logs:**
   - API requests/responses
   - Business logic execution
   - Background job execution
   - Cache hits/misses

2. **Security Logs:**
   - Authentication attempts
   - Authorization failures
   - Suspicious activities
   - Security events

3. **Audit Logs:**
   - User actions (create, update, delete)
   - Data modifications
   - Permission changes
   - Configuration changes

4. **System Logs:**
   - Container lifecycle events
   - Database connections
   - External API calls
   - Scheduled job execution

**Log Format (JSON):**
```json
{
  "timestamp": "2026-02-22T10:30:00.123Z",
  "level": "INFO",
  "service": "backend-api",
  "trace_id": "abc123",
  "user_id": "uuid-user-789",
  "method": "POST",
  "path": "/api/v1/opms/sdbip",
  "status": 201,
  "duration_ms": 145,
  "message": "SDBIP created successfully",
  "metadata": {
    "sdbip_id": "uuid-sdbip-456",
    "department_id": "uuid-dept-123"
  }
}
```

### 12.3 Alerting Strategy

**Alert Channels:**
- Email: Critical alerts
- SMS: Urgent alerts
- Slack/Teams: All alerts
- PagerDuty: On-call rotation

**Alert Rules:**

**Critical Alerts (Immediate Response):**
- Application down (uptime < 95%)
- Database connection failure
- High error rate (>5%)
- Security breach detected
- Data corruption detected

**High Priority Alerts (15-minute Response):**
- Response time > 5 seconds
- CPU utilization > 90%
- Memory utilization > 90%
- Disk space < 10%
- Failed backups

**Medium Priority Alerts (1-hour Response):**
- Response time > 3 seconds
- Error rate > 2%
- Slow queries detected
- Cache hit rate < 70%
- High API rate limit usage

**Low Priority Alerts (Next Business Day):**
- Certificate expiring in 30 days
- Deprecated API usage
- Code quality issues
- Non-critical warnings

### 12.4 Dashboards

**Grafana Dashboards:**

1. **System Overview Dashboard:**
   - Overall system health
   - Request rate and response time
   - Error rate
   - Active users
   - Resource utilization

2. **Application Performance Dashboard:**
   - API endpoint performance
   - Slowest endpoints
   - Error breakdown by endpoint
   - Database query performance
   - Cache performance

3. **Infrastructure Dashboard:**
   - Container health and status
   - CPU and memory usage
   - Network traffic
   - Disk I/O
   - Auto-scaling events

4. **Business Metrics Dashboard:**
   - Daily active users
   - SDBIPs created/approved
   - Performance reports submitted
   - Evaluations completed
   - Report generation statistics

5. **Security Dashboard:**
   - Failed login attempts
   - Suspicious activities
   - API abuse attempts
   - Security events
   - Compliance status

---

## 13. Implementation Roadmap

### 13.1 Project Phases

**Phase 1: Foundation (Months 1-3)**

**Sprint 1-2: Infrastructure Setup (4 weeks)**
- Set up development environment
- Configure cloud infrastructure (AWS/Azure)
- Set up CI/CD pipeline
- Configure monitoring and logging
- Database setup and schema creation

**Sprint 3-4: Authentication & User Management (4 weeks)**
- User authentication (login, logout, password reset)
- LDAP/AD integration
- Role-based access control
- User profile management
- Department hierarchy management

**Sprint 5-6: Core UI Framework (4 weeks)**
- Design system implementation
- Navigation and layout
- Dashboard framework
- Common components (forms, tables, modals)
- Responsive design implementation

**Deliverables:**
- Working authentication system
- Basic user management
- Core UI framework
- Development and staging environments

**Phase 2: OPMS Module (Months 4-6)**

**Sprint 7-8: SDBIP Management (4 weeks)**
- SDBIP creation and editing
- Top-level and departmental SDBIP
- Version control
- Approval workflow
- Strategic objective linking

**Sprint 9-10: KPI Management (4 weeks)**
- KPI library and templates
- KPI creation and configuration
- mSCOA segment integration
- C88 indicator incorporation
- Quarterly/monthly target breakdown
- Budget allocation

**Sprint 11-12: Performance Reporting (4 weeks)**
- Performance data capture
- Evidence document upload
- Performance calculation
- Status indicators (traffic lights)
- Approval workflow
- Automated reminders

**Deliverables:**
- Complete OPMS module
- SDBIP management functionality
- KPI tracking and reporting
- Section 52/72/46 report templates

**Phase 3: IPMS Module (Months 7-9)**

**Sprint 13-14: Performance Planning (4 weeks)**
- Performance plan creation
- KPI import from SDBIP
- Competency library
- Competency selection
- Weight allocation
- Approval workflow

**Sprint 15-16: Evaluation Process (4 weeks)**
- Self-evaluation interface
- Manager evaluation interface
- Score calculation
- Rating determination
- Portfolio of evidence
- Evaluation workflow

**Sprint 17-18: Moderation & PDP (4 weeks)**
- Three-level moderation process
- Score adjustment
- Moderation approval
- Personal Development Plan (PDP)
- PDP tracking
- Evaluation reports

**Deliverables:**
- Complete IPMS module
- Performance planning functionality
- Evaluation and moderation
- PDP management

**Phase 4: Reporting & Integration (Months 10-11)**

**Sprint 19-20: Reporting Module (4 weeks)**
- Report templates (Section 52, 72, 46)
- Custom report builder
- Interactive dashboards
- Data visualization (charts, graphs)
- Export functionality (Excel, PDF, CSV)
- Scheduled reports
- Email distribution

**Sprint 21-22: System Integration (4 weeks)**
- Financial system integration (mSCOA)
- Email gateway integration
- SMS gateway integration (optional)
- LDAP/AD synchronization
- API documentation
- Integration testing

**Deliverables:**
- Complete reporting module
- All statutory reports
- External system integrations
- API documentation

**Phase 5: Compliance & Testing (Month 12)**

**Sprint 23: Compliance Module (2 weeks)**
- Compliance requirement library
- Compliance tracking
- Evidence management
- Compliance reporting
- Automated reminders

**Sprint 24: Testing & Quality Assurance (2 weeks)**
- Comprehensive testing (unit, integration, E2E)
- Performance testing (2,500 concurrent users)
- Security testing (penetration test)
- User acceptance testing (UAT)
- Bug fixes and optimization

**Deliverables:**
- Compliance module
- Complete test coverage
- UAT sign-off
- Performance benchmarks

**Phase 6: Deployment & Training (Month 13)**

**Sprint 25: Production Deployment (2 weeks)**
- Production environment setup
- Data migration (if applicable)
- Production deployment
- Smoke testing
- Performance monitoring

**Sprint 26: Training & Handover (2 weeks)**
- User training (administrators, managers, employees)
- Administrator training
- Documentation handover
- Support handover
- Go-live support

**Deliverables:**
- Production system live
- Trained users
- Complete documentation
- Support procedures

### 13.2 Resource Allocation

**Development Team:**
```
Role                    | Count | Allocation
------------------------|-------|------------
Project Manager         | 1     | Full-time
Business Analyst        | 1     | Full-time
Solution Architect      | 1     | Full-time
Frontend Developers     | 3     | Full-time
Backend Developers      | 3     | Full-time
DevOps Engineer         | 1     | Full-time
QA Engineers            | 2     | Full-time
UI/UX Designer          | 1     | Part-time (50%)
Database Administrator  | 1     | Part-time (50%)
Security Specialist     | 1     | Part-time (25%)
------------------------|-------|------------
Total FTE               | 14.25 |
```

**Client Team (Required):**
```
Role                    | Involvement
------------------------|---------------------------
Project Sponsor         | Weekly status meetings
Business Owner          | Requirements, UAT
Subject Matter Experts  | Requirements, UAT
IT Infrastructure Team  | Infrastructure support
Security Team           | Security review
End Users               | UAT, feedback
```

### 13.3 Risk Management

**Key Risks & Mitigation:**

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| Scope creep | High | Medium | Strict change control process |
| Integration delays | High | Medium | Early integration testing, API contracts |
| Performance issues | High | Low | Regular performance testing, scalable architecture |
| Security vulnerabilities | High | Low | Security testing, code reviews, penetration testing |
| Data migration issues | Medium | Medium | Thorough testing, rollback plan |
| User adoption | Medium | Medium | Training, change management, user involvement |
| Resource availability | Medium | Low | Resource planning, backup resources |
| Third-party dependencies | Medium | Low | Vendor SLAs, alternative providers |

### 13.4 Success Criteria

**Technical Success Criteria:**
- 95% uptime SLA achieved
- Response time < 3 seconds (95th percentile)
- Support 2,500 concurrent users
- Zero critical security vulnerabilities
- 80%+ code coverage
- All 87 technical requirements met

**Business Success Criteria:**
- 90%+ user adoption within 3 months
- 50% reduction in manual reporting time
- 100% compliance with statutory reporting
- Positive user satisfaction (>4/5 rating)
- ROI achieved within 3 years
- Zero data loss incidents

### 13.5 Post-Implementation Support

**Support Model:**

**Year 1: Warranty Period (Included)**
- 48-hour response time for support requests
- Bug fixes and patches
- Minor enhancements
- Monthly system health checks
- Quarterly performance reviews
- On-site support (as needed)

**Year 2-3: Maintenance & Support**
- 48-hour response time
- Bug fixes and security patches
- System updates and upgrades
- Performance optimization
- Quarterly system reviews
- Remote support

**Support Channels:**
- Email: support@vendor.com
- Phone: +27 XX XXX XXXX
- Support portal: https://support.vendor.com
- On-site visits (scheduled)

**Support Hours:**
- Business hours: Monday-Friday, 8:00-17:00
- After-hours: Emergency support only
- Response time: 48 hours (business days)

**Escalation Process:**
```
Level 1: Support Desk
  ↓ (4 hours)
Level 2: Technical Team
  ↓ (8 hours)
Level 3: Senior Engineers
  ↓ (24 hours)
Level 4: Solution Architect
```

---

## 14. Appendices

### 14.1 Glossary

| Term | Definition |
|------|------------|
| SDBIP | Service Delivery and Budget Implementation Plan |
| OPMS | Organizational Performance Management System |
| IPMS | Individual Performance Management System |
| PMDS | Performance Management and Development System |
| mSCOA | Municipal Standard Chart of Accounts |
| KPI | Key Performance Indicator |
| PDP | Personal Development Plan |
| POPIA | Protection of Personal Information Act |
| MFMA | Municipal Finance Management Act |
| IDP | Integrated Development Plan |
| C88 | National Treasury Circular 88 indicators |
| MFA | Multi-Factor Authentication |
| SSO | Single Sign-On |
| RBAC | Role-Based Access Control |
| API | Application Programming Interface |
| REST | Representational State Transfer |
| JWT | JSON Web Token |
| SLA | Service Level Agreement |
| RTO | Recovery Time Objective |
| RPO | Recovery Point Objective |
| UAT | User Acceptance Testing |
| CI/CD | Continuous Integration/Continuous Deployment |

### 14.2 References

1. Municipal Finance Management Act (MFMA), Act 56 of 2003
2. Municipal Systems Act, Act 32 of 2000
3. Protection of Personal Information Act (POPIA), Act 4 of 2013
4. National Treasury mSCOA Classification Framework
5. National Treasury Circular 88 (Performance Indicators)
6. OWASP Top 10 Security Risks
7. ISO/IEC 27001 Information Security Standard
8. AWS Well-Architected Framework
9. React Documentation (https://react.dev)
10. NestJS Documentation (https://nestjs.com)

### 14.3 Compliance Checklist

**MFMA Compliance:**
- ✓ Section 52 quarterly reporting
- ✓ Section 72 mid-year performance assessment
- ✓ Section 46 annual report
- ✓ mSCOA compliance
- ✓ Budget vs. actual tracking
- ✓ Audit trail requirements

**POPIA Compliance:**
- ✓ Data subject consent
- ✓ Purpose specification
- ✓ Data minimization
- ✓ Access controls
- ✓ Encryption (at rest and in transit)
- ✓ Audit logging
- ✓ Data retention policies
- ✓ Right to access/correction/deletion
- ✓ Data breach notification procedures

**Security Compliance:**
- ✓ SSL/TLS encryption
- ✓ Password complexity requirements
- ✓ Multi-factor authentication
- ✓ Role-based access control
- ✓ Session management
- ✓ Input validation
- ✓ SQL injection prevention
- ✓ XSS prevention
- ✓ CSRF protection
- ✓ Security logging and monitoring

**Accessibility Compliance:**
- ✓ WCAG 2.1 Level AA compliance
- ✓ Keyboard navigation
- ✓ Screen reader compatibility
- ✓ Color contrast requirements
- ✓ Alternative text for images
- ✓ Responsive design

### 14.4 Technical Requirements Mapping

**Mapping of 87 Technical Requirements to System Components:**

| Requirement Category | Count | System Module | Status |
|---------------------|-------|---------------|--------|
| User Management | 8 | Authentication & User Module | Covered |
| OPMS/SDBIP | 15 | OPMS Module | Covered |
| KPI Management | 12 | OPMS Module | Covered |
| Performance Reporting | 10 | OPMS Module | Covered |
| IPMS/PMDS | 14 | IPMS Module | Covered |
| Evaluation & Moderation | 8 | IPMS Module | Covered |
| Compliance | 6 | Compliance Module | Covered |
| Reporting & Analytics | 8 | Reporting Module | Covered |
| Integration | 4 | Integration Layer | Covered |
| Security | 2 | Security Layer | Covered |

**Total: 87 Requirements - All Covered**

---

## Document Control

| Version | Date | Author | Changes |
|---------|------|--------|---------|
| 1.0 | 2026-02-22 | System Architect | Initial design document |

**Approval:**

| Role | Name | Signature | Date |
|------|------|-----------|------|
| Project Sponsor | | | |
| Business Owner | | | |
| Solution Architect | | | |
| IT Manager | | | |

---

**End of Document**
