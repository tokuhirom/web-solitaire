# Klondike Solitaire - Development Documentation

This document contains the detailed implementation plan and architecture for the web-solitaire project.

## Project Overview

A mobile-optimized Klondike Solitaire implementation using TypeScript, Vite, and pure CSS. The game emphasizes smooth touch interactions, responsive design, and a lightweight Unicode-based card design.

## Architecture

### Core Principles

1. **Type Safety**: Strict TypeScript with comprehensive type definitions
2. **Separation of Concerns**: Clear boundaries between game logic and UI
3. **Mobile First**: Touch events as first-class citizens
4. **Performance**: 60fps drag operations via GPU acceleration
5. **No Dependencies**: Pure CSS, no UI frameworks

### Module Organization

```
src/
├── types/          # Shared type definitions (foundation layer)
├── game/           # Pure game logic (no DOM dependencies)
└── ui/             # UI rendering and interaction (DOM layer)
```

## Type System (`src/types/index.ts`)

All modules depend on this foundational type system.

### Core Enums

```typescript
export enum Suit {
  SPADES = '♠',
  HEARTS = '♥',
  DIAMONDS = '♦',
  CLUBS = '♣'
}

export enum Rank {
  ACE = 1, TWO = 2, THREE = 3, FOUR = 4, FIVE = 5,
  SIX = 6, SEVEN = 7, EIGHT = 8, NINE = 9, TEN = 10,
  JACK = 11, QUEEN = 12, KING = 13
}

export enum Color {
  RED = 'red',
  BLACK = 'black'
}

export enum PileType {
  STOCK = 'stock',
  WASTE = 'waste',
  FOUNDATION = 'foundation',
  TABLEAU = 'tableau'
}

export enum DrawMode {
  ONE_CARD = 1,
  THREE_CARD = 3
}
```

### Data Structures

```typescript
export interface CardData {
  suit: Suit;
  rank: Rank;
  color: Color;
  isFaceUp: boolean;
  id: string; // Unique identifier for DOM binding
}

export interface Move {
  fromPile: PileType;
  fromIndex: number;
  toPile: PileType;
  toIndex: number;
  cards: CardData[];
  flippedCard?: string; // ID of card that was auto-flipped
  timestamp: number;
}

export interface GameStateData {
  stock: CardData[];
  waste: CardData[];
  foundations: CardData[][]; // 4 piles
  tableau: CardData[][]; // 7 piles
  drawMode: DrawMode;
  moveCount: number;
  startTime: number;
}
```

## Game Logic Layer

### 1. Card Model (`src/game/Card.ts`)

Represents a single playing card with Klondike-specific stacking rules.

**Key Methods:**
- `canStackOnTableau(other: Card): boolean` - Descending rank + alternating color
- `canStackOnFoundation(other: Card | null): boolean` - Ascending rank + same suit
- `getRankDisplay(): string` - Returns "A", "2"..."K"
- `isRed(): boolean` / `isBlack(): boolean` - Color checks

**Example:**
```typescript
const card = new Card(Suit.HEARTS, Rank.SEVEN);
const target = new Card(Suit.SPADES, Rank.EIGHT);

card.canStackOnTableau(target); // true (red 7 on black 8)
```

### 2. Deck Management (`src/game/Deck.ts`)

Handles 52-card deck creation and shuffling.

**Key Methods:**
- `static createStandardDeck(): Card[]` - Generates all 52 cards
- `static shuffle(cards: Card[]): Card[]` - Fisher-Yates algorithm
- `static dealKlondike(): DealResult` - Initial layout (7 tableau piles + stock)

**Deal Layout:**
- Tableau 0: 1 card (top face-up)
- Tableau 1: 2 cards (top face-up)
- ...
- Tableau 6: 7 cards (top face-up)
- Stock: Remaining 24 cards (all face-down)

### 3. Game State (`src/game/GameState.ts`)

Central state management for all piles.

**State Structure:**
```typescript
{
  stock: Card[],          // Face-down draw pile
  waste: Card[],          // Face-up drawn cards
  foundations: Card[][]   // 4 piles (one per suit)
  tableau: Card[][]       // 7 piles
}
```

**Key Methods:**
- `drawFromStock(): boolean` - Draw 1/3 cards based on mode
- `moveCards(from, to, count): boolean` - Execute valid move
- `resetStock(): void` - Flip waste back to stock when empty
- `canAutoComplete(): boolean` - Check if all tableau cards are face-up
- `serialize(): string` - JSON serialization for localStorage
- `deserialize(json: string): GameState` - Restore from JSON

### 4. Game Rules (`src/game/GameRules.ts`)

Validates all moves according to Klondike rules.

**Validation Methods:**
- `canMoveToTableau(card: Card, pile: Card[]): boolean`
  - Empty pile: Only King allowed
  - Non-empty: Descending rank + alternating color

- `canMoveToFoundation(card: Card, pile: Card[]): boolean`
  - Empty pile: Only Ace allowed
  - Non-empty: Same suit + rank is exactly +1

