const jwt = require('jsonwebtoken');
const User = require('../models/User');

// Socket.io authentication middleware
const socketAuth = async (socket, next) => {
  try {
    const token = socket.handshake.auth.token;
    
    if (!token) {
      return next(new Error('Authentication error: No token provided'));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.id).select('-password');
    
    if (!user) {
      return next(new Error('Authentication error: User not found'));
    }

    socket.user = user;
    next();
  } catch (error) {
    next(new Error('Authentication error: Invalid token'));
  }
};

// Setup Socket.io event handlers
const setupSocketHandlers = (io) => {
  // Optional authentication for socket connections
  io.use(async (socket, next) => {
    try {
      await socketAuth(socket, next);
    } catch (error) {
      // Allow anonymous connections, just don't attach user
      next();
    }
  });

  io.on('connection', (socket) => {
    console.log(`User connected: ${socket.user?.username || 'Anonymous'} (${socket.id})`);

    // Join video room
    socket.on('joinVideo', (videoId) => {
      socket.join(`video-${videoId}`);
      console.log(`${socket.user?.username || 'Anonymous'} joined video room: ${videoId}`);
      
      // Notify others in the room
      socket.to(`video-${videoId}`).emit('userJoined', {
        userId: socket.user?.id,
        username: socket.user?.username || 'Anonymous'
      });
    });

    // Leave video room
    socket.on('leaveVideo', (videoId) => {
      socket.leave(`video-${videoId}`);
      console.log(`${socket.user?.username || 'Anonymous'} left video room: ${videoId}`);
      
      // Notify others in the room
      socket.to(`video-${videoId}`).emit('userLeft', {
        userId: socket.user?.id,
        username: socket.user?.username || 'Anonymous'
      });
    });

    // Real-time bullet comment broadcasting
    socket.on('sendBulletComment', (data) => {
      const { videoId, comment } = data;
      
      // Broadcast to all users in the video room except sender
      socket.to(`video-${videoId}`).emit('newBulletComment', {
        comment: {
          ...comment,
          user: {
            id: socket.user?.id,
            username: socket.user?.username || 'Anonymous',
            avatar: socket.user?.avatar
          }
        }
      });
    });

    // Video synchronization
    socket.on('videoSync', (data) => {
      const { videoId, currentTime, action } = data;
      
      // Broadcast video sync events (play, pause, seek)
      socket.to(`video-${videoId}`).emit('videoSync', {
        currentTime,
        action,
        user: socket.user?.username || 'Anonymous'
      });
    });

    // User typing indicator for comments
    socket.on('typing', (data) => {
      const { videoId, isTyping } = data;
      
      socket.to(`video-${videoId}`).emit('userTyping', {
        userId: socket.user?.id,
        username: socket.user?.username || 'Anonymous',
        isTyping
      });
    });

    // Handle user reactions (like, dislike, etc.)
    socket.on('reaction', (data) => {
      const { videoId, type, commentId } = data;
      
      socket.to(`video-${videoId}`).emit('userReaction', {
        userId: socket.user?.id,
        username: socket.user?.username || 'Anonymous',
        type,
        commentId
      });
    });

    // Handle disconnect
    socket.on('disconnect', (reason) => {
      console.log(`User disconnected: ${socket.user?.username || 'Anonymous'} (${socket.id}) - Reason: ${reason}`);
      
      // Notify all rooms this user was in
      socket.rooms.forEach(room => {
        if (room !== socket.id && room.startsWith('video-')) {
          socket.to(room).emit('userLeft', {
            userId: socket.user?.id,
            username: socket.user?.username || 'Anonymous'
          });
        }
      });
    });

    // Handle errors
    socket.on('error', (error) => {
      console.error(`Socket error for user ${socket.user?.username || 'Anonymous'}:`, error);
    });
  });

  // Server-side events
  io.engine.on('connection_error', (err) => {
    console.log('Socket.io connection error:', err.req);
    console.log('Error code:', err.code);
    console.log('Error message:', err.message);
    console.log('Error context:', err.context);
  });
};

module.exports = {
  setupSocketHandlers,
  socketAuth
};