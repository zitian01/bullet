#!/bin/bash
# 🚀 AWS Deployment Setup Script for BulletScreen
# Run this on your EC2 instance after connecting via SSH

echo "🚀 Setting up BulletScreen Backend on AWS EC2..."
echo "================================================"

# Colors for output
RED='\033[0;31m'
GREEN='\033[0;32m'
YELLOW='\033[1;33m'
NC='\033[0m' # No Color

# Update system
echo -e "${YELLOW}📦 Updating system packages...${NC}"
sudo apt update && sudo apt upgrade -y

# Install Node.js 18
echo -e "${YELLOW}📦 Installing Node.js 18...${NC}"
curl -fsSL https://deb.nodesource.com/setup_18.x | sudo -E bash -
sudo apt-get install -y nodejs

# Install PM2
echo -e "${YELLOW}📦 Installing PM2 process manager...${NC}"
sudo npm install -g pm2

# Install Git
echo -e "${YELLOW}📦 Installing Git...${NC}"
sudo apt install git -y

# Verify installations
echo -e "${GREEN}✅ Verifying installations:${NC}"
echo "Node.js version: $(node --version)"
echo "NPM version: $(npm --version)"
echo "PM2 version: $(pm2 --version)"

# Create app directory
echo -e "${YELLOW}📁 Setting up application directory...${NC}"
mkdir -p ~/bulletscreen-app
cd ~/bulletscreen-app

# Prompt for GitHub repository
echo -e "${YELLOW}📥 Please enter your GitHub repository URL:${NC}"
read -p "Repository URL (https://github.com/username/repo.git): " REPO_URL

if [ ! -z "$REPO_URL" ]; then
    echo -e "${YELLOW}📥 Cloning repository...${NC}"
    git clone $REPO_URL .
    
    if [ -d "backend" ]; then
        cd backend
        echo -e "${YELLOW}📦 Installing backend dependencies...${NC}"
        npm install --production
        
        # Create production environment file
        echo -e "${YELLOW}⚙️  Setting up environment variables...${NC}"
        echo "Please provide the following information:"
        
        read -p "MongoDB Connection String: " MONGODB_URI
        read -p "JWT Secret (or press Enter for default): " JWT_SECRET
        read -p "Your domain name (or press Enter for localhost): " DOMAIN
        
        # Set defaults
        JWT_SECRET=${JWT_SECRET:-"bulletscreen-super-secure-jwt-key-2024"}
        DOMAIN=${DOMAIN:-"http://localhost:3000"}
        
        # Create .env.production file
        cat > .env.production << EOF
NODE_ENV=production
PORT=5000
MONGODB_URI=$MONGODB_URI
JWT_SECRET=$JWT_SECRET
JWT_EXPIRE=7d
CLIENT_URL=$DOMAIN
EOF
        
        echo -e "${GREEN}✅ Environment file created!${NC}"
        
        # Create PM2 ecosystem file
        cat > ecosystem.config.js << 'EOF'
module.exports = {
  apps: [{
    name: 'bulletscreen-backend',
    script: 'src/server.js',
    env_production: {
      NODE_ENV: 'production',
      PORT: 5000
    },
    error_file: './logs/err.log',
    out_file: './logs/out.log',
    log_file: './logs/combined.log',
    time: true
  }]
};
EOF
        
        # Create logs directory
        mkdir -p logs
        
        echo -e "${YELLOW}🚀 Starting application with PM2...${NC}"
        pm2 start ecosystem.config.js --env production
        
        # Save PM2 configuration
        pm2 save
        
        # Setup PM2 startup
        echo -e "${YELLOW}⚙️  Setting up PM2 auto-startup...${NC}"
        pm2 startup | tail -n 1 | sudo bash
        
        echo -e "${GREEN}✅ Application started successfully!${NC}"
        echo -e "${GREEN}📊 Application status:${NC}"
        pm2 status
        
        echo -e "\n${GREEN}🎉 Setup complete!${NC}"
        echo -e "${YELLOW}📝 Next steps:${NC}"
        echo "1. Check application logs: pm2 logs bulletscreen-backend"
        echo "2. Test health endpoint: curl http://localhost:5000/api/health"
        echo "3. Update security group to allow port 5000"
        echo "4. Get your EC2 public IP and update frontend environment"
        echo -e "\n${YELLOW}🌐 Your EC2 Public IP:${NC}"
        curl -s http://checkip.amazonaws.com
        
    else
        echo -e "${RED}❌ Backend directory not found in repository${NC}"
        exit 1
    fi
else
    echo -e "${RED}❌ No repository URL provided${NC}"
    exit 1
fi