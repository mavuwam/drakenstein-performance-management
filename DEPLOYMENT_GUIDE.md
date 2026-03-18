# 🚀 AWS Deployment Guide - Drakenstein Performance Management System

This guide will help you deploy the frontend to AWS S3 with CloudFront CDN.

## Prerequisites

1. **AWS Account** - You need an active AWS account
2. **AWS CLI** - Install and configure AWS CLI
3. **Node.js** - Already installed (for building the frontend)

## Step 1: Install AWS CLI

### macOS (using Homebrew)
```bash
brew install awscli
```

### Alternative (using pip)
```bash
pip3 install awscli
```

### Verify installation
```bash
aws --version
```

## Step 2: Configure AWS Credentials

Run the AWS configure command and enter your credentials:

```bash
aws configure
```

You'll be prompted for:
- **AWS Access Key ID**: Your AWS access key
- **AWS Secret Access Key**: Your AWS secret key
- **Default region name**: `us-east-1` (or your preferred region)
- **Default output format**: `json`

### Where to get AWS credentials:
1. Log in to AWS Console
2. Go to IAM (Identity and Access Management)
3. Click "Users" → Your username
4. Click "Security credentials" tab
5. Click "Create access key"
6. Download and save the credentials

## Step 3: Deploy Using the Script

### Make the script executable
```bash
chmod +x deploy-to-aws.sh
```

### Run the deployment
```bash
./deploy-to-aws.sh
```

