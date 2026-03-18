# System Administration Guide
## Drakenstein Municipality Performance Management System

**Version:** 1.0  
**Date:** February 2026  
**Audience:** System Administrators, IT Support Staff

---

## Table of Contents

1. Administrator Overview
2. User Management
3. Department and Organizational Structure
4. Role and Permission Management
5. System Configuration
6. Data Management and Backup
7. Security Administration
8. Monitoring and Maintenance
9. Troubleshooting
10. Disaster Recovery

---

## 1. Administrator Overview

### 1.1 Administrator Responsibilities

**Daily Tasks:**
- Monitor system health and performance
- Review and resolve user access issues
- Check backup status
- Review security logs for suspicious activity
- Respond to support tickets

**Weekly Tasks:**
- User account management (create, modify, disable)
- Review system performance metrics
- Check disk space and resource utilization
- Update system documentation
- Review audit logs

**Monthly Tasks:**
- Generate system usage reports
- Review and update user permissions
- Perform security audits
- Test backup restoration
- Update system configurations as needed

**Quarterly Tasks:**
- Conduct security assessments
- Review and optimize database performance
- Update disaster recovery procedures
- Conduct administrator training refreshers

### 1.2 Administrator Access

**Login to Admin Panel:**
1. Navigate to https://performance.drakenstein.gov.za/admin
2. Login with administrator credentials
3. Access admin dashboard

**Admin Dashboard Sections:**
- User Management
- Department Management
- Role & Permissions
- System Configuration
- Audit Logs
- System Health
- Reports

### 1.3 Security Best Practices

**Administrator Account Security:**
- Use strong, unique passwords (minimum 12 characters)
- Enable Multi-Factor Authentication (MFA)
- Never share administrator credentials
- Use separate accounts for admin and regular tasks
- Log out when not actively administering
- Review your own activity logs regularly

**Access Control:**
- Follow principle of least privilege
- Grant minimum necessary permissions
- Review permissions quarterly
- Remove access immediately when no longer needed
- Document all permission changes

---

## 2. User Management

### 2.1 Creating User Accounts

**Method 1: Single User Creation**

**Step 1: Navigate to User Management**
- Go to Admin > Users
- Click "Create New User"

**Step 2: Enter User Details**
```
Required Fields:
- Employee Number: Unique identifier
- Email Address: Must be unique
- First Name
- Last Name
- Department: Select from dropdown
- Job Title
- Manager: Select reporting manager

Optional Fields:
- ID Number
- Phone Number
- Office Location
```

**Step 3: Assign Roles**
- Select one or more roles:
  - Employee (default)
  - Manager
  - Director
  - Performance Officer
  - Administrator
- Roles determine system permissions

**Step 4: Set Initial Password**
- Option 1: System generates random password
- Option 2: Set temporary password
- User must change password on first login

**Step 5: Send Welcome Email**
- Check "Send welcome email"
- Email contains:
  - Login URL
  - Username (email)
  - Temporary password
  - Instructions for first login

**Step 6: Save User**
- Click "Create User"
- User account is active immediately

**Method 2: Bulk User Import**

**Step 1: Prepare Import File**
- Download CSV template
- Fill in user details
- Required columns:
  - employee_number
  - email
  - first_name
  - last_name
  - department_code
  - job_title
  - manager_email
  - role

**Example CSV:**
```csv
employee_number,email,first_name,last_name,department_code,job_title,manager_email,role
EMP001,john.doe@drakenstein.gov.za,John,Doe,CS,Manager,jane.smith@drakenstein.gov.za,manager
EMP002,mary.jones@drakenstein.gov.za,Mary,Jones,FIN,Accountant,john.doe@drakenstein.gov.za,employee
```

**Step 2: Upload File**
- Go to Admin > Users > Bulk Import
- Click "Choose File"
- Select your CSV file
- Click "Validate"

**Step 3: Review Validation**
- System checks for:
  - Duplicate employee numbers
  - Duplicate emails
  - Invalid department codes
  - Invalid manager emails
  - Missing required fields
- Fix any errors in CSV and re-upload

**Step 4: Import Users**
- Click "Import Users"
- System creates all users
- Welcome emails sent automatically
- View import summary

### 2.2 Modifying User Accounts

**Update User Information:**
1. Go to Admin > Users
2. Search for user (by name, email, or employee number)
3. Click on user to open profile
4. Click "Edit"
5. Update fields as needed
6. Click "Save Changes"

**Change User Department:**
1. Open user profile
2. Click "Edit"
3. Select new department
4. Update manager if needed
5. Save changes
6. User's access permissions updated automatically

**Reset User Password:**
1. Open user profile
2. Click "Reset Password"
3. Choose method:
   - Send reset link via email (recommended)
   - Set temporary password manually
4. User must change password on next login

