# Vendor Contract Template
## Performance Management System Implementation and Support Services

**Contract Reference:** CONTRACT-PERFMGMT-001  
**Contract Type:** Fixed Price with Support Services  
**Contract Date:** [Date]  
**Contract Period:** 36 months

---

## Table of Contents

1. Parties and Definitions
2. Scope of Work
3. Project Deliverables
4. Timeline and Milestones
5. Payment Terms
6. Intellectual Property Rights
7. Warranties and Representations
8. Service Level Agreement
9. Support and Maintenance
10. Change Management
11. Acceptance Criteria
12. Confidentiality
13. Data Protection and Security
14. Liability and Indemnification
15. Termination
16. Dispute Resolution
17. General Provisions

---

## 1. Parties and Definitions

### 1.1 Parties

**CLIENT ("the Municipality"):**
- **Name:** Drakenstein Municipality
- **Registration Number:** [Registration Number]
- **Physical Address:** [Address]
- **Postal Address:** [Postal Address]
- **Contact Person:** [Name and Title]
- **Email:** [Email]
- **Phone:** [Phone]

**VENDOR ("the Service Provider"):**
- **Name:** [Vendor Company Name]
- **Registration Number:** [Registration Number]
- **Physical Address:** [Address]
- **Postal Address:** [Postal Address]
- **Contact Person:** [Name and Title]
- **Email:** [Email]
- **Phone:** [Phone]
- **VAT Number:** [VAT Number]

### 1.2 Definitions

In this Contract, unless the context indicates otherwise:

**"Acceptance"** means the formal acceptance by the Client of deliverables as meeting the Acceptance Criteria.

**"Acceptance Criteria"** means the criteria specified in Section 11 against which deliverables will be evaluated.

**"Change Request"** means a formal request to modify the Scope of Work, as detailed in Section 10.

**"Commencement Date"** means the date on which the Contract becomes effective, being [Date].

**"Completion Date"** means the date by which all deliverables must be completed, being [Date].

**"Confidential Information"** means all information disclosed by one party to the other, as detailed in Section 12.

**"Contract Price"** means the total price payable for the Services, as specified in Section 5.

**"Deliverables"** means the outputs specified in Section 3 to be delivered by the Vendor.

**"Go-Live Date"** means the date on which the System is deployed to production and made available to end users.

**"Intellectual Property"** means all patents, copyrights, trademarks, trade secrets, and other intellectual property rights.

**"Milestone"** means a significant event or deliverable in the project timeline, as specified in Section 4.

**"Project"** means the implementation of the Performance Management System as described in this Contract.

**"Services"** means all services to be provided by the Vendor under this Contract.

**"SLA"** means the Service Level Agreement attached as Annexure A.

**"System"** means the Performance Management System to be implemented.

**"UAT"** means User Acceptance Testing.

**"Work Product"** means all materials, documents, software, and other outputs created by the Vendor in performing the Services.

---

## 2. Scope of Work

### 2.1 Project Overview

The Vendor shall design, develop, implement, and support a comprehensive web-based Performance Management System for the Municipality, including:

1. **Organizational Performance Management System (OPMS)**
   - SDBIP creation and management
   - KPI tracking and reporting
   - Performance reporting (Section 52, 72, 46)
   - mSCOA integration
   - Strategic objective linking

2. **Individual Performance Management System (IPMS)**
   - Performance plan management
   - Evaluation and moderation
   - Competency management
   - Personal Development Plans (PDPs)
   - Portfolio of evidence

3. **Compliance Management**
   - Compliance requirement tracking
   - Evidence management
   - Compliance reporting
   - Deadline management

4. **Reporting and Analytics**
   - Pre-built report templates
   - Custom report builder
   - Interactive dashboards
   - Data visualization
   - Export functionality

5. **System Integration**
   - Financial system integration (mSCOA)
   - LDAP/Active Directory integration
   - Email gateway integration
   - SMS gateway integration (optional)

### 2.2 Technical Requirements

The System shall meet all 87 technical requirements specified in the tender document CM 01-26, including but not limited to:

**Performance Requirements:**
- Support 2,500 concurrent users
- Response time <3 seconds (95th percentile)
- 95% uptime SLA
- Mobile-responsive design

**Security Requirements:**
- SSL 256-bit encryption
- POPIA compliance
- Multi-factor authentication
- Role-based access control
- Audit logging

**Integration Requirements:**
- mSCOA compliant
- REST API architecture
- LDAP/AD authentication
- Email and SMS notifications

**Compliance Requirements:**
- MFMA compliance
- POPIA compliance
- Municipal Systems Act compliance
- Accessibility standards (WCAG 2.1 Level AA)

### 2.3 Exclusions

The following are explicitly excluded from this Contract:
- Hardware procurement
- Network infrastructure
- Client workstations
- Internet connectivity
- Financial system modifications
- HR system integration
- Services not specified in Section 2.1

---

## 3. Project Deliverables

### 3.1 Phase 1: Foundation (Months 1-3)

**Deliverable 1.1: Project Initiation**
- Project kickoff meeting
- Project plan
- Communication plan
- Risk register
- **Due Date:** Month 1, Week 2

