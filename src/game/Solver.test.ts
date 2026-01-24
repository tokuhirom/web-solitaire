import { describe, it, expect } from 'vitest';
import { Solver } from './Solver.js';
import { Card } from './Card.js';
import { Suit, Rank } from '../types/index.js';

describe('Solver', () => {
  describe('isSolvable', () => {
    it('should return true for a trivially winnable game (all cards in foundations)', () => {
      const stock: Card[] = [];
      const waste: Card[] = [];
      const foundations: Card[][] = [
        // Complete foundation piles (Ace to King for each suit)
        [
          new Card(Suit.SPADES, Rank.ACE, true),
          new Card(Suit.SPADES, Rank.TWO, true),
          new Card(Suit.SPADES, Rank.THREE, true),
          new Card(Suit.SPADES, Rank.FOUR, true),
          new Card(Suit.SPADES, Rank.FIVE, true),
          new Card(Suit.SPADES, Rank.SIX, true),
          new Card(Suit.SPADES, Rank.SEVEN, true),
          new Card(Suit.SPADES, Rank.EIGHT, true),
          new Card(Suit.SPADES, Rank.NINE, true),
          new Card(Suit.SPADES, Rank.TEN, true),
          new Card(Suit.SPADES, Rank.JACK, true),
          new Card(Suit.SPADES, Rank.QUEEN, true),
          new Card(Suit.SPADES, Rank.KING, true)
        ],
        [
          new Card(Suit.HEARTS, Rank.ACE, true),
          new Card(Suit.HEARTS, Rank.TWO, true),
          new Card(Suit.HEARTS, Rank.THREE, true),
          new Card(Suit.HEARTS, Rank.FOUR, true),
          new Card(Suit.HEARTS, Rank.FIVE, true),
          new Card(Suit.HEARTS, Rank.SIX, true),
          new Card(Suit.HEARTS, Rank.SEVEN, true),
          new Card(Suit.HEARTS, Rank.EIGHT, true),
          new Card(Suit.HEARTS, Rank.NINE, true),
          new Card(Suit.HEARTS, Rank.TEN, true),
          new Card(Suit.HEARTS, Rank.JACK, true),
          new Card(Suit.HEARTS, Rank.QUEEN, true),
          new Card(Suit.HEARTS, Rank.KING, true)
        ],
        [
          new Card(Suit.DIAMONDS, Rank.ACE, true),
          new Card(Suit.DIAMONDS, Rank.TWO, true),
          new Card(Suit.DIAMONDS, Rank.THREE, true),
          new Card(Suit.DIAMONDS, Rank.FOUR, true),
          new Card(Suit.DIAMONDS, Rank.FIVE, true),
          new Card(Suit.DIAMONDS, Rank.SIX, true),
          new Card(Suit.DIAMONDS, Rank.SEVEN, true),
          new Card(Suit.DIAMONDS, Rank.EIGHT, true),
          new Card(Suit.DIAMONDS, Rank.NINE, true),
          new Card(Suit.DIAMONDS, Rank.TEN, true),
          new Card(Suit.DIAMONDS, Rank.JACK, true),
          new Card(Suit.DIAMONDS, Rank.QUEEN, true),
          new Card(Suit.DIAMONDS, Rank.KING, true)
        ],
        [
          new Card(Suit.CLUBS, Rank.ACE, true),
          new Card(Suit.CLUBS, Rank.TWO, true),
          new Card(Suit.CLUBS, Rank.THREE, true),
          new Card(Suit.CLUBS, Rank.FOUR, true),
          new Card(Suit.CLUBS, Rank.FIVE, true),
          new Card(Suit.CLUBS, Rank.SIX, true),
          new Card(Suit.CLUBS, Rank.SEVEN, true),
          new Card(Suit.CLUBS, Rank.EIGHT, true),
          new Card(Suit.CLUBS, Rank.NINE, true),
          new Card(Suit.CLUBS, Rank.TEN, true),
          new Card(Suit.CLUBS, Rank.JACK, true),
          new Card(Suit.CLUBS, Rank.QUEEN, true),
          new Card(Suit.CLUBS, Rank.KING, true)
        ]
      ];
      const tableau: Card[][] = [[], [], [], [], [], [], []];

      const result = Solver.isSolvable(stock, waste, foundations, tableau, 3);
      expect(result).toBe(true);
    });

    it('should return true for a simple solvable game', () => {
      const stock: Card[] = [];
      const waste: Card[] = [];
      const foundations: Card[][] = [[], [], [], []];

      // Simple tableau: All aces face-up, can move directly to foundations
      const tableau: Card[][] = [
        [new Card(Suit.SPADES, Rank.ACE, true)],
        [new Card(Suit.HEARTS, Rank.ACE, true)],
        [new Card(Suit.DIAMONDS, Rank.ACE, true)],
        [new Card(Suit.CLUBS, Rank.ACE, true)],
        [],
        [],
        []
      ];

      const result = Solver.isSolvable(stock, waste, foundations, tableau, 3);
      expect(result).toBe(true);
    });

    it('should return true for a game with cards in waste', () => {
      const stock: Card[] = [];
      const waste: Card[] = [
        new Card(Suit.SPADES, Rank.ACE, true)
      ];
      const foundations: Card[][] = [[], [], [], []];
      const tableau: Card[][] = [[], [], [], [], [], [], []];

      const result = Solver.isSolvable(stock, waste, foundations, tableau, 3);
      expect(result).toBe(true);
    });

    it('should return true for a tableau sequence that can be moved', () => {
      const stock: Card[] = [];
      const waste: Card[] = [];
      const foundations: Card[][] = [[], [], [], []];

      // Red 3 on Black 4 (valid tableau sequence) and an Ace
      const tableau: Card[][] = [
        [
          new Card(Suit.SPADES, Rank.FOUR, true),
          new Card(Suit.HEARTS, Rank.THREE, true)
        ],
        [new Card(Suit.DIAMONDS, Rank.ACE, true)],
        [],
        [],
        [],
        [],
        []
      ];

      const result = Solver.isSolvable(stock, waste, foundations, tableau, 3);
      expect(result).toBe(true);
    });

    it('should handle complex solvable games', () => {
      const stock: Card[] = [];
      const waste: Card[] = [];
      const foundations: Card[][] = [
        [new Card(Suit.SPADES, Rank.ACE, true)],
        [],
        [],
        []
      ];

      // Tableau with cards that can be built upon
      const tableau: Card[][] = [
        [new Card(Suit.SPADES, Rank.TWO, true)],
        [new Card(Suit.HEARTS, Rank.ACE, true)],
        [new Card(Suit.DIAMONDS, Rank.ACE, true)],
        [new Card(Suit.CLUBS, Rank.ACE, true)],
        [],
        [],
        []
      ];

      const result = Solver.isSolvable(stock, waste, foundations, tableau, 3);
      expect(result).toBe(true);
    });

    it('should respect search limits for very complex games', () => {
      // Create a complex game that would require many moves
      const stock: Card[] = [
        new Card(Suit.SPADES, Rank.KING, false),
        new Card(Suit.HEARTS, Rank.QUEEN, false),
        new Card(Suit.DIAMONDS, Rank.JACK, false),
        new Card(Suit.CLUBS, Rank.TEN, false),
        new Card(Suit.SPADES, Rank.NINE, false)
      ];
      const waste: Card[] = [];
      const foundations: Card[][] = [[], [], [], []];
      const tableau: Card[][] = [
        [new Card(Suit.HEARTS, Rank.ACE, false), new Card(Suit.SPADES, Rank.ACE, true)],
        [new Card(Suit.DIAMONDS, Rank.TWO, false), new Card(Suit.CLUBS, Rank.ACE, true)],
        [new Card(Suit.HEARTS, Rank.THREE, true)],
        [new Card(Suit.DIAMONDS, Rank.ACE, true)],
        [],
        [],
        []
      ];

      // Should complete without hanging (respects MAX_DEPTH and MAX_STATES)
      const result = Solver.isSolvable(stock, waste, foundations, tableau, 3);
      expect(typeof result).toBe('boolean');
    });

    it('should handle draw mode correctly', () => {
      const stock: Card[] = [
        new Card(Suit.SPADES, Rank.ACE, false)
      ];
      const waste: Card[] = [];
      const foundations: Card[][] = [[], [], [], []];
      const tableau: Card[][] = [[], [], [], [], [], [], []];

      // Test with draw-1 mode
      const result1 = Solver.isSolvable(stock, waste, foundations, tableau, 1);
      expect(result1).toBe(true);

      // Test with draw-3 mode
      const result3 = Solver.isSolvable(stock, waste, foundations, tableau, 3);
      expect(result3).toBe(true);
    });
  });
});
