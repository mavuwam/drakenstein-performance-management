#!/bin/bash

# Drakenstein Performance Management System - AWS Deployment Script
# This script builds the frontend and deploys it to S3 with CloudFront

set -e

echo "🚀 Starting deployment process..."

# Configuration
BUCKET_NAME="drakenstein-performance-mgmt"
REGION="us-east-1"
CLOUDFRONT_COMMENT="Drakenstein Performance Management System"
AWS_PROFILE="Personal_Account_734110488556"

# Use the specified profile for all AWS commands
export AWS_PROFILE="${AWS_PROFILE}"

# Colors for output
GREEN='\033[0;32m'
BLUE='\033[0;34m'
RED='\033[0;31m'
NC='\033[0m' # No Color

# Step 1: Build the frontend
echo -e "${BLUE}📦 Building frontend...${NC}"
cd frontend
npm run build
cd ..

echo -e "${GREEN}✅ Build completed!${NC}"

# Step 2: Create S3 bucket (if it doesn't exist)
echo -e "${BLUE}🪣 Creating S3 bucket...${NC}"
aws s3 mb s3://${BUCKET_NAME} --region ${REGION} 2>/dev/null || echo "Bucket already exists"

# Step 3: Configure bucket for static website hosting
echo -e "${BLUE}⚙️  Configuring S3 bucket for static website hosting...${NC}"
aws s3 website s3://${BUCKET_NAME} \
    --index-document index.html \
    --error-document index.html

# Step 4: Set bucket policy for public read access
echo -e "${BLUE}🔓 Setting bucket policy...${NC}"
cat > /tmp/bucket-policy.json <<EOF
{
  "Version": "2012-10-17",
  "Statement": [
    {
      "Sid": "PublicReadGetObject",
      "Effect": "Allow",
      "Principal": "*",
      "Action": "s3:GetObject",
      "Resource": "arn:aws:s3:::${BUCKET_NAME}/*"
    }
  ]
}
EOF

aws s3api put-bucket-policy \
    --bucket ${BUCKET_NAME} \
    --policy file:///tmp/bucket-policy.json

# Step 5: Upload files to S3
echo -e "${BLUE}📤 Uploading files to S3...${NC}"
aws s3 sync frontend/dist s3://${BUCKET_NAME} \
    --delete \
    --cache-control "public, max-age=31536000" \
    --exclude "index.html"

# Upload index.html separately with no-cache
aws s3 cp frontend/dist/index.html s3://${BUCKET_NAME}/index.html \
    --cache-control "no-cache, no-store, must-revalidate"

echo -e "${GREEN}✅ Files uploaded to S3!${NC}"

# Step 6: Create CloudFront distribution
echo -e "${BLUE}☁️  Creating CloudFront distribution...${NC}"

# Check if distribution already exists
DISTRIBUTION_ID=$(aws cloudfront list-distributions \
    --query "DistributionList.Items[?Comment=='${CLOUDFRONT_COMMENT}'].Id" \
    --output text 2>/dev/null || echo "")

if [ -z "$DISTRIBUTION_ID" ]; then
    echo "Creating new CloudFront distribution..."
    
    cat > /tmp/cloudfront-config.json <<EOF
{
  "CallerReference": "drakenstein-$(date +%s)",
  "Comment": "${CLOUDFRONT_COMMENT}",
  "Enabled": true,
  "DefaultRootObject": "index.html",
  "Origins": {
    "Quantity": 1,
    "Items": [
      {
        "Id": "S3-${BUCKET_NAME}",
        "DomainName": "${BUCKET_NAME}.s3-website-${REGION}.amazonaws.com",
        "CustomOriginConfig": {
          "HTTPPort": 80,
          "HTTPSPort": 443,
          "OriginProtocolPolicy": "http-only"
        }
      }
    ]
  },
  "DefaultCacheBehavior": {
    "TargetOriginId": "S3-${BUCKET_NAME}",
    "ViewerProtocolPolicy": "redirect-to-https",
    "AllowedMethods": {
      "Quantity": 2,
      "Items": ["GET", "HEAD"],
      "CachedMethods": {
        "Quantity": 2,
        "Items": ["GET", "HEAD"]
      }
    },
    "ForwardedValues": {
      "QueryString": false,
      "Cookies": {
        "Forward": "none"
      }
    },
    "MinTTL": 0,
    "DefaultTTL": 86400,
    "MaxTTL": 31536000,
    "Compress": true
  },
  "CustomErrorResponses": {
    "Quantity": 1,
    "Items": [
      {
        "ErrorCode": 404,
        "ResponsePagePath": "/index.html",
        "ResponseCode": "200",
        "ErrorCachingMinTTL": 300
      }
    ]
  },
  "PriceClass": "PriceClass_100"
}
EOF

    DISTRIBUTION_ID=$(aws cloudfront create-distribution \
        --distribution-config file:///tmp/cloudfront-config.json \
        --query 'Distribution.Id' \
        --output text)
    
    echo -e "${GREEN}✅ CloudFront distribution created: ${DISTRIBUTION_ID}${NC}"
else
    echo -e "${GREEN}✅ Using existing CloudFront distribution: ${DISTRIBUTION_ID}${NC}"
    
    # Invalidate cache
    echo -e "${BLUE}🔄 Invalidating CloudFront cache...${NC}"
    aws cloudfront create-invalidation \
        --distribution-id ${DISTRIBUTION_ID} \
        --paths "/*" > /dev/null
    
    echo -e "${GREEN}✅ Cache invalidated!${NC}"
fi

# Get CloudFront domain name
CLOUDFRONT_DOMAIN=$(aws cloudfront get-distribution \
    --id ${DISTRIBUTION_ID} \
    --query 'Distribution.DomainName' \
    --output text)

# Step 7: Display results
echo ""
echo -e "${GREEN}========================================${NC}"
echo -e "${GREEN}🎉 Deployment Successful!${NC}"
echo -e "${GREEN}========================================${NC}"
echo ""
echo -e "${BLUE}S3 Bucket:${NC} ${BUCKET_NAME}"
echo -e "${BLUE}S3 Website URL:${NC} http://${BUCKET_NAME}.s3-website-${REGION}.amazonaws.com"
echo ""
echo -e "${BLUE}CloudFront Distribution ID:${NC} ${DISTRIBUTION_ID}"
echo -e "${BLUE}CloudFront URL:${NC} https://${CLOUDFRONT_DOMAIN}"
echo ""
echo -e "${GREEN}Your application is now live! 🚀${NC}"
echo ""
echo "Note: CloudFront distribution may take 15-20 minutes to fully deploy."
echo ""

# Save deployment info
cat > deployment-info.txt <<EOF
Deployment Information
======================
Date: $(date)
S3 Bucket: ${BUCKET_NAME}
S3 Website URL: http://${BUCKET_NAME}.s3-website-${REGION}.amazonaws.com
CloudFront Distribution ID: ${DISTRIBUTION_ID}
CloudFront URL: https://${CLOUDFRONT_DOMAIN}
Region: ${REGION}
EOF

echo -e "${GREEN}Deployment info saved to deployment-info.txt${NC}"