**Unlock User Account:**
- Accounts lock after 5 failed login attempts
- To unlock:
  1. Open user profile
  2. Click "Unlock Account"
  3. Account unlocked immediately
  4. User can login again

### 2.3 Deactivating User Accounts

**When to Deactivate:**
- Employee leaves organization
- Employee on extended leave
- Account compromised
- Disciplinary action

**Deactivation Process:**
1. Open user profile
2. Click "Deactivate Account"
3. Select reason:
   - Resigned
   - Retired
   - Terminated
   - Leave of absence
   - Other
4. Add notes (optional)
5. Confirm deactivation

**Effects of Deactivation:**
- User cannot login
- User removed from active user lists
- Historical data preserved
- Performance records remain intact
- Can be reactivated if needed

**Reactivating User:**
1. Go to Admin > Users > Inactive Users
2. Find user
3. Click "Reactivate"
4. Update information if needed
5. User can login immediately

### 2.4 LDAP/Active Directory Integration

**Sync Users from AD:**
1. Go to Admin > System Configuration > LDAP
2. Verify LDAP connection settings
3. Click "Test Connection"
4. If successful, click "Sync Users"
5. Select sync options:
   - Import new users
   - Update existing users
   - Sync organizational structure
6. Click "Start Sync"
7. Monitor sync progress
8. Review sync report

**Sync Schedule:**
- Automatic sync: Daily at 2:00 AM
- Manual sync: As needed
- Sync logs: Admin > Audit Logs > LDAP Sync

**LDAP Configuration:**
```
Server: ldap://ad.drakenstein.gov.za
Port: 389 (LDAP) or 636 (LDAPS)
Base DN: DC=drakenstein,DC=gov,DC=za
Bind DN: CN=service_account,OU=Service Accounts,DC=drakenstein,DC=gov,DC=za
User Search Base: OU=Users,DC=drakenstein,DC=gov,DC=za
Group Search Base: OU=Groups,DC=drakenstein,DC=gov,DC=za

Attribute Mapping:
- Username: sAMAccountName
- Email: mail
- First Name: givenName
- Last Name: sn
- Employee Number: employeeNumber
- Department: department
- Manager: manager
- Job Title: title
```


---

## 3. Department and Organizational Structure

### 3.1 Managing Departments

**Create New Department:**
1. Go to Admin > Departments
2. Click "Create Department"
3. Enter details:
   - Department Code (e.g., CS, FIN, ENG)
   - Department Name
   - Parent Department (if sub-department)
   - Director (select user)
   - Cluster (optional grouping)
4. Click "Save"

**Department Hierarchy:**
```
Municipality (Top Level)
├── Corporate Services
│   ├── Human Resources
│   ├── IT Services
│   └── Legal Services
├── Financial Services
│   ├── Budget Office
│   ├── Revenue Management
│   └── Supply Chain
├── Engineering Services
│   ├── Water & Sanitation
│   ├── Roads & Transport
│   └── Electrical Services
└── Community Services
    ├── Libraries
    ├── Parks & Recreation
    └── Safety & Security
```

**Edit Department:**
1. Go to Admin > Departments
2. Click on department
3. Click "Edit"
4. Update information
5. Save changes

**Deactivate Department:**
- Only possible if no active users assigned
- Move users to other departments first
- Then deactivate department

### 3.2 Organizational Chart

**View Organizational Structure:**
1. Go to Admin > Organization Chart
2. View hierarchical structure
3. Expand/collapse departments
4. Click on any position to see details

**Export Organizational Chart:**
- Format options: PDF, PNG, Excel
- Click "Export" and select format

---

## 4. Role and Permission Management

### 4.1 Predefined Roles

**System Roles:**

**1. Employee**
- View own performance data
- Complete self-evaluations
- Upload evidence documents
- View own reports

**2. Manager**
- All Employee permissions
- Create performance plans for team
- Conduct evaluations
- Approve team performance plans
- View team reports

**3. Director**
- All Manager permissions
- Manage department SDBIP
- Approve department performance reports
- View department analytics
- Conduct moderation (Level 2)

**4. Performance Officer**
- Manage all SDBIPs
- Create and manage KPIs
- Generate statutory reports
- System configuration (limited)
- View all performance data

**5. Administrator**
- Full system access
- User management
- System configuration
- Security settings
- Audit log access

### 4.2 Permission Matrix

| Permission | Employee | Manager | Director | Perf. Officer | Admin |
|------------|----------|---------|----------|---------------|-------|
| View own data | ✓ | ✓ | ✓ | ✓ | ✓ |
| Self-evaluation | ✓ | ✓ | ✓ | ✓ | ✓ |
| Create perf. plans | - | ✓ | ✓ | ✓ | ✓ |
| Conduct evaluations | - | ✓ | ✓ | ✓ | ✓ |
| Manage SDBIP | - | - | ✓ | ✓ | ✓ |
| Generate reports | - | ✓ | ✓ | ✓ | ✓ |
| User management | - | - | - | - | ✓ |
| System config | - | - | - | - | ✓ |
| Audit logs | - | - | - | - | ✓ |

