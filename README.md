# Drakenstein Municipality Performance Management System

A comprehensive web-based platform for managing organizational performance (OPMS), individual performance (IPMS/PMDS), and compliance tracking.

## 🚀 Project Overview

- **Client:** Drakenstein Municipality
- **Project Reference:** CM 01-26
- **Users:** 2,500 concurrent users
- **Uptime SLA:** 95%
- **Response Time:** <3 seconds

## 📋 Features

### OPMS (Organizational Performance Management)
- SDBIP creation and management
- KPI tracking and reporting
- Performance reporting (Section 52, 72, 46)
- mSCOA integration
- Strategic objective linking

### IPMS (Individual Performance Management)
- Performance plan management
- Evaluation and moderation
- Competency management
- Personal Development Plans (PDPs)
- Portfolio of evidence

### Compliance Management
- Compliance requirement tracking
- Evidence management
- Compliance reporting
- Deadline management

### Reporting & Analytics
- Pre-built report templates
- Custom report builder
- Interactive dashboards
- Data visualization
- Export functionality (Excel, PDF, CSV)

## 🏗️ Architecture

### Technology Stack

**Frontend:**
- React 18.x
- TypeScript 5.x
- Material-UI 5.x
- Redux Toolkit 2.x
- React Router 6.x
- Vite 5.x

**Backend:**
- Node.js 20 LTS
- NestJS 10.x
- TypeScript 5.x
- Prisma 5.x (ORM)
- PostgreSQL 16
- Redis 7.x

**Infrastructure:**
- Docker
- Kubernetes
- AWS/Azure
- GitHub Actions (CI/CD)

## 📁 Project Structure

```
performance-management/
├── backend/                 # NestJS backend application
│   ├── src/
│   │   ├── auth/           # Authentication module
│   │   ├── opms/           # OPMS module
│   │   ├── ipms/           # IPMS module
│   │   ├── compliance/     # Compliance module
│   │   ├── reporting/      # Reporting module
│   │   ├── common/         # Shared utilities
│   │   └── prisma/         # Database schema and migrations
│   ├── test/               # E2E tests
│   └── package.json
├── frontend/               # React frontend application
│   ├── src/
│   │   ├── components/     # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/       # API services
│   │   ├── store/          # Redux store
│   │   ├── hooks/          # Custom hooks
│   │   └── types/          # TypeScript types
│   └── package.json
├── docs/                   # Documentation
├── docker/                 # Docker configurations
└── k8s/                    # Kubernetes manifests
```

## 🚦 Getting Started

### Prerequisites

- Node.js 20.x LTS
- PostgreSQL 16
- Redis 7.x
- Docker (optional)

### Installation

1. **Clone the repository**
```bash
git clone https://github.com/drakenstein/performance-management.git
cd performance-management
```

2. **Backend Setup**
```bash
cd backend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run prisma:migrate
npm run seed
npm run start:dev
```

3. **Frontend Setup**
```bash
cd frontend
npm install
cp .env.example .env
# Edit .env with your configuration
npm run dev
```

4. **Access the Application**
- Frontend: http://localhost:3000
- Backend API: http://localhost:4000
- API Documentation: http://localhost:4000/api/docs

### Docker Setup

```bash
docker-compose up -d
```

## 🧪 Testing

### Backend Tests
```bash
cd backend
npm run test              # Unit tests
npm run test:e2e          # E2E tests
npm run test:cov          # Coverage report
```

### Frontend Tests
```bash
cd frontend
npm run test              # Unit tests
npm run test:coverage     # Coverage report
```

## 📊 Database

### Migrations
```bash
cd backend
npm run prisma:migrate:dev    # Create migration
npm run prisma:migrate:deploy # Apply migrations
npm run prisma:studio         # Open Prisma Studio
```

### Seed Data
```bash
npm run seed
```

## 🔒 Security

- SSL/TLS encryption (256-bit)
- POPIA compliant
- Multi-factor authentication
- Role-based access control
- Audit logging
- Data encryption at rest and in transit

## 📈 Performance

- Response time: <3 seconds (95th percentile)
- Concurrent users: 2,500
- Uptime: 95% SLA
- Database query optimization
- Redis caching
- CDN for static assets

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📝 License

Proprietary - Drakenstein Municipality

## 👥 Team

- **Project Manager:** [Name]
- **Solution Architect:** [Name]
- **Technical Lead:** [Name]
- **Business Analyst:** [Name]

## 📞 Support

- **Email:** support@drakenstein.gov.za
- **Phone:** +27 21 XXX XXXX
- **Documentation:** [Link to docs]

## 🗺️ Roadmap

### Phase 1: Foundation (Months 1-3) ✅
- Infrastructure setup
- Authentication & user management
- Core UI framework

### Phase 2: OPMS Module (Months 4-6) 🚧
- SDBIP management
- KPI tracking
- Performance reporting

### Phase 3: IPMS Module (Months 7-9) 📋
- Performance planning
- Evaluation & moderation
- PDPs

### Phase 4: Reporting & Integration (Months 10-11) 📋
- Report templates
- Custom report builder
- System integrations

### Phase 5: Testing & Deployment (Month 12-13) 📋
- UAT
- Production deployment
- Training

## 📚 Documentation

- [System Design Document](./docs/System_Design_Performance_Management_Application.md)
- [Technical Specifications](./docs/Technical_Specifications_Developer_Guide.md)
- [User Guide](./docs/User_Training_Guide.md)
- [Admin Guide](./docs/System_Administration_Guide.md)
- [API Documentation](http://localhost:4000/api/docs)

## 🔗 Related Documents

- [Executive Summary](./docs/Executive_Summary_Performance_Management_Project.md)
- [Cost Estimate](./docs/Cost_Estimate_Drakenstein_Municipality_Performance_Management.md)
- [Project Charter](./docs/Project_Charter_and_Governance_Framework.md)
- [Security Policy](./docs/Security_Policy_Document.md)
- [SLA](./docs/Service_Level_Agreement_Template.md)

---

**Version:** 1.0.0  
**Last Updated:** February 2026  
**Status:** In Development
