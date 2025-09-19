# BulletScreen Backend API

A comprehensive Node.js backend for the BulletScreen video platform with real-time bullet comments.

## 🚀 Features

- **User Authentication**: JWT-based auth with registration, login, and profile management
- **Video Management**: CRUD operations for videos with categories and metadata
- **Real-time Bullet Comments**: Socket.io powered live commenting system
- **Rate Limiting**: Built-in protection against spam and abuse
- **Data Validation**: Comprehensive input validation and sanitization
- **Security**: Helmet, CORS, and authentication middleware
- **Database**: MongoDB with Mongoose ODM

## 📋 Prerequisites

- Node.js (v16 or higher)
- MongoDB (local or cloud)
- npm or yarn

## 🛠️ Installation

1. **Install dependencies**:
   ```bash
   npm install
   ```

2. **Configure environment variables**:
   Copy `.env` file and update the values:
   ```bash
   # Update MongoDB URI, JWT secret, etc.
   MONGODB_URI=mongodb://localhost:27017/bulletscreen
   JWT_SECRET=your-super-secret-jwt-key
   CLIENT_URL=http://localhost:3000
   ```

3. **Start MongoDB** (if running locally):
   ```bash
   mongod
   ```

4. **Seed the database** (optional):
   ```bash
   node scripts/seedDatabase.js
   ```

5. **Start the server**:
   ```bash
   # Development mode with auto-reload
   npm run dev
   
   # Production mode
   npm start
   ```

## 🔧 API Endpoints

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user profile
- `PUT /api/auth/profile` - Update user profile
- `PUT /api/auth/change-password` - Change password

### Videos
- `GET /api/videos` - Get all videos (with pagination and filters)
- `GET /api/videos/:id` - Get single video
- `POST /api/videos` - Create new video (auth required)
- `PUT /api/videos/:id` - Update video (owner/admin only)
- `DELETE /api/videos/:id` - Delete video (owner/admin only)
- `POST /api/videos/:id/favorite` - Toggle video favorite
- `GET /api/videos/categories` - Get available categories

### Bullet Comments
- `GET /api/bullet-comments/:videoId` - Get comments for video
- `POST /api/bullet-comments` - Create bullet comment (auth required)
- `PUT /api/bullet-comments/:id` - Update comment (owner only)
- `DELETE /api/bullet-comments/:id` - Delete comment (owner/admin only)
- `POST /api/bullet-comments/:id/like` - Toggle comment like
- `POST /api/bullet-comments/:id/report` - Report comment

## 🔌 Socket.io Events

### Client to Server
- `joinVideo` - Join a video room for real-time updates
- `leaveVideo` - Leave a video room
- `sendBulletComment` - Send real-time bullet comment
- `videoSync` - Sync video playback state
- `typing` - Send typing indicator

### Server to Client
- `newBulletComment` - Receive new bullet comment
- `deleteBulletComment` - Comment was deleted
- `userJoined` - User joined video room
- `userLeft` - User left video room
- `videoSync` - Video sync event
- `userTyping` - User typing indicator
- `userReaction` - User reaction event

## 🗂️ Project Structure

```
backend/
├── src/
│   ├── controllers/     # Route controllers
│   ├── middleware/      # Custom middleware
│   ├── models/         # Database models
│   ├── routes/         # API routes
│   ├── socket/         # Socket.io handlers
│   └── server.js       # Main server file
├── scripts/
│   └── seedDatabase.js # Database seeding script
├── uploads/            # File upload directory
├── .env               # Environment variables
└── package.json       # Dependencies and scripts
```

## 🔒 Authentication

The API uses JWT tokens for authentication. Include the token in the Authorization header:

```
Authorization: Bearer <your-jwt-token>
```

## 🚦 Rate Limiting

- General API: 100 requests per 15 minutes
- Auth endpoints: 5 requests per 15 minutes
- Bullet comments: 30 per minute
- File uploads: 10 per hour

## 🧪 Testing

Default seeded users:
- **Admin**: `admin@bulletscreen.com` / `admin123`
- **Demo User**: `demo@bulletscreen.com` / `demo123`

## 🚀 Deployment

1. Set environment to production:
   ```bash
   NODE_ENV=production
   ```

2. Use a process manager like PM2:
   ```bash
   npm install -g pm2
   pm2 start src/server.js --name bulletscreen-api
   ```

3. Configure reverse proxy (nginx) for production.

## 📝 Environment Variables

| Variable | Description | Default |
|----------|-------------|---------|
| `NODE_ENV` | Environment | development |
| `PORT` | Server port | 5000 |
| `MONGODB_URI` | MongoDB connection string | mongodb://localhost:27017/bulletscreen |
| `JWT_SECRET` | JWT signing secret | (required) |
| `JWT_EXPIRE` | JWT expiration time | 7d |
| `CLIENT_URL` | Frontend URL for CORS | http://localhost:3000 |

## 🤝 Contributing

1. Fork the repository
2. Create your feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## 📄 License

This project is licensed under the MIT License.