**Deliverable 1.2: Infrastructure Setup**
- Development environment
- Staging environment
- Production environment
- CI/CD pipeline
- Monitoring and logging setup
- **Due Date:** Month 1, Week 4

**Deliverable 1.3: Authentication & User Management**
- User authentication system
- LDAP/AD integration
- Role-based access control
- User management interface
- **Due Date:** Month 2, Week 4

**Deliverable 1.4: Core UI Framework**
- Design system
- Navigation framework
- Dashboard framework
- Common components
- Responsive design
- **Due Date:** Month 3, Week 4

### 3.2 Phase 2: OPMS Module (Months 4-6)

**Deliverable 2.1: SDBIP Management**
- SDBIP creation and editing
- Version control
- Approval workflow
- Strategic objective linking
- **Due Date:** Month 4, Week 4

**Deliverable 2.2: KPI Management**
- KPI library
- KPI creation and configuration
- mSCOA segment integration
- Target breakdown (quarterly/monthly)
- Budget allocation
- **Due Date:** Month 5, Week 4

**Deliverable 2.3: Performance Reporting**
- Performance data capture
- Evidence document upload
- Performance calculation
- Status indicators
- Approval workflow
- **Due Date:** Month 6, Week 4

### 3.3 Phase 3: IPMS Module (Months 7-9)

**Deliverable 3.1: Performance Planning**
- Performance plan creation
- KPI import from SDBIP
- Competency library
- Competency selection
- Weight allocation
- Approval workflow
- **Due Date:** Month 7, Week 4

**Deliverable 3.2: Evaluation Process**
- Self-evaluation interface
- Manager evaluation interface
- Score calculation
- Rating determination
- Portfolio of evidence
- Evaluation workflow
- **Due Date:** Month 8, Week 4

**Deliverable 3.3: Moderation & PDP**
- Three-level moderation process
- Score adjustment
- Moderation approval
- Personal Development Plan (PDP)
- PDP tracking
- Evaluation reports
- **Due Date:** Month 9, Week 4

### 3.4 Phase 4: Reporting & Integration (Months 10-11)

**Deliverable 4.1: Reporting Module**
- Report templates (Section 52, 72, 46)
- Custom report builder
- Interactive dashboards
- Data visualization
- Export functionality (Excel, PDF, CSV)
- Scheduled reports
- Email distribution
- **Due Date:** Month 10, Week 4

**Deliverable 4.2: System Integration**
- Financial system integration (mSCOA)
- Email gateway integration
- SMS gateway integration (optional)
- LDAP/AD synchronization
- API documentation
- Integration testing
- **Due Date:** Month 11, Week 4

### 3.5 Phase 5: Compliance & Testing (Month 12)

**Deliverable 5.1: Compliance Module**
- Compliance requirement library
- Compliance tracking
- Evidence management
- Compliance reporting
- Automated reminders
- **Due Date:** Month 12, Week 2

**Deliverable 5.2: Testing & Quality Assurance**
- Test plan and test cases
- Unit testing (80%+ coverage)
- Integration testing
- End-to-end testing
- Performance testing
- Security testing
- UAT coordination
- Bug fixes
- **Due Date:** Month 12, Week 4

### 3.6 Phase 6: Deployment & Training (Month 13)

**Deliverable 6.1: Production Deployment**
- Production environment setup
- Data migration (if applicable)
- Production deployment
- Smoke testing
- Performance monitoring
- **Due Date:** Month 13, Week 2

**Deliverable 6.2: Training & Documentation**
- User training (all levels)
- Administrator training
- User guide
- Administrator guide
- Technical documentation
- API documentation
- Training materials
- **Due Date:** Month 13, Week 3

**Deliverable 6.3: Go-Live Support**
- Go-live support (2 weeks)
- Issue resolution
- User support
- Performance monitoring
- Handover to support team
- **Due Date:** Month 13, Week 4

### 3.7 Documentation Deliverables

The following documentation shall be delivered:
- System Design Document
- Database Schema Documentation
- API Documentation (OpenAPI/Swagger)
- User Guide
- Administrator Guide
- Technical Specifications
- Deployment Guide
- Security Policy Document
- Disaster Recovery Plan
- Training Materials

---

## 4. Timeline and Milestones

### 4.1 Project Timeline

**Project Duration:** 13 months  
**Commencement Date:** [Date]  
**Completion Date:** [Date]  
**Go-Live Date:** [Date]

### 4.2 Key Milestones

| Milestone | Description | Due Date | Payment % |
|-----------|-------------|----------|-----------|
| M1 | Project Kickoff | Month 1, Week 1 | 10% |
| M2 | Foundation Complete | Month 3, Week 4 | 15% |
| M3 | OPMS Module Complete | Month 6, Week 4 | 20% |
| M4 | IPMS Module Complete | Month 9, Week 4 | 20% |
| M5 | Reporting & Integration Complete | Month 11, Week 4 | 15% |
| M6 | UAT Sign-off | Month 12, Week 4 | 10% |
| M7 | Go-Live | Month 13, Week 4 | 10% |