### 4.3 Custom Roles

**Create Custom Role:**
1. Go to Admin > Roles
2. Click "Create Custom Role"
3. Enter role name and description
4. Select permissions:
   - OPMS permissions
   - IPMS permissions
   - Compliance permissions
   - Reporting permissions
   - Admin permissions
5. Save role

**Assign Custom Role:**
1. Go to user profile
2. Click "Edit Roles"
3. Select custom role
4. Save changes

### 4.4 Managing User Roles

**Assign Role to User:**
1. Open user profile
2. Click "Manage Roles"
3. Check roles to assign
4. Click "Save"
5. User permissions updated immediately

**Remove Role from User:**
1. Open user profile
2. Click "Manage Roles"
3. Uncheck roles to remove
4. Click "Save"
5. Confirm removal

**Bulk Role Assignment:**
1. Go to Admin > Users
2. Select multiple users (checkboxes)
3. Click "Bulk Actions" > "Assign Role"
4. Select role
5. Click "Apply"

---

## 5. System Configuration

### 5.1 General Settings

**Access System Settings:**
- Go to Admin > System Configuration > General

**Configurable Settings:**

**Application Settings:**
```
System Name: Drakenstein Performance Management
System URL: https://performance.drakenstein.gov.za
Support Email: itsupport@drakenstein.gov.za
Support Phone: +27 21 XXX XXXX
```

**Session Settings:**
```
Session Timeout: 30 minutes
Remember Me Duration: 7 days
Max Concurrent Sessions: 3
```

**Password Policy:**
```
Minimum Length: 8 characters
Require Uppercase: Yes
Require Lowercase: Yes
Require Numbers: Yes
Require Special Characters: Yes
Password Expiry: 90 days
Password History: 5 (cannot reuse last 5 passwords)
Max Login Attempts: 5
Account Lockout Duration: 15 minutes
```

**File Upload Settings:**
```
Max File Size: 50 MB
Allowed File Types: PDF, DOC, DOCX, XLS, XLSX, JPG, PNG, MSG, EML
Virus Scanning: Enabled
```

### 5.2 Email Configuration

**SMTP Settings:**
```
SMTP Host: smtp.office365.com
SMTP Port: 587
SMTP Security: TLS
SMTP Username: noreply@drakenstein.gov.za
SMTP Password: [encrypted]
From Address: noreply@drakenstein.gov.za
From Name: Drakenstein Performance Management
```

**Email Templates:**
- Welcome email
- Password reset
- Performance plan notification
- Evaluation reminder
- Approval request
- Deadline reminder

**Edit Email Template:**
1. Go to Admin > System Configuration > Email Templates
2. Select template
3. Click "Edit"
4. Modify subject and body
5. Use variables: {{user_name}}, {{deadline}}, etc.
6. Preview template
7. Save changes

**Test Email Configuration:**
1. Go to Admin > System Configuration > Email
2. Click "Send Test Email"
3. Enter test email address
4. Click "Send"
5. Check inbox for test email

### 5.3 Notification Settings

**Configure Notifications:**
1. Go to Admin > System Configuration > Notifications

**Notification Types:**
- Email notifications
- In-app notifications
- SMS notifications (optional)

**Notification Events:**
- Performance plan created
- Evaluation due
- Approval required
- Deadline approaching (7 days, 3 days, 1 day)
- Report submitted
- Account locked
- Password expiring

**Default Notification Preferences:**
- Set system-wide defaults
- Users can override in their profile

### 5.4 Financial Year Configuration

**Set Financial Year:**
1. Go to Admin > System Configuration > Financial Year
2. Current financial year displayed
3. To create new financial year:
   - Click "Create New Financial Year"
   - Enter year (e.g., 2026/2027)
   - Set start date (e.g., 2026-07-01)
   - Set end date (e.g., 2027-06-30)
   - Define quarters:
     - Q1: Jul-Sep
     - Q2: Oct-Dec
     - Q3: Jan-Mar
     - Q4: Apr-Jun
   - Save

**Activate Financial Year:**
- Only one financial year can be active
- To activate: Click "Set as Active"
- Previous year archived automatically

### 5.5 Compliance Configuration

**Manage Compliance Requirements:**
1. Go to Admin > Compliance > Requirements
2. Click "Add Requirement"
3. Enter details:
   - Code
   - Title
   - Description
   - Legislation reference
   - Category (Legal, Regulatory, Policy)
   - Frequency (Daily, Weekly, Monthly, Quarterly, Annual)
   - Responsible department
   - Responsible person
   - Due date
4. Save

