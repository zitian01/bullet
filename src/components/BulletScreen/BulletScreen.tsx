import React, { useEffect, useState } from 'react';
import { BulletComment } from '../../types';
import styles from './BulletScreen.module.css';

interface BulletScreenProps {
  comments: BulletComment[];
  containerWidth?: number;
  containerHeight?: number;
}

export const BulletScreen: React.FC<BulletScreenProps> = ({ 
  comments, 
  containerWidth = 800,
  containerHeight = 450 
}) => {
  const [visibleComments, setVisibleComments] = useState<BulletComment[]>([]);

  useEffect(() => {
    setVisibleComments(comments);
  }, [comments]);

  const getTrackPosition = (comment: BulletComment) => {
    if (comment.type === 'top') {
      return Math.min(comment.track || 0, 3) * 40 + 20;
    }
    if (comment.type === 'bottom') {
      return Math.min(comment.track || 0, 3) * 40 + 20;
    }
    return Math.min(comment.track || 0, 10) * 35 + 20;
  };

  const getBulletStyle = (comment: BulletComment): React.CSSProperties => {
    const baseStyle: React.CSSProperties = {
      color: comment.color,
      fontSize: `${comment.fontSize}px`,
      animationDuration: `${comment.duration}ms`,
    };

    if (comment.type === 'scroll') {
      return {
        ...baseStyle,
        top: `${getTrackPosition(comment)}px`,
        // Position is handled by CSS classes, no need for left positioning
      };
    }

    if (comment.type === 'top') {
      return {
        ...baseStyle,
        top: `${getTrackPosition(comment)}px`,
      };
    }

    if (comment.type === 'bottom') {
      return {
        ...baseStyle,
        bottom: `${getTrackPosition(comment)}px`,
      };
    }

    return baseStyle;
  };

  return (
    <div className={styles.container}>
      {visibleComments.map((comment) => (
        <div
          key={comment.id}
          className={`${styles.bullet} ${styles[comment.type]}`}
          style={getBulletStyle(comment)}
        >
          {comment.text}
        </div>
      ))}
    </div>
  );
};