- `findAutoMoves(state: GameState): Move[]`
  - Find all safe auto-completable moves
  - Used for "Auto Complete" feature

### 5. History (`src/game/History.ts`)

Undo/redo implementation with full state snapshots.

**Implementation:**
```typescript
class History {
  private past: Move[] = [];
  private future: Move[] = [];

  push(move: Move): void {
    this.past.push(move);
    this.future = []; // Clear redo stack
  }

  undo(): Move | null {
    const move = this.past.pop();
    if (move) this.future.push(move);
    return move;
  }

  redo(): Move | null {
    const move = this.future.pop();
    if (move) this.past.push(move);
    return move;
  }
}
```

## UI Layer

### 6. Card Renderer (`src/ui/CardRenderer.ts`)

Generates HTML elements for cards.

**Card HTML Structure:**
```html
<div class="card card-red" data-card-id="H7">
  <div class="card-corner-top">
    <span class="card-rank">7</span>
    <span class="card-suit">♥</span>
  </div>
  <div class="card-suit-center">♥</div>
  <div class="card-corner-bottom">
    <span class="card-rank">7</span>
    <span class="card-suit">♥</span>
  </div>
</div>
```

**Responsive Sizing:**
- Desktop: `--card-width: 80px; --card-height: 112px;`
- Tablet: `--card-width: 60px; --card-height: 84px;`
- Mobile: `--card-width: 50px; --card-height: 70px;`

### 7. Game View (`src/ui/GameView.ts`)

Renders the complete game layout.

**Layout Structure:**
```
┌──────────────────────────────────────────┐
│ [Stock] [Waste]    [F♠][F♥][F♦][F♣]     │
├──────────────────────────────────────────┤
│ [T1]  [T2]  [T3]  [T4]  [T5]  [T6]  [T7] │
│  |     |     |     |     |     |     |   │
│  |     |     |     |     |     |     |   │
│  |     |     |     |     |     |     |   │
└──────────────────────────────────────────┘
```

**Rendering Method:**
```typescript
renderGameState(state: GameState): void {
  this.renderStock(state.stock);
  this.renderWaste(state.waste);
  this.renderFoundations(state.foundations);
  this.renderTableau(state.tableau);
}
```

### 8. Drag & Drop Handler (`src/ui/DragDropHandler.ts`)

**Critical for mobile UX** - Handles both touch and mouse events.

#### Touch Event Flow

```
touchstart → identify draggable card
           → prevent scroll/zoom
           → haptic feedback (10ms)
           → highlight card

touchmove  → update card position (transform)
           → identify drop target under finger
           → highlight valid/invalid target

touchend   → check if over valid target
           → execute move or return to origin
           → haptic feedback on success (20ms)
           → clear highlights
```

#### Implementation Details

**1. Touch Target Optimization**
```css
.card {
  min-width: 50px;
  min-height: 70px;
  touch-action: none; /* Disable native gestures */
}

.tableau-pile .card {
  /* Wider spacing on mobile for easier selection */
  top: calc(var(--card-index) * 18px);
}
```

**2. Drag Position Tracking**
```typescript
private onTouchMove(e: TouchEvent): void {
  e.preventDefault(); // Stop page scroll
  const touch = e.touches[0];

  // Use transform for 60fps (GPU accelerated)
  this.dragElement.style.transform =
    `translate(${touch.clientX - offsetX}px, ${touch.clientY - offsetY}px)`;

  // Highlight drop target
  const target = document.elementFromPoint(touch.clientX, touch.clientY);
  this.updateDropTargetHighlight(target);
}
```

**3. Visual Feedback**
```css
.card-dragging {
  opacity: 0.7;
  transform: scale(1.05);
  z-index: 1000;
  box-shadow: 0 8px 16px rgba(0,0,0,0.4);
  transition: none; /* Disable for smooth drag */
}

.drop-target-valid {
  box-shadow: 0 0 0 3px #4CAF50;
  animation: pulse 1s infinite;
}

.drop-target-invalid {
  box-shadow: 0 0 0 3px #f44336;
}
```

**4. Haptic Feedback**
```typescript
private vibrate(duration: number): void {
  if ('vibrate' in navigator) {
    navigator.vibrate(duration);
  }
}

private onDragStart(): void {
  this.vibrate(10); // Short pulse
  // ...
}

private onSuccessfulDrop(): void {
  this.vibrate(20); // Slightly longer pulse
  // ...
}
```

### 9. UI Controller (`src/ui/UIController.ts`)

Coordinates all UI components and bridges to game logic.

**Responsibilities:**
- Initialize game on load
- Handle button clicks (New Game, Undo, Redo, Draw Mode)
- Delegate drag/drop to DragDropHandler
- Update UI after state changes
- Persist state to localStorage
- Detect win condition

**Event Flow:**
```
User Action → UIController → GameState → GameRules
                ↓
          GameView.render() ← CardRenderer
```

## CSS Architecture

### 1. Base Styles (`styles/main.css`)

