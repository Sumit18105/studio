'use client';

import { useState } from 'react';
import AppLayout from '@/components/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { BrainCircuit, Activity, Annoyed } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';

const questions = [
  {
    question: "Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
    category: 'depression'
  },
  {
    question: "Over the last 2 weeks, how often have you been bothered by little interest or pleasure in doing things?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
    category: 'depression'
  },
  {
    question: "Over the last 2 weeks, how often have you been bothered by feeling nervous, anxious, or on edge?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
    category: 'anxiety'
  },
  {
    question: "Over the last 2 weeks, how often have you been bothered by not being able to stop or control worrying?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
    category: 'anxiety'
  },
  {
    question: "Over the last 2 weeks, how often have you been bothered by trouble falling or staying asleep, or sleeping too much?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
    category: 'depression'
  },
  {
    question: "Over the last 2 weeks, how often have you been bothered by feeling tired or having little energy?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
    category: 'depression'
  },
  {
    question: "Over the last 2 weeks, how often have you been bothered by feeling as though something awful might happen?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
    category: 'anxiety'
  },
   {
    question: "Over the last 2 weeks, how often have you felt that you were unable to control the important things in your life?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
    category: 'stress'
  },
  {
    question: "Over the last 2 weeks, how often have you felt confident about your ability to handle your personal problems?",
    options: ["Nearly every day", "More than half the days", "Several days", "Not at all"],
    score: [0, 1, 2, 3],
    category: 'stress'
  },
  {
    question: "Over the last 2 weeks, how often have you felt that things were going your way?",
    options: ["Nearly every day", "More than half the days", "Several days", "Not at all"],
    score: [0, 1, 2, 3],
    category: 'stress'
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
    
    const maxScore = questions.length * 3;
    const percentage = (totalScore / maxScore) * 100;

    let level = "Low";
    let message = "Your responses suggest a low level of stress. It's great that you're in a good space. Keep up with your healthy habits!";
    let recommendations = [
        { title: "Mindful Games", href: "/games", icon: Activity },
        { title: "Binaural Beats", href: "/binaural-beats", icon: Activity }
    ];

    if (percentage > 33 && percentage <= 66) {
        level = "Moderate";
        message = "Your responses suggest a moderate level of stress. It could be helpful to engage in self-care activities and monitor how you're feeling. Consider trying some of our relaxation tools.";
        recommendations = [
            { title: "Guided Meditation", href: "/meditation", icon: Activity },
            { title: "Breathing Exercises", href: "/breathing-exercise", icon: Activity }
        ];
    } else if (percentage > 66) {
        level = "High";
        message = "Your responses suggest a high level of stress. It is highly recommended that you speak with a mental health professional. Please consider booking an appointment for support.";
        recommendations = [
            { title: "Book a Session", href: "/book-appointment", icon: Activity },
            { title: "AI Wellness Chat", href: "/chat", icon: Annoyed }
        ];
    }
    
    return {
        level,
        message,
        recommendations
    };
  };
  
  const resetQuiz = () => {
    setCurrentQuestion(0);
    setAnswers(new Array(questions.length).fill(null));
    setShowResult(false);
  }
  
  const progressValue = ((currentQuestion + 1) / questions.length) * 100;

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto">
        <Card className="shadow-lg">
          <CardHeader className="text-center">
            <div className="flex justify-center mb-2">
                <BrainCircuit className="h-10 w-10 text-primary"/>
            </div>
            <CardTitle className="text-2xl font-bold font-headline">Wellness Check-in</CardTitle>
            <CardDescription>This brief check-in helps you reflect on your well-being. This is not a diagnosis.</CardDescription>
          </CardHeader>
          <CardContent>
            {!showResult ? (
              <div className="space-y-6">
                <Progress value={progressValue} className="w-full" />
                <p className="font-semibold text-lg text-center">{currentQuestion + 1}. {questions[currentQuestion].question}</p>
                <RadioGroup onValueChange={handleAnswerChange} value={answers[currentQuestion]?.toString()}>
                  {questions[currentQuestion].options.map((option, index) => (
                    <div key={index} className="flex items-center space-x-2 p-3 bg-muted/50 rounded-md hover:bg-muted transition-colors">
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
              <div className="text-center space-y-6">
                <h3 className="text-xl font-bold">Your Wellness Report</h3>
                
                <div className="p-6 bg-muted/50 rounded-lg">
                    <p className="text-sm text-muted-foreground">Your Stress Level</p>
                    <p className="text-4xl font-bold text-primary">{getResult().level}</p>
                </div>

                <p className="text-muted-foreground">{getResult().message}</p>
                
                <div className="space-y-4 pt-4 border-t">
                    <h4 className="font-semibold">Recommended Resources</h4>
                    <div className="grid sm:grid-cols-2 gap-4">
                        {getResult().recommendations.map((rec) => (
                            <Button key={rec.href} asChild variant="outline">
                                <Link href={rec.href}>
                                    <rec.icon className="mr-2 h-4 w-4" />
                                    {rec.title}
                                </Link>
                            </Button>
                        ))}
                    </div>
                </div>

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
