'use client';

import { useState, useEffect, useCallback, useMemo } from 'react';
import AppLayout from '@/components/AppLayout';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import { Label } from '@/components/ui/label';
import { BrainCircuit, Activity, Annoyed, LineChart } from 'lucide-react';
import { Progress } from '@/components/ui/progress';
import Link from 'next/link';
import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  ChartConfig,
} from "@/components/ui/chart"
import { Line, LineChart as RechartsLineChart, XAxis, YAxis, CartesianGrid, Tooltip as RechartsTooltip } from "recharts"

type QuizResult = {
  date: number;
  score: number;
  level: string;
};

const questions = [
  {
    id: 'q1',
    question: "Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
    category: 'depression'
  },
  {
    id: 'q2',
    question: "Over the last 2 weeks, how often have you been bothered by little interest or pleasure in doing things?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
    category: 'depression'
  },
  {
    id: 'q3',
    question: "Over the last 2 weeks, how often have you been bothered by feeling nervous, anxious, or on edge?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
    category: 'anxiety'
  },
  {
    id: 'q4',
    question: "Over the last 2 weeks, how often have you been bothered by not being able to stop or control worrying?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
    category: 'anxiety'
  },
  {
    id: 'q5',
    question: "Over the last 2 weeks, how often have you been bothered by trouble falling or staying asleep, or sleeping too much?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
    category: 'depression'
  },
  {
    id: 'q6',
    question: "Over the last 2 weeks, how often have you been bothered by feeling tired or having little energy?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
    category: 'depression'
  },
  {
    id: 'q7',
    question: "Over the last 2 weeks, how often have you been bothered by feeling as though something awful might happen?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
    category: 'anxiety'
  },
   {
    id: 'q8',
    question: "Over the last 2 weeks, how often have you felt that you were unable to control the important things in your life?",
    options: ["Not at all", "Several days", "More than half the days", "Nearly every day"],
    score: [0, 1, 2, 3],
    category: 'stress'
  },
  {
    id: 'q9',
    question: "Over the last 2 weeks, how often have you felt confident about your ability to handle your personal problems?",
    options: ["Nearly every day", "More than half the days", "Several days", "Not at all"],
    score: [0, 1, 2, 3],
    category: 'stress'
  },
  {
    id: 'q10',
    question: "Over the last 2 weeks, how often have you felt that things were going your way?",
    options: ["Nearly every day", "More than half the days", "Several days", "Not at all"],
    score: [0, 1, 2, 3],
    category: 'stress'
  }
];

const shuffleArray = (array: any[]) => {
  const newArray = [...array];
  for (let i = newArray.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [newArray[i], newArray[j]] = [newArray[j], newArray[i]];
  }
  return newArray;
};


const chartConfig = {
  stressScore: {
    label: "Stress Score",
    color: "hsl(var(--chart-1))",
  },
} satisfies ChartConfig

