# 🚀 Quick Deployment Instructions

## Option 1: Automated Deployment (Recommended)

### Prerequisites
1. Install AWS CLI: `brew install awscli` (macOS)
2. Configure AWS credentials: `aws configure`

### Deploy
```bash
./deploy-to-aws.sh
```

This will:
- Build the frontend
- Create S3 bucket
- Upload files
- Create CloudFront distribution
- Give you a live URL

**Time**: ~5 minutes for first deployment

---

## Option 2: Manual Deployment via AWS Console

### Step 1: Build the frontend
```bash
cd frontend
npm run build
```

### Step 2: Create S3 Bucket
1. Go to AWS Console → S3
2. Click "Create bucket"
3. Name: `drakenstein-performance-mgmt`
4. Region: `us-east-1`
5. Uncheck "Block all public access"
6. Click "Create bucket"

### Step 3: Enable Static Website Hosting
1. Click on your bucket
2. Go to "Properties" tab
3. Scroll to "Static website hosting"
4. Click "Edit"
5. Enable static website hosting
6. Index document: `index.html`
7. Error document: `index.html`
8. Save changes

### Step 4: Set Bucket Policy
1. Go to "Permissions" tab
2. Click "Bucket Policy"
3. Paste this policy:

```json
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::drakenstein-performance-mgmt/*"
    }
  ]
}
```

4. Save changes

### Step 5: Upload Files
1. Go to "Objects" tab
2. Click "Upload"
3. Drag and drop all files from `frontend/dist` folder
4. Click "Upload"

### Step 6: Create CloudFront Distribution
1. Go to AWS Console → CloudFront
2. Click "Create Distribution"
3. **Origin Settings:**
   - Origin Domain: Select your S3 bucket website endpoint
   - Origin Protocol Policy: HTTP only
4. **Default Cache Behavior:**
   - Viewer Protocol Policy: Redirect HTTP to HTTPS
   - Allowed HTTP Methods: GET, HEAD
   - Compress Objects Automatically: Yes
5. **Custom Error Responses:**
   - Click "Create Custom Error Response"
   - HTTP Error Code: 404
   - Customize Error Response: Yes
   - Response Page Path: `/index.html`
   - HTTP Response Code: 200
6. Click "Create Distribution"

### Step 7: Get Your URL
1. Wait 15-20 minutes for distribution to deploy
2. Copy the "Distribution domain name" (e.g., `d1234abcd5678.cloudfront.net`)
3. Your app is live at: `https://d1234abcd5678.cloudfront.net`

---

## Quick Updates (After Initial Setup)

```bash
./quick-deploy.sh
```

This rebuilds and uploads changes in ~2 minutes.

---

## What You Get

✅ **17 fully functional pages**
✅ **Global CDN delivery** via CloudFront
✅ **HTTPS enabled** automatically
✅ **Fast loading** with caching
✅ **SPA routing** configured
✅ **Mobile responsive** design

---

## Cost

**Free Tier (First 12 months):**
- S3: 5 GB storage, 20,000 requests
- CloudFront: 1 TB transfer, 10M requests

**After Free Tier:**
- ~$5-10/month for moderate traffic

---

## Troubleshooting

**Issue**: AWS CLI not found
```bash
brew install awscli
aws configure
```

**Issue**: Permission denied
```bash
chmod +x deploy-to-aws.sh
```

**Issue**: Changes not showing
```bash
# Clear CloudFront cache
aws cloudfront create-invalidation --distribution-id YOUR_ID --paths "/*"
```

---

## Support

📖 Full guide: See `DEPLOYMENT_GUIDE.md`
🔧 Issues: Check AWS CloudWatch logs
💬 Questions: Review AWS documentation

---

**Ready to deploy? Run `./deploy-to-aws.sh` now! 🚀**
