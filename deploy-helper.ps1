# 🚀 BulletScreen AWS Deployment Helper (Windows PowerShell)
# This script helps you prepare your local environment for AWS deployment

param(
    [string]$Action = "menu"
)

# Colors for output
$Red = "Red"
$Green = "Green"
$Yellow = "Yellow"
$Cyan = "Cyan"

function Write-ColorOutput {
    param(
        [string]$Message,
        [string]$Color = "White"
    )
    Write-Host $Message -ForegroundColor $Color
}

function Show-Menu {
    Clear-Host
    Write-ColorOutput "🚀 BulletScreen AWS Deployment Helper" $Cyan
    Write-ColorOutput "======================================" $Cyan
    Write-ColorOutput ""
    Write-ColorOutput "Choose an action:" $Yellow
    Write-ColorOutput "1. Prepare for AWS deployment (create env files)" $Green
    Write-ColorOutput "2. Push code to GitHub" $Green
    Write-ColorOutput "3. Generate EC2 setup commands" $Green
    Write-ColorOutput "4. Test local backend connection" $Green
    Write-ColorOutput "5. View deployment guide" $Green
    Write-ColorOutput "6. Exit" $Red
    Write-ColorOutput ""
}

function Prepare-Deployment {
    Write-ColorOutput "📝 Preparing deployment files..." $Yellow
    
    # Create backend production environment
    $mongoUri = Read-Host "Enter your MongoDB Atlas connection string"
    $jwtSecret = Read-Host "Enter JWT secret (or press Enter for default)"
    $domain = Read-Host "Enter your domain name (or press Enter for localhost)"
    
    if ([string]::IsNullOrWhiteSpace($jwtSecret)) {
        $jwtSecret = "bulletscreen-super-secure-jwt-key-2024"
    }
    
    if ([string]::IsNullOrWhiteSpace($domain)) {
        $domain = "http://localhost:3000"
    }
    
    # Create backend .env.production
    $backendEnv = @"
NODE_ENV=production
PORT=5000
MONGODB_URI=$mongoUri
JWT_SECRET=$jwtSecret
JWT_EXPIRE=7d
CLIENT_URL=$domain
"@
    
    $backendEnv | Out-File -FilePath "backend\.env.production" -Encoding UTF8
    Write-ColorOutput "✅ Created backend\.env.production" $Green
    
    # Create frontend .env.production (will be updated with EC2 IP later)
    $frontendEnv = "REACT_APP_API_URL=http://YOUR_EC2_IP:5000/api"
    $frontendEnv | Out-File -FilePath "src\.env.production" -Encoding UTF8
    Write-ColorOutput "✅ Created src\.env.production" $Green
    Write-ColorOutput "⚠️  Remember to update YOUR_EC2_IP with actual EC2 public IP" $Yellow
    
    Write-ColorOutput ""
    Write-ColorOutput "✅ Deployment files created successfully!" $Green
}

function Push-ToGitHub {
    Write-ColorOutput "📤 Pushing code to GitHub..." $Yellow
    
    # Check if git is initialized
    if (!(Test-Path ".git")) {
        Write-ColorOutput "Initializing git repository..." $Yellow
        git init
        git add -A
        git commit -m "Initial commit - BulletScreen app ready for deployment"
        
        $repoUrl = Read-Host "Enter your GitHub repository URL (https://github.com/username/repo.git)"
        git remote add origin $repoUrl
        git branch -M main
        git push -u origin main
    } else {
        git add -A
        git commit -m "Update for AWS deployment - $(Get-Date -Format 'yyyy-MM-dd HH:mm')"
        git push
    }
    
    Write-ColorOutput "✅ Code pushed to GitHub!" $Green
}

function Generate-EC2Commands {
    Write-ColorOutput "📋 EC2 Setup Commands" $Cyan
    Write-ColorOutput "=====================" $Cyan
    Write-ColorOutput ""
    Write-ColorOutput "1. Connect to your EC2 instance:" $Yellow
    Write-ColorOutput "   ssh -i `"your-key.pem`" ubuntu@YOUR_EC2_PUBLIC_IP" $Green
    Write-ColorOutput ""
    Write-ColorOutput "2. Run this command to setup automatically:" $Yellow
    Write-ColorOutput "   curl -o- https://raw.githubusercontent.com/YOUR_USERNAME/YOUR_REPO/main/deploy-to-ec2.sh | bash" $Green
    Write-ColorOutput ""
    Write-ColorOutput "   OR manually:" $Yellow
    Write-ColorOutput "   wget https://raw.githubusercontent.com/YOUR_USERNAME/YOUR_REPO/main/deploy-to-ec2.sh" $Green
    Write-ColorOutput "   chmod +x deploy-to-ec2.sh" $Green
    Write-ColorOutput "   ./deploy-to-ec2.sh" $Green
    Write-ColorOutput ""
    Write-ColorOutput "📝 Don't forget to:" $Yellow
    Write-ColorOutput "   - Replace YOUR_EC2_PUBLIC_IP with actual IP" $Red
    Write-ColorOutput "   - Replace YOUR_USERNAME/YOUR_REPO with your GitHub info" $Red
    Write-ColorOutput "   - Update EC2 security group to allow port 5000" $Red
}

function Test-Backend {
    Write-ColorOutput "🧪 Testing local backend..." $Yellow
    
    try {
        $response = Invoke-RestMethod -Uri "http://localhost:5000/api/health" -Method Get
        Write-ColorOutput "✅ Backend is running!" $Green
        Write-ColorOutput "Response: $($response | ConvertTo-Json)" $Cyan
    }
    catch {
        Write-ColorOutput "❌ Backend not running or not accessible" $Red
        Write-ColorOutput "Make sure to run: npm start in the backend folder" $Yellow
    }
}

function Show-Guide {
    Write-ColorOutput "📖 Opening deployment guide..." $Yellow
    Start-Process "AWS_DEPLOYMENT_GUIDE.md"
}

# Main script logic
do {
    if ($Action -eq "menu") {
        Show-Menu
        $choice = Read-Host "Enter your choice (1-6)"
    } else {
        $choice = $Action
    }
    
    switch ($choice) {
        "1" { Prepare-Deployment }
        "2" { Push-ToGitHub }
        "3" { Generate-EC2Commands }
        "4" { Test-Backend }
        "5" { Show-Guide }
        "6" { 
            Write-ColorOutput "👋 Goodbye!" $Green
            exit 
        }
        default { 
            Write-ColorOutput "❌ Invalid choice. Please enter 1-6." $Red 
        }
    }
    
    if ($Action -ne "menu") { break }
    
    Write-ColorOutput ""
    Read-Host "Press Enter to continue..."
    
} while ($choice -ne "6")