'use client';

import { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { BrainCircuit } from 'lucide-react';

const questions = [
  {
    question: "Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3]
  },
  {
    question: "Over the last 2 weeks, how often have you been bothered by little interest or pleasure in doing things?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3]
  },
  {
    question: "Over the last 2 weeks, how often have you been bothered by trouble falling or staying asleep, or sleeping too much?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3]
  },
  {
    question: "Over the last 2 weeks, how often have you been bothered by feeling tired or having little energy?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3]
  },
  {
    question: "Over the last 2 weeks, how often have you been bothered by feeling bad about yourself — or that you are a failure or have let yourself or your family down?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3]
  }
];

export default function QuizPage() {
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>(new Array(questions.length).fill(null));
  const [showResult, setShowResult] = useState(false);

  const handleNext = () => {
    if (currentQuestion < questions.length - 1) {
      setCurrentQuestion(currentQuestion + 1);
    } else {
      setShowResult(true);
    }
  };

  const handleAnswerChange = (value: string) => {
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = parseInt(value, 10);
    setAnswers(newAnswers);
  };
  
  const getResult = () => {
    const totalScore = answers.reduce((sum, answerIndex, questionIndex) => {
        if (answerIndex !== null) {
            return sum + questions[questionIndex].score[answerIndex];
        }
        return sum;
    }, 0);

    if (totalScore <= 4) {
      return { level: "Minimal", message: "Your responses suggest minimal signs of depression. It's great that you're in a good space. Keep up with your healthy habits!" };
    } else if (totalScore <= 9) {
      return { level: "Mild", message: "Your responses suggest you might be experiencing mild signs of depression. It could be helpful to engage in self-care activities and monitor how you're feeling." };
    } else if (totalScore <= 14) {
      return { level: "Moderate", message: "Your responses suggest you might be experiencing moderate signs of depression. Consider talking to a friend, family member, or a professional about how you're feeling. We have resources available." };
    } else {
      return { level: "Moderately Severe/Severe", message: "Your responses suggest you might be experiencing significant signs of depression. It is highly recommended that you speak with a mental health professional. Please consider booking an appointment." };
    }
  };
  
  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers(new Array(questions.length).fill(null));
    setShowResult(false);
  }

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-2">
                <BrainCircuit className="h-10 w-10 text-primary"/>
            </div>
            <CardTitle className="text-2xl font-bold font-headline">Wellness Check-in</CardTitle>
            <CardDescription>Based on the PHQ-9, a tool to screen for depression. This is not a diagnosis.</CardDescription>
          </CardHeader>
          <CardContent>
            {!showResult ? (
              <div className="space-y-6">
                <p className="font-semibold text-lg">{currentQuestion + 1}. {questions[currentQuestion].question}</p>
                <RadioGroup onValueChange={handleAnswerChange} value={answers[currentQuestion]?.toString()}>
                  {questions[currentQuestion].options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-muted/50 rounded-md">
                      <RadioGroupItem value={index.toString()} id={`q${currentQuestion}-o${index}`} />
                      <Label htmlFor={`q${currentQuestion}-o${index}`} className="flex-1 cursor-pointer">{option}</Label>
                    </div>
                  ))}
                </RadioGroup>
                <div className="flex justify-end">
                  <Button onClick={handleNext} disabled={answers[currentQuestion] === null}>
                    {currentQuestion < questions.length - 1 ? 'Next' : 'See Results'}
                  </Button>
                </div>
                <div className="text-center text-sm text-muted-foreground">Question {currentQuestion + 1} of {questions.length}</div>
              </div>
            ) : (
              <div className="text-center space-y-4">
                <h3 className="text-xl font-bold">Your Result</h3>
                <p className="text-2xl font-semibold text-primary">{getResult().level}</p>
                <p className="text-muted-foreground">{getResult().message}</p>
                <Button onClick={resetQuiz} className="mt-4">
                  Take Quiz Again
                </Button>
              </div>
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