**Compliance Categories:**
- MFMA compliance
- POPIA compliance
- Municipal Systems Act
- Health & Safety
- Environmental
- Internal policies

### 5.6 mSCOA Configuration

**Configure mSCOA Segments:**
1. Go to Admin > System Configuration > mSCOA
2. Import mSCOA classification:
   - Function codes
   - Funding sources
   - Item codes
   - Regional codes
   - Project codes
   - Costing codes

**Import mSCOA Data:**
- Upload CSV file with mSCOA codes
- Map columns to system fields
- Validate data
- Import

**Link to Financial System:**
- Configure API connection
- Set sync schedule
- Test connection
- Enable automatic sync


---

## 6. Data Management and Backup

### 6.1 Database Backup

**Automated Backups:**
- **Frequency**: Daily at 3:00 AM
- **Retention**: 30 days online, 7 years archived
- **Location**: AWS S3 with cross-region replication
- **Encryption**: AES-256

**Backup Types:**
1. **Full Backup**: Complete database (Daily)
2. **Incremental Backup**: Changes only (Every 15 minutes)
3. **Transaction Log Backup**: Continuous

**Monitor Backup Status:**
1. Go to Admin > System Health > Backups
2. View backup history
3. Check last successful backup
4. Review backup size and duration
5. Check for any failures

**Manual Backup:**
1. Go to Admin > Data Management > Backup
2. Click "Create Manual Backup"
3. Enter backup description
4. Click "Start Backup"
5. Monitor progress
6. Download backup file (optional)

### 6.2 Data Restoration

**Restore from Backup:**

**⚠️ WARNING: Restoration will overwrite current data. Only perform during maintenance window.**

**Step 1: Prepare for Restoration**
- Schedule maintenance window
- Notify all users
- Stop application services
- Verify backup file integrity

**Step 2: Restore Database**
1. Go to Admin > Data Management > Restore
2. Select backup to restore:
   - Choose date and time
   - View backup details
   - Verify backup size
3. Click "Restore Database"
4. Enter confirmation code
5. Monitor restoration progress

**Step 3: Verify Restoration**
- Check database integrity
- Verify data completeness
- Test critical functions
- Review audit logs

**Step 4: Resume Operations**
- Start application services
- Notify users system is available
- Monitor for issues

**Point-in-Time Recovery:**
- Restore to specific date and time
- Uses transaction logs
- Useful for recovering from data corruption

### 6.3 Data Export

**Export User Data:**
1. Go to Admin > Data Management > Export
2. Select data type:
   - Users
   - Departments
   - SDBIPs
   - Performance plans
   - Evaluations
   - Compliance data
3. Set filters:
   - Date range
   - Department
   - Status
4. Select format: CSV, Excel, JSON
5. Click "Export"
6. Download file

**Bulk Data Export:**
- Export all system data
- For migration or archival
- Includes all modules
- Large file size (may take time)

### 6.4 Data Import

**Import Data:**
1. Go to Admin > Data Management > Import
2. Select data type
3. Download template
4. Fill in data
5. Upload file
6. Validate data
7. Review errors
8. Fix errors and re-upload
9. Confirm import
10. Monitor progress

**Import Validation:**
- Checks data format
- Validates required fields
- Checks for duplicates
- Verifies references (e.g., department codes)
- Reports errors before import

### 6.5 Data Archival

**Archive Old Data:**
- Archive data older than 7 years
- Moves to cold storage
- Reduces database size
- Improves performance
- Data still accessible if needed

**Archival Process:**
1. Go to Admin > Data Management > Archive
2. Select data to archive:
   - Financial year
   - Data type
3. Review data to be archived
4. Click "Archive Data"
5. Confirm archival
6. Monitor progress

**Access Archived Data:**
1. Go to Admin > Data Management > Archived Data
2. Search for archived records
3. View or restore as needed

### 6.6 Data Retention Policy

**Retention Periods:**
```
Data Type                    | Retention Period
-----------------------------|------------------
User accounts (active)       | Indefinite
User accounts (inactive)     | 7 years
Performance plans            | 7 years
Evaluations                  | 7 years
SDBIP data                   | 7 years
Compliance records           | 7 years
Audit logs                   | 7 years
System logs                  | 90 days
Backup files (online)        | 30 days
Backup files (archived)      | 7 years
```

**Automated Data Cleanup:**
- Runs monthly
- Deletes data past retention period
- Logs all deletions
- Cannot be undone

---

## 7. Security Administration

### 7.1 Security Dashboard

**Access Security Dashboard:**
- Go to Admin > Security

**Security Metrics:**
- Failed login attempts (last 24 hours)
- Locked accounts
- Password expiring soon
- Inactive users
- Suspicious activities
- Security alerts

### 7.2 Audit Logs

