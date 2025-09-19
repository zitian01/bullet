#!/bin/bash

echo "🚀 BulletScreen App Deployment Setup"
echo "===================================="

# Check if git is initialized
if [ ! -d ".git" ]; then
    echo "📝 Initializing Git repository..."
    git init
    git add .
    git commit -m "Initial commit - BulletScreen app ready for deployment"
    echo "✅ Git repository initialized"
else
    echo "✅ Git repository already exists"
fi

# Check if remote origin exists
if ! git remote get-url origin > /dev/null 2>&1; then
    echo ""
    echo "🔗 Next Steps:"
    echo "1. Create a new repository on GitHub"
    echo "2. Run: git remote add origin https://github.com/yourusername/bulletscreen-app.git"
    echo "3. Run: git push -u origin main"
else
    echo "✅ Git remote origin already configured"
fi

echo ""
echo "🌐 Deployment Checklist:"
echo "========================"
echo ""
echo "📊 Database (MongoDB Atlas):"
echo "  □ Create MongoDB Atlas account"
echo "  □ Create free cluster"
echo "  □ Set up database user and network access"
echo "  □ Get connection string"
echo "  □ Update backend/.env with MONGODB_URI"
echo ""
echo "🔧 Backend (Railway):"
echo "  □ Push code to GitHub"
echo "  □ Sign up at railway.app"
echo "  □ Connect GitHub repository"
echo "  □ Select 'backend' folder"
echo "  □ Set environment variables in Railway dashboard:"
echo "    - NODE_ENV=production"
echo "    - MONGODB_URI=your-atlas-connection"
echo "    - JWT_SECRET=secure-random-string"
echo "    - CLIENT_URL=https://your-vercel-app.vercel.app"
echo ""
echo "🎨 Frontend (Vercel):"
echo "  □ Update frontend API URLs to point to Railway backend"
echo "  □ Sign up at vercel.com"
echo "  □ Connect GitHub repository"
echo "  □ Vercel auto-detects and deploys React app"
echo ""
echo "🎯 Final Testing:"
echo "  □ Test frontend at https://your-app.vercel.app"
echo "  □ Test backend API at https://your-api.up.railway.app/api/health"
echo "  □ Test video uploads and bullet comments"
echo ""
echo "💡 Tips:"
echo "  - Use 'git push' to trigger automatic redeployments"
echo "  - Monitor logs in Railway and Vercel dashboards"
echo "  - Set up custom domains when ready for production"
echo ""
echo "🎉 Your BulletScreen app will be live globally!"