/**
 * Composant Canvas pour le rendu du jeu
 */

import React, { useRef, useEffect, memo } from 'react';
import { GameWorld, Actor } from '@/core/types';

interface GameCanvasProps {
  world: GameWorld;
  width: number;
  height: number;
}

// Couleurs par type d'acteur
const ACTOR_COLORS: Record<string, string> = {
  player: '#00ff88',
  enemy: '#ff4444',
  projectile: '#00ffff',
  enemy_projectile: '#ff6600',
  wall: '#888888',
  bonus: '#ffff00',
};

// Dessine un acteur sur le canvas
const drawActor = (ctx: CanvasRenderingContext2D, actor: Actor) => {
  const { x, y } = actor.position;
  const color = ACTOR_COLORS[actor.type] || '#ffffff';
  
  ctx.save();
  
  switch (actor.type) {
    case 'player':
      // Vaisseau du joueur - forme triangulaire stylisée
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 15;
      
      ctx.beginPath();
      ctx.moveTo(x + 25, y);
      ctx.lineTo(x - 15, y - 15);
      ctx.lineTo(x - 5, y);
      ctx.lineTo(x - 15, y + 15);
      ctx.closePath();
      ctx.fill();
      
      // Réacteur
      ctx.fillStyle = '#ff6600';
      ctx.shadowColor = '#ff6600';
      ctx.beginPath();
      ctx.ellipse(x - 15, y, 8, 5, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
      
    case 'enemy':
      // Ennemi - forme hexagonale
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 10;
      
      const size = 20;
      ctx.beginPath();
      for (let i = 0; i < 6; i++) {
        const angle = (Math.PI / 3) * i - Math.PI / 6;
        const px = x + size * Math.cos(angle);
        const py = y + size * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      
      // Oeil
      ctx.fillStyle = '#000';
      ctx.beginPath();
      ctx.arc(x - 5, y, 5, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = '#fff';
      ctx.beginPath();
      ctx.arc(x - 6, y - 1, 2, 0, Math.PI * 2);
      ctx.fill();
      break;
      
    case 'projectile':
      // Projectile joueur - laser
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 20;
      
      ctx.beginPath();
      ctx.ellipse(x, y, 15, 4, 0, 0, Math.PI * 2);
      ctx.fill();
      
      // Coeur brillant
      ctx.fillStyle = '#ffffff';
      ctx.beginPath();
      ctx.ellipse(x, y, 8, 2, 0, 0, Math.PI * 2);
      ctx.fill();
      break;
      
    case 'enemy_projectile':
      // Projectile ennemi - boule de feu
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 15;
      
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.fillStyle = '#ffff00';
      ctx.beginPath();
      ctx.arc(x, y, 4, 0, Math.PI * 2);
      ctx.fill();
      break;
      
    case 'wall':
      // Mur - bloc solide
      ctx.fillStyle = color;
      ctx.shadowColor = '#444';
      ctx.shadowBlur = 5;
      
      ctx.fillRect(x - 25, y - 25, 50, 50);
      
      // Détails
      ctx.strokeStyle = '#666';
      ctx.lineWidth = 2;
      ctx.strokeRect(x - 25, y - 25, 50, 50);
      ctx.beginPath();
      ctx.moveTo(x - 25, y);
      ctx.lineTo(x + 25, y);
      ctx.moveTo(x, y - 25);
      ctx.lineTo(x, y + 25);
      ctx.stroke();
      break;
      
    case 'bonus':
      // Bonus - étoile
      ctx.fillStyle = color;
      ctx.shadowColor = color;
      ctx.shadowBlur = 20;
      
      const spikes = 5;
      const outerRadius = 15;
      const innerRadius = 7;
      
      ctx.beginPath();
      for (let i = 0; i < spikes * 2; i++) {
        const radius = i % 2 === 0 ? outerRadius : innerRadius;
        const angle = (Math.PI / spikes) * i - Math.PI / 2;
        const px = x + radius * Math.cos(angle);
        const py = y + radius * Math.sin(angle);
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      }
      ctx.closePath();
      ctx.fill();
      break;
  }
  
  ctx.restore();
};

// Dessine l'arrière-plan avec étoiles
const drawBackground = (ctx: CanvasRenderingContext2D, width: number, height: number, tick: number) => {
  // Fond noir avec dégradé
  const gradient = ctx.createLinearGradient(0, 0, width, height);
  gradient.addColorStop(0, '#0a0a1a');
  gradient.addColorStop(0.5, '#1a1a3a');
  gradient.addColorStop(1, '#0a0a2a');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, width, height);
  
  // Étoiles (deterministic based on position)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
  for (let i = 0; i < 100; i++) {
    const seed = i * 12345;
    const x = ((seed * 7) % width + tick * (0.5 + (i % 3) * 0.3)) % (width + 50) - 25;
    const y = (seed * 13) % height;
    const size = (i % 3) + 1;
    const alpha = 0.3 + (Math.sin(tick * 0.02 + i) + 1) * 0.35;
    
    ctx.globalAlpha = alpha;
    ctx.beginPath();
    ctx.arc(x, y, size, 0, Math.PI * 2);
    ctx.fill();
  }
  ctx.globalAlpha = 1;
};

export const GameCanvas: React.FC<GameCanvasProps> = memo(({ world, width, height }) => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Clear et dessine le fond
    ctx.clearRect(0, 0, width, height);
    drawBackground(ctx, width, height, world.tick);
    
    // Dessine tous les acteurs (murs d'abord, puis les autres)
    const walls = world.actors.filter(a => a.type === 'wall');
    const others = world.actors.filter(a => a.type !== 'wall');
    
    [...walls, ...others].forEach(actor => {
      drawActor(ctx, actor);
    });
    
  }, [world, width, height]);
  
  return (
    <canvas
      ref={canvasRef}
      width={width}
      height={height}
      className="game-canvas"
    />
  );
});

GameCanvas.displayName = 'GameCanvas';
