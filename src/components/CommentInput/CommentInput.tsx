import React, { useState } from 'react';
import { CommentInputState } from '../../types';
import styles from './CommentInput.module.css';

interface CommentInputProps {
  onSendComment: (comment: {
    text: string;
    color: string;
    type: 'scroll' | 'top' | 'bottom';
    fontSize: number;
    timestamp: number;
    duration: number;
    speed: number;
  }) => void;
  disabled?: boolean;
}

const COLORS = [
  '#ffffff', '#ff6b6b', '#4ecdc4', '#45b7d1', 
  '#96ceb4', '#ffeaa7', '#dda0dd', '#98d8c8',
  '#f7dc6f', '#bb8fce', '#85c1e9', '#f8c471'
];

const COMMENT_TYPES = [
  { value: 'scroll' as const, label: 'Scroll' },
  { value: 'top' as const, label: 'Top' },
  { value: 'bottom' as const, label: 'Bottom' },
];

export const CommentInput: React.FC<CommentInputProps> = ({ 
  onSendComment, 
  disabled = false 
}) => {
  const [state, setState] = useState<CommentInputState>({
    text: '',
    color: '#ffffff',
    type: 'scroll',
    fontSize: 18,
  });

  const handleSend = () => {
    if (!state.text.trim()) return;

    onSendComment({
      text: state.text,
      color: state.color,
      type: state.type,
      fontSize: state.fontSize,
      timestamp: Date.now(),
      duration: state.type === 'scroll' ? 8000 : 4000,
      speed: state.type === 'scroll' ? 1 : 0,
    });

    setState(prev => ({ ...prev, text: '' }));
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <div className={styles.container}>
      <div className={styles.inputRow}>
        <input
          type="text"
          className={styles.textInput}
          placeholder="Enter bullet comment..."
          value={state.text}
          onChange={(e) => setState(prev => ({ ...prev, text: e.target.value }))}
          onKeyPress={handleKeyPress}
          disabled={disabled}
          maxLength={100}
        />
        <button
          className={styles.sendButton}
          onClick={handleSend}
          disabled={disabled || !state.text.trim()}
        >
          Send
        </button>
      </div>
      
      <div className={styles.options}>
        <div className={styles.colorPicker}>
          {COLORS.map((color) => (
            <button
              key={color}
              className={`${styles.colorButton} ${
                state.color === color ? styles.active : ''
              }`}
              style={{ backgroundColor: color }}
              onClick={() => setState(prev => ({ ...prev, color }))}
              aria-label={`Select color ${color}`}
            />
          ))}
        </div>
        
        <div className={styles.typeSelector}>
          {COMMENT_TYPES.map((type) => (
            <button
              key={type.value}
              className={`${styles.typeButton} ${
                state.type === type.value ? styles.active : ''
              }`}
              onClick={() => setState(prev => ({ ...prev, type: type.value }))}
            >
              {type.label}
            </button>
          ))}
        </div>
        
        <div className={styles.sizeSelector}>
          <input
            type="range"
            className={styles.sizeSlider}
            min="12"
            max="28"
            value={state.fontSize}
            onChange={(e) => setState(prev => ({ 
              ...prev, 
              fontSize: parseInt(e.target.value) 
            }))}
          />
          <span className={styles.sizeLabel}>{state.fontSize}px</span>
        </div>
      </div>
    </div>
  );
};