### 4.3 Project Schedule

The Vendor shall provide a detailed project schedule within 10 business days of the Commencement Date, including:
- Work breakdown structure
- Task dependencies
- Resource allocation
- Critical path
- Risk mitigation activities

### 4.4 Schedule Changes

Any changes to the project schedule must be:
- Documented in writing
- Approved by both parties
- Reflected in updated project plan
- Communicated to all stakeholders

---

## 5. Payment Terms

### 5.1 Contract Price

**Total Contract Price:** R 23,116,666 (Twenty-Three Million, One Hundred and Sixteen Thousand, Six Hundred and Sixty-Six Rand) including VAT

**Price Breakdown:**
- OPMS Module: R 3,300,000
- IPMS Module: R 17,100,000
- Implementation & Training: R 650,000
- Contingency (10%): R 2,105,000 (held by Client)

**Annual Breakdown:**
- Year 1 (Implementation): R 7,718,333
- Year 2 (Support & Maintenance): R 7,699,167
- Year 3 (Support & Maintenance): R 7,699,167

### 5.2 Payment Schedule

**Implementation Phase (Year 1):**

| Milestone | Amount (Incl. VAT) | Payment Trigger |
|-----------|-------------------|-----------------|
| M1: Project Kickoff | R 771,833 (10%) | Signed contract + kickoff meeting |
| M2: Foundation Complete | R 1,157,750 (15%) | Acceptance of Phase 1 deliverables |
| M3: OPMS Complete | R 1,543,667 (20%) | Acceptance of Phase 2 deliverables |
| M4: IPMS Complete | R 1,543,667 (20%) | Acceptance of Phase 3 deliverables |
| M5: Reporting Complete | R 1,157,750 (15%) | Acceptance of Phase 4 deliverables |
| M6: UAT Sign-off | R 771,833 (10%) | UAT acceptance certificate |
| M7: Go-Live | R 771,833 (10%) | Successful go-live + 2 weeks support |
| **Total Year 1** | **R 7,718,333** | |

**Support & Maintenance (Years 2-3):**

| Period | Amount (Incl. VAT) | Payment Terms |
|--------|-------------------|---------------|
| Year 2 (Months 14-25) | R 7,699,167 | Monthly: R 641,597 |
| Year 3 (Months 26-37) | R 7,699,167 | Monthly: R 641,597 |

### 5.3 Payment Terms and Conditions

**Invoice Submission:**
- Vendor submits invoice upon milestone completion
- Invoice must include:
  - Milestone description
  - Deliverables completed
  - Acceptance certificate reference
  - VAT breakdown
  - Banking details

**Payment Processing:**
- Client processes payment within 30 days of invoice receipt
- Payment subject to deliverable acceptance
- Payment via electronic funds transfer (EFT)

**Late Payment:**
- Interest charged at Prime + 2% per annum
- Calculated daily on overdue amount
- Vendor may suspend services if payment >60 days overdue

**Disputed Invoices:**
- Client must notify Vendor within 10 days
- Parties meet to resolve dispute
- Undisputed portion paid on schedule
- Disputed portion paid upon resolution

### 5.4 Price Escalation

**Annual Escalation (Years 2-3):**
- Escalation rate: 5% per annum or CPI, whichever is lower
- Applied on anniversary of Commencement Date
- Vendor provides 60 days notice of escalation

**Additional Services:**
- Additional users: R 100 per user per month
- Additional storage: R 50 per GB per month
- Custom development: R 1,500 per hour
- Training (additional): R 2,000 per day

### 5.5 Taxes

- All prices include VAT at current rate (15%)
- Vendor responsible for all taxes
- Client may withhold taxes as required by law
- Vendor provides valid tax invoices


---

## 6. Intellectual Property Rights

### 6.1 Ownership of Work Product

**Client Ownership:**
- All custom-developed software and code
- All documentation created for the Project
- All configurations specific to the Client
- All data and content created by Client
- All reports and analytics

**Vendor Ownership:**
- Pre-existing Vendor intellectual property
- Vendor tools and methodologies
- Vendor frameworks and libraries
- Vendor proprietary software
- Third-party licensed software

### 6.2 License Grants

**License to Client:**
- Perpetual, irrevocable, worldwide license
- Non-exclusive, royalty-free
- Right to use, modify, and distribute Work Product
- Right to create derivative works
- Transferable to successors

**License to Vendor:**
- License to use Client data for Service provision
- License terminates upon Contract termination
- No right to use Client data for other purposes
- No right to disclose Client data

### 6.3 Third-Party Software

**Open Source Software:**
- Vendor may use open source components
- Must comply with open source licenses
- Must disclose all open source components
- Must provide license information
- No GPL-licensed software without approval

**Commercial Software:**
- Vendor responsible for all licenses
- Licenses included in Contract Price
- Perpetual licenses where possible
- License transfer to Client upon termination

### 6.4 Source Code

**Source Code Delivery:**
- Complete source code delivered at Go-Live
- Includes all custom-developed code
- Includes build scripts and configurations
- Includes database scripts
- Delivered via Git repository

