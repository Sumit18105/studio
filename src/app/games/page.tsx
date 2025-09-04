'use client';

import { useState, useEffect, useCallback } from 'react';
import AppLayout from '@/components/AppLayout';
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Brain, Star, Wind } from 'lucide-react';
import { cn } from '@/lib/utils';
import Link from 'next/link';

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

  const startNewGame = useCallback(() => {
    const shuffledCards = shuffleArray(cardValues)
      .map((value) => ({ value, isFlipped: false, isMatched: false }));
    setCards(shuffledCards);
    setFlippedIndices([]);
    setMoves(0);
    setGameOver(false);
  }, []);

  useEffect(() => {
    startNewGame();
  }, [startNewGame]);

  useEffect(() => {
    if (cards.length > 0 && cards.every(c => c.isMatched)) {
        const timer = setTimeout(() => setGameOver(true), 500);
        return () => clearTimeout(timer);
    }
  }, [cards]);

  useEffect(() => {
    if (flippedIndices.length === 2) {
      setMoves(prevMoves => prevMoves + 1);
      const [firstIndex, secondIndex] = flippedIndices;
      
      if (cards[firstIndex].value === cards[secondIndex].value) {
        // Match
        setCards(prevCards => {
            const newCards = [...prevCards];
            newCards[firstIndex].isMatched = true;
            newCards[secondIndex].isMatched = true;
            return newCards;
        });
        setFlippedIndices([]);
      } else {
        // No match
        const timer = setTimeout(() => {
          setCards(prevCards => {
              const newCards = [...prevCards];
              newCards[firstIndex].isFlipped = false;
              newCards[secondIndex].isFlipped = false;
              return newCards;
          });
          setFlippedIndices([]);
        }, 1000);
        return () => clearTimeout(timer);
      }
    }
  }, [flippedIndices, cards]);

  const handleCardClick = (index: number) => {
    if (gameOver || flippedIndices.length === 2 || cards[index].isFlipped || cards[index].isMatched) {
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
        <h1 className="text-3xl font-bold font-headline mb-4">Mindful Games</h1>
        <p className="text-muted-foreground mb-6">Engage in activities designed to relax your mind and sharpen your focus.</p>

        <div className="grid md:grid-cols-2 gap-8">
            <Card>
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 justify-center">
                        <Brain className="h-6 w-6 text-primary"/>
                        Mindful Memory
                    </CardTitle>
                    <CardDescription>Match the pairs to clear the board. A fun way to sharpen your mind!</CardDescription>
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
                        <div>
                            <div className="grid grid-cols-4 gap-2 sm:gap-4">
                            {cards.map((card, index) => (
                                <button
                                    key={index}
                                    onClick={() => handleCardClick(index)}
                                    disabled={card.isFlipped || card.isMatched}
                                    className={cn(
                                        'aspect-square rounded-lg flex items-center justify-center text-3xl sm:text-4xl cursor-pointer transition-colors duration-300',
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
                            <div className="flex justify-between items-center mt-4">
                                <p className="font-semibold">Moves: {moves}</p>
                                <Button onClick={startNewGame} variant="outline">New Game</Button>
                            </div>
                        </div>
                    )}
                </CardContent>
            </Card>
            <Card className="flex flex-col">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 justify-center">
                        <Wind className="h-6 w-6 text-primary"/>
                        Breathing Exercise
                    </CardTitle>
                    <CardDescription>Follow the guide to calm your mind with a simple breathing exercise.</CardDescription>
                </CardHeader>
                <CardContent className="flex-grow flex flex-col items-center justify-center">
                    <div className="flex items-center justify-center py-8">
                         <div className="relative w-40 h-40 sm:w-48 sm:h-48">
                            <div className="absolute inset-0 bg-primary/20 rounded-full animate-pulse [animation-duration:4s]"></div>
                            <div className="absolute inset-4 bg-primary/40 rounded-full animate-pulse [animation-duration:4s] [animation-delay:1s]"></div>
                             <Wind className="absolute inset-0 m-auto h-12 w-12 sm:h-16 sm:w-16 text-primary-foreground"/>
                        </div>
                    </div>
                     <Button asChild className="w-full mt-4">
                        <Link href="/breathing-exercise">Start Exercise</Link>
                    </Button>
                </CardContent>
            </Card>
        </div>
      </div>
    </AppLayout>
  );
}
