#!/bin/bash

# Quick Deploy Script - Simplified version
# Use this for quick deployments after initial setup

set -e

BUCKET_NAME="drakenstein-performance-mgmt"
REGION="us-east-1"
AWS_PROFILE="Personal_Account_734110488556"

# Use the specified profile
export AWS_PROFILE="${AWS_PROFILE}"

echo "🚀 Quick Deploy Starting..."

# Build
echo "📦 Building..."
cd frontend && npm run build && cd ..

# Upload to S3
echo "📤 Uploading to S3..."
aws s3 sync frontend/dist s3://${BUCKET_NAME} --delete

# Get CloudFront distribution ID
DISTRIBUTION_ID=$(aws cloudfront list-distributions \
    --query "DistributionList.Items[?Comment=='Drakenstein Performance Management System'].Id" \
    --output text)

if [ ! -z "$DISTRIBUTION_ID" ]; then
    echo "🔄 Invalidating CloudFront cache..."
    aws cloudfront create-invalidation \
        --distribution-id ${DISTRIBUTION_ID} \
        --paths "/*" > /dev/null
    
    CLOUDFRONT_DOMAIN=$(aws cloudfront get-distribution \
        --id ${DISTRIBUTION_ID} \
        --query 'Distribution.DomainName' \
        --output text)
    
    echo ""
    echo "✅ Deployment complete!"
    echo "🌐 URL: https://${CLOUDFRONT_DOMAIN}"
else
    echo "⚠️  CloudFront distribution not found. Run ./deploy-to-aws.sh first."
fi