**Source Code Escrow:**
- Source code placed in escrow
- Escrow agent: [Escrow Company]
- Release conditions:
  - Vendor bankruptcy
  - Vendor ceases business
  - Vendor breaches support obligations
  - Vendor fails to maintain system

### 6.5 Intellectual Property Indemnification

**Vendor Indemnifies Client:**
- Against IP infringement claims
- For use of Work Product
- For use of Vendor IP
- Defense costs and damages
- Settlement costs

**Vendor Remedies:**
- Obtain license for Client
- Replace infringing component
- Modify to avoid infringement
- Refund fees and terminate

---

## 7. Warranties and Representations

### 7.1 Vendor Warranties

**Performance Warranty:**
- Services performed professionally
- Services comply with industry standards
- System meets technical requirements
- System free from material defects
- Deliverables meet acceptance criteria

**Functionality Warranty:**
- System performs as specified
- All 87 requirements met
- System suitable for intended purpose
- System compatible with specified platforms
- System scalable to specified capacity

**Security Warranty:**
- System implements security controls
- System complies with POPIA
- System protects against common vulnerabilities
- System includes audit logging
- System encrypts sensitive data

**Compliance Warranty:**
- System complies with MFMA
- System complies with POPIA
- System complies with accessibility standards
- System complies with mSCOA requirements

**Authority Warranty:**
- Vendor has authority to enter Contract
- Vendor has rights to provide Services
- Vendor has rights to grant licenses
- Vendor employees authorized to perform Services

### 7.2 Client Warranties

**Authority:**
- Client has authority to enter Contract
- Client has authority to approve deliverables
- Client has budget allocated

**Cooperation:**
- Client will provide timely access
- Client will provide accurate information
- Client will respond to requests promptly
- Client will participate in testing

**Environment:**
- Client will provide necessary infrastructure
- Client will provide network connectivity
- Client will provide test data
- Client will provide user access

### 7.3 Warranty Period

**Implementation Warranty:**
- Period: 12 months from Go-Live Date
- Covers: All defects in Work Product
- Remedy: Fix defects at no cost
- Response: Per SLA

**Ongoing Warranty:**
- Period: Duration of support contract
- Covers: System functionality
- Remedy: Fix defects per SLA
- Exclusions: Client modifications, misuse

### 7.4 Warranty Exclusions

Warranties do not cover:
- Defects caused by Client modifications
- Defects caused by misuse or abuse
- Defects caused by third-party software
- Defects caused by hardware failures
- Defects caused by network issues
- Defects caused by force majeure
- Issues outside Vendor control

### 7.5 Disclaimer

**EXCEPT AS EXPRESSLY PROVIDED IN THIS CONTRACT, VENDOR MAKES NO WARRANTIES, EXPRESS OR IMPLIED, INCLUDING WARRANTIES OF MERCHANTABILITY OR FITNESS FOR A PARTICULAR PURPOSE.**

---

## 8. Service Level Agreement

### 8.1 SLA Incorporation

The Service Level Agreement attached as Annexure A is incorporated into this Contract by reference and forms an integral part of this Contract.

### 8.2 SLA Scope

The SLA applies to:
- System availability
- System performance
- Support services
- Response times
- Resolution times

### 8.3 SLA Compliance

**Monitoring:**
- Vendor monitors SLA compliance
- Monthly SLA reports provided
- Quarterly SLA reviews conducted
- Annual SLA assessment

**Service Credits:**
- Service credits per SLA
- Applied to next invoice
- Maximum 25% per month
- Sole remedy for SLA breach

### 8.4 SLA Review

- SLA reviewed annually
- Adjustments by mutual agreement
- Updated SLA signed by both parties
- Changes effective from signature date

---

## 9. Support and Maintenance

### 9.1 Support Services (Years 2-3)

**Included Support:**
- Technical support (Levels 1-3)
- Bug fixes and patches
- Security updates
- Performance optimization
- System monitoring
- Backup management
- Incident response
- Monthly SLA reports

**Support Hours:**
- Business hours: Monday-Friday, 08:00-17:00 SAST
- After hours: Emergency support for P1 incidents
- Public holidays: Emergency support for P1 incidents

**Support Channels:**
- Email: support@vendor.com
- Phone: +27 XX XXX XXXX
- Emergency: +27 XX XXX XXXX (24/7)
- Support portal: https://support.vendor.com

### 9.2 Maintenance Services

**Scheduled Maintenance:**
- Regular maintenance: First Sunday of month, 02:00-06:00 SAST
- Duration: Maximum 4 hours
- Notification: 7 days advance notice
- Activities:
  - System updates
  - Database optimization
  - Security patches
  - Performance tuning

**Emergency Maintenance:**
- As needed for critical issues
- Notification: 24 hours when possible
- Approval: Client approval required
- Duration: As needed

### 9.3 Updates and Upgrades

**Security Updates:**
- Critical: Within 48 hours
- High: Within 1 week
- Medium: Within 1 month
- Included in support fee

