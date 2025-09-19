# 🚀 Quick Deployment Reference Card

## 📋 **Pre-Deployment Checklist**
- [ ] GitHub account created
- [ ] AWS account created (free tier)
- [ ] Code pushed to GitHub repository
- [ ] MongoDB Atlas account created
- [ ] Domain name purchased (optional)

## ⚡ **Super Quick Start (15 minutes)**

### 1. **Database** (2 minutes)
```
https://www.mongodb.com/atlas
→ Try Free → M0 FREE → AWS → us-east-1
→ Database Access → Add User
→ Network Access → Add 0.0.0.0/0
→ Connect → Get connection string
```

### 2. **Backend** (5 minutes)
```bash
# AWS Console → EC2 → Launch Instance
# Ubuntu 22.04 LTS, t2.micro, create key pair
# Security Group: Allow SSH(22), HTTP(80), HTTPS(443), Custom(5000)

# SSH to EC2:
ssh -i "key.pem" ubuntu@YOUR_EC2_IP

# Run deployment script:
curl -o- https://raw.githubusercontent.com/yourusername/bulletscreen/main/deploy-to-ec2.sh | bash
```

### 3. **Frontend** (3 minutes)
```bash
# Update src/.env.production with EC2 IP:
REACT_APP_API_URL=http://YOUR_EC2_IP:5000/api

# AWS Console → Amplify → New App → GitHub
# Select repo → Deploy
```

### 4. **Domain** (5 minutes)
```bash
# Buy domain: namecheap.com (~$10/year)
# AWS Certificate Manager → Request certificate
# Amplify → Add domain → Update nameservers
```

## 🔗 **Important URLs**
- **AWS Console**: https://console.aws.amazon.com
- **MongoDB Atlas**: https://www.mongodb.com/atlas
- **Namecheap**: https://www.namecheap.com
- **GitHub**: https://github.com

## 💰 **Costs**
- **AWS Free Tier**: $0/month (12 months)
- **MongoDB Atlas**: $0/month (forever)
- **Domain Name**: ~$10/year
- **SSL Certificate**: $0 (AWS provides free)

## 🆘 **Common Issues**

### Backend not accessible:
```bash
# Check PM2 status
pm2 status
pm2 logs bulletscreen-backend

# Check security group allows port 5000
# Check .env.production file exists
```

### Frontend can't reach backend:
```bash
# Verify REACT_APP_API_URL in Amplify environment variables
# Check CORS settings in backend
# Verify EC2 public IP is correct
```

### Domain not working:
```bash
# DNS propagation takes 24-48 hours
# Check nameservers match Amplify's
# Verify SSL certificate is validated
```

## 🎯 **Final Result**
After deployment:
- ✅ **Your app**: https://yourdomain.com
- ✅ **API**: http://your-ec2-ip:5000/api/health
- ✅ **Database**: MongoDB Atlas cloud
- ✅ **SSL**: Secure HTTPS
- ✅ **Global**: Accessible worldwide

## 📞 **Need Help?**
1. Check AWS_DEPLOYMENT_GUIDE.md for detailed steps
2. Run deploy-helper.ps1 for automated setup
3. Use deploy-to-ec2.sh on your EC2 instance