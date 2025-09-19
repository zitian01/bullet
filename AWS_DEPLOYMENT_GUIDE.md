# 🚀 Complete AWS Free Tier Deployment Guide
## Deploy BulletScreen App with Custom Domain

### 📋 **What We'll Deploy:**
- ✅ **Frontend (React)** → AWS Amplify (Free tier: 1000 build minutes/month)
- ✅ **Backend (Node.js)** → AWS EC2 t2.micro (Free tier: 750 hours/month)
- ✅ **Database (MongoDB)** → MongoDB Atlas (Free tier: 512MB)
- ✅ **Domain Name** → Namecheap/GoDaddy (~$10/year)
- ✅ **SSL Certificate** → AWS Certificate Manager (FREE)

**💰 Total Monthly Cost: $0 (within free tiers) + $10/year for domain**

---

## 🎯 **Step 1: Prepare Your Code**

### 1.1 Create Production Environment File
```bash
# In your backend folder, create .env.production
cd backend
```

Create `backend/.env.production`:
```env
NODE_ENV=production
PORT=5000
MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/bulletscreen
JWT_SECRET=your-super-secure-jwt-secret-2024
JWT_EXPIRE=7d
CLIENT_URL=https://your-domain.com
```

### 1.2 Update Frontend for Production
Create `src/.env.production`:
```env
REACT_APP_API_URL=http://your-ec2-ip:5000/api
```

---

## 🗄️ **Step 2: Setup Database (MongoDB Atlas)**

### 2.1 Create MongoDB Atlas Account
1. Go to https://www.mongodb.com/atlas
2. Click "Try Free" → Sign up with email
3. Choose "Build a database" → **M0 FREE** tier
4. Select AWS as cloud provider
5. Choose region closest to you (us-east-1 recommended)
6. Name your cluster: `bulletscreen-cluster`

### 2.2 Configure Database Access
1. **Database Access** → Add Database User
   - Username: `bulletscreen`
   - Password: Generate secure password (save it!)
   - Role: Atlas admin

2. **Network Access** → Add IP Address
   - Add `0.0.0.0/0` (allow from anywhere)
   - ⚠️ For production, restrict to your EC2 IP later

### 2.3 Get Connection String
1. Click "Connect" → "Connect your application"
2. Copy connection string: `mongodb+srv://bulletscreen:<password>@cluster.mongodb.net/`
3. Replace `<password>` with your actual password
4. Add `/bulletscreen` at the end

---

## 🖥️ **Step 3: Deploy Backend (AWS EC2)**

### 3.1 Launch EC2 Instance
1. Go to AWS Console → EC2 → Launch Instance
2. **Name**: `bulletscreen-backend`
3. **AMI**: Ubuntu Server 22.04 LTS (Free tier eligible)
4. **Instance Type**: t2.micro (Free tier)
5. **Key Pair**: Create new key pair → Download `.pem` file
6. **Security Group**: Create new
   - SSH (22): Your IP
   - HTTP (80): Anywhere
   - HTTPS (443): Anywhere
   - Custom TCP (5000): Anywhere
7. **Storage**: 8 GB (Free tier limit)
8. Click "Launch Instance"

### 3.2 Connect to EC2 Instance
```bash
# Using PowerShell (Windows)
ssh -i "your-key.pem" ubuntu@your-ec2-public-ip

# If permission error on Windows:
icacls "your-key.pem" /inheritance:r
icacls "your-key.pem" /grant:r "%username%:R"
```

### 3.3 Setup Server Environment
```bash
# Update system
sudo apt update && sudo apt upgrade -y

# Install Node.js
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2 (Process Manager)
sudo npm install -g pm2

# Install Git
sudo apt install git -y

# Verify installations
node --version
npm --version
```

### 3.4 Deploy Your Backend Code
```bash
# Clone your repository (upload to GitHub first)
git clone https://github.com/yourusername/bulletscreen-app.git
cd bulletscreen-app/backend

# Install dependencies
npm install --production

# Create production environment file
nano .env.production
# Paste your environment variables from Step 1.1

# Test the app
npm start
```

### 3.5 Setup PM2 for Production
```bash
# Create PM2 ecosystem file
nano ecosystem.config.js
```

```javascript
module.exports = {
  apps: [{
    name: 'bulletscreen-backend',
    script: 'src/server.js',
    env_production: {
      NODE_ENV: 'production',
      PORT: 5000
    }
  }]
};
```

```bash
# Start with PM2
pm2 start ecosystem.config.js --env production

# Save PM2 configuration
pm2 save
pm2 startup

# Check status
pm2 status
pm2 logs bulletscreen-backend
```

---

## 🌐 **Step 4: Deploy Frontend (AWS Amplify)**

### 4.1 Prepare Frontend Code
```bash
# In your local project root
# Update src/.env.production with your EC2 public IP
echo "REACT_APP_API_URL=http://your-ec2-public-ip:5000/api" > src/.env.production

# Commit changes to GitHub
git add .
git commit -m "Add production environment config"
git push origin main
```

### 4.2 Setup AWS Amplify
1. Go to AWS Console → AWS Amplify
2. Click "New app" → "Host web app"
3. Choose **GitHub** → Authorize AWS Amplify
4. Select your repository → Branch: `main`
5. **App name**: `bulletscreen-frontend`