**Bug Fixes:**
- Critical: Per SLA
- High: Per SLA
- Medium: Per SLA
- Low: Next release
- Included in support fee

**Feature Updates:**
- Minor features: Quarterly
- Major features: Annually
- Included in support fee
- Client approval required

**Version Upgrades:**
- Major versions: As needed
- Testing required
- Client approval required
- May incur additional cost

### 9.4 Excluded Services

Not included in support:
- Custom development
- Additional training
- Data migration
- Third-party integrations
- Hardware support
- Network support
- Client-caused issues

### 9.5 Additional Services

**Available at Additional Cost:**
- Custom development: R 1,500 per hour
- Additional training: R 2,000 per day
- Consulting services: R 2,000 per day
- On-site support: R 3,000 per day + travel
- After-hours support: R 2,500 per hour

---

## 10. Change Management

### 10.1 Change Request Process

**Step 1: Change Request Submission**
- Client or Vendor submits change request
- Complete change request form
- Provide business justification
- Describe proposed change

**Step 2: Impact Assessment**
- Vendor assesses impact
- Estimates time and cost
- Identifies risks
- Provides recommendation
- Response within 5 business days

**Step 3: Approval**
- Client reviews assessment
- Approves, rejects, or requests modification
- Approval in writing
- Approval within 10 business days

**Step 4: Implementation**
- Vendor implements approved change
- Testing and verification
- Documentation update
- Deployment

**Step 5: Closure**
- Change verification
- Client acceptance
- Change log update
- Lessons learned

### 10.2 Change Types

**In-Scope Changes:**
- Clarifications of requirements
- Minor adjustments
- Bug fixes
- No impact on price or schedule
- Vendor approval sufficient

**Out-of-Scope Changes:**
- New requirements
- Significant modifications
- Major enhancements
- Impact on price or schedule
- Formal change request required
- Client approval required
- Contract amendment may be needed

### 10.3 Change Request Form

```
Change Request Form

CR Number: [CR-YYYY-NNN]
Date: [Date]
Submitted By: [Name]
Priority: [ ] High  [ ] Medium  [ ] Low

Change Description:
[Detailed description]

Business Justification:
[Why is this change needed?]

Impact if Not Implemented:
[Consequences]

Proposed Solution:
[How to implement]

Impact Assessment (Vendor to complete):
- Schedule Impact: [Days/weeks]
- Cost Impact: [Amount]
- Risk Assessment: [High/Medium/Low]
- Dependencies: [List]
- Recommendation: [Approve/Reject/Modify]

Approval:
Client: _________________ Date: _______
Vendor: _________________ Date: _______
```

### 10.4 Change Control Board

**Membership:**
- Client Project Manager (Chair)
- Vendor Project Manager
- Client Business Owner
- Vendor Solution Architect
- Other stakeholders as needed

**Responsibilities:**
- Review change requests
- Assess impact
- Approve or reject changes
- Prioritize changes
- Monitor change implementation

**Meetings:**
- Frequency: Bi-weekly or as needed
- Duration: 1 hour
- Minutes documented
- Decisions recorded

---

## 11. Acceptance Criteria

### 11.1 Deliverable Acceptance Process

**Step 1: Deliverable Submission**
- Vendor notifies Client of completion
- Provides deliverable documentation
- Provides test results
- Requests acceptance review

**Step 2: Client Review**
- Client reviews deliverable
- Tests against acceptance criteria
- Documents findings
- Review period: 10 business days

**Step 3: Acceptance Decision**
- **Accept:** Client signs acceptance certificate
- **Reject:** Client provides detailed rejection notice
- **Conditional Accept:** Client lists conditions

**Step 4: Remediation (if rejected)**
- Vendor addresses issues
- Resubmits deliverable
- Process repeats

### 11.2 Acceptance Criteria

**Functional Acceptance:**
- All specified features implemented
- All 87 requirements met
- System performs as specified
- No critical or high defects
- User workflows complete

**Performance Acceptance:**
- Response time <3 seconds (95th percentile)
- Supports 2,500 concurrent users
- Page load time <5 seconds
- API response time <1 second
- Error rate <1%

**Security Acceptance:**
- Security controls implemented
- POPIA compliance verified
- Penetration test passed
- Vulnerability scan clean
- Audit logging functional

**Integration Acceptance:**
- mSCOA integration functional
- LDAP/AD integration functional
- Email integration functional
- SMS integration functional (if included)
- Data synchronization working

**Documentation Acceptance:**
- User guide complete
- Administrator guide complete
- Technical documentation complete
- API documentation complete
- Training materials complete

### 11.3 UAT Acceptance

**UAT Process:**
- UAT period: 4 weeks
- UAT team: Client users
- UAT scenarios: Client-defined
- UAT environment: Staging
- UAT support: Vendor provided

**UAT Acceptance Criteria:**
- All UAT scenarios passed
- No critical or high defects
- User satisfaction >4/5
- Performance acceptable
- Documentation adequate

**UAT Sign-off:**
- UAT acceptance certificate
- Signed by Business Owner
- Lists any open issues
- Conditions for go-live

### 11.4 Go-Live Acceptance

