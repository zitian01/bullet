import { useState, useRef, useCallback } from 'react';
import { BulletComment } from '../types';

export const useBulletScreen = () => {
  const [comments, setComments] = useState<BulletComment[]>([]);
  const [isEnabled, setIsEnabled] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackCountRef = useRef(10);

  const addComment = useCallback((comment: Omit<BulletComment, 'id' | 'track'>) => {
    if (!isEnabled) return;

    const newComment: BulletComment = {
      ...comment,
      id: `bullet-${Date.now()}-${Math.random()}`,
      track: Math.floor(Math.random() * trackCountRef.current),
    };

    setComments(prev => [...prev, newComment]);

    setTimeout(() => {
      setComments(prev => prev.filter(c => c.id !== newComment.id));
    }, comment.duration);
  }, [isEnabled]);

  const clearComments = useCallback(() => {
    setComments([]);
  }, []);

  const toggleEnabled = useCallback(() => {
    setIsEnabled(prev => !prev);
  }, []);

  return {
    comments,
    isEnabled,
    containerRef,
    addComment,
    clearComments,
    toggleEnabled,
    setIsEnabled,
  };
};