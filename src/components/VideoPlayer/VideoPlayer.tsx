import React from 'react';
import { useVideoPlayer } from '../../hooks/useVideoPlayer';
import styles from './VideoPlayer.module.css';

interface VideoPlayerProps {
  src: string;
  poster?: string;
  onTimeUpdate?: (currentTime: number) => void;
}

export const VideoPlayer: React.FC<VideoPlayerProps> = ({ 
  src, 
  poster, 
  onTimeUpdate 
}) => {
  const {
    videoRef,
    state,
    togglePlay,
    setVolume,
    toggleMute,
    seek,
    toggleFullscreen,
  } = useVideoPlayer();

  React.useEffect(() => {
    if (onTimeUpdate) {
      onTimeUpdate(state.currentTime);
    }
  }, [state.currentTime, onTimeUpdate]);

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const clickX = e.clientX - rect.left;
    const width = rect.width;
    const newTime = (clickX / width) * state.duration;
    seek(newTime);
  };

  const formatTime = (time: number) => {
    const minutes = Math.floor(time / 60);
    const seconds = Math.floor(time % 60);
    return `${minutes}:${seconds.toString().padStart(2, '0')}`;
  };

  const progressPercentage = state.duration > 0 
    ? (state.currentTime / state.duration) * 100 
    : 0;

  return (
    <div className={styles.container}>
      <video
        ref={videoRef}
        className={styles.video}
        src={src}
        poster={poster}
        crossOrigin="anonymous"
      />
      
      <div className={styles.controls}>
        <div className={styles.controlsRow}>
          <button
            className={styles.playButton}
            onClick={togglePlay}
            aria-label={state.isPlaying ? 'Pause' : 'Play'}
          >
            {state.isPlaying ? '⏸️' : '▶️'}
          </button>
          
          <div className={styles.timeDisplay}>
            {formatTime(state.currentTime)} / {formatTime(state.duration)}
          </div>
          
          <div 
            className={styles.progressContainer}
            onClick={handleProgressClick}
          >
            <div 
              className={styles.progressBar}
              style={{ width: `${progressPercentage}%` }}
            />
          </div>
          
          <div className={styles.volumeContainer}>
            <button
              className={styles.volumeButton}
              onClick={toggleMute}
              aria-label={state.isMuted ? 'Unmute' : 'Mute'}
            >
              {state.isMuted ? '🔇' : '🔊'}
            </button>
            
            <input
              type="range"
              className={styles.volumeSlider}
              min="0"
              max="1"
              step="0.1"
              value={state.isMuted ? 0 : state.volume}
              onChange={(e) => setVolume(parseFloat(e.target.value))}
            />
          </div>
          
          <button
            className={styles.fullscreenButton}
            onClick={toggleFullscreen}
            aria-label="Toggle Fullscreen"
          >
            ⛶
          </button>
        </div>
      </div>
    </div>
  );
};