**Go-Live Criteria:**
- UAT accepted
- Production environment ready
- Data migration successful (if applicable)
- Training complete
- Support processes in place
- Rollback plan documented
- Go-live checklist complete

**Go-Live Acceptance:**
- System operational in production
- Users able to access
- Critical functions working
- No critical defects
- Performance acceptable
- 2 weeks post-go-live support provided

**Final Acceptance:**
- 2 weeks after go-live
- System stable
- No critical issues
- Users trained
- Documentation delivered
- Final acceptance certificate signed

### 11.5 Acceptance Certificate Template

```
Deliverable Acceptance Certificate

Project: Performance Management System
Deliverable: [Deliverable Name]
Phase: [Phase Number and Name]
Submission Date: [Date]
Review Period: [Start Date] to [End Date]

Acceptance Criteria Review:
[ ] All functional requirements met
[ ] Performance requirements met
[ ] Security requirements met
[ ] Integration requirements met
[ ] Documentation complete
[ ] Testing complete
[ ] No critical or high defects

Defects Summary:
Critical: [Count]
High: [Count]
Medium: [Count]
Low: [Count]

Decision:
[ ] Accepted
[ ] Rejected - See attached rejection notice
[ ] Conditionally Accepted - See conditions below

Conditions (if applicable):
[List conditions]

Comments:
[Additional comments]

Client Acceptance:
Name: _______________________
Title: _______________________
Signature: __________________
Date: _______________________

Vendor Acknowledgment:
Name: _______________________
Title: _______________________
Signature: __________________
Date: _______________________
```


---

## 12. Confidentiality

### 12.1 Confidential Information

**Definition:**
Confidential Information includes all information disclosed by one party to the other, whether orally, in writing, or in any other form, including:
- Business information
- Financial information
- Technical information
- User data
- System architecture
- Source code
- Trade secrets
- Strategic plans
- Pricing information

**Exclusions:**
Information is not confidential if:
- Publicly available (not through breach)
- Already known to receiving party
- Independently developed
- Disclosed by third party without restriction
- Required by law to be disclosed

### 12.2 Confidentiality Obligations

**Protection:**
- Protect confidential information
- Use same care as for own information
- Minimum: reasonable care
- Prevent unauthorized disclosure
- Limit access to need-to-know basis

**Use Restrictions:**
- Use only for Contract purposes
- No other use without written consent
- No reverse engineering
- No competitive use

**Disclosure Restrictions:**
- Disclose only to authorized personnel
- Employees, contractors, advisors
- Subject to confidentiality obligations
- No disclosure to competitors

**Return or Destruction:**
- Upon Contract termination
- Upon request
- Return or destroy all confidential information
- Certify destruction

### 12.3 Term of Confidentiality

- Obligations survive Contract termination
- Duration: 5 years from disclosure
- Perpetual for trade secrets
- Perpetual for personal information

### 12.4 Remedies

**Breach Consequences:**
- Irreparable harm
- Monetary damages inadequate
- Injunctive relief available
- Specific performance available
- Damages recoverable

---

## 13. Data Protection and Security

### 13.1 POPIA Compliance

**Data Controller and Processor:**
- Client is data controller
- Vendor is data processor
- Vendor processes data per Client instructions
- Data processing agreement in place

**Lawful Processing:**
- Process data lawfully
- Purpose specified
- Data minimization
- Accuracy maintained
- Storage limitation
- Integrity and confidentiality

**Data Subject Rights:**
- Right to access
- Right to correction
- Right to deletion
- Right to object
- Right to data portability
- Vendor assists Client in fulfilling rights

### 13.2 Security Measures

**Technical Measures:**
- Encryption at rest (AES-256)
- Encryption in transit (TLS 1.3)
- Access controls
- Authentication (MFA)
- Audit logging
- Intrusion detection
- Vulnerability scanning
- Penetration testing

**Organizational Measures:**
- Security policies
- Access management
- Employee training
- Background checks
- Confidentiality agreements
- Incident response plan
- Business continuity plan

### 13.3 Data Breach Notification

**Vendor Obligations:**
- Notify Client within 24 hours of discovery
- Provide details of breach
- Assess impact
- Implement containment measures
- Cooperate in investigation
- Assist in notification to authorities

**Notification Contents:**
- Nature of breach
- Data affected
- Users affected
- Potential consequences
- Measures taken
- Recommendations

**Client Obligations:**
- Notify Information Regulator (if required)
- Notify affected individuals (if required)
- Timeframe: 72 hours of awareness

### 13.4 Data Location and Transfer

**Data Location:**
- Primary: South Africa (AWS Cape Town / Azure South Africa)
- Backup: Cross-region replication within Africa
- No transfer outside Africa without consent

**Data Transfer:**
- Encrypted transmission
- Secure protocols
- Access logging
- Transfer agreements

### 13.5 Data Retention and Deletion

**Retention:**
- Per Client retention policy
- Minimum: 7 years (MFMA requirement)
- Backup retention: 7 years

**Deletion:**
- Upon Contract termination
- Upon Client request
- Secure deletion (3-pass overwrite)
- Deletion certificate provided
- Backup deletion within 30 days