**View Audit Logs:**
1. Go to Admin > Security > Audit Logs
2. Filter by:
   - Date range
   - User
   - Action type (create, read, update, delete, login, logout)
   - Entity type (user, sdbip, evaluation, etc.)
   - IP address
3. Click "Search"

**Audit Log Details:**
- Timestamp
- User who performed action
- Action type
- Entity affected
- Old values (before change)
- New values (after change)
- IP address
- User agent (browser/device)

**Export Audit Logs:**
- Select date range
- Click "Export"
- Format: CSV or Excel
- For compliance reporting

**Audit Log Retention:**
- Kept for 7 years
- Archived after 1 year
- Cannot be modified or deleted

### 7.3 Security Monitoring

**Monitor Security Events:**
1. Go to Admin > Security > Security Events

**Event Types:**
- Multiple failed login attempts
- Account lockouts
- Password changes
- Permission changes
- Unusual access patterns
- After-hours access
- Access from new locations
- Bulk data exports

**Security Alerts:**
- Real-time alerts for critical events
- Email notifications to administrators
- SMS for urgent alerts
- Alert thresholds configurable

**Investigate Security Event:**
1. Click on event
2. View event details
3. Check related events
4. Review user activity
5. Take action if needed:
   - Lock account
   - Reset password
   - Revoke permissions
   - Contact user

### 7.4 Access Control

**IP Whitelisting:**
1. Go to Admin > Security > IP Whitelist
2. Add allowed IP addresses or ranges
3. Block all other IPs (optional)
4. Save configuration

**Session Management:**
- View active sessions
- Force logout specific users
- Terminate all sessions (emergency)

**Two-Factor Authentication (2FA):**
1. Go to Admin > Security > 2FA Settings
2. Enable 2FA:
   - Optional for all users
   - Mandatory for administrators
   - Mandatory for specific roles
3. 2FA methods:
   - Time-based OTP (TOTP) - Google Authenticator
   - SMS OTP
   - Email OTP
4. Save settings

**Enable 2FA for User:**
1. Open user profile
2. Click "Enable 2FA"
3. User sets up 2FA on next login

### 7.5 Security Policies

**Configure Security Policies:**
1. Go to Admin > Security > Policies

**Password Policy:**
- Minimum length
- Complexity requirements
- Expiry period
- History (prevent reuse)
- Lockout policy

**Session Policy:**
- Timeout duration
- Concurrent sessions limit
- Remember me duration

**Access Policy:**
- Allowed IP ranges
- Allowed countries
- Time-based access restrictions
- Device restrictions

### 7.6 SSL/TLS Configuration

**SSL Certificate:**
- Certificate provider: Let's Encrypt / AWS ACM
- Auto-renewal enabled
- Expiry monitoring
- Alert 30 days before expiry

**Check Certificate Status:**
1. Go to Admin > Security > SSL Certificate
2. View certificate details:
   - Issuer
   - Valid from
   - Valid until
   - Domain names
3. Test SSL configuration

**Renew Certificate:**
- Automatic renewal (recommended)
- Manual renewal if needed
- Zero downtime renewal

### 7.7 Security Compliance

**POPIA Compliance:**
- Data encryption (at rest and in transit)
- Access controls
- Audit logging
- Data retention policies
- User consent management
- Data subject rights (access, correction, deletion)

**Security Checklist:**
- [ ] SSL/TLS enabled
- [ ] Strong password policy enforced
- [ ] 2FA enabled for administrators
- [ ] Regular security audits
- [ ] Audit logs reviewed weekly
- [ ] Backup tested monthly
- [ ] Security patches applied
- [ ] User access reviewed quarterly
- [ ] Penetration testing annually
- [ ] Incident response plan documented

---

## 8. Monitoring and Maintenance

### 8.1 System Health Monitoring

**Access System Health Dashboard:**
- Go to Admin > System Health

**Health Metrics:**

**Application Health:**
- Uptime: 99.5% (target: 95%)
- Response time: 1.2s average (target: <3s)
- Error rate: 0.1% (target: <1%)
- Active users: 1,250
- Requests per minute: 450

**Database Health:**
- Connection pool: 45/100 used
- Query performance: 150ms average
- Slow queries: 3 (>1s)
- Database size: 25 GB
- Growth rate: 500 MB/month

**Server Resources:**
- CPU usage: 35%
- Memory usage: 60%
- Disk usage: 45%
- Network throughput: 50 Mbps

**Service Status:**
- Web application: ✓ Running
- API service: ✓ Running
- Background jobs: ✓ Running
- Database: ✓ Running
- Redis cache: ✓ Running
- Email service: ✓ Running

### 8.2 Performance Monitoring

**Monitor Performance:**
1. Go to Admin > System Health > Performance

**Performance Metrics:**
- Page load times
- API response times
- Database query times
- Cache hit rates
- Error rates

**Slow Query Log:**
- Queries taking >1 second
- Execution time
- Query text
- Frequency
- Optimization suggestions