export default function QuizPage() {
  const [shuffledQuestions, setShuffledQuestions] = useState<typeof questions>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [quizHistory, setQuizHistory] = useState<QuizResult[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const [lastResult, setLastResult] = useState<ReturnType<typeof getResult> | null>(null);

  const startQuiz = useCallback(() => {
    const newShuffledQuestions = shuffleArray(questions);
    setShuffledQuestions(newShuffledQuestions);
    setAnswers(new Array(newShuffledQuestions.length).fill(null));
    setCurrentQuestion(0);
    setShowResult(false);
    setLastResult(null);
  }, []);

  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== 'undefined') {
      const storedHistory = localStorage.getItem('quizHistory');
      if (storedHistory) {
        setQuizHistory(JSON.parse(storedHistory));
      }
    }
    startQuiz();
  }, [startQuiz]);

  const handleAnswerChange = (value: string) => {
    const answerIndex = parseInt(value, 10);
    const newAnswers = [...answers];
    newAnswers[currentQuestion] = answerIndex;
    setAnswers(newAnswers);

    const timer = setTimeout(() => {
      if (currentQuestion < shuffledQuestions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        calculateAndSaveResult(newAnswers);
        setShowResult(true);
      }
    }, 300); // Small delay for user to see their selection

    return () => clearTimeout(timer);
  };

  const calculateAndSaveResult = (finalAnswers: (number | null)[]) => {
     const result = getResult(finalAnswers, shuffledQuestions);
     setLastResult(result);
     const newResult: QuizResult = {
        date: new Date().getTime(),
        score: result.score,
        level: result.level,
     };
     
     const updatedHistory = [...quizHistory, newResult];
     setQuizHistory(updatedHistory);
     if (typeof window !== 'undefined') {
        localStorage.setItem('quizHistory', JSON.stringify(updatedHistory));
     }
  }
  
  const getResult = (finalAnswers: (number | null)[], questionsForCalc: typeof questions) => {
    const totalScore = finalAnswers.reduce((sum, answerIndex, questionIndex) => {
        if (answerIndex !== null && questionsForCalc[questionIndex]) {
            return sum + questionsForCalc[questionIndex].score[answerIndex];
        }
        return sum;
    }, 0);
    
    const maxScore = questionsForCalc.length * 3;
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
        score: totalScore,
        level,
        message,
        recommendations
    };
  };
  
  const progressValue = showResult ? 100 : ((currentQuestion) / shuffledQuestions.length) * 100;
  
  if (!isMounted || shuffledQuestions.length === 0) {
    return <AppLayout><div>Loading...</div></AppLayout>;
  }
  
  const formattedHistory = quizHistory.map(item => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    stressScore: item.score
  }));
  
  const activeQuestion = shuffledQuestions[currentQuestion];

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
                <p className="font-semibold text-lg text-center">{currentQuestion + 1}. {activeQuestion.question}</p>
                <RadioGroup 
                    key={currentQuestion} 
                    onValueChange={handleAnswerChange} 
                >
                  {activeQuestion.options.map((option, index) => (
                    <div key={`${activeQuestion.id}-${index}`} className="flex items-center space-x-2 p-3 bg-muted/50 rounded-md hover:bg-muted transition-colors">
                      <RadioGroupItem value={index.toString()} id={`q${currentQuestion}-o${index}`} />
                      <Label htmlFor={`q${currentQuestion}-o${index}`} className="flex-1 cursor-pointer">{option}</Label>
                    </div>
                  ))}
                </RadioGroup>
                <div className="text-center text-sm text-muted-foreground">Question {currentQuestion + 1} of {shuffledQuestions.length}</div>
              </div>
            ) : (
              lastResult && (
                <div className="text-center space-y-6">
                  <h3 className="text-xl font-bold">Your Wellness Report</h3>
                  
                  <div className="p-6 bg-muted/50 rounded-lg">
                      <p className="text-sm text-muted-foreground">Your Stress Level</p>
                      <p className="text-4xl font-bold text-primary">{lastResult.level}</p>
                  </div>

                  <p className="text-muted-foreground">{lastResult.message}</p>
                  
                  {formattedHistory.length > 1 && (
                      <Card>
                          <CardHeader>
                              <CardTitle className="flex items-center gap-2 text-lg justify-center">
                                  <LineChart className="h-5 w-5"/>
                                  Your Progress
                              </CardTitle>
                              <CardDescription>Here is your stress score history.</CardDescription>
                          </CardHeader>
                          <CardContent>
                              <ChartContainer config={chartConfig} className="h-[200px] w-full">
                                  <RechartsLineChart data={formattedHistory} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                                      <CartesianGrid strokeDasharray="3 3" />
                                      <XAxis dataKey="date" />
                                      <YAxis />
                                      <RechartsTooltip content={<ChartTooltipContent />} />
                                      <Line type="monotone" dataKey="stressScore" stroke="var(--color-stressScore)" strokeWidth={2} />
                                  </RechartsLineChart>
                              </ChartContainer>
                          </CardContent>
                      </Card>
                  )}
                  
                  <div className="space-y-4 pt-4 border-t">
                      <h4 className="font-semibold">Recommended Resources</h4>
                      <div className="grid sm:grid-cols-2 gap-4">
                          {lastResult.recommendations.map((rec) => (
                              <Button key={rec.href} asChild variant="outline">
                                  <Link href={rec.href}>
                                      <rec.icon className="mr-2 h-4 w-4" />
                                      {rec.title}
                                  </Link>
                              </Button>
                          ))}
                      </div>
                  </div>

                  <Button onClick={startQuiz} className="mt-4">
                    Take Quiz Again
                  </Button>
                </div>
              )
            )}
          </CardContent>
        </Card>
      </div>
    </AppLayout>
  );
}
