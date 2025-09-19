import React from 'react';
import { BulletScreenSettings } from '../../types';
import styles from './ControlPanel.module.css';

interface ControlPanelProps {
  settings: BulletScreenSettings;
  onSettingsChange: (settings: Partial<BulletScreenSettings>) => void;
  onClearScreen: () => void;
}

export const ControlPanel: React.FC<ControlPanelProps> = ({
  settings,
  onSettingsChange,
  onClearScreen,
}) => {
  const handleToggleEnabled = () => {
    onSettingsChange({ enabled: !settings.enabled });
  };

  const handleOpacityChange = (opacity: number) => {
    onSettingsChange({ opacity });
  };

  const handleSpeedChange = (speed: number) => {
    onSettingsChange({ speed });
  };

  const handleDensityChange = (density: number) => {
    onSettingsChange({ density });
  };

  const handleFontSizeChange = (fontSize: number) => {
    onSettingsChange({ fontSize });
  };

  const handleBlockTypeToggle = (type: string) => {
    const newBlockTypes = settings.blockTypes.includes(type)
      ? settings.blockTypes.filter(t => t !== type)
      : [...settings.blockTypes, type];
    onSettingsChange({ blockTypes: newBlockTypes });
  };

  return (
    <div className={styles.container}>
      <h3 className={styles.title}>
        ⚙️ Bullet Screen Settings
      </h3>
      
      <div className={styles.controls}>
        <div className={styles.control}>
          <span className={styles.label}>Bullet Screen</span>
          <div className={styles.toggle}>
            <div 
              className={`${styles.switch} ${settings.enabled ? styles.active : ''}`}
              onClick={handleToggleEnabled}
            >
              <div className={styles.switchHandle} />
            </div>
            <span>{settings.enabled ? 'Enabled' : 'Disabled'}</span>
          </div>
        </div>

        <div className={styles.control}>
          <span className={styles.label}>Opacity</span>
          <input
            type="range"
            className={styles.slider}
            min="0.1"
            max="1"
            step="0.1"
            value={settings.opacity}
            onChange={(e) => handleOpacityChange(parseFloat(e.target.value))}
          />
          <span className={styles.value}>{Math.round(settings.opacity * 100)}%</span>
        </div>

        <div className={styles.control}>
          <span className={styles.label}>Scroll Speed</span>
          <input
            type="range"
            className={styles.slider}
            min="0.5"
            max="2"
            step="0.1"
            value={settings.speed}
            onChange={(e) => handleSpeedChange(parseFloat(e.target.value))}
          />
          <span className={styles.value}>{settings.speed}x</span>
        </div>

        <div className={styles.control}>
          <span className={styles.label}>Comment Density</span>
          <input
            type="range"
            className={styles.slider}
            min="0.1"
            max="2"
            step="0.1"
            value={settings.density}
            onChange={(e) => handleDensityChange(parseFloat(e.target.value))}
          />
          <span className={styles.value}>{Math.round(settings.density * 100)}%</span>
        </div>

        <div className={styles.control}>
          <span className={styles.label}>Font Size</span>
          <input
            type="range"
            className={styles.slider}
            min="12"
            max="32"
            step="2"
            value={settings.fontSize}
            onChange={(e) => handleFontSizeChange(parseInt(e.target.value))}
          />
          <span className={styles.value}>{settings.fontSize}px</span>
        </div>

        <div className={styles.control}>
          <span className={styles.label}>Block Types</span>
          <div className={styles.buttonGroup}>
            {['scroll', 'top', 'bottom'].map((type) => (
              <button
                key={type}
                className={`${styles.button} ${
                  settings.blockTypes.includes(type) ? styles.active : ''
                }`}
                onClick={() => handleBlockTypeToggle(type)}
              >
                {type === 'scroll' ? 'Scroll' : type === 'top' ? 'Top' : 'Bottom'}
              </button>
            ))}
          </div>
        </div>

        <div className={styles.control}>
          <span className={styles.label}>Clear Screen</span>
          <button
            className={styles.button}
            onClick={onClearScreen}
          >
            Clear Comments
          </button>
        </div>
      </div>
    </div>
  );
};