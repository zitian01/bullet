import React from 'react';
import { Video } from '../../types';
import { VideoList } from '../VideoList/VideoList';
import styles from './HomePage.module.css';

interface HomePageProps {
  videos: Video[];
  loading?: boolean;
  error?: string | null;
  onVideoClick: (video: Video) => void;
}

export const HomePage: React.FC<HomePageProps> = ({ videos, loading, error, onVideoClick }) => {
  if (loading) {
    return (
      <div className={styles.container}>
        <div className={styles.loading}>
          <div className={styles.spinner}></div>
          <p>Loading videos...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={styles.container}>
        <div className={styles.error}>
          <h2>⚠️ Unable to load videos</h2>
          <p>{error}</p>
          <p>Please check that the backend server is running on port 5000.</p>
        </div>
      </div>
    );
  }

  return (
    <div className={styles.container}>
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <h1 className={styles.heroTitle}>
            Welcome to <span className={styles.brand}>BulletScreen</span>
          </h1>
          <p className={styles.heroDescription}>
            Discover amazing videos and enjoy interactive bullet comments with thousands of viewers
          </p>
          <div className={styles.heroStats}>
            <div className={styles.stat}>
              <div className={styles.statNumber}>{videos.length}</div>
              <div className={styles.statLabel}>Featured Videos</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNumber}>
                {videos.reduce((sum, video) => sum + video.views, 0).toLocaleString()}
              </div>
              <div className={styles.statLabel}>Total Views</div>
            </div>
            <div className={styles.stat}>
              <div className={styles.statNumber}>24/7</div>
              <div className={styles.statLabel}>Online Service</div>
            </div>
          </div>
        </div>
      </section>

      <section className={styles.videoSection}>
        <VideoList
          videos={videos}
          onVideoClick={onVideoClick}
          initialItemsPerPage={16}
        />
      </section>
    </div>
  );
};