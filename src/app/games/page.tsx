'use client';

import { useState, useEffect } from 'react';
import AppLayout from '@/components/AppLayout';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, Check, Star, X } from 'lucide-react';
import { cn } from '@/lib/utils';

const icons = ['🧠', '🧘', '☀️', '🌙', '❤️', '😊', '👍', '🎉'];
const cardValues = [...icons, ...icons];

type CardType = {
  value: string;
  isFlipped: boolean;
  isMatched: boolean;
};

const shuffleArray = (array: any[]) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};

export default function GamesPage() {
  const [cards, setCards] = useState<CardType[]>([]);
  const [flippedIndices, setFlippedIndices] = useState<number[]>([]);
  const [moves, setMoves] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  useEffect(() => {
    startNewGame();
  }, []);

  const startNewGame = () => {
    const shuffledCards = shuffleArray(cardValues)
      .map((value) => ({ value, isFlipped: false, isMatched: false }));
    setCards(shuffledCards);
    setFlippedIndices([]);
    setMoves(0);
    setGameOver(false);
  };

  useEffect(() => {
    if (cards.length > 0 && cards.every(c => c.isMatched)) {
        const timer = setTimeout(() => setGameOver(true), 500);
        return () => clearTimeout(timer);
    }
  }, [cards]);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      setMoves(moves + 1);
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
        const timer = setTimeout(() => {
          const newCards = [...cards];
          newCards[firstIndex].isFlipped = false;
          newCards[secondIndex].isFlipped = false;
          setCards(newCards);
          setFlippedIndices([]);
        }, 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [flippedIndices, cards, moves]);

  const handleCardClick = (index: number) => {
    if (gameOver || flippedIndices.length === 2 || cards[index].isFlipped || cards[index].isMatched) {
      return;
    }

    const newCards = [...cards];
    newCards[index].isFlipped = true;
    setCards(newCards);
    setFlippedIndices([...flippedIndices, index]);
  };

  // Add these styles to a global css file if you want to have flip animations
  // But for now, simple hide/show is fine.
  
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
                    <button
                        key={index}
                        onClick={() => handleCardClick(index)}
                        disabled={card.isFlipped || card.isMatched}
                        className={cn(
                            'aspect-square rounded-lg flex items-center justify-center text-4xl cursor-pointer transition-colors duration-300',
                            (card.isFlipped || card.isMatched) ? 'bg-primary/20 text-foreground' : 'bg-primary/80',
                            card.isMatched && 'bg-green-500/50 text-foreground cursor-default',
                            !card.isFlipped && !card.isMatched && 'hover:bg-primary'
                        )}
                    >
                        <div className={cn("transition-opacity duration-300", (card.isFlipped || card.isMatched) ? 'opacity-100' : 'opacity-0')}>
                            {card.value}
                        </div>
                    </button>
                ))}
                </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}