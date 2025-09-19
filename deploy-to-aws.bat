@echo off
REM BulletScreen AWS Deployment Script for Windows
REM This script deploys the complete infrastructure and application

echo 🚀 BulletScreen AWS Deployment Starting...
echo ========================================

REM Configuration
set STACK_NAME=bulletscreen-stack
set REGION=us-east-1
set KEY_PAIR_NAME=bulletscreen-key
set DB_PASSWORD=BulletScreen123!

REM Step 1: Check prerequisites
echo Step 1: Checking prerequisites...

REM Check if AWS CLI is installed
aws --version > nul 2>&1
if errorlevel 1 (
    echo Error: AWS CLI is not installed. Please install it first.
    pause
    exit /b 1
)

REM Check if AWS credentials are configured
aws sts get-caller-identity > nul 2>&1
if errorlevel 1 (
    echo Error: AWS credentials not configured. Run 'aws configure' first.
    pause
    exit /b 1
)

echo ✅ Prerequisites check passed

REM Step 2: Create key pair if it doesn't exist
echo Step 2: Creating EC2 Key Pair...

aws ec2 describe-key-pairs --key-names %KEY_PAIR_NAME% --region %REGION% > nul 2>&1
if errorlevel 1 (
    echo Creating new key pair: %KEY_PAIR_NAME%
    aws ec2 create-key-pair --key-name %KEY_PAIR_NAME% --region %REGION% --query "KeyMaterial" --output text > %KEY_PAIR_NAME%.pem
    echo ✅ Key pair created and saved as %KEY_PAIR_NAME%.pem
) else (
    echo ✅ Key pair %KEY_PAIR_NAME% already exists
)

REM Step 3: Deploy CloudFormation stack
echo Step 3: Deploying AWS Infrastructure...

aws cloudformation deploy ^
    --template-file aws-infrastructure.yaml ^
    --stack-name %STACK_NAME% ^
    --parameter-overrides KeyPairName=%KEY_PAIR_NAME% DBMasterPassword=%DB_PASSWORD% ^
    --capabilities CAPABILITY_IAM ^
    --region %REGION%

if errorlevel 1 (
    echo Error: Infrastructure deployment failed
    pause
    exit /b 1
)

echo ✅ Infrastructure deployed successfully

REM Step 4: Get stack outputs
echo Step 4: Getting deployment information...

for /f "tokens=*" %%i in ('aws cloudformation describe-stacks --stack-name %STACK_NAME% --region %REGION% --query "Stacks[0].Outputs[?OutputKey==`FrontendURL`].OutputValue" --output text') do set FRONTEND_URL=%%i
for /f "tokens=*" %%i in ('aws cloudformation describe-stacks --stack-name %STACK_NAME% --region %REGION% --query "Stacks[0].Outputs[?OutputKey==`BackendURL`].OutputValue" --output text') do set BACKEND_URL=%%i
for /f "tokens=*" %%i in ('aws cloudformation describe-stacks --stack-name %STACK_NAME% --region %REGION% --query "Stacks[0].Outputs[?OutputKey==`S3BucketName`].OutputValue" --output text') do set S3_BUCKET=%%i
for /f "tokens=*" %%i in ('aws cloudformation describe-stacks --stack-name %STACK_NAME% --region %REGION% --query "Stacks[0].Outputs[?OutputKey==`DatabaseEndpoint`].OutputValue" --output text') do set DB_ENDPOINT=%%i

REM Step 5: Build and deploy frontend
echo Step 5: Building and deploying React frontend...

REM Set environment variable for build
set REACT_APP_API_URL=%BACKEND_URL%

REM Build the React app
call npm run build

REM Upload to S3
aws s3 sync build/ s3://%S3_BUCKET% --region %REGION%

echo ✅ Frontend deployed successfully

REM Step 6: Wait for backend initialization
echo Step 6: Waiting for backend instances to initialize...
echo This may take 5-10 minutes as EC2 instances bootstrap...
timeout /t 300 /nobreak > nul

REM Step 7: Test deployment
echo Step 7: Testing deployment...
echo Testing backend health...

REM Try to reach backend health endpoint
curl -f -s "%BACKEND_URL%/api/health" > nul 2>&1
if errorlevel 1 (
    echo Warning: Backend may still be initializing. Check manually later.
) else (
    echo ✅ Backend is responding
)

REM Display results
echo.
echo 🎉 BulletScreen Deployment Complete!
echo ====================================
echo.
echo 📱 Frontend URL: %FRONTEND_URL%
echo 🔧 Backend URL:  %BACKEND_URL%
echo 💾 Database:     %DB_ENDPOINT%
echo.
echo 🔑 SSH Access:
echo    ssh -i %KEY_PAIR_NAME%.pem ec2-user@[instance-ip]
echo.
echo 📊 AWS Resources Created:
echo    - VPC with public/private subnets
echo    - RDS PostgreSQL database
echo    - Auto Scaling Group with Load Balancer
echo    - S3 bucket with CloudFront CDN
echo    - Security groups and networking
echo.
echo 💡 Next Steps:
echo    1. Update your DNS to point to: %FRONTEND_URL%
echo    2. Set up SSL certificate for custom domain
echo    3. Configure monitoring and alerts
echo    4. Set up CI/CD pipeline for automatic deployments
echo.
echo 💰 Monthly Cost Estimate ^(within free tier^): $0
echo 💰 After free tier expires: ~$25-50/month
echo.
echo ⚠️  Remember to monitor your AWS costs and set up billing alerts!
echo.
echo 🚀 Your BulletScreen app is now live on AWS!
echo.
pause