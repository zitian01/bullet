# BulletScreen 弹幕网 - React Frontend

A modern bullet screen (danmaku) streaming site built with React, inspired by popular Chinese and Japanese platforms like Bilibili and Niconico.

## ✨ Features

### 🎥 Video Player
- Custom HTML5 video player with overlay controls
- Full-screen support and volume control
- Progress bar with seek functionality
- Mobile responsive design

### 💬 Bullet Screen System
- **Real-time bullet comments** flying across the video
- **Multiple animation types**: Scroll, Top, Bottom
- **12 beautiful colors** to choose from
- **Font size adjustment** (12px - 28px)
- **Multi-track system** preventing overlap
- **Performance optimized** rendering

### ⚙️ Advanced Controls
- Toggle bullet screen on/off
- Opacity adjustment (10% - 100%)
- Speed control (0.5x - 2x)
- Density settings
- Block specific comment types
- Clear screen functionality

### 📱 Mobile Responsive
- Touch-friendly interface
- Adaptive layouts for all devices
- Optimized performance on mobile

## 🚀 Quick Start

```bash
# Install dependencies
npm install

# Start development server
npm start
```

Open [http://localhost:3000](http://localhost:3000) to view the app.

## 📁 Project Structure

```
src/
├── components/
│   ├── VideoPlayer/          # Custom video player
│   ├── BulletScreen/         # Bullet screen system  
│   ├── CommentInput/         # Comment input with options
│   └── ControlPanel/         # Settings panel
├── hooks/
│   ├── useBulletScreen.ts    # Bullet screen management
│   └── useVideoPlayer.ts     # Video player state
├── types/
│   └── index.ts             # TypeScript definitions
└── App.tsx                  # Main application
```

## 🎯 Key Components

### VideoPlayer
```tsx
<VideoPlayer
  src="your-video-url.mp4"
  onTimeUpdate={(time) => console.log(time)}
/>
```

### BulletScreen
```tsx
<BulletScreen
  comments={comments}
  containerWidth={800}
  containerHeight={450}
/>
```

### CommentInput
```tsx
<CommentInput
  onSendComment={(comment) => addComment(comment)}
  disabled={false}
/>
```

## 🎨 Customization

### Available Colors
- White, Red, Teal, Blue, Green, Yellow, Purple, and more!

### Animation Types
- **Scroll**: Comments move from right to left
- **Top**: Comments appear at the top and fade
- **Bottom**: Comments appear at the bottom and fade

## 🛠️ Technologies Used

- **React 18+** with Hooks
- **TypeScript** for type safety
- **CSS Modules** for styling
- **HTML5 Video API**
- **Responsive Design**

## 📱 Mobile Support

Fully responsive and optimized for mobile devices with touch-friendly controls and adaptive layouts.

## 🚀 Future Features

- [ ] WebSocket real-time integration
- [ ] User authentication
- [ ] Comment moderation
- [ ] Video playlists
- [ ] Advanced bullet effects

## 📄 License

Open source under the MIT License.

## 🤝 Contributing

Contributions welcome! Please open an issue or submit a pull request.

---

**Built with ❤️ for the bullet screen community**