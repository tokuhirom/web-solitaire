import { UIController } from './ui/UIController.js';
import './types/index.js';

// Initialize the game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new UIController();

  console.log('Klondike Solitaire initialized');
  console.log('Controls:');
  console.log('- Drag cards to move them');
  console.log('- Click stock to draw cards');
  console.log('- Ctrl+Z to undo, Ctrl+Y to redo');
  console.log('- N to start a new game');
});
