#!/usr/bin/env node

/**
 * Terminal Game Launcher - Starts the terminal-based game
 * Uses the existing game_display.ts implementation
 */

import('./game_display.js').catch(err => {
  console.error('Error launching terminal game:', err);
  process.exit(1);
});