**Optimize Performance:**
- Add database indexes
- Optimize slow queries
- Increase cache TTL
- Scale resources
- Enable CDN

### 8.3 System Logs

**View System Logs:**
1. Go to Admin > System Health > Logs
2. Select log type:
   - Application logs
   - Error logs
   - Access logs
   - Database logs
   - Background job logs
3. Filter by:
   - Date range
   - Log level (ERROR, WARN, INFO, DEBUG)
   - Service
   - User
4. Search logs

**Log Levels:**
- **ERROR**: Application errors, exceptions
- **WARN**: Warning conditions
- **INFO**: General information
- **DEBUG**: Detailed debugging information

**Export Logs:**
- Select date range
- Click "Export"
- Format: Text or JSON
- For troubleshooting

### 8.4 Scheduled Maintenance

**Maintenance Windows:**
- **Regular maintenance**: First Sunday of month, 2:00-6:00 AM
- **Emergency maintenance**: As needed, with 24-hour notice

**Maintenance Tasks:**
- Apply system updates
- Database optimization
- Clear old logs
- Test backups
- Security patches
- Performance tuning

**Schedule Maintenance:**
1. Go to Admin > System Health > Maintenance
2. Click "Schedule Maintenance"
3. Enter details:
   - Date and time
   - Duration
   - Description
   - Impact (full outage, partial, read-only)
4. Save
5. System sends notifications to all users

**Maintenance Mode:**
- Enable: Admin > System Health > Maintenance Mode
- Displays maintenance message to users
- Blocks all user access
- Administrators can still access
- Disable when maintenance complete

### 8.5 System Updates

**Check for Updates:**
1. Go to Admin > System Health > Updates
2. Click "Check for Updates"
3. View available updates:
   - Version number
   - Release date
   - Changes included
   - Security fixes
   - Bug fixes
   - New features

**Apply Updates:**
1. Review update details
2. Schedule maintenance window
3. Backup database
4. Click "Apply Update"
5. Monitor update progress
6. Test system after update
7. Notify users

**Update Policy:**
- Security updates: Applied within 48 hours
- Bug fixes: Applied within 1 week
- Feature updates: Applied during monthly maintenance
- Major versions: Planned upgrades with testing


---

## 9. Troubleshooting

### 9.1 Common Issues and Solutions

**Issue: Users cannot login**

**Symptoms:**
- "Invalid credentials" error
- Account locked message
- Page not loading

**Troubleshooting Steps:**
1. Check if user account exists and is active
2. Check if account is locked (Admin > Users > search user)
3. Unlock account if locked
4. Reset password if needed
5. Check LDAP connection if using AD authentication
6. Check system logs for authentication errors
7. Verify user has correct roles assigned

**Issue: Slow system performance**

**Symptoms:**
- Pages loading slowly (>5 seconds)
- Timeouts
- Users complaining about speed

**Troubleshooting Steps:**
1. Check system health dashboard
2. Review server resource usage (CPU, memory, disk)
3. Check database performance:
   - View slow query log
   - Check connection pool usage
   - Review database size
4. Check cache hit rate
5. Review recent changes or updates
6. Check for high user load
7. Scale resources if needed
8. Optimize slow queries
9. Clear cache if stale

**Issue: Email notifications not sending**

**Symptoms:**
- Users not receiving emails
- Email queue building up

**Troubleshooting Steps:**
1. Check email configuration (Admin > System Configuration > Email)
2. Test email connection (Send test email)
3. Check SMTP credentials
4. Review email logs for errors
5. Check spam/junk folders
6. Verify email addresses are correct
7. Check email service status
8. Review email queue (Admin > System Health > Email Queue)
9. Retry failed emails

**Issue: Database connection errors**

**Symptoms:**
- "Database connection failed" error
- Application not loading
- Intermittent errors

**Troubleshooting Steps:**
1. Check database service status
2. Verify database credentials
3. Check connection pool settings
4. Review database logs
5. Check network connectivity
6. Verify firewall rules
7. Check database disk space
8. Restart database service if needed
9. Check for long-running queries blocking connections

**Issue: File upload failures**

**Symptoms:**
- Upload fails with error
- Files not appearing after upload
- Timeout during upload

**Troubleshooting Steps:**
1. Check file size (must be <50MB)
2. Verify file type is allowed
3. Check storage space (S3 bucket)
4. Review upload logs
5. Check network connection
6. Verify S3 credentials and permissions
7. Check virus scanning service
8. Try smaller file
9. Check browser console for errors

### 9.2 Error Messages

**Common Error Messages and Solutions:**

**"Session expired. Please login again."**
- Cause: Session timeout (30 minutes inactivity)
- Solution: Login again. Adjust session timeout if needed.

