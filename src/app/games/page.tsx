'use client';

import { useState, useEffect } from 'react';
import AppLayout from '@/components/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, Check, Star, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const icons = ['🧠', '🧘', '☀️', '🌙', '❤️', '😊', '👍', '🎉'];
const cardValues = [...icons, ...icons];

type Card = {
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
};

export default function GamesPage() {
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    const shuffledCards = cardValues
      .sort(() => Math.random() - 0.5)
      .map((value) => ({ value, isFlipped: false, isMatched: false }));
    setCards(shuffledCards);
    setFlippedIndices([]);
    setMoves(0);
    setGameOver(false);
  };

  useEffect(() => {
    if (flippedIndices.length === 2) {
      const [firstIndex, secondIndex] = flippedIndices;
      const firstCard = cards[firstIndex];
      const secondCard = cards[secondIndex];

      if (firstCard.value === secondCard.value) {
        // Match
        const newCards = [...cards];
        newCards[firstIndex].isMatched = true;
        newCards[secondIndex].isMatched = true;
        setCards(newCards);
        setFlippedIndices([]);
      } else {
        // No match
        setTimeout(() => {
          const newCards = [...cards];
          newCards[firstIndex].isFlipped = false;
          newCards[secondIndex].isFlipped = false;
          setCards(newCards);
          setFlippedIndices([]);
        }, 1000);
      }
      setMoves(moves + 1);
    }
     if (cards.length > 0 && cards.every(c => c.isMatched)) {
      setGameOver(true);
    }
  }, [flippedIndices, cards, moves]);

  const handleCardClick = (index: number) => {
    if (flippedIndices.length === 2 || cards[index].isFlipped) {
      return;
    }

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);
    setFlippedIndices([...flippedIndices, index]);
  };

  return (
    <AppLayout>
      <div className="max-w-4xl mx-auto text-center">
        <h1 className="text-3xl font-bold font-headline mb-4">Mindful Memory Game</h1>
        <p className="text-muted-foreground mb-6">Match the pairs to clear the board. A fun way to sharpen your mind!</p>

        <Card>
          <CardHeader>
            <div className="flex justify-between items-center">
                <CardTitle>Moves: {moves}</CardTitle>
                <Button onClick={startNewGame}>New Game</Button>
            </div>
          </CardHeader>
          <CardContent>
            {gameOver ? (
                <div className="flex flex-col items-center justify-center p-8 bg-green-100 dark:bg-green-900/50 rounded-lg">
                    <Star className="w-16 h-16 text-yellow-500 mb-4" />
                    <h2 className="text-2xl font-bold mb-2">You Won!</h2>
                    <p className="text-lg">You completed the game in {moves} moves.</p>
                     <Button onClick={startNewGame} className="mt-4">Play Again</Button>
                </div>
            ) : (
                <div className="grid grid-cols-4 gap-4">
                {cards.map((card, index) => (
                    <div
                    key={index}
                    onClick={() => handleCardClick(index)}
                    className={cn(
                        'aspect-square rounded-lg flex items-center justify-center text-4xl cursor-pointer transition-transform duration-300',
                        'transform-style-3d',
                        card.isFlipped ? 'bg-primary/20 text-foreground rotate-y-180' : 'bg-primary/80',
                        card.isMatched && 'bg-green-500/50 text-foreground'
                    )}
                    >
                        <div className={cn("transition-opacity duration-300", card.isFlipped ? 'opacity-100' : 'opacity-0')}>
                            {card.value}
                        </div>
                    </div>
                ))}
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
