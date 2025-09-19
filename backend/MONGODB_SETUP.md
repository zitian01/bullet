# MongoDB Atlas Setup Guide for BulletScreen

## 🚀 Quick Setup (5 minutes)

### Step 1: Create MongoDB Atlas Account
1. Go to [https://www.mongodb.com/atlas](https://www.mongodb.com/atlas)
2. Click "Try Free" and create an account
3. Verify your email

### Step 2: Create a Free Cluster
1. Choose "Build a Database" → "FREE" (M0 Sandbox)
2. **Cloud Provider**: AWS (recommended)
3. **Region**: Choose closest to your location
4. **Cluster Name**: `bulletscreen-cluster`
5. Click "Create Cluster" (takes 1-3 minutes)

### Step 3: Setup Database User
1. Go to "Database Access" (left sidebar)
2. Click "Add New Database User"
3. **Authentication Method**: Password
4. **Username**: `bulletscreen_user` (or your choice)
5. **Password**: Generate secure password (SAVE THIS!)
6. **Database User Privileges**: "Read and write to any database"
7. Click "Add User"

### Step 4: Setup Network Access
1. Go to "Network Access" (left sidebar)
2. Click "Add IP Address"
3. For development: Click "Allow Access from Anywhere" (0.0.0.0/0)
4. For production: Add your specific IP address
5. Click "Confirm"

### Step 5: Get Connection String
1. Go to "Clusters" → Click "Connect" on your cluster
2. Choose "Connect your application"
3. **Driver**: Node.js
4. **Version**: 4.1 or later
5. Copy the connection string (looks like):
   ```
   mongodb+srv://bulletscreen_user:<password>@bulletscreen-cluster.xxxxx.mongodb.net/?retryWrites=true&w=majority
   ```

### Step 6: Update Your Backend
1. Open `backend/.env` file
2. Replace the MongoDB URI:
   ```env
   # Comment out local MongoDB
   # MONGODB_URI=mongodb://localhost:27017/bulletscreen
   
   # Add your Atlas connection string
   MONGODB_URI=mongodb+srv://bulletscreen_user:YOUR_PASSWORD@bulletscreen-cluster.xxxxx.mongodb.net/bulletscreen?retryWrites=true&w=majority
   ```

3. Replace:
   - `YOUR_PASSWORD` with the password you created
   - `xxxxx` with your actual cluster ID

### Step 7: Update JWT Secret
```env
# Change this to a secure random string
JWT_SECRET=your-super-secure-jwt-secret-key-at-least-32-characters-long
```

### Step 8: Test the Connection
1. Restart your backend server:
   ```bash
   node "D:\Projects\React\Bullet\backend\src\server.js"
   ```

2. You should see:
   ```
   🚀 Server running on port 5000
   MongoDB Connected: bulletscreen-cluster.xxxxx.mongodb.net
   ```

### Step 9: Seed Sample Data (Optional)
```bash
cd D:\Projects\React\Bullet\backend
node scripts\seedDatabase.js
```

## 🔒 Security Best Practices

1. **Never commit .env file** - add it to .gitignore
2. **Use specific IP addresses** in production (not 0.0.0.0/0)
3. **Rotate database passwords** regularly
4. **Use environment variables** for sensitive data

## 📊 Free Tier Limits
- **Storage**: 512 MB
- **RAM**: Shared
- **Connections**: 100 simultaneous
- **Perfect for development** and small apps

## 🆙 Alternative: Local MongoDB

If you prefer local development:

1. **Download MongoDB**: [https://www.mongodb.com/try/download/community](https://www.mongodb.com/try/download/community)
2. **Install MongoDB** on Windows
3. **Start MongoDB Service**:
   ```bash
   net start MongoDB
   ```
4. **Keep the local URI** in .env:
   ```env
   MONGODB_URI=mongodb://localhost:27017/bulletscreen
   ```

## 🎯 Recommendation

**Use MongoDB Atlas** for the following reasons:
- ✅ Zero setup time
- ✅ Automatic backups
- ✅ Built-in security
- ✅ Easy to share with team
- ✅ Production-ready
- ✅ Free tier is generous

**Use Local MongoDB** only if:
- ❌ You're working offline frequently
- ❌ You have specific compliance requirements
- ❌ You want full control over database configuration