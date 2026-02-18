/**
 * Hook personnalisé pour gérer les entrées clavier
 */

import { useEffect, useCallback, useRef } from 'react';
import { Direction } from '@/core/types';

type KeyHandler = (direction: Direction | 'shoot' | 'pause') => void;

export const useKeyboardInput = (onInput: KeyHandler, enabled: boolean = true) => {
  const pressedKeys = useRef<Set<string>>(new Set());
  
  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (!enabled) return;
    
    // Évite la répétition des touches
    if (pressedKeys.current.has(e.code)) return;
    pressedKeys.current.add(e.code);
    
    switch (e.code) {
      case 'ArrowUp':
      case 'KeyW':
        e.preventDefault();
        onInput('up');
        break;
      case 'ArrowDown':
      case 'KeyS':
        e.preventDefault();
        onInput('down');
        break;
      case 'ArrowLeft':
      case 'KeyA':
        e.preventDefault();
        onInput('left');
        break;
      case 'ArrowRight':
      case 'KeyD':
        e.preventDefault();
        onInput('right');
        break;
      case 'Space':
        e.preventDefault();
        onInput('shoot');
        break;
      case 'Escape':
      case 'KeyP':
        e.preventDefault();
        onInput('pause');
        break;
    }
  }, [onInput, enabled]);
  
  const handleKeyUp = useCallback((e: KeyboardEvent) => {
    pressedKeys.current.delete(e.code);
  }, []);
  
  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [handleKeyDown, handleKeyUp]);
};

// Hook pour détecter les touches maintenues
export const useHeldKeys = () => {
  const heldKeys = useRef<Set<string>>(new Set());
  
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      heldKeys.current.add(e.code);
    };
    
    const handleKeyUp = (e: KeyboardEvent) => {
      heldKeys.current.delete(e.code);
    };
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);
  
  return heldKeys;
};
