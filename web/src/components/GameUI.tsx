/**
 * Interface utilisateur du jeu - HUD et menus
 */

import React, { memo } from 'react';
import { GameWorld } from '@/core/types';

interface HUDProps {
  world: GameWorld;
}

// Barre de santé
const HealthBar: React.FC<{ current: number; max: number }> = memo(({ current, max }) => {
  const percentage = Math.max(0, Math.min(100, (current / max) * 100));
  
  const getColor = () => {
    if (percentage > 60) return '#00ff88';
    if (percentage > 30) return '#ffaa00';
    return '#ff4444';
  };
  
  return (
    <div className="health-bar-container">
      <span className="health-icon">❤️</span>
      <div className="health-bar">
        <div
          className="health-bar-fill"
          style={{
            width: `${percentage}%`,
            backgroundColor: getColor(),
            boxShadow: `0 0 10px ${getColor()}`,
          }}
        />
      </div>
      <span className="health-text">{current}/{max}</span>
    </div>
  );
});

HealthBar.displayName = 'HealthBar';

// Affichage du score
const ScoreDisplay: React.FC<{ score: number }> = memo(({ score }) => (
  <div className="score-display">
    <span className="score-icon">🏆</span>
    <span className="score-value">{score.toLocaleString()}</span>
  </div>
));

ScoreDisplay.displayName = 'ScoreDisplay';

// Affichage du niveau
const LevelDisplay: React.FC<{ level: number }> = memo(({ level }) => (
  <div className="level-display">
    <span className="level-icon">🚀</span>
    <span className="level-label">Niveau</span>
    <span className="level-value">{level}</span>
  </div>
));

LevelDisplay.displayName = 'LevelDisplay';

// Compteur d'ennemis
const EnemyCounter: React.FC<{ count: number }> = memo(({ count }) => (
  <div className="enemy-counter">
    <span className="enemy-icon">👾</span>
    <span className="enemy-count">{count}</span>
  </div>
));

EnemyCounter.displayName = 'EnemyCounter';

// HUD principal
export const HUD: React.FC<HUDProps> = memo(({ world }) => {
  const enemyCount = world.actors.filter(a => a.type === 'enemy').length;
  
  return (
    <div className="hud">
      <div className="hud-left">
        <HealthBar
          current={world.player?.health ?? 0}
          max={world.player?.maxHealth ?? 100}
        />
      </div>
      
      <div className="hud-center">
        <LevelDisplay level={world.level} />
      </div>
      
      <div className="hud-right">
        <ScoreDisplay score={world.score} />
        <EnemyCounter count={enemyCount} />
      </div>
    </div>
  );
});

HUD.displayName = 'HUD';

// Écran de pause
interface PauseScreenProps {
  onResume: () => void;
  onRestart: () => void;
}

export const PauseScreen: React.FC<PauseScreenProps> = memo(({ onResume, onRestart }) => (
  <div className="overlay pause-screen">
    <div className="overlay-content">
      <h2>⏸️ Pause</h2>
      <div className="overlay-buttons">
        <button className="btn btn-primary" onClick={onResume}>
          ▶️ Continuer
        </button>
        <button className="btn btn-secondary" onClick={onRestart}>
          🔄 Recommencer
        </button>
      </div>
      <div className="controls-hint">
        <p>Appuyez sur <kbd>P</kbd> ou <kbd>Échap</kbd> pour reprendre</p>
      </div>
    </div>
  </div>
));

PauseScreen.displayName = 'PauseScreen';

// Écran de game over
interface GameOverScreenProps {
  score: number;
  level: number;
  onRestart: () => void;
}

export const GameOverScreen: React.FC<GameOverScreenProps> = memo(({ score, level, onRestart }) => (
  <div className="overlay game-over-screen">
    <div className="overlay-content">
      <h2>💀 Game Over</h2>
      <div className="final-stats">
        <div className="stat">
          <span className="stat-label">Score Final</span>
          <span className="stat-value">{score.toLocaleString()}</span>
        </div>
        <div className="stat">
          <span className="stat-label">Niveau Atteint</span>
          <span className="stat-value">{level}</span>
        </div>
      </div>
      <button className="btn btn-primary btn-large" onClick={onRestart}>
        🔄 Rejouer
      </button>
    </div>
  </div>
));

GameOverScreen.displayName = 'GameOverScreen';

// Écran de démarrage
interface StartScreenProps {
  onStart: () => void;
}

export const StartScreen: React.FC<StartScreenProps> = memo(({ onStart }) => (
  <div className="overlay start-screen">
    <div className="overlay-content">
      <h1 className="game-title">
        <span className="title-icon">🚀</span>
        <span className="title-text">Shooting Stars</span>
      </h1>
      <p className="game-subtitle">Space Battle</p>
      
      <button className="btn btn-primary btn-large pulse" onClick={onStart}>
        ▶️ Jouer
      </button>
      
      <div className="controls-info">
        <h3>Contrôles</h3>
        <ul>
          <li><kbd>↑</kbd> <kbd>↓</kbd> <kbd>←</kbd> <kbd>→</kbd> ou <kbd>W</kbd><kbd>A</kbd><kbd>S</kbd><kbd>D</kbd> - Déplacer</li>
          <li><kbd>Espace</kbd> - Tirer</li>
          <li><kbd>P</kbd> / <kbd>Échap</kbd> - Pause</li>
        </ul>
      </div>
    </div>
  </div>
));

StartScreen.displayName = 'StartScreen';
