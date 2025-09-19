import React, { useState, useCallback } from 'react';
import { VideoPlayer } from './components/VideoPlayer/VideoPlayer';
import { BulletScreen } from './components/BulletScreen/BulletScreen';
import { CommentInput } from './components/CommentInput/CommentInput';
import { ControlPanel } from './components/ControlPanel/ControlPanel';
import { HomePage } from './components/HomePage/HomePage';
import { LoginPage } from './components/LoginPage/LoginPage';
import { RegisterPage } from './components/RegisterPage/RegisterPage';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { useBulletScreen } from './hooks/useBulletScreen';
import { useVideos, useApiHealth } from './hooks/useApi';
import { BulletScreenSettings, Video } from './types';
import styles from './App.module.css';

type AppView = 'home' | 'player';
type AuthModal = 'login' | 'register' | null;

function AppContent() {
  const { user, isAuthenticated, logout } = useAuth();
  const { comments, addComment, clearComments, isEnabled, setIsEnabled } = useBulletScreen();
  const { videos, loading, error, pagination } = useVideos({ limit: 16 });
  const { isHealthy } = useApiHealth();
  const [currentTime, setCurrentTime] = useState(0);
  const [currentView, setCurrentView] = useState<AppView>('home');
  const [selectedVideo, setSelectedVideo] = useState<Video | null>(null);
  const [authModal, setAuthModal] = useState<AuthModal>(null);
  const [bulletScreenSettings, setBulletScreenSettings] = useState<BulletScreenSettings>({
    enabled: true,
    opacity: 0.8,
    fontSize: 18,
    speed: 1,
    density: 1,
    blockTypes: [],
  });

  const handleSendComment = useCallback((comment: {
    text: string;
    color: string;
    type: 'scroll' | 'top' | 'bottom';
    fontSize: number;
    timestamp: number;
    duration: number;
    speed: number;
  }) => {
    if (!bulletScreenSettings.enabled) return;
    
    if (bulletScreenSettings.blockTypes.includes(comment.type)) return;
    
    const adjustedComment = {
      ...comment,
      fontSize: comment.fontSize * (bulletScreenSettings.fontSize / 18),
      duration: comment.duration / bulletScreenSettings.speed,
    };
    
    addComment(adjustedComment);
  }, [addComment, bulletScreenSettings]);

  const handleSettingsChange = useCallback((newSettings: Partial<BulletScreenSettings>) => {
    setBulletScreenSettings(prev => ({
      ...prev,
      ...newSettings,
    }));
    
    if ('enabled' in newSettings) {
      setIsEnabled(newSettings.enabled!);
    }
  }, [setIsEnabled]);

  const handleClearScreen = useCallback(() => {
    clearComments();
  }, [clearComments]);

  const handleVideoClick = useCallback((video: Video) => {
    setSelectedVideo(video);
    setCurrentView('player');
    // Clear existing comments when switching videos
    clearComments();
  }, [clearComments]);

  const handleBackToHome = useCallback(() => {
    setCurrentView('home');
    setSelectedVideo(null);
    clearComments();
  }, [clearComments]);

  const filteredComments = comments.filter(comment => 
    !bulletScreenSettings.blockTypes.includes(comment.type)
  );

  // Demo comments
  React.useEffect(() => {
    const sampleComments = [
      { text: 'This video is amazing!', color: '#ffffff', type: 'scroll' as const },
      { text: 'Bullet screen system is so smooth', color: '#ff6b6b', type: 'scroll' as const },
      { text: 'Awesome!', color: '#4ecdc4', type: 'top' as const },
      { text: 'Love it!', color: '#ffeaa7', type: 'bottom' as const },
    ];

    const timer = setInterval(() => {
      const randomComment = sampleComments[Math.floor(Math.random() * sampleComments.length)];
      handleSendComment({
        ...randomComment,
        fontSize: 18,
        timestamp: Date.now(),
        duration: randomComment.type === 'scroll' ? 8000 : 4000,
        speed: 1,
      });
    }, 3000);

    return () => clearInterval(timer);
  }, [handleSendComment]);

  return (
    <div className={styles.app}>
      <header className={styles.header}>
        <div className={styles.headerContent}>
          <h1 className={styles.logo}>BulletScreen</h1>
          <nav className={styles.nav}>
            <button 
              className={styles.navLink}
              onClick={() => setCurrentView('home')}
            >
              Home
            </button>
            {isAuthenticated ? (
              <>
                <span className={styles.userWelcome}>Welcome, {user?.username}!</span>
                <button 
                  className={styles.navLink}
                  onClick={logout}
                >
                  Logout
                </button>
              </>
            ) : (
              <>
                <button 
                  className={styles.navLink}
                  onClick={() => setAuthModal('login')}
                >
                  Login
                </button>
                <button 
                  className={styles.navButton}
                  onClick={() => setAuthModal('register')}
                >
                  Sign Up
                </button>
              </>
            )}
          </nav>
        </div>
      </header>

      <main className={styles.main}>
        {currentView === 'home' ? (
          <>
            {isHealthy === false && (
              <div className={styles.apiWarning}>
                ⚠️ Backend API is not running. Using demo videos. Start the backend server to see real data.
              </div>
            )}
            <HomePage
              videos={videos}
              loading={loading}
              error={error}
              onVideoClick={handleVideoClick}
            />
          </>
        ) : (
          <>
            <div className={styles.backButton}>
              <button
                className={styles.backBtn}
                onClick={handleBackToHome}
                aria-label="Back to Home"
              >
                ← Back to Home
              </button>
              {selectedVideo && (
                <h2 className={styles.videoTitle}>{selectedVideo.title}</h2>
              )}
            </div>

            <section className={styles.videoSection}>
              <div className={styles.videoContainer}>
                <VideoPlayer
                  src={selectedVideo?.src || ''}
                  onTimeUpdate={setCurrentTime}
                />
                <div 
                  className={styles.playerOverlay}
                  style={{ 
                    opacity: bulletScreenSettings.opacity,
                    pointerEvents: 'none' 
                  }}
                >
                  <BulletScreen
                    comments={filteredComments}
                  />
                </div>
              </div>
            </section>

            <CommentInput
              onSendComment={handleSendComment}
              disabled={!bulletScreenSettings.enabled}
            />

            <ControlPanel
              settings={bulletScreenSettings}
              onSettingsChange={handleSettingsChange}
              onClearScreen={handleClearScreen}
            />

            <div className={styles.stats}>
              <div className={styles.stat}>
                <div className={styles.statValue}>{filteredComments.length}</div>
                <div className={styles.statLabel}>Active Comments</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statValue}>{Math.floor(currentTime)}s</div>
                <div className={styles.statLabel}>Play Time</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statValue}>{isEnabled ? 'Enabled' : 'Disabled'}</div>
                <div className={styles.statLabel}>Bullet Screen</div>
              </div>
              <div className={styles.stat}>
                <div className={styles.statValue}>{Math.round(bulletScreenSettings.opacity * 100)}%</div>
                <div className={styles.statLabel}>Opacity</div>
              </div>
            </div>
          </>
        )}
      </main>

      {/* Authentication Modals */}
      {authModal === 'login' && (
        <LoginPage
          onSwitchToRegister={() => setAuthModal('register')}
          onClose={() => setAuthModal(null)}
        />
      )}
      
      {authModal === 'register' && (
        <RegisterPage
          onSwitchToLogin={() => setAuthModal('login')}
          onClose={() => setAuthModal(null)}
        />
      )}

      <footer className={styles.footer}>
        <div className={styles.footerContent}>
          <p>&copy; 2024 BulletScreen. Professional Bullet Comment Video Platform</p>
        </div>
      </footer>
    </div>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;