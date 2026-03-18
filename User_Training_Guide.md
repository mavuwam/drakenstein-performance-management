# User Training Guide
## Drakenstein Municipality Performance Management System

**Version:** 1.0  
**Date:** February 2026  
**Audience:** End Users (Employees, Managers, Administrators)

---

## Table of Contents

1. Introduction
2. Getting Started
3. User Roles and Permissions
4. OPMS Module - Organizational Performance
5. IPMS Module - Individual Performance
6. Compliance Module
7. Reporting and Analytics
8. Common Tasks and Workflows
9. Troubleshooting and Support
10. Frequently Asked Questions

---

## 1. Introduction

### 1.1 What is the Performance Management System?

The Drakenstein Municipality Performance Management System is a web-based platform that helps you:
- Track organizational performance (SDBIP and KPIs)
- Manage individual performance (performance plans and evaluations)
- Monitor compliance requirements
- Generate reports and analytics

### 1.2 System Benefits

**For Employees:**
- Clear performance expectations
- Transparent evaluation process
- Track your own performance progress
- Access to Personal Development Plans (PDPs)

**For Managers:**
- Easy performance plan creation
- Streamlined evaluation process
- Real-time team performance visibility
- Automated reminders and notifications

**For Administrators:**
- Centralized performance data
- Automated statutory reporting
- Compliance tracking
- Audit trails and accountability

### 1.3 System Requirements

**Supported Browsers:**
- Google Chrome (latest version) - Recommended
- Microsoft Edge (latest version)
- Mozilla Firefox (latest version)

**Devices:**
- Desktop computers
- Laptops
- Tablets (iPad, Android tablets)
- Mobile phones (responsive design)

**Internet Connection:**
- Stable internet connection required
- Minimum speed: 2 Mbps

---

## 2. Getting Started

### 2.1 Accessing the System

**Step 1: Open your web browser**
- Navigate to: https://performance.drakenstein.gov.za

**Step 2: Login**
- Enter your email address (e.g., john.doe@drakenstein.gov.za)
- Enter your password
- Click "Login"

**First-time login:**
- You will be prompted to change your password
- Create a strong password (minimum 8 characters, including uppercase, lowercase, number, and special character)

### 2.2 Dashboard Overview

After logging in, you'll see your personalized dashboard:

```
┌─────────────────────────────────────────────────────────────┐
│  [Logo] Performance Management        [Notifications] [User] │
├─────────────────────────────────────────────────────────────┤
│  Dashboard │ OPMS │ IPMS │ Compliance │ Reports │ Admin    │
├─────────────────────────────────────────────────────────────┤
│                                                               │
│  Welcome, John Doe                                            │
│                                                               │
│  My Tasks (5)              Pending Approvals (3)             │
│  • Complete self-evaluation • Performance Plan - Jane Smith  │
│  • Upload evidence          • SDBIP Review - Finance Dept    │
│  • Review PDP               • Evaluation - Mike Johnson      │
│                                                               │
│  My Performance Overview                                      │
│  Current Score: 92% (Exceeds Expectations)                   │
│  [Progress Chart]                                             │
│                                                               │
└─────────────────────────────────────────────────────────────┘
```

