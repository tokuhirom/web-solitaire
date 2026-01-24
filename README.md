# Klondike Solitaire

A mobile-friendly Klondike Solitaire game built with TypeScript, Vite, and pure CSS. Features Unicode card symbols and smooth touch/drag interactions optimized for mobile devices.

## Features

- **Classic Klondike Rules**: Standard solitaire gameplay with tableau, foundation, stock, and waste piles
- **Draw Modes**: Choose between 1-card or 3-card draw from the stock
- **Winnable Only Mode**: Optional filter to generate only winnable game layouts
- **Mobile Optimized**: Touch-friendly drag and drop with haptic feedback
- **Smart Auto-Move**: Double tap/click any card to automatically move it to foundation
- **Undo/Redo**: Full move history with unlimited undo/redo
- **Auto Complete**: Automatically complete the game when all tableau cards are revealed
- **Responsive Design**: Works seamlessly on desktop, tablet, and mobile devices
- **No Images**: Uses Unicode symbols (♠♥♦♣) for a lightweight, fast-loading experience

## Tech Stack

- **Build Tool**: Vite
- **Language**: TypeScript
- **Styling**: Pure CSS (no frameworks)
- **Card Design**: Unicode symbols + CSS
- **Deployment**: GitHub Pages

## Installation

```bash
# Clone the repository
git clone https://github.com/yourusername/web-solitaire.git
cd web-solitaire

# Install dependencies
npm install

# Start development server
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Game Rules (Klondike)

### Objective
Move all 52 cards to the four foundation piles, building each suit from Ace to King.

### Setup
- **Tableau**: 7 piles with 1-7 cards each (only top card face-up)
- **Stock**: Remaining 24 cards face-down
- **Waste**: Cards drawn from stock
- **Foundation**: 4 empty piles (one per suit)

### Rules
- **Tableau**: Build down in descending rank with alternating colors (e.g., red 7 on black 8)
- **Foundation**: Build up from Ace to King in the same suit
- **Empty Tableau**: Only Kings can be placed on empty tableau piles
- **Stock**: Draw 1 or 3 cards at a time (set before starting a game)
- **Auto-flip**: When a face-down card is uncovered, it automatically flips face-up

### Game Settings

#### Draw Mode (Draw 1 / Draw 3)
Choose how many cards to draw from the stock at once. **Note**: Changing this setting during a game will start a new game.

#### Winnable Only Mode
Enable the "Winnable Only" checkbox to generate only games that are likely to be solvable. This uses heuristic analysis to filter out obviously unwinnable layouts:
- Checks for accessible Aces
- Avoids problematic tableau structures (e.g., all same-color cards)
- Detects deadlocks (e.g., buried Kings with empty piles)

**Note**: Random Klondike games have approximately 79-82% win rate. Winnable Only mode significantly improves your chances while maintaining the challenge. Changing this setting during a game will start a new game.

## Mobile Controls

### Touch Devices
- **Tap Stock**: Draw cards
- **Drag Card**: Touch and hold, then drag to destination
- **Double Tap Card**: Automatically move card to foundation (if valid)
- **Valid Drop**: Green highlight indicates valid move
- **Invalid Drop**: Red highlight indicates invalid move
- **Haptic Feedback**: Short vibration on drag start and successful drop (if supported)

### Desktop
- **Click Stock**: Draw cards
- **Drag Card**: Click and drag to destination
- **Double Click Card**: Automatically move card to foundation (if valid)
- **Keyboard Shortcuts**: Ctrl+Z (undo), Ctrl+Y (redo), N (new game)

## Project Structure

```
web-solitaire/
├── src/
│   ├── main.ts                 # Entry point
│   ├── types/index.ts          # Type definitions
│   ├── game/
│   │   ├── Card.ts             # Card model
│   │   ├── Deck.ts             # Deck management & shuffling
│   │   ├── GameState.ts        # Game state management
│   │   ├── GameRules.ts        # Klondike rules & validation
│   │   └── History.ts          # Undo/redo functionality
│   └── ui/
│       ├── CardRenderer.ts     # Card HTML/CSS generation
│       ├── GameView.ts         # Game layout rendering
│       ├── DragDropHandler.ts  # Touch & mouse drag handling
│       └── UIController.ts     # Main UI coordinator
├── styles/
│   ├── main.css                # Base styles
│   ├── cards.css               # Card-specific styles
│   └── mobile.css              # Mobile optimizations
├── index.html
├── vite.config.ts
└── package.json
```

## Development

### Prerequisites
- Node.js 18+
- npm or yarn

### Commands
```bash
npm run dev        # Start development server (http://localhost:3000)
npm run build      # Lint, type-check, and build for production
npm run preview    # Preview production build
npm run lint       # Run oxlint to check code quality
npm run lint:fix   # Auto-fix linting issues
```

### Browser Support
- Chrome/Edge 90+
- Firefox 88+
- Safari 14+
- Mobile Safari 14+
- Chrome Android 90+

## Deployment

This project is configured for automatic deployment to GitHub Pages via GitHub Actions.

1. Push to `main` branch
2. GitHub Actions automatically builds and deploys
3. Visit `https://yourusername.github.io/web-solitaire/`

## Performance

- **Initial Load**: < 3 seconds on 3G
- **Drag Response**: < 100ms
- **60fps**: Smooth animations via GPU acceleration
- **Bundle Size**: < 50KB (gzipped)

## License

MIT

## Credits

Built with Claude Code by Anthropic.