The script will:
1. ✅ Build the frontend production bundle
2. ✅ Create an S3 bucket (if it doesn't exist)
3. ✅ Configure the bucket for static website hosting
4. ✅ Set public read permissions
5. ✅ Upload all files to S3
6. ✅ Create a CloudFront distribution
7. ✅ Configure custom error pages for SPA routing
8. ✅ Display your CloudFront URL

## Step 4: Access Your Application

After deployment completes, you'll see:

```
========================================
🎉 Deployment Successful!
========================================

S3 Bucket: drakenstein-performance-mgmt
S3 Website URL: http://drakenstein-performance-mgmt.s3-website-us-east-1.amazonaws.com

CloudFront Distribution ID: E1234ABCD5678
CloudFront URL: https://d1234abcd5678.cloudfront.net

Your application is now live! 🚀
```

**Use the CloudFront URL** - It's faster, more secure (HTTPS), and globally distributed.

## Manual Deployment (Alternative)

If you prefer to deploy manually:

### 1. Build the frontend
```bash
cd frontend
npm run build
cd ..
```

### 2. Create S3 bucket
```bash
aws s3 mb s3://drakenstein-performance-mgmt --region us-east-1
```

### 3. Configure static website hosting
```bash
aws s3 website s3://drakenstein-performance-mgmt \
    --index-document index.html \
    --error-document index.html
```

### 4. Upload files
```bash
aws s3 sync frontend/dist s3://drakenstein-performance-mgmt --delete
```

### 5. Make bucket public
```bash
aws s3api put-bucket-policy --bucket drakenstein-performance-mgmt --policy '{
  "Version": "2012-10-17",
  "Statement": [{
    "Sid": "PublicReadGetObject",
    "Effect": "Allow",
    "Principal": "*",
    "Action": "s3:GetObject",
    "Resource": "arn:aws:s3:::drakenstein-performance-mgmt/*"
  }]
}'
```

### 6. Create CloudFront distribution (via AWS Console)
1. Go to CloudFront in AWS Console
2. Click "Create Distribution"
3. Origin Domain: Select your S3 bucket
4. Origin Protocol Policy: HTTP only
5. Viewer Protocol Policy: Redirect HTTP to HTTPS
6. Custom Error Response: 404 → /index.html (200)
7. Click "Create Distribution"

## Updating the Deployment

To update your deployed application:

```bash
./deploy-to-aws.sh
```

The script will:
- Rebuild the frontend
- Upload new files to S3
- Invalidate CloudFront cache
- Your changes will be live in ~5 minutes

## Cost Estimate

### S3 Storage
- **Storage**: ~50 MB = $0.001/month
- **Requests**: 10,000 requests = $0.004/month

### CloudFront
- **Data Transfer**: First 1 TB = $0.085/GB
- **Requests**: 10,000 requests = $0.01

**Estimated Monthly Cost**: $5-10 for moderate traffic

### Free Tier (First 12 months)
- S3: 5 GB storage, 20,000 GET requests
- CloudFront: 1 TB data transfer, 10M requests

## Custom Domain (Optional)

To use your own domain (e.g., performance.drakenstein.gov.za):

### 1. Get SSL Certificate (AWS Certificate Manager)
```bash
aws acm request-certificate \
    --domain-name performance.drakenstein.gov.za \
    --validation-method DNS \
    --region us-east-1
```

### 2. Update CloudFront Distribution
1. Go to CloudFront in AWS Console
2. Select your distribution
3. Click "Edit"
4. Add your domain to "Alternate Domain Names (CNAMEs)"
5. Select your SSL certificate
6. Save changes

### 3. Update DNS
Add a CNAME record in your DNS:
```
performance.drakenstein.gov.za → d1234abcd5678.cloudfront.net
```

## Troubleshooting

### Issue: "Access Denied" when accessing S3 URL
**Solution**: Check bucket policy is set correctly
```bash
aws s3api get-bucket-policy --bucket drakenstein-performance-mgmt
```

### Issue: 404 errors on page refresh
**Solution**: CloudFront custom error response should redirect 404 to /index.html

### Issue: Changes not appearing
**Solution**: Invalidate CloudFront cache
```bash
aws cloudfront create-invalidation \
    --distribution-id YOUR_DISTRIBUTION_ID \
    --paths "/*"
```

### Issue: AWS CLI not configured
**Solution**: Run `aws configure` and enter your credentials

## Security Best Practices

1. **Enable CloudFront logging**
   - Monitor access patterns
   - Detect suspicious activity

2. **Use AWS WAF** (Optional)
   - Protect against common web exploits
   - Rate limiting
   - IP blocking

3. **Enable S3 versioning**
   - Rollback capability
   - Accidental deletion protection

4. **Set up CloudWatch alarms**
   - Monitor costs
   - Track errors
   - Alert on unusual traffic

## Monitoring

### View CloudFront metrics
```bash
aws cloudwatch get-metric-statistics \
    --namespace AWS/CloudFront \
    --metric-name Requests \
    --dimensions Name=DistributionId,Value=YOUR_DISTRIBUTION_ID \
    --start-time 2024-01-01T00:00:00Z \
    --end-time 2024-01-02T00:00:00Z \
    --period 3600 \
    --statistics Sum
```

### View S3 bucket size
```bash
aws s3 ls s3://drakenstein-performance-mgmt --recursive --summarize
```

## Cleanup (Delete Everything)

To remove all AWS resources:

```bash
# Delete CloudFront distribution
aws cloudfront delete-distribution --id YOUR_DISTRIBUTION_ID --if-match ETAG

# Empty and delete S3 bucket
aws s3 rm s3://drakenstein-performance-mgmt --recursive
aws s3 rb s3://drakenstein-performance-mgmt
```

## Support

For issues or questions:
1. Check AWS CloudWatch logs
2. Review CloudFront access logs
3. Check S3 bucket permissions
4. Verify AWS CLI configuration

## Next Steps

After deployment:
1. ✅ Test all 17 pages
2. ✅ Verify navigation works
3. ✅ Check mobile responsiveness
4. ✅ Test on different browsers
5. ✅ Share CloudFront URL with stakeholders
6. 🔄 Set up CI/CD for automatic deployments
7. 🔄 Configure custom domain
8. 🔄 Enable CloudFront logging

---

**Your Drakenstein Performance Management System is now live on AWS! 🎉**
