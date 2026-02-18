/**
 * Hook personnalisé pour gérer la boucle de jeu
 */

import { useEffect, useRef, useCallback, useState } from 'react';
import {
  GameWorld,
  GameConfig,
  PlayerAction,
} from '@/core/types';
import { initLevel, gameTick, applyPlayerAction, DEFAULT_CONFIG } from '@/core/engine';
import { useHeldKeys } from './useKeyboardInput';

const TICK_INTERVAL = 1000 / 60; // 60 FPS

export const useGameLoop = (config: GameConfig = DEFAULT_CONFIG) => {
  const [world, setWorld] = useState<GameWorld>(() => initLevel(1, config));
  const worldRef = useRef(world);
  const heldKeys = useHeldKeys();
  const animationFrameRef = useRef<number>();
  const lastTickRef = useRef<number>(0);
  
  // Synchronise la ref avec l'état
  useEffect(() => {
    worldRef.current = world;
  }, [world]);
  
  // Fonction pour appliquer une action
  const dispatch = useCallback((action: PlayerAction) => {
    setWorld(currentWorld => applyPlayerAction(currentWorld, action, config));
  }, [config]);
  
  // Gère les touches maintenues pour un mouvement fluide
  const processHeldKeys = useCallback(() => {
    const keys = heldKeys.current;
    
    if (keys.has('ArrowUp') || keys.has('KeyW')) {
      dispatch({ type: 'move', direction: 'up' });
    }
    if (keys.has('ArrowDown') || keys.has('KeyS')) {
      dispatch({ type: 'move', direction: 'down' });
    }
    if (keys.has('ArrowLeft') || keys.has('KeyA')) {
      dispatch({ type: 'move', direction: 'left' });
    }
    if (keys.has('ArrowRight') || keys.has('KeyD')) {
      dispatch({ type: 'move', direction: 'right' });
    }
  }, [dispatch, heldKeys]);
  
  // Boucle de jeu principale
  const gameLoop = useCallback((timestamp: number) => {
    if (timestamp - lastTickRef.current >= TICK_INTERVAL) {
      // Traite les entrées
      processHeldKeys();
      
      // Met à jour le monde
      setWorld(currentWorld => gameTick(currentWorld));
      
      lastTickRef.current = timestamp;
    }
    
    animationFrameRef.current = requestAnimationFrame(gameLoop);
  }, [processHeldKeys]);
  
  // Démarre/arrête la boucle de jeu
  useEffect(() => {
    if (!world.paused && !world.gameOver) {
      animationFrameRef.current = requestAnimationFrame(gameLoop);
    }
    
    return () => {
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current);
      }
    };
  }, [world.paused, world.gameOver, gameLoop]);
  
  // Fonctions de contrôle
  const shoot = useCallback(() => {
    dispatch({ type: 'shoot' });
  }, [dispatch]);
  
  const togglePause = useCallback(() => {
    dispatch(world.paused ? { type: 'resume' } : { type: 'pause' });
  }, [dispatch, world.paused]);
  
  const restart = useCallback(() => {
    setWorld(initLevel(1, config));
  }, [config]);
  
  return {
    world,
    dispatch,
    shoot,
    togglePause,
    restart,
  };
};
