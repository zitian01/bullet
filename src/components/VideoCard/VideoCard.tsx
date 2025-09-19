import React from 'react';
import { Video } from '../../types';
import { formatDuration, formatViews, formatUploadDate } from '../../data/mockVideos';
import styles from './VideoCard.module.css';

interface VideoCardProps {
  video: Video;
  onClick: (video: Video) => void;
}

export const VideoCard: React.FC<VideoCardProps> = ({ video, onClick }) => {
  const handleClick = () => {
    onClick(video);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      onClick(video);
    }
  };

  return (
    <div 
      className={styles.card}
      onClick={handleClick}
      onKeyDown={handleKeyDown}
      tabIndex={0}
      role="button"
      aria-label={`Play video: ${video.title}`}
    >
      <div className={styles.thumbnailContainer}>
        <img 
          src={video.thumbnail} 
          alt={video.title}
          className={styles.thumbnail}
          loading="lazy"
        />
        <div className={styles.duration}>
          {formatDuration(video.duration)}
        </div>
        <div className={styles.playOverlay}>
          <div className={styles.playButton}>
            ▶️
          </div>
        </div>
      </div>
      
      <div className={styles.content}>
        <h3 className={styles.title}>{video.title}</h3>
        <div className={styles.metadata}>
          <span className={styles.author}>{video.author}</span>
          <div className={styles.stats}>
            <span className={styles.views}>{formatViews(video.views)} views</span>
            <span className={styles.separator}>•</span>
            <span className={styles.uploadDate}>{formatUploadDate(video.uploadDate)}</span>
          </div>
        </div>
        {video.description && (
          <p className={styles.description}>{video.description}</p>
        )}
      </div>
    </div>
  );
};