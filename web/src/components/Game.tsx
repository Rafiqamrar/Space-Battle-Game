/**
 * Composant principal du jeu
 */

import React, { useState, useCallback, useEffect } from 'react';
import { GameCanvas } from './GameCanvas';
import { HUD, PauseScreen, GameOverScreen, StartScreen } from './GameUI';
import { useGameLoop } from '@/hooks/useGameLoop';
import { useKeyboardInput } from '@/hooks/useKeyboardInput';
import { DEFAULT_CONFIG } from '@/core/engine';

type GameState = 'start' | 'playing' | 'paused' | 'gameOver';

export const Game: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('start');
  const { world, dispatch, shoot, restart } = useGameLoop(DEFAULT_CONFIG);
  
  // Synchronise l'état du jeu avec le monde
  useEffect(() => {
    if (gameState === 'playing') {
      if (world.gameOver) {
        setGameState('gameOver');
      } else if (world.paused) {
        setGameState('paused');
      }
    }
  }, [world.gameOver, world.paused, gameState]);
  
  // Gère les entrées clavier
  const handleInput = useCallback((input: string) => {
    if (gameState !== 'playing') {
      if (input === 'shoot' && gameState === 'start') {
        handleStart();
      } else if (input === 'pause' && gameState === 'paused') {
        handleResume();
      }
      return;
    }
    
    if (input === 'shoot') {
      shoot();
    } else if (input === 'pause') {
      setGameState('paused');
      dispatch({ type: 'pause' });
    }
  }, [gameState, shoot, dispatch]);
  
  useKeyboardInput(handleInput, true);
  
  // Actions du jeu
  const handleStart = useCallback(() => {
    restart();
    setGameState('playing');
  }, [restart]);
  
  const handleResume = useCallback(() => {
    dispatch({ type: 'resume' });
    setGameState('playing');
  }, [dispatch]);
  
  const handleRestart = useCallback(() => {
    restart();
    setGameState('playing');
  }, [restart]);
  
  return (
    <div className="game-container">
      <GameCanvas
        world={world}
        width={DEFAULT_CONFIG.screenWidth}
        height={DEFAULT_CONFIG.screenHeight}
      />
      
      {gameState !== 'start' && <HUD world={world} />}
      
      {gameState === 'start' && <StartScreen onStart={handleStart} />}
      
      {gameState === 'paused' && (
        <PauseScreen onResume={handleResume} onRestart={handleRestart} />
      )}
      
      {gameState === 'gameOver' && (
        <GameOverScreen
          score={world.score}
          level={world.level}
          onRestart={handleRestart}
        />
      )}
    </div>
  );
};