### 4.3 Configure Build Settings
```yaml
version: 1
frontend:
  phases:
    preBuild:
      commands:
        - npm ci
    build:
      commands:
        - npm run build
  artifacts:
    baseDirectory: build
    files:
      - '**/*'
  cache:
    paths:
      - node_modules/**/*
```

### 4.4 Add Environment Variables
1. In Amplify Console → Environment variables
2. Add: `REACT_APP_API_URL` = `http://your-ec2-public-ip:5000/api`
3. Save and deploy

---

## 🌍 **Step 5: Get a Custom Domain**

### 5.1 Buy a Domain Name
**Best Options for Beginners:**
1. **Namecheap** (Recommended)
   - Go to https://www.namecheap.com
   - Search for your domain (try: `yourbulletscreen.com`)
   - Price: ~$10-15/year for `.com`
   - Includes free WhoisGuard privacy

2. **GoDaddy**
   - More expensive but user-friendly
   - Often has promotions

3. **AWS Route 53**
   - $12/year + $0.50/month per hosted zone
   - More technical but integrates perfectly

### 5.2 Popular Domain Ideas:
- `yourbulletscreen.com`
- `bulletvideo.app`
- `streamcomments.com`
- `videobullets.net`

---

## 🔒 **Step 6: Setup Custom Domain with SSL**

### 6.1 Request SSL Certificate (AWS Certificate Manager)
1. Go to AWS Console → Certificate Manager
2. **Region**: Must be **us-east-1** for Amplify
3. Click "Request certificate" → "Request public certificate"
4. **Domain**: `yourdomain.com` and `www.yourdomain.com`
5. **Validation**: DNS validation (recommended)
6. Click "Request"

### 6.2 Configure DNS (if using Namecheap)
1. In Certificate Manager, expand your certificate
2. Copy the CNAME records
3. Go to Namecheap → Manage → Advanced DNS
4. Add the CNAME records for validation
5. Wait 5-30 minutes for validation

### 6.3 Add Domain to Amplify
1. In Amplify Console → Domain management
2. Click "Add domain"
3. Enter your domain: `yourdomain.com`
4. Select your SSL certificate
5. Add both `yourdomain.com` and `www.yourdomain.com`
6. Amplify will show nameservers

### 6.4 Update Domain DNS
1. Copy Amplify's nameservers
2. In Namecheap → Domain → Nameservers
3. Select "Custom DNS"
4. Paste Amplify's nameservers
5. Save (takes 24-48 hours to propagate)

---

## 🔧 **Step 7: Update Backend for Custom Domain**

### 7.1 Update Environment Variables
```bash
# On your EC2 instance
nano .env.production

# Update CLIENT_URL
CLIENT_URL=https://yourdomain.com
```

```bash
# Restart PM2
pm2 restart bulletscreen-backend
```

### 7.2 Update Frontend API URL
```bash
# Update your local src/.env.production
REACT_APP_API_URL=http://your-ec2-public-ip:5000/api

# Commit and push
git add .
git commit -m "Update API URL for production"
git push origin main
```

Amplify will auto-deploy the changes.

---

## ✅ **Step 8: Test Your Deployed App**

### 8.1 Test Checklist
- [ ] Frontend loads at `https://yourdomain.com`
- [ ] API health check: `http://your-ec2-ip:5000/api/health`
- [ ] User registration works
- [ ] User login works
- [ ] Videos load (with demo data)
- [ ] Bullet comments work

### 8.2 Common Issues & Fixes

**Issue**: CORS errors
```bash
# Check backend logs
pm2 logs bulletscreen-backend

# Verify CLIENT_URL in .env.production matches your domain
```

**Issue**: API not reachable
```bash
# Check EC2 security group allows port 5000
# Check PM2 status
pm2 status
```

**Issue**: Domain not working
- DNS propagation takes 24-48 hours
- Check nameservers match Amplify's

---

## 💡 **Step 9: Optional Improvements**

### 9.1 Setup Domain for Backend (Optional)
- Buy second domain: `api.yourdomain.com`
- Use AWS Application Load Balancer
- Get SSL for backend too

### 9.2 Database Security
```javascript
// Update MongoDB Network Access to only allow your EC2 IP
// Instead of 0.0.0.0/0, use your-ec2-ip/32
```

### 9.3 Monitoring
```bash
# Setup CloudWatch for EC2
# Setup Amplify monitoring
# Configure PM2 monitoring
```

---

## 📊 **Final Architecture**

```
Internet → yourdomain.com → AWS Amplify (React App)
                                ↓
Internet → your-ec2-ip:5000 → EC2 (Node.js API)
                                ↓
                        MongoDB Atlas (Database)
```

---

## 💰 **Cost Breakdown**

| Service | Free Tier Limit | Monthly Cost |
|---------|----------------|--------------|
| EC2 t2.micro | 750 hours | $0 |
| Amplify | 1000 build min | $0 |
| MongoDB Atlas | 512MB | $0 |
| Certificate Manager | Unlimited | $0 |
| Domain Name | N/A | ~$1/month |
| **TOTAL** | | **~$1/month** |

---

## 🚀 **You're Live!**

After following this guide, you'll have:
- ✅ **Professional domain**: `https://yourdomain.com`
- ✅ **SSL certificate**: Secure HTTPS
- ✅ **Scalable hosting**: AWS infrastructure
- ✅ **Global CDN**: Fast loading worldwide
- ✅ **Auto-deployments**: Push code → instant updates

**Your app will be accessible to anyone in the world at your custom domain!** 🌍

Would you like me to help you with any specific step, or shall we start with Step 1?