# 🎓 AWS Traditional Architecture: BulletScreen Deployment

## 🏗️ **Architecture Overview**
```
Internet → Route 53 (DNS) → CloudFront (CDN) → S3 (Frontend)
                         → Application Load Balancer → EC2 (Backend) → DocumentDB/RDS
```

## 📋 **What You'll Learn**

### **Core AWS Services**
- **IAM**: Identity and Access Management
- **VPC**: Virtual Private Cloud (networking)
- **EC2**: Elastic Compute Cloud (virtual servers)
- **S3**: Simple Storage Service (file storage)
- **RDS/DocumentDB**: Managed databases
- **CloudFront**: Content Delivery Network
- **Application Load Balancer**: Traffic distribution
- **Route 53**: DNS management
- **CloudWatch**: Monitoring and logging

### **AWS Concepts**
- Regions and Availability Zones
- Security Groups (firewalls)
- Key Pairs (SSH access)
- Auto Scaling Groups
- Elastic IP addresses
- Cost optimization strategies

## 🚀 **Step-by-Step Deployment**

### **Phase 1: Account Setup & IAM (30 minutes)**

#### Step 1: Create AWS Account
1. Go to [aws.amazon.com](https://aws.amazon.com)
2. Create account (requires credit card, but we'll stay in free tier)
3. Complete identity verification

#### Step 2: Set Up IAM User (Security Best Practice)
```bash
# Don't use root account for daily tasks
# Create IAM user with appropriate permissions
```

#### Step 3: Install AWS CLI
```bash
# Windows PowerShell
winget install Amazon.AWSCLI

# Configure with your credentials
aws configure
```

### **Phase 2: Networking Setup (45 minutes)**

#### Step 1: Create VPC (Virtual Private Cloud)
```bash
# Creates isolated network for your resources
aws ec2 create-vpc --cidr-block 10.0.0.0/16 --tag-specifications 'ResourceType=vpc,Tags=[{Key=Name,Value=BulletScreen-VPC}]'
```

#### Step 2: Create Subnets
```bash
# Public subnet for load balancer
aws ec2 create-subnet --vpc-id vpc-xxxxxx --cidr-block 10.0.1.0/24 --availability-zone us-east-1a

# Private subnet for EC2 instances
aws ec2 create-subnet --vpc-id vpc-xxxxxx --cidr-block 10.0.2.0/24 --availability-zone us-east-1a
```

#### Step 3: Set Up Internet Gateway
```bash
# Allows internet access
aws ec2 create-internet-gateway
aws ec2 attach-internet-gateway --vpc-id vpc-xxxxxx --internet-gateway-id igw-xxxxxx
```

### **Phase 3: Database Setup (30 minutes)**

#### Option A: Amazon DocumentDB (MongoDB Compatible)
```bash
# Create DocumentDB cluster (expensive - $200+/month)
aws docdb create-db-cluster --db-cluster-identifier bulletscreen-docdb
```

#### Option B: Amazon RDS PostgreSQL (Recommended for Learning)
```bash
# Free tier eligible - learn SQL and AWS RDS
aws rds create-db-instance \
  --db-instance-identifier bulletscreen-db \
  --db-instance-class db.t3.micro \
  --engine postgres \
  --master-username bulletscreen \
  --master-user-password your-secure-password \
  --allocated-storage 20
```

#### Option C: Self-Managed MongoDB on EC2 (Most Like Current Setup)
```bash
# Deploy MongoDB on EC2 instance
# Keep your existing code unchanged
```

### **Phase 4: Backend Deployment (1 hour)**

#### Step 1: Create EC2 Instance
```bash
# Launch t2.micro (free tier)
aws ec2 run-instances \
  --image-id ami-0c02fb55956c7d316 \
  --instance-type t2.micro \
  --key-name your-key-pair \
  --security-group-ids sg-xxxxxx \
  --subnet-id subnet-xxxxxx \
  --tag-specifications 'ResourceType=instance,Tags=[{Key=Name,Value=BulletScreen-Backend}]'
```

#### Step 2: Configure Security Groups
```bash
# Allow HTTP (80), HTTPS (443), SSH (22), and your app port (5000)
aws ec2 authorize-security-group-ingress \
  --group-id sg-xxxxxx \
  --protocol tcp \
  --port 5000 \
  --cidr 0.0.0.0/0
```

#### Step 3: Deploy Your Backend
```bash
# SSH into EC2 instance
ssh -i your-key.pem ec2-user@your-ec2-ip

# Install Node.js
curl -o- https://raw.githubusercontent.com/nvm-sh/nvm/v0.39.0/install.sh | bash
nvm install 18
nvm use 18

# Clone and deploy your backend
git clone https://github.com/yourusername/bulletscreen-app.git
cd bulletscreen-app/backend
npm install
npm start
```

### **Phase 5: Frontend Deployment (30 minutes)**

#### Step 1: Create S3 Bucket
```bash
# Static website hosting
aws s3 mb s3://bulletscreen-frontend-unique-name
aws s3 website s3://bulletscreen-frontend-unique-name --index-document index.html
```

#### Step 2: Build and Upload React App
```bash
# In your frontend directory
npm run build
aws s3 sync build/ s3://bulletscreen-frontend-unique-name
```

#### Step 3: Set up CloudFront CDN
```bash
# Global content delivery
aws cloudfront create-distribution --distribution-config file://cloudfront-config.json
```

### **Phase 6: Load Balancer & Auto Scaling (45 minutes)**

#### Step 1: Create Application Load Balancer
```bash
# Distribute traffic across multiple instances
aws elbv2 create-load-balancer \
  --name bulletscreen-alb \
  --subnets subnet-xxxxxx subnet-yyyyyy \
  --security-groups sg-xxxxxx
```

#### Step 2: Create Auto Scaling Group
```bash
# Automatically scale based on demand
aws autoscaling create-auto-scaling-group \
  --auto-scaling-group-name bulletscreen-asg \
  --min-size 1 \
  --max-size 3 \
  --desired-capacity 1
```

## 💰 **Cost Monitoring & Optimization**

### **Set Up Billing Alerts**
```bash
# Get notified before charges exceed free tier
aws budgets create-budget --account-id 123456789012 --budget file://budget.json
```

### **Free Tier Usage Tracking**
- **EC2**: 750 hours/month (t2.micro)
- **RDS**: 750 hours/month (db.t2.micro, 20GB storage)
- **S3**: 5GB storage, 20,000 requests
- **Data Transfer**: 15GB out per month

## 📊 **Monitoring & Logging**

### **Set Up CloudWatch**
```bash
# Monitor your application performance
aws logs create-log-group --log-group-name /aws/ec2/bulletscreen
```

### **Key Metrics to Watch**
- CPU utilization
- Memory usage
- Network traffic
- Application errors
- Database connections

## 🎓 **Learning Checkpoints**

### **Week 1: Foundation**
- [ ] Understand AWS regions and AZs
- [ ] Create and configure VPC
- [ ] Launch first EC2 instance
- [ ] Set up basic security groups

### **Week 2: Application Deployment**
- [ ] Deploy backend on EC2
- [ ] Set up database (RDS or DocumentDB)
- [ ] Configure S3 for frontend hosting
- [ ] Implement basic monitoring

### **Week 3: Production Readiness**
- [ ] Add load balancing
- [ ] Implement auto scaling
- [ ] Set up CloudFront CDN
- [ ] Configure custom domain

### **Week 4: DevOps & Optimization**
- [ ] Create CI/CD pipeline
- [ ] Implement infrastructure as code
- [ ] Optimize costs
- [ ] Set up comprehensive monitoring

## 🚀 **Next Steps After Mastering Traditional Architecture**

1. **Serverless Migration**: Convert to Lambda functions
2. **Containerization**: Move to ECS or EKS
3. **Multi-Region Deployment**: Global availability
4. **Advanced Security**: WAF, Shield, GuardDuty

## 📚 **AWS Certification Path**

1. **AWS Cloud Practitioner** (3-4 weeks study)
2. **AWS Solutions Architect Associate** (2-3 months study)
3. **AWS Developer Associate** (1-2 months additional)

**Your BulletScreen deployment will give you hands-on experience for all these certifications!**

## 🎯 **Ready to Start?**

Which component would you like to tackle first?
1. **🔐 IAM & Security Setup** (foundation)
2. **🌐 VPC & Networking** (infrastructure)
3. **💾 Database Setup** (data layer)
4. **🖥️ EC2 Backend Deployment** (application)
5. **🎨 S3 Frontend Hosting** (presentation)

I can provide detailed commands and explanations for whichever you choose!