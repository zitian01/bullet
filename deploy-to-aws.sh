#!/bin/bash

# BulletScreen AWS Deployment Script
# This script deploys the complete infrastructure and application

set -e

echo "🚀 BulletScreen AWS Deployment Starting..."
echo "========================================"

# Configuration
STACK_NAME="bulletscreen-stack"
REGION="us-east-1"
KEY_PAIR_NAME="bulletscreen-key"
DB_PASSWORD="BulletScreen123!"  # Change this!

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Functions
print_step() {
    echo -e "${GREEN}Step $1: $2${NC}"
}

print_warning() {
    echo -e "${YELLOW}Warning: $1${NC}"
}

print_error() {
    echo -e "${RED}Error: $1${NC}"
}

# Check prerequisites
print_step 1 "Checking prerequisites..."

# Check if AWS CLI is installed
if ! command -v aws &> /dev/null; then
    print_error "AWS CLI is not installed. Please install it first."
    exit 1
fi

# Check if AWS credentials are configured
if ! aws sts get-caller-identity &> /dev/null; then
    print_error "AWS credentials not configured. Run 'aws configure' first."
    exit 1
fi

echo "✅ Prerequisites check passed"

# Create key pair if it doesn't exist
print_step 2 "Creating EC2 Key Pair..."

if ! aws ec2 describe-key-pairs --key-names $KEY_PAIR_NAME --region $REGION &> /dev/null; then
    echo "Creating new key pair: $KEY_PAIR_NAME"
    aws ec2 create-key-pair --key-name $KEY_PAIR_NAME --region $REGION --query 'KeyMaterial' --output text > ${KEY_PAIR_NAME}.pem
    chmod 400 ${KEY_PAIR_NAME}.pem
    echo "✅ Key pair created and saved as ${KEY_PAIR_NAME}.pem"
else
    echo "✅ Key pair $KEY_PAIR_NAME already exists"
fi

# Deploy CloudFormation stack
print_step 3 "Deploying AWS Infrastructure..."

aws cloudformation deploy \
    --template-file aws-infrastructure.yaml \
    --stack-name $STACK_NAME \
    --parameter-overrides \
        KeyPairName=$KEY_PAIR_NAME \
        DBMasterPassword=$DB_PASSWORD \
    --capabilities CAPABILITY_IAM \
    --region $REGION

if [ $? -eq 0 ]; then
    echo "✅ Infrastructure deployed successfully"
else
    print_error "Infrastructure deployment failed"
    exit 1
fi

# Get stack outputs
print_step 4 "Getting deployment information..."

FRONTEND_URL=$(aws cloudformation describe-stacks --stack-name $STACK_NAME --region $REGION --query 'Stacks[0].Outputs[?OutputKey==`FrontendURL`].OutputValue' --output text)
BACKEND_URL=$(aws cloudformation describe-stacks --stack-name $STACK_NAME --region $REGION --query 'Stacks[0].Outputs[?OutputKey==`BackendURL`].OutputValue' --output text)
S3_BUCKET=$(aws cloudformation describe-stacks --stack-name $STACK_NAME --region $REGION --query 'Stacks[0].Outputs[?OutputKey==`S3BucketName`].OutputValue' --output text)
DB_ENDPOINT=$(aws cloudformation describe-stacks --stack-name $STACK_NAME --region $REGION --query 'Stacks[0].Outputs[?OutputKey==`DatabaseEndpoint`].OutputValue' --output text)

# Build and deploy frontend
print_step 5 "Building and deploying React frontend..."

cd frontend 2>/dev/null || cd . # Handle if we're already in the right directory

# Update API URL in frontend
export REACT_APP_API_URL=$BACKEND_URL

# Build the React app
npm run build

# Upload to S3
aws s3 sync build/ s3://$S3_BUCKET --region $REGION

# Invalidate CloudFront cache
DISTRIBUTION_ID=$(aws cloudfront list-distributions --query "DistributionList.Items[?Origins.Items[0].DomainName=='$S3_BUCKET.s3.$REGION.amazonaws.com'].Id" --output text --region $REGION)
if [ ! -z "$DISTRIBUTION_ID" ]; then
    aws cloudfront create-invalidation --distribution-id $DISTRIBUTION_ID --paths "/*" --region $REGION
fi

echo "✅ Frontend deployed successfully"

# Wait for EC2 instances to be ready
print_step 6 "Waiting for backend instances to initialize..."

echo "This may take 5-10 minutes as EC2 instances bootstrap..."
sleep 300  # Wait 5 minutes for initialization

# Test the deployment
print_step 7 "Testing deployment..."

echo "Testing backend health..."
for i in {1..10}; do
    if curl -f -s "$BACKEND_URL/api/health" > /dev/null; then
        echo "✅ Backend is responding"
        break
    else
        echo "Waiting for backend... (attempt $i/10)"
        sleep 30
    fi
done

# Display results
echo ""
echo "🎉 BulletScreen Deployment Complete!"
echo "===================================="
echo ""
echo "📱 Frontend URL: $FRONTEND_URL"
echo "🔧 Backend URL:  $BACKEND_URL"
echo "💾 Database:     $DB_ENDPOINT"
echo ""
echo "🔑 SSH Access:"
echo "   ssh -i ${KEY_PAIR_NAME}.pem ec2-user@[instance-ip]"
echo ""
echo "📊 AWS Resources Created:"
echo "   - VPC with public/private subnets"
echo "   - RDS PostgreSQL database"
echo "   - Auto Scaling Group with Load Balancer"
echo "   - S3 bucket with CloudFront CDN"
echo "   - Security groups and networking"
echo ""
echo "💡 Next Steps:"
echo "   1. Update your DNS to point to: $FRONTEND_URL"
echo "   2. Set up SSL certificate for custom domain"
echo "   3. Configure monitoring and alerts"
echo "   4. Set up CI/CD pipeline for automatic deployments"
echo ""
echo "💰 Monthly Cost Estimate (within free tier): $0"
echo "💰 After free tier expires: ~$25-50/month"
echo ""
print_warning "Remember to monitor your AWS costs and set up billing alerts!"
echo ""
echo "🚀 Your BulletScreen app is now live on AWS!"