**"Access denied. Insufficient permissions."**
- Cause: User doesn't have required role/permission
- Solution: Check user roles. Assign appropriate role.

**"Validation error: Financial year format must be YYYY/YYYY"**
- Cause: Incorrect format entered
- Solution: Enter financial year as 2026/2027

**"Cannot delete. Record has dependencies."**
- Cause: Trying to delete record referenced by other records
- Solution: Delete dependent records first, or deactivate instead

**"Database connection failed"**
- Cause: Database service down or connection issue
- Solution: Check database status, verify credentials, check network

**"File too large. Maximum size is 50MB."**
- Cause: Uploaded file exceeds limit
- Solution: Compress file or split into smaller files

**"Duplicate entry. Record already exists."**
- Cause: Trying to create record with duplicate unique field
- Solution: Check existing records, use different value

### 9.3 Diagnostic Tools

**System Diagnostics:**
1. Go to Admin > System Health > Diagnostics
2. Run diagnostic tests:
   - Database connectivity
   - Email service
   - File storage (S3)
   - LDAP connection
   - Cache service (Redis)
   - External API connections
3. View test results
4. Fix any failures

**Database Diagnostics:**
```sql
-- Check database size
SELECT pg_size_pretty(pg_database_size('perfmgmt'));

-- Check table sizes
SELECT 
  schemaname,
  tablename,
  pg_size_pretty(pg_total_relation_size(schemaname||'.'||tablename)) AS size
FROM pg_tables
WHERE schemaname = 'public'
ORDER BY pg_total_relation_size(schemaname||'.'||tablename) DESC
LIMIT 10;

-- Check active connections
SELECT count(*) FROM pg_stat_activity;

-- Check slow queries
SELECT query, mean_exec_time, calls
FROM pg_stat_statements
ORDER BY mean_exec_time DESC
LIMIT 10;

-- Check database locks
SELECT * FROM pg_locks WHERE NOT granted;
```

**Application Diagnostics:**
- Check application logs
- Review error rates
- Check API response times
- Monitor memory usage
- Check for memory leaks

### 9.4 Support Escalation

**Level 1: User Support**
- Handle basic user questions
- Password resets
- Account unlocks
- Basic troubleshooting

**Level 2: System Administrator**
- System configuration issues
- Performance problems
- Integration issues
- Data management

**Level 3: Technical Support (Vendor)**
- Complex technical issues
- Bug fixes
- System errors
- Database issues
- Contact: support@vendor.com
- Phone: +27 XX XXX XXXX
- Response time: 48 hours

**Level 4: Emergency Support**
- Critical system outages
- Security incidents
- Data loss
- Contact: emergency@vendor.com
- Phone: +27 XX XXX XXXX (24/7)
- Response time: 2 hours

**When to Escalate:**
- Issue not resolved within 4 hours
- System-wide outage
- Security incident
- Data corruption
- Unknown errors

---

## 10. Disaster Recovery

### 10.1 Disaster Recovery Plan

**Recovery Objectives:**
- **RTO (Recovery Time Objective)**: 4 hours
- **RPO (Recovery Point Objective)**: 15 minutes

**Disaster Scenarios:**
1. Database failure
2. Application server failure
3. Availability zone failure
4. Region failure
5. Data corruption
6. Security breach
7. Natural disaster

### 10.2 Database Failure Recovery

**Scenario: Primary database fails**

**Step 1: Detect Failure**
- Monitoring alerts triggered
- Health checks fail
- Users report errors

**Step 2: Assess Impact**
- Check database status
- Verify backup availability
- Estimate downtime

**Step 3: Failover to Standby**
- Automatic failover to standby database (< 2 minutes)
- Update DNS if needed
- Verify application connectivity
- Monitor replication lag

**Step 4: Verify Recovery**
- Test database connectivity
- Verify data integrity
- Check application functionality
- Monitor for errors

**Step 5: Post-Recovery**
- Investigate root cause
- Document incident
- Update procedures
- Communicate to stakeholders

### 10.3 Application Server Failure

**Scenario: Application server crashes**

**Step 1: Automatic Recovery**
- Load balancer detects failure
- Redirects traffic to healthy servers
- Auto-scaling provisions new instance

**Step 2: Verify Recovery**
- Check all services running
- Verify user access
- Monitor error rates

**Step 3: Investigate**
- Review server logs
- Identify cause of crash
- Apply fixes if needed

### 10.4 Data Corruption Recovery

**Scenario: Data corruption detected**

**Step 1: Identify Corruption**
- Determine affected data
- Identify corruption time
- Assess impact

**Step 2: Isolate Corruption**
- Stop affected processes
- Prevent further corruption
- Backup current state

**Step 3: Restore from Backup**
- Identify last good backup
- Restore to point before corruption
- Verify data integrity

**Step 4: Replay Transactions**
- Replay transaction logs
- Recover data after backup point
- Verify completeness

