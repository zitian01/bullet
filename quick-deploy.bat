@echo off
echo 🚀 BulletScreen Quick Deploy - AWS Vibes, Minimal Effort
echo =======================================================
echo.
echo This script will deploy your app in 3 steps:
echo 1. Setup database ^(MongoDB Atlas^)
echo 2. Deploy backend ^(Railway^)  
echo 3. Deploy frontend ^(AWS Amplify^)
echo.
echo ⏱️  Total time: ~15 minutes
echo 💰 Total cost: $0 ^(free tiers^)
echo.
pause

echo.
echo 📊 Step 1: Database Setup
echo ========================
echo.
echo 🌐 Opening MongoDB Atlas...
start https://www.mongodb.com/atlas
echo.
echo 📝 Follow these steps:
echo   1. Sign up for free account
echo   2. Create free cluster ^(M0 Sandbox^)
echo   3. Create database user
echo   4. Set network access to "0.0.0.0/0" ^(allow all^)
echo   5. Get connection string
echo.
echo 💡 Your connection string will look like:
echo    mongodb+srv://username:password@cluster.mongodb.net/bulletscreen
echo.
set /p MONGODB_URI="Enter your MongoDB connection string: "
echo.
echo ✅ Database configured!

echo.
echo 🔧 Step 2: Backend Deployment ^(Railway^)
echo =======================================
echo.
echo 📤 First, let's push your code to GitHub...

REM Check if git is initialized
if not exist ".git" (
    echo Initializing git repository...
    git init
    git add .
    git commit -m "Initial commit - BulletScreen app"
)

echo.
echo 🌐 Opening Railway deployment...
start https://railway.app
echo.
echo 📝 Follow these steps in Railway:
echo   1. Sign up with GitHub account
echo   2. Click "New Project" → "Deploy from GitHub repo"
echo   3. Select your repository
echo   4. Choose the "backend" folder
echo   5. Railway will auto-deploy your Node.js app
echo.
echo 🔧 Add these Environment Variables in Railway dashboard:
echo   NODE_ENV=production
echo   MONGODB_URI=%MONGODB_URI%
echo   JWT_SECRET=bulletscreen-super-secret-jwt-key-2024
echo   CLIENT_URL=https://your-amplify-url.amplifyapp.com ^(we'll update this^)
echo.
set /p RAILWAY_URL="Enter your Railway app URL ^(e.g., https://bulletscreen-backend.up.railway.app^): "
echo.
echo ✅ Backend deployed on Railway!

echo.
echo 🎨 Step 3: Frontend Deployment ^(AWS Amplify^)
echo ============================================
echo.
echo 🏗️  Building React app with Railway backend URL...
set REACT_APP_API_URL=%RAILWAY_URL%
call npm run build

echo.
echo 🌐 Opening AWS Amplify Console...
start https://console.aws.amazon.com/amplify
echo.
echo 📝 Follow these steps in AWS Amplify:
echo   1. Sign in to AWS Console ^(create account if needed^)
echo   2. Click "New app" → "Host web app"
echo   3. Choose "GitHub" → Authorize AWS
echo   4. Select your repository
echo   5. Choose branch "main" 
echo   6. Amplify auto-detects React settings
echo   7. Click "Save and deploy"
echo.
echo ⚙️  Add Environment Variable in Amplify:
echo   REACT_APP_API_URL = %RAILWAY_URL%
echo.
set /p AMPLIFY_URL="Enter your Amplify app URL ^(e.g., https://main.d123abc.amplifyapp.com^): "

echo.
echo 🔄 Updating Railway with Amplify URL...
echo Go back to Railway dashboard and update CLIENT_URL to: %AMPLIFY_URL%

echo.
echo 🎉 DEPLOYMENT COMPLETE!
echo =======================
echo.
echo 🌐 Your BulletScreen app is now live!
echo.
echo 📱 Frontend: %AMPLIFY_URL%
echo 🔧 Backend:  %RAILWAY_URL%
echo 💾 Database: MongoDB Atlas
echo.
echo 🧪 Test your app:
echo   1. Visit %AMPLIFY_URL%
echo   2. Try uploading a video
echo   3. Test bullet comments
echo.
echo 💰 Monthly Cost: $0 ^(within free tiers^)
echo.
echo 🚀 Congratulations! Your app has that AWS vibe and is globally accessible!
echo.
echo 💡 Next steps ^(optional^):
echo   - Set up custom domain
echo   - Add SSL certificate
echo   - Monitor usage to stay in free tiers
echo.
pause