```css
:root {
  --card-width: 80px;
  --card-height: 112px;
  --pile-spacing: 20px;
  --green-felt: #0b6e4f;
}

body {
  background: var(--green-felt);
  font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', sans-serif;
}
```

### 2. Card Styles (`styles/cards.css`)

```css
.card {
  width: var(--card-width);
  height: var(--card-height);
  background: white;
  border: 1px solid #333;
  border-radius: 8px;
  position: relative;
  box-shadow: 0 2px 4px rgba(0,0,0,0.2);
}

.card-back {
  background:
    linear-gradient(45deg, #1e3a8a 25%, transparent 25%),
    linear-gradient(-45deg, #1e3a8a 25%, transparent 25%),
    linear-gradient(45deg, transparent 75%, #1e3a8a 75%),
    linear-gradient(-45deg, transparent 75%, #1e3a8a 75%);
  background-size: 20px 20px;
  background-position: 0 0, 0 10px, 10px -10px, -10px 0px;
}

.card-red { color: #dc2626; }
.card-black { color: #000; }
```

### 3. Mobile Optimizations (`styles/mobile.css`)

**Key Techniques:**
- CSS transforms for GPU acceleration
- `touch-action: none` to prevent scroll conflicts
- Larger touch targets on small screens
- Pulsing animations for drop targets

```css
@media (max-width: 768px) {
  :root {
    --card-width: 60px;
    --card-height: 84px;
  }
}

@media (max-width: 480px) {
  :root {
    --card-width: 50px;
    --card-height: 70px;
  }

  .tableau-pile .card {
    top: calc(var(--card-index) * 18px); /* Wider spacing */
  }
}

/* GPU acceleration */
.card {
  will-change: transform;
  transform: translateZ(0);
}
```

## Performance Optimizations

### 1. GPU Acceleration
- Use `transform` instead of `top/left` for positioning
- Apply `will-change: transform` to dragged elements
- Use `translateZ(0)` to force GPU layer

### 2. Event Handling
- Passive event listeners where possible
- Debounce resize events
- RequestAnimationFrame for drag updates

### 3. Bundle Size
- No external UI frameworks
- Tree-shaking via Vite
- CSS minification in production

## Deployment (GitHub Pages)

### GitHub Actions Workflow (`.github/workflows/deploy.yml`)

```yaml
name: Deploy to GitHub Pages

on:
  push:
    branches: [ main ]

jobs:
  build-and-deploy:
    runs-on: ubuntu-latest

    steps:
      - uses: actions/checkout@v3

      - name: Setup Node.js
        uses: actions/setup-node@v3
        with:
          node-version: '18'

      - name: Install dependencies
        run: npm ci

      - name: Build
        run: npm run build

      - name: Deploy to GitHub Pages
        uses: peaceiris/actions-gh-pages@v3
        with:
          github_token: ${{ secrets.GITHUB_TOKEN }}
          publish_dir: ./dist
```

## Testing Checklist

### Functional Tests
- [ ] New game deals correctly (7 tableau piles, 24 stock)
- [ ] Draw 1/3 mode switches work
- [ ] Tableau → Tableau (descending, alternating colors)
- [ ] Tableau → Foundation (ascending, same suit, starts with Ace)
- [ ] Waste → Tableau/Foundation
- [ ] Empty tableau only accepts King
- [ ] Auto-flip when card uncovered
- [ ] Stock resets when empty
- [ ] Win detection (all foundations complete)
- [ ] Undo/Redo works correctly

### Mobile Tests
- [ ] Touch drag is smooth (60fps)
- [ ] No conflict with scroll
- [ ] Drop target highlights correctly
- [ ] Haptic feedback works (iOS/Android)
- [ ] Portrait and landscape modes
- [ ] iPhone Safari
- [ ] Android Chrome
- [ ] iPad Safari

### Desktop Tests
- [ ] Mouse drag works
- [ ] Click on stock draws cards
- [ ] All keyboard shortcuts work
- [ ] Chrome, Firefox, Safari, Edge

## Future Enhancements

1. **Statistics**
   - Win/loss ratio
   - Average time per game
   - Best time per draw mode

2. **Themes**
   - Dark mode
   - Custom card backs
   - Alternative color schemes

3. **Advanced Features**
   - Hint system
   - Auto-solve algorithm
   - Daily challenges

4. **PWA**
   - Offline support
   - Install to home screen
   - Background sync for statistics

## Development Notes

### Card ID Format
Cards use a simple ID format: `{suit}{rank}` (e.g., "H7" = Seven of Hearts, "SA" = Ace of Spades)

### State Persistence
Game state is saved to `localStorage` on every move:
```typescript
localStorage.setItem('solitaire-game', gameState.serialize());
```

### Animation Timing
- Drag feedback: Instant (0ms)
- Card flip: 200ms
- Card movement: 300ms ease-out
- Drop target pulse: 1000ms

### Debug Mode
Set `DEBUG=true` in localStorage to enable:
- Move validation logging
- Performance metrics
- State inspection tools

## Credits

Built with Claude Code by Anthropic.
Implements classic Klondike Solitaire rules.