**Step 5: Validate**
- Run data integrity checks
- Test application functionality
- Verify user data

### 10.5 Security Incident Response

**Scenario: Security breach detected**

**Step 1: Contain**
- Isolate affected systems
- Block malicious IPs
- Disable compromised accounts
- Preserve evidence

**Step 2: Assess**
- Determine breach scope
- Identify compromised data
- Assess impact
- Document findings

**Step 3: Eradicate**
- Remove malware/threats
- Patch vulnerabilities
- Reset credentials
- Update security rules

**Step 4: Recover**
- Restore from clean backups
- Verify system integrity
- Resume operations
- Monitor closely

**Step 5: Post-Incident**
- Conduct root cause analysis
- Document incident
- Update security procedures
- Notify affected parties (if required by POPIA)
- Report to authorities (if required)

### 10.6 DR Testing

**DR Test Schedule:**
- Quarterly: Backup restoration test
- Semi-annually: Failover test
- Annually: Full DR drill

**DR Test Procedure:**
1. Schedule test during maintenance window
2. Notify stakeholders
3. Document test plan
4. Execute test:
   - Simulate failure
   - Execute recovery procedures
   - Measure recovery time
   - Verify functionality
5. Document results
6. Identify improvements
7. Update DR plan

### 10.7 Business Continuity

**Critical Functions:**
1. User authentication
2. Performance plan access
3. Evaluation submission
4. Report generation
5. Data backup

**Continuity Measures:**
- Redundant systems
- Automated failover
- Regular backups
- Documented procedures
- Trained personnel
- Communication plan

**Communication Plan:**
- Incident notification: Within 30 minutes
- Status updates: Every 2 hours
- Resolution notification: Immediate
- Post-incident report: Within 48 hours

**Stakeholder Contacts:**
- Municipal Manager
- IT Manager
- Performance Management Officer
- Vendor support
- All users (via email/SMS)

---

## Appendix A: Administrator Checklist

### Daily Tasks
- [ ] Check system health dashboard
- [ ] Review failed login attempts
- [ ] Check backup status
- [ ] Review support tickets
- [ ] Monitor system performance

### Weekly Tasks
- [ ] Review audit logs
- [ ] Check disk space
- [ ] Review user access requests
- [ ] Update system documentation
- [ ] Check for security alerts

### Monthly Tasks
- [ ] Test backup restoration
- [ ] Review user permissions
- [ ] Generate usage reports
- [ ] Check for system updates
- [ ] Review security policies
- [ ] Optimize database performance

### Quarterly Tasks
- [ ] Conduct security audit
- [ ] Review DR procedures
- [ ] Test failover procedures
- [ ] Update administrator training
- [ ] Review and update documentation

### Annual Tasks
- [ ] Conduct penetration testing
- [ ] Review and update DR plan
- [ ] Conduct full DR drill
- [ ] Review system architecture
- [ ] Plan capacity upgrades

---

## Appendix B: Command Reference

### Database Commands
```bash
# Connect to database
psql -h localhost -U perfmgmt -d perfmgmt_prod

# Backup database
pg_dump -h localhost -U perfmgmt perfmgmt_prod > backup.sql

# Restore database
psql -h localhost -U perfmgmt perfmgmt_prod < backup.sql

# Check database size
psql -c "SELECT pg_size_pretty(pg_database_size('perfmgmt_prod'));"
```

### Application Commands
```bash
# Check application status
systemctl status perfmgmt-api

# Restart application
systemctl restart perfmgmt-api

# View application logs
journalctl -u perfmgmt-api -f

# Check application version
curl https://performance.drakenstein.gov.za/api/version
```

### Cache Commands
```bash
# Connect to Redis
redis-cli

# Check cache status
redis-cli ping

# Clear cache
redis-cli FLUSHALL

# View cache keys
redis-cli KEYS *
```

---

## Appendix C: Contact Information

### Internal Contacts
- **IT Manager**: it.manager@drakenstein.gov.za | +27 21 XXX XXXX
- **Performance Officer**: performance@drakenstein.gov.za | +27 21 XXX XXXX
- **Security Officer**: security@drakenstein.gov.za | +27 21 XXX XXXX

### Vendor Support
- **Technical Support**: support@vendor.com | +27 XX XXX XXXX
- **Emergency Support**: emergency@vendor.com | +27 XX XXX XXXX (24/7)
- **Account Manager**: account@vendor.com | +27 XX XXX XXXX

### External Services
- **AWS Support**: https://console.aws.amazon.com/support
- **Email Service**: support@office365.com
- **SSL Certificate**: support@letsencrypt.org

---

**Document Version Control**

| Version | Date | Changes | Author |
|---------|------|---------|--------|
| 1.0 | 2026-02-22 | Initial release | Admin Team |

---

**End of System Administration Guide**