### 13.6 Subprocessors

**Subprocessor Use:**
- Vendor may use subprocessors
- Client approval required
- List of subprocessors provided
- Subprocessor agreements in place
- Vendor remains liable

**Current Subprocessors:**
- Cloud provider: AWS / Azure
- Email service: [Provider]
- SMS service: [Provider]
- Backup service: [Provider]

---

## 14. Liability and Indemnification

### 14.1 Limitation of Liability

**Liability Cap:**
- Vendor total liability limited to 12 months of Contract Price
- Applies to all claims combined
- Applies per Contract year

**Excluded Damages:**
- No liability for indirect damages
- No liability for consequential damages
- No liability for lost profits
- No liability for lost data (except as caused by Vendor)
- No liability for business interruption

**Exceptions to Limitation:**
- Gross negligence
- Willful misconduct
- Fraud
- IP infringement
- Data breach caused by Vendor
- Breach of confidentiality
- Death or personal injury

### 14.2 Vendor Indemnification

**Vendor Indemnifies Client Against:**

**IP Infringement:**
- Claims that Work Product infringes IP rights
- Defense costs
- Damages and settlements
- Vendor remedies: Obtain license, replace, modify, or refund

**Data Breach:**
- Claims arising from Vendor-caused data breach
- Regulatory fines
- Notification costs
- Credit monitoring costs
- Defense costs

**Negligence:**
- Claims arising from Vendor negligence
- Claims arising from Vendor employee actions
- Defense costs
- Damages and settlements

### 14.3 Client Indemnification

**Client Indemnifies Vendor Against:**

**Client Data:**
- Claims arising from Client data
- Claims that Client data infringes IP rights
- Claims that Client data violates law

**Client Actions:**
- Claims arising from Client misuse of System
- Claims arising from Client modifications
- Claims arising from Client negligence

**Third-Party Claims:**
- Claims by Client's users
- Claims by Client's customers
- Claims by Client's employees

### 14.4 Indemnification Process

**Notice:**
- Indemnified party notifies indemnifying party promptly
- Provides details of claim
- Cooperates in defense

**Defense:**
- Indemnifying party controls defense
- Indemnified party may participate at own cost
- No settlement without indemnified party consent

**Cooperation:**
- Indemnified party cooperates
- Provides information
- Provides access to personnel
- Provides documents

---

## 15. Termination

### 15.1 Termination for Convenience

**Client Termination:**
- Client may terminate with 90 days written notice
- Termination fee: 20% of remaining Contract value
- Vendor delivers all Work Product
- Vendor provides transition assistance (30 days)

**Vendor Termination:**
- Vendor may terminate with 180 days written notice
- No termination fee
- Vendor provides transition assistance (90 days)
- Vendor delivers all Work Product

### 15.2 Termination for Cause

**Grounds for Termination:**

**Material Breach:**
- Breach of material term
- Failure to cure within 30 days of notice
- Repeated breaches

**Non-Payment:**
- Payment overdue >60 days
- After written notice
- Vendor may suspend services

**Insolvency:**
- Bankruptcy filing
- Insolvency proceedings
- Business cessation
- Liquidation

**Force Majeure:**
- Force majeure event >90 days
- Either party may terminate
- No termination fee

### 15.3 Effect of Termination

**Immediate Effects:**
- Services cease (except transition)
- Access revoked
- Licenses terminate (except perpetual)
- Confidentiality obligations continue

**Vendor Obligations:**
- Deliver all Work Product
- Deliver source code
- Provide documentation
- Provide passwords and access
- Provide transition assistance
- Return Client data

**Client Obligations:**
- Pay for services rendered
- Pay for accepted deliverables
- Return Vendor property
- Delete Vendor confidential information

**Surviving Provisions:**
- Payment obligations
- Intellectual property rights
- Confidentiality
- Data protection
- Liability and indemnification
- Dispute resolution

### 15.4 Transition Assistance

**Transition Period:**
- Duration: 30-90 days (per termination type)
- Vendor provides knowledge transfer
- Vendor provides documentation
- Vendor provides training
- Vendor provides support

**Transition Services:**
- System access
- Technical support
- Documentation
- Knowledge transfer
- Data export
- Reasonable assistance

**Transition Fees:**
- Termination for convenience: Included in termination fee
- Termination for cause by Client: At standard rates
- Termination for cause by Vendor: No charge

---

## 16. Dispute Resolution

### 16.1 Escalation Process

**Level 1: Operational**
- Project managers attempt resolution
- Timeframe: 5 business days
- Document issue and attempts

**Level 2: Management**
- Escalate to senior management
- Meeting within 10 business days
- Document discussions and agreements

**Level 3: Executive**
- Escalate to executives
- Meeting within 15 business days
- Final attempt at negotiated resolution

### 16.2 Mediation

**Mediation Process:**
- If escalation fails, proceed to mediation
- Mediator: Mutually agreed or appointed by AFSA
- Location: Pretoria or Cape Town
- Duration: Maximum 30 days
- Costs: Shared equally
- Non-binding