**Dashboard Sections:**
- **My Tasks**: Actions you need to complete
- **Pending Approvals**: Items waiting for your approval (if you're a manager)
- **Notifications**: System alerts and reminders
- **Performance Overview**: Your current performance status

### 2.3 Navigation Menu

**Main Menu Items:**
- **Dashboard**: Home page with overview
- **OPMS**: Organizational performance (SDBIP, KPIs)
- **IPMS**: Individual performance (plans, evaluations)
- **Compliance**: Compliance tracking
- **Reports**: Generate and view reports
- **Admin**: System administration (admin users only)

### 2.4 User Profile

**Access your profile:**
1. Click on your name in the top-right corner
2. Select "Profile"

**Update your information:**
- View your employee details
- Update contact information
- Change password
- Set notification preferences

### 2.5 Password Management

**Change your password:**
1. Go to Profile > Change Password
2. Enter current password
3. Enter new password (twice)
4. Click "Update Password"

**Forgot password:**
1. Click "Forgot Password" on login page
2. Enter your email address
3. Check your email for reset link
4. Follow the link and create a new password

---

## 3. User Roles and Permissions

### 3.1 Role Types

**Employee:**
- View own performance plan
- Complete self-evaluation
- Upload evidence documents
- View own performance reports

**Manager:**
- All Employee permissions, plus:
- Create performance plans for team members
- Conduct evaluations
- Approve performance plans
- View team performance reports

**Director:**
- All Manager permissions, plus:
- Manage department SDBIP
- Approve department performance reports
- View department-wide analytics

**Performance Officer:**
- Manage SDBIP (all departments)
- Create and manage KPIs
- Generate statutory reports
- System configuration

**Administrator:**
- Full system access
- User management
- System configuration
- Audit log access

### 3.2 Permission Matrix

| Function | Employee | Manager | Director | Perf. Officer | Admin |
|----------|----------|---------|----------|---------------|-------|
| View own performance | ✓ | ✓ | ✓ | ✓ | ✓ |
| Self-evaluation | ✓ | ✓ | ✓ | ✓ | ✓ |
| Create performance plans | - | ✓ | ✓ | ✓ | ✓ |
| Conduct evaluations | - | ✓ | ✓ | ✓ | ✓ |
| Manage SDBIP | - | - | ✓ | ✓ | ✓ |
| Generate reports | - | ✓ | ✓ | ✓ | ✓ |
| User management | - | - | - | - | ✓ |


---

## 4. OPMS Module - Organizational Performance

### 4.1 Understanding SDBIP

**What is SDBIP?**
- Service Delivery and Budget Implementation Plan
- Links strategic objectives to budget
- Contains KPIs for measuring performance
- Required by MFMA legislation

**SDBIP Types:**
- **Top-Level SDBIP**: Municipality-wide performance targets
- **Departmental SDBIP**: Department-specific targets

### 4.2 Viewing SDBIP (All Users)

**Step 1: Navigate to OPMS**
- Click "OPMS" in the main menu
- Select "SDBIP"

**Step 2: Browse SDBIPs**
- View list of SDBIPs
- Filter by:
  - Financial year
  - Department
  - Status (Draft, Approved, Active)

**Step 3: View SDBIP Details**
- Click on any SDBIP to view details
- See all KPIs and targets
- View performance progress

### 4.3 Creating SDBIP (Directors, Performance Officers)

**Step 1: Start New SDBIP**
- Go to OPMS > SDBIP
- Click "New SDBIP" button

**Step 2: Enter Basic Information**
- Financial Year: Select from dropdown (e.g., 2026/2027)
- Department: Select your department
- SDBIP Type: Top-level or Departmental

**Step 3: Add KPIs**
- Click "Add KPI"
- Enter KPI details:
  - Code (e.g., KPI-CS-001)
  - Description
  - Strategic objective
  - Baseline value
  - Annual target
  - Measurement unit (%, number, Rand)
  - Frequency (monthly, quarterly, annual)
  - Responsible officer

**Step 4: Set Quarterly Targets**
- Break down annual target into quarters
- Q1, Q2, Q3, Q4 targets
- Allocate budget per quarter

**Step 5: Link mSCOA Segments**
- Function code
- Funding source
- Item code
- Project code (if applicable)

**Step 6: Save and Submit**
- Click "Save Draft" to save progress
- Click "Submit for Approval" when complete

### 4.4 Reporting Performance (Responsible Officers)

**Step 1: Navigate to Performance Reporting**
- Go to OPMS > Performance Reporting
- Select the reporting period (Q1, Q2, Q3, Q4)

**Step 2: Capture Actual Performance**
- For each KPI:
  - Enter actual value achieved
  - Enter actual expenditure
  - System automatically calculates performance %
  - Add comments (optional)
  - Describe corrective measures if off-track

**Step 3: Upload Evidence**
- Click "Upload Evidence"
- Select files (PDF, Word, Excel, Images)
- Maximum 50MB per file
- Add description for each document

**Step 4: Submit Report**
- Review all entries
- Click "Submit for Approval"
- Notification sent to approver

**Performance Status Indicators:**
- 🟢 Green (On Track): ≥90% of target
- 🟡 Amber (At Risk): 70-89% of target
- 🔴 Red (Off Track): <70% of target

### 4.5 Approving Performance Reports (Directors)

**Step 1: View Pending Approvals**
- Dashboard shows pending approvals
- Or go to OPMS > Approvals

**Step 2: Review Report**
- Check actual values
- Review evidence documents
- Verify calculations
- Read comments

**Step 3: Approve or Reject**
- Click "Approve" if satisfactory
- Click "Reject" if corrections needed
- Add approval comments
- Notification sent to submitter

---

## 5. IPMS Module - Individual Performance

### 5.1 Understanding Performance Management

**Performance Management Cycle:**
1. **Planning**: Create performance plan (Start of year)
2. **Monitoring**: Track progress (Throughout year)
3. **Evaluation**: Assess performance (Mid-year and year-end)
4. **Moderation**: Review and adjust scores (After evaluation)
5. **Development**: Create PDP (Based on evaluation)

**Evaluation Periods:**
- **H1 (Mid-year)**: July - December
- **H2 (Year-end)**: January - June
- **Annual**: Full financial year

### 5.2 Creating Performance Plan (Managers)

**Step 1: Start New Performance Plan**
- Go to IPMS > Performance Plans
- Click "New Performance Plan"

**Step 2: Select Employee**
- Choose employee from dropdown
- System shows employee details
- Financial year auto-populated

**Step 3: Add KPIs (70% weight)**
- Click "Add KPI"
- Option 1: Import from SDBIP
  - Select relevant SDBIP KPIs
  - System auto-fills details
- Option 2: Add custom KPI
  - Enter description
  - Set target
  - Define measurement criteria
- Assign weight to each KPI
- Total KPI weight must = 70%

**Step 4: Add Competencies (30% weight)**
- Click "Add Competency"
- Select from competency library:
  - Core competencies (e.g., Communication)
  - Functional competencies (e.g., Financial Management)
  - Leadership competencies (e.g., Strategic Thinking)
- Assign weight to each competency
- Total competency weight must = 30%

**Step 5: Review and Submit**
- Verify total weight = 100%
- Click "Save Draft" or "Submit for Approval"
- Employee receives notification

### 5.3 Viewing Your Performance Plan (Employees)

**Step 1: Access Your Plan**
- Go to IPMS > My Performance Plan
- Or click from Dashboard

**Step 2: Review Details**
- View all KPIs and targets
- See competencies to be assessed
- Check weights
- Download PDF copy

**Step 3: Track Progress**
- Update progress notes (optional)
- Upload evidence documents
- View performance indicators

### 5.4 Self-Evaluation (Employees)

**Step 1: Start Self-Evaluation**
- Go to IPMS > My Evaluation
- Click "Start Self-Evaluation"
- Evaluation period shown (H1 or H2)

**Step 2: Evaluate KPIs**
- For each KPI:
  - Enter achievement (what you accomplished)
  - System calculates score based on target
  - Add comments explaining your performance
  - Upload supporting evidence

**Step 3: Evaluate Competencies**
- For each competency:
  - Rate yourself (1-5 scale):
    - 1 = Unsatisfactory
    - 2 = Below Expectations
    - 3 = Meets Expectations
    - 4 = Exceeds Expectations
    - 5 = Outstanding
  - Add comments with examples

**Step 4: Overall Comments**
- Summarize your performance
- Highlight achievements
- Note challenges faced
- Suggest areas for development

**Step 5: Submit**
- Review all entries
- Click "Submit Self-Evaluation"
- Manager receives notification
- You cannot edit after submission

### 5.5 Manager Evaluation (Managers)

**Step 1: Access Evaluation**
- Go to IPMS > Team Evaluations
- Select employee
- Click "Start Manager Evaluation"

**Step 2: Review Self-Evaluation**
- Read employee's self-assessment
- Review evidence provided
- Compare with your observations

**Step 3: Evaluate KPIs**
- Enter your assessment of achievement
- System calculates score
- Add your comments
- Can agree or disagree with self-evaluation

**Step 4: Evaluate Competencies**
- Rate each competency (1-5)
- Provide specific examples
- Be objective and fair

**Step 5: Calculate Final Score**
- System automatically calculates:
  - KPI Score (weighted)
  - Competency Score (weighted)
  - Overall Score
- Final Rating assigned:
  - 90-100%: Outstanding
  - 80-89%: Exceeds Expectations
  - 70-79%: Meets Expectations
  - 60-69%: Below Expectations
  - <60%: Unsatisfactory

**Step 6: Conduct Evaluation Meeting**
- Schedule meeting with employee
- Discuss evaluation
- Allow employee to respond
- Reach agreement

**Step 7: Submit Evaluation**
- Click "Submit Evaluation"
- Employee receives notification
- Evaluation goes to moderation

### 5.6 Moderation Process (Senior Managers)

**Purpose of Moderation:**
- Ensure consistency across evaluations
- Prevent bias
- Maintain fairness
- Align with organizational standards

**Moderation Levels:**
- Level 1: Department Head
- Level 2: Director
- Level 3: Municipal Manager

**Step 1: Access Moderation Queue**
- Go to IPMS > Moderation
- View evaluations pending moderation

**Step 2: Review Evaluation**
- Check scores and ratings
- Review evidence
- Compare with similar positions
- Check for consistency

**Step 3: Moderate Score**
- Accept score as is, or
- Adjust score (max 10% per level)
- Provide justification for changes
- Add moderation comments

**Step 4: Approve**
- Click "Approve Moderation"
- Evaluation moves to next level
- Final level approval completes process

### 5.7 Personal Development Plan (PDP)

**When to Create PDP:**
- After evaluation is complete
- Required for ratings below "Meets Expectations"
- Recommended for all employees

**Step 1: Access PDP**
- Go to IPMS > My PDP
- Or from evaluation results

**Step 2: Identify Development Areas**
- Based on evaluation feedback
- Competency gaps
- Career aspirations

**Step 3: Create Development Actions**
- For each development area:
  - Describe the gap/need
  - Define development action (training, mentoring, job rotation)
  - Set target completion date
  - Identify responsible person
  - Estimate cost (if applicable)

**Step 4: Monitor Progress**
- Update status regularly
- Mark actions as complete
- Add completion notes

---

## 6. Compliance Module

### 6.1 Understanding Compliance

**What is tracked:**
- Legislative requirements (MFMA, POPIA, etc.)
- Regulatory requirements
- Policy compliance
- Deadline tracking

### 6.2 Viewing Compliance Requirements

**Step 1: Navigate to Compliance**
- Click "Compliance" in main menu

**Step 2: Browse Requirements**
- View all compliance items
- Filter by:
  - Category (Legal, Regulatory, Policy)
  - Status (Compliant, Non-compliant, Overdue)
  - Department
  - Due date

**Step 3: View Details**
- Click on requirement
- See description
- View legislation reference
- Check due date
- See responsible person

### 6.3 Recording Compliance Actions

**Step 1: Select Requirement**
- Go to Compliance
- Click on requirement

**Step 2: Record Action**
- Click "Record Compliance Action"
- Enter action date
- Describe action taken
- Select status:
  - Compliant
  - Non-compliant
  - Partially compliant
  - Not applicable

**Step 3: Upload Evidence**
- Attach supporting documents
- Add comments

**Step 4: Submit**
- Click "Submit"
- Notification sent to verifier

### 6.4 Compliance Dashboard

**View compliance status:**
- Overall compliance percentage
- Overdue items
- Upcoming deadlines
- Compliance trends


---

## 7. Reporting and Analytics

### 7.1 Available Reports

**OPMS Reports:**
- Section 52 Report (Quarterly Performance)
- Section 72 Report (Mid-year Performance)
- Section 46 Report (Annual Report)
- Department Performance Summary
- KPI Performance Trends
- Budget vs. Actual Analysis

**IPMS Reports:**
- Performance Plan Status
- Evaluation Status Report
- Performance Score Distribution
- Competency Analysis
- PDP Status Report
- Moderation Summary

**Compliance Reports:**
- Compliance Status Overview
- Overdue Compliance Items
- Compliance Trends
- Department Compliance Scorecard

### 7.2 Generating Reports

**Step 1: Navigate to Reports**
- Click "Reports" in main menu

**Step 2: Select Report Template**
- Browse available reports
- Click on desired report

**Step 3: Set Parameters**
- Select date range
- Choose department (if applicable)
- Select filters
- Choose format (PDF, Excel, CSV)

**Step 4: Generate Report**
- Click "Generate Report"
- Wait for processing (may take a few seconds)
- Report opens in new window

**Step 5: Download or Share**
- Click "Download" to save
- Click "Email" to send to recipients
- Click "Schedule" to set up recurring reports

### 7.3 Custom Reports

**Step 1: Access Report Builder**
- Go to Reports > Custom Reports
- Click "Create Custom Report"

**Step 2: Select Data Source**
- Choose module (OPMS, IPMS, Compliance)
- Select specific data tables

**Step 3: Choose Fields**
- Select columns to include
- Drag to reorder
- Set column widths

**Step 4: Apply Filters**
- Add filter conditions
- Set date ranges
- Choose departments/users

**Step 5: Format Report**
- Choose layout
- Add charts/graphs
- Set grouping and sorting

**Step 6: Save and Run**
- Name your report
- Save as template
- Generate report

### 7.4 Dashboards

**Performance Dashboard:**
- Real-time performance metrics
- Visual charts and graphs
- KPI status indicators
- Trend analysis

**Accessing Dashboards:**
- Go to Reports > Dashboards
- Select dashboard type
- Customize view
- Export as PDF

### 7.5 Scheduled Reports

**Step 1: Schedule Report**
- Generate any report
- Click "Schedule"

**Step 2: Set Schedule**
- Frequency: Daily, Weekly, Monthly, Quarterly
- Day and time
- Start date and end date (optional)

**Step 3: Set Recipients**
- Add email addresses
- Add message (optional)

**Step 4: Save Schedule**
- Click "Save Schedule"
- Reports sent automatically

**Managing Scheduled Reports:**
- Go to Reports > Scheduled Reports
- View all schedules
- Edit or delete schedules

---

## 8. Common Tasks and Workflows

### 8.1 Quick Reference Guide

**Daily Tasks:**
- Check dashboard for notifications
- Review pending tasks
- Update performance progress
- Respond to approval requests

**Monthly Tasks:**
- Report KPI performance (if responsible officer)
- Review team performance (if manager)
- Update compliance actions

**Quarterly Tasks:**
- Submit quarterly performance reports
- Review SDBIP progress
- Generate Section 52 reports

**Annual Tasks:**
- Create performance plans
- Conduct evaluations
- Complete moderation
- Create PDPs

### 8.2 Workflow: Complete Self-Evaluation

**Timeline: 2 weeks before evaluation deadline**

1. Receive notification: "Self-evaluation due"
2. Go to IPMS > My Evaluation
3. Review your performance plan
4. Gather evidence documents
5. Complete KPI evaluation (30 minutes)
6. Complete competency evaluation (30 minutes)
7. Write overall comments (15 minutes)
8. Upload evidence documents (15 minutes)
9. Review all entries
10. Submit self-evaluation
11. Wait for manager evaluation
12. Attend evaluation meeting
13. Review final evaluation
14. Sign off on evaluation

### 8.3 Workflow: Conduct Manager Evaluation

**Timeline: 1 week after self-evaluation**

1. Receive notification: "Self-evaluation submitted"
2. Review employee's self-evaluation
3. Review evidence provided
4. Gather your own observations
5. Complete manager evaluation form
6. Schedule evaluation meeting
7. Conduct meeting with employee
8. Discuss performance
9. Reach agreement
10. Finalize evaluation
11. Submit for moderation

### 8.4 Workflow: Create SDBIP

**Timeline: Start of financial year**

1. Receive notification: "SDBIP creation period open"
2. Review strategic objectives
3. Review previous year's SDBIP
4. Consult with team
5. Create new SDBIP
6. Add KPIs with targets
7. Link to mSCOA segments
8. Set quarterly targets
9. Allocate budget
10. Save draft
11. Review with director
12. Submit for approval
13. Address feedback if rejected
14. Resubmit until approved
15. SDBIP becomes active

### 8.5 Workflow: Report Quarterly Performance

**Timeline: Within 10 days after quarter end**

1. Receive notification: "Q1 reporting due"
2. Gather performance data
3. Collect evidence documents
4. Go to OPMS > Performance Reporting
5. Select quarter (Q1, Q2, Q3, Q4)
6. For each KPI:
   - Enter actual value
   - Enter actual expenditure
   - Add comments
   - Upload evidence
7. Review all entries
8. Check calculations
9. Submit for approval
10. Address feedback if rejected
11. Resubmit until approved

---

## 9. Troubleshooting and Support

### 9.1 Common Issues

**Issue: Cannot login**

**Possible causes:**
- Incorrect password
- Account locked (too many failed attempts)
- Account disabled

**Solutions:**
1. Check Caps Lock is off
2. Try "Forgot Password" link
3. Wait 15 minutes if account locked
4. Contact IT support if still unable to login

**Issue: Page not loading**

**Solutions:**
1. Refresh the page (F5 or Ctrl+R)
2. Clear browser cache
3. Try different browser
4. Check internet connection
5. Contact IT support

**Issue: Cannot upload document**

**Possible causes:**
- File too large (>50MB)
- Unsupported file format
- Network issue

**Solutions:**
1. Check file size (must be <50MB)
2. Compress large files
3. Use supported formats: PDF, Word, Excel, Images
4. Try again with stable internet connection

**Issue: Calculation incorrect**

**Solutions:**
1. Check input values
2. Verify target and actual values
3. Refresh the page
4. Contact Performance Officer if still incorrect

**Issue: Cannot submit form**

**Possible causes:**
- Required fields missing
- Validation errors
- Weights don't add up to 100%

**Solutions:**
1. Check for red error messages
2. Fill in all required fields (marked with *)
3. Verify weights total 100%
4. Scroll up to see error messages

### 9.2 Getting Help

**Self-Service Resources:**
- User Guide (this document)
- Video tutorials: https://performance.drakenstein.gov.za/help
- FAQs: https://performance.drakenstein.gov.za/faq

**IT Support:**
- Email: itsupport@drakenstein.gov.za
- Phone: +27 21 XXX XXXX
- Support hours: Monday-Friday, 8:00-17:00
- Response time: 48 hours

**Performance Management Office:**
- Email: performance@drakenstein.gov.za
- Phone: +27 21 XXX XXXX
- For questions about:
  - Performance management processes
  - SDBIP requirements
  - Evaluation procedures
  - Compliance requirements

**Reporting Issues:**
When reporting an issue, provide:
1. Your name and employee number
2. Description of the problem
3. What you were trying to do
4. Error message (if any)
5. Screenshot (if possible)
6. Browser and device used

---

## 10. Frequently Asked Questions

### 10.1 General Questions

**Q: How do I access the system?**
A: Navigate to https://performance.drakenstein.gov.za and login with your email and password.

**Q: Can I access the system from home?**
A: Yes, the system is accessible from anywhere with internet connection.

**Q: Can I use my phone or tablet?**
A: Yes, the system is mobile-responsive and works on all devices.

**Q: How do I change my password?**
A: Go to Profile > Change Password.

**Q: What browsers are supported?**
A: Chrome (recommended), Edge, and Firefox (latest versions).

### 10.2 OPMS Questions

**Q: What is the difference between top-level and departmental SDBIP?**
A: Top-level SDBIP covers municipality-wide targets, while departmental SDBIP covers specific department targets.

**Q: How often do I need to report performance?**
A: Quarterly (Q1, Q2, Q3, Q4) within 10 days after quarter end.

**Q: What evidence documents are required?**
A: Any documents that prove performance achievement (reports, invoices, photos, emails, etc.).

**Q: Can I edit a submitted performance report?**
A: No, once submitted you cannot edit. If rejected by approver, you can make changes and resubmit.

**Q: What does the performance percentage mean?**
A: It's calculated as (Actual ÷ Target) × 100. For example, if target is 80% and actual is 88%, performance is 110%.

### 10.3 IPMS Questions

**Q: When are performance plans created?**
A: At the start of each financial year (July).

**Q: Can I see my performance plan before it's approved?**
A: Yes, you'll receive notification when your manager creates it. You can view and discuss before approval.

**Q: What if I disagree with my evaluation?**
A: Discuss with your manager during the evaluation meeting. You can add comments. The moderation process also reviews evaluations.

**Q: How is my final score calculated?**
A: (KPI Score × 70%) + (Competency Score × 30%) = Final Score

**Q: What happens if I get a low rating?**
A: You'll work with your manager to create a Personal Development Plan (PDP) to improve performance.

**Q: Can I update my performance plan during the year?**
A: Yes, if your responsibilities change significantly, your manager can update your plan.

**Q: What is moderation?**
A: A review process to ensure fairness and consistency across all evaluations.

### 10.4 Compliance Questions

**Q: Who is responsible for compliance tracking?**
A: Each department has designated compliance officers, but everyone is responsible for their assigned compliance items.

**Q: What happens if I miss a compliance deadline?**
A: The item shows as overdue. You should complete it immediately and provide explanation for the delay.

**Q: How do I know what compliance items I'm responsible for?**
A: Check the Compliance module. Items assigned to you will show in "My Compliance Items".

### 10.5 Reporting Questions

**Q: Can I export reports to Excel?**
A: Yes, most reports can be exported to Excel, PDF, or CSV format.

**Q: How do I schedule recurring reports?**
A: Generate any report, then click "Schedule" and set frequency and recipients.

**Q: Can I create my own custom reports?**
A: Yes, use the Custom Report Builder in the Reports section.

**Q: Who can access reports?**
A: Depends on your role. Employees see their own data, managers see team data, directors see department data.

---

## Appendix A: Keyboard Shortcuts

| Shortcut | Action |
|----------|--------|
| Ctrl + S | Save current form |
| Ctrl + Enter | Submit form |
| Esc | Close modal/dialog |
| Ctrl + F | Search within page |
| Alt + D | Go to Dashboard |
| Alt + N | View Notifications |

---

## Appendix B: Glossary

| Term | Definition |
|------|------------|
| SDBIP | Service Delivery and Budget Implementation Plan |
| KPI | Key Performance Indicator - measurable value showing performance |
| OPMS | Organizational Performance Management System |
| IPMS | Individual Performance Management System |
| PMDS | Performance Management and Development System |
| PDP | Personal Development Plan |
| mSCOA | Municipal Standard Chart of Accounts |
| MFMA | Municipal Finance Management Act |
| POPIA | Protection of Personal Information Act |
| Moderation | Review process to ensure fair and consistent evaluations |
| Competency | Skill, knowledge, or behavior required for job performance |

---

## Appendix C: Training Checklist

**Basic User Training (2 hours):**
- [ ] System access and login
- [ ] Dashboard navigation
- [ ] Profile management
- [ ] View performance plan
- [ ] Complete self-evaluation
- [ ] Upload documents
- [ ] View reports

**Manager Training (4 hours):**
- [ ] All basic user training, plus:
- [ ] Create performance plans
- [ ] Import KPIs from SDBIP
- [ ] Conduct manager evaluations
- [ ] Approve performance plans
- [ ] View team reports
- [ ] Create PDPs

**Administrator Training (8 hours):**
- [ ] All manager training, plus:
- [ ] Create and manage SDBIP
- [ ] Add and configure KPIs
- [ ] Report quarterly performance
- [ ] Manage compliance requirements
- [ ] Generate statutory reports
- [ ] User management
- [ ] System configuration

---

**Document Version Control**

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | 2026-02-22 | Initial release | Training Team |

---

**End of User Training Guide**
