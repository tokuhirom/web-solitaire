import { UIController } from './ui/UIController.js';
import './types/index.js';

// Initialize the game when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
  new UIController();

  // Display version info
  const versionElement = document.getElementById('version');
  if (versionElement) {
    versionElement.textContent = `v${__COMMIT_HASH__}`;
    versionElement.title = `Build: ${__COMMIT_HASH__}`;
  }

  console.log('Klondike Solitaire initialized');
  console.log(`Version: ${__COMMIT_HASH__}`);
  console.log('Controls:');
  console.log('- Drag cards to move them');
  console.log('- Click stock to draw cards');
  console.log('- Ctrl+Z to undo, Ctrl+Y to redo');
  console.log('- N to start a new game');
});