### 16.3 Arbitration

**Arbitration Process:**
- If mediation fails, proceed to arbitration
- Rules: AFSA Expedited Rules
- Arbitrator: Single arbitrator, mutually agreed
- Location: Pretoria or Cape Town
- Language: English
- Costs: Per arbitrator's decision
- Binding and final

**Arbitration Agreement:**
- Parties agree to arbitrate
- Waive right to court proceedings
- Exception: Injunctive relief
- Exception: IP disputes

### 16.4 Governing Law and Jurisdiction

**Governing Law:**
- South African law
- Interpretation per South African law
- No conflict of laws principles

**Jurisdiction:**
- South African courts
- For injunctive relief
- For IP disputes
- For enforcement of arbitration awards

---

## 17. General Provisions

### 17.1 Force Majeure

**Force Majeure Events:**
- Natural disasters (earthquake, flood, fire)
- War, terrorism, civil unrest
- Government actions, embargoes
- Strikes, labor disputes
- Pandemics, epidemics
- Internet/telecommunications failures
- Power outages

**Effect:**
- Performance obligations suspended
- No liability for non-performance
- Parties must mitigate impact
- Notify other party within 48 hours
- Provide updates every 7 days

**Termination:**
- If event continues >90 days
- Either party may terminate
- No termination fee
- Pay for services rendered

### 17.2 Insurance

**Vendor Insurance:**
- Professional indemnity: R 10,000,000
- Public liability: R 5,000,000
- Cyber liability: R 5,000,000
- Employer's liability: As required by law
- Proof of insurance provided annually

### 17.3 Independent Contractor

**Relationship:**
- Vendor is independent contractor
- Not employee, agent, or partner
- No authority to bind Client
- Vendor responsible for own taxes
- Vendor responsible for own employees

### 17.4 Assignment

**Restrictions:**
- Neither party may assign without consent
- Consent not unreasonably withheld
- Assignment to affiliate permitted
- Assignment to successor permitted

**Effect of Assignment:**
- Assignee bound by Contract terms
- Assignor remains liable
- Notice to other party required

### 17.5 Subcontracting

**Vendor Subcontracting:**
- Vendor may subcontract with approval
- Vendor remains responsible
- Subcontractor agreements required
- List of subcontractors provided
- Subcontractor changes require approval

**Approved Subcontractors:**
- [List of approved subcontractors]

### 17.6 Notices

**Notice Requirements:**
- In writing
- Delivered by:
  - Hand delivery
  - Registered mail
  - Email (with confirmation)
- To addresses in Section 1.1

**Effective Date:**
- Hand delivery: Date of delivery
- Registered mail: 5 days after posting
- Email: Date of confirmed receipt

### 17.7 Entire Agreement

**Integration:**
- This Contract constitutes entire agreement
- Supersedes all prior agreements
- Supersedes all prior communications
- No oral agreements

**Amendments:**
- Amendments must be in writing
- Signed by both parties
- Attached as addendum
- Numbered sequentially

### 17.8 Severability

**Invalid Provisions:**
- If provision invalid or unenforceable
- Remaining provisions remain valid
- Invalid provision modified to be enforceable
- Intent of parties preserved

### 17.9 Waiver

**No Waiver:**
- Failure to enforce is not waiver
- Waiver of one breach is not waiver of future breaches
- Waiver must be in writing
- Signed by waiving party

### 17.10 Counterparts

**Execution:**
- Contract may be executed in counterparts
- Each counterpart is original
- All counterparts constitute one agreement
- Electronic signatures accepted

---

## 18. Signatures

**IN WITNESS WHEREOF, the parties have executed this Contract as of the date first written above.**

**CLIENT: DRAKENSTEIN MUNICIPALITY**

Signature: _______________________  
Name: [Name]  
Title: [Title]  
Date: _______________________

Witness 1:
Signature: _______________________  
Name: [Name]  
Date: _______________________

Witness 2:
Signature: _______________________  
Name: [Name]  
Date: _______________________

**VENDOR: [VENDOR NAME]**

Signature: _______________________  
Name: [Name]  
Title: [Title]  
Date: _______________________

Witness 1:
Signature: _______________________  
Name: [Name]  
Date: _______________________

Witness 2:
Signature: _______________________  
Name: [Name]  
Date: _______________________

---

## Annexures

**Annexure A:** Service Level Agreement  
**Annexure B:** Technical Requirements (87 Requirements from Tender CM 01-26)  
**Annexure C:** Project Plan and Schedule  
**Annexure D:** Pricing Schedule  
**Annexure E:** Data Processing Agreement  
**Annexure F:** Security Policy  
**Annexure G:** Change Request Form  
**Annexure H:** Acceptance Certificate Template  
**Annexure I:** Source Code Escrow Agreement  
**Annexure J:** Subcontractor List  

---

**Document Version Control**

| Version | Date | Changes | Author | Approved By |
|---------|------|---------|--------|-------------|
| 1.0 | 2026-02-22 | Initial contract | Legal Team | Pending |

---

**End of Vendor Contract Template**
