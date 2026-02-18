#!/usr/bin/env node

/**
 * Shooting Stars - Terminal Version
 * Entry point that launches the terminal-based game using game_display.ts
 */

// Launch the existing terminal game implementation
import('./game_display.js').catch((error: any) => {
  console.error('Error launching terminal game:', error?.message || error);
  process.exit(1);
});
