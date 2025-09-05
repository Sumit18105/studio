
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

const allQuestions = [
  // Depression
  { id: 'd1', question: "Over the last 2 weeks, how often have you been bothered by feeling down, depressed, or hopeless?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd2', question: "Over the last 2 weeks, how often have you been bothered by little interest or pleasure in doing things?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd3', question: "Over the last 2 weeks, how often have you been bothered by trouble falling or staying asleep, or sleeping too much?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd4', question: "Over the last 2 weeks, how often have you been bothered by feeling tired or having little energy?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd5', question: "Over the last 2 weeks, how often have you been bothered by poor appetite or overeating?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd6', question: "Over the last 2 weeks, how often have you been bothered by feeling bad about yourself — or that you are a failure or have let yourself or your family down?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd7', question: "Over the last 2 weeks, how often have you been bothered by trouble concentrating on things, such as reading the newspaper or watching television?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd8', question: "Over the last 2 weeks, how often have you been bothered by moving or speaking so slowly that other people could have noticed? Or the opposite — being so fidgety or restless that you have been moving around a lot more than usual?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd9', question: "Over the last 2 weeks, how often have you been bothered by thoughts that you would be better off dead, or of hurting yourself in some way?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd10', question: "How often have you felt a sense of emptiness in the last two weeks?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd11', question: "Have you experienced crying spells or felt like crying but couldn't?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd12', question: "How often have you felt isolated from others?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd13', question: "How much have you been blaming yourself for things?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd14', question: "Have you lost interest in your appearance?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd15', question: "How often have you felt that everything is an effort?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd16', question: "How would you rate your ability to make decisions recently?", options: ["Very good", "Good", "Fair", "Poor"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd17', question: "Have you been avoiding social gatherings?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd18', question: "How often have you felt restless and agitated?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd19', question: "Have you noticed any changes in your speech, like talking slower or faster than usual?", options: ["Not at all", "A little", "Quite a bit", "A lot"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd20', question: "How often have you felt that life is not worth living?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd21', question: "How often have you felt emotionally numb?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd22', question: "Have you been finding it hard to enjoy your favorite activities?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd23', question: "How often have you felt irritable or easily annoyed?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd24', question: "Have you experienced significant weight loss or gain without trying?", options: ["No", "A little", "A moderate amount", "A lot"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd25', question: "How often have you felt guilty for no specific reason?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd26', question: "Have you been feeling pessimistic about the future?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd27', question: "How would you describe your self-esteem lately?", options: ["High", "Medium", "Low", "Very low"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd28', question: "Have you felt physically drained, even without exertion?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd29', question: "How often have you felt disconnected from your own thoughts or feelings?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd30', question: "Have you been neglecting personal responsibilities (work, school, family)?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd31', question: "How often have you felt that you have no one to talk to?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd32', question: "Have you experienced unexplained aches and pains?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd33', question: "How much difficulty have you had in starting tasks?", options: ["None at all", "Some difficulty", "A lot of difficulty", "Extreme difficulty"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd34', question: "How often have you felt that people would be better off without you?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd35', question: "Have you been more sensitive to rejection or criticism?", options: ["Not at all", "A little", "Quite a bit", "A lot"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd36', question: "How often do you feel you are a burden to others?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd37', question: "How would you rate the quality of your sleep?", options: ["Very good", "Good", "Fair", "Poor"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd38', question: "Have you been feeling more forgetful than usual?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd39', question: "How often have you felt emotionally exhausted?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd40', question: "Have you felt a loss of your sense of humor?", options: ["Not at all", "A little", "Quite a bit", "A lot"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd41', question: "How often do you feel that your future is bleak?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd42', question: "Have you found yourself withdrawing from close friends and family?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd43', question: "How much are you enjoying things you used to enjoy?", options: ["As much as ever", "Less than usual", "Much less than usual", "Not at all"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd44', question: "How often have you felt tearful?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd45', question: "Have you felt that you're worthless?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd46', question: "How often have you had a headache or stomach problems?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd47', question: "Have you had difficulty finishing tasks at work or home?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd48', question: "How often have you felt that you have nothing to look forward to?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd49', question: "Have you been feeling jumpy or on edge?", options: ["Not at all", "A little", "Quite a bit", "A lot"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd50', question: "How often have you felt that you are a disappointment to yourself?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd51', question: "Have you been having thoughts of ending your life?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd52', question: "How would you rate your motivation levels?", options: ["High", "Medium", "Low", "Very low"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd53', question: "Have you been feeling unusually confused or indecisive?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd54', question: "How often do you feel overwhelmed by your responsibilities?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd55', question: "Have you been experiencing a reduced sex drive?", options: ["Not at all", "A little", "Quite a bit", "A lot"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd56', question: "How often do you feel that you can't cope with things?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd57', question: "Have you been feeling particularly sensitive to noise or light?", options: ["Not at all", "A little", "Quite a bit", "A lot"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd58', question: "How often do you feel that you have let people down?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd59', question: "Have you felt that life is a constant struggle?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'depression' },
  // Anxiety
  { id: 'a1', question: "Feeling nervous, anxious, or on edge", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a2', question: "Not being able to stop or control worrying", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a3', question: "Worrying too much about different things", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a4', question: "Trouble relaxing", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a5', question: "Being so restless that it is hard to sit still", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a6', question: "Becoming easily annoyed or irritable", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a7', question: "Feeling afraid, as if something awful might happen", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a8', question: "Have you been experiencing rapid heartbeat?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a9', question: "How often have you been trembling or shaking?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a10', question: "Have you had shortness of breath or a smothering sensation?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a11', question: "How often have you felt a sense of impending doom?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a12', question: "Have you been sweating excessively?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a13', question: "How often have you had a choking feeling?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a14', question: "Have you experienced chest pain or discomfort?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a15', question: "How often have you felt dizzy, lightheaded, or faint?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a16', question: "Have you felt chills or heat sensations?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a17', question: "How often have you experienced numbness or tingling sensations?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a18', question: "Have you felt detached from yourself or your surroundings?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a19', question: "How often have you had a fear of losing control or 'going crazy'?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a20', question: "Have you been avoiding situations that make you anxious?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
];

const shuffleArray = (array: any[]) => [...array].sort(() => Math.random() - 0.5);

const getScoreLevel = (score: number, maxScore: number) => {
  const percentage = (score / maxScore) * 100;
  if (percentage < 25) return "Minimal";
  if (percentage < 50) return "Mild";
  if (percentage < 75) return "Moderate";
  return "Severe";
};

const QuizContent = ({ questions, answers, handleAnswer, currentQuestionIndex, progressValue }: any) => (
  <CardContent className="p-6">
    <Progress value={progressValue} className="mb-6" />
    <div className="text-center mb-6">
        <p className="text-muted-foreground">Question {currentQuestionIndex + 1} of {questions.length}</p>
        <p className="font-semibold text-lg">{questions[currentQuestionIndex].question}</p>
    </div>
    <RadioGroup
      value={answers[questions[currentQuestionIndex].id]}
      onValueChange={(value) => handleAnswer(questions[currentQuestionIndex].id, value)}
      className="space-y-2"
    >
      {questions[currentQuestionIndex].options.map((option: string, index: number) => (
        <Label key={index} className="flex items-center space-x-3 p-4 border rounded-md has-[:checked]:bg-primary/10 has-[:checked]:border-primary transition-colors">
          <RadioGroupItem value={index.toString()} />
          <span>{option}</span>
        </Label>
      ))}
    </RadioGroup>
  </CardContent>
);

const ResultsContent = ({ results, chartData, chartConfig, restartQuiz }: any) => (
    <CardContent className="p-6 text-center">
        <CardTitle className="text-2xl font-bold font-headline mb-2">Your Results</CardTitle>
        <CardDescription className="mb-6">This is a snapshot, not a diagnosis. Consider discussing these results with a professional.</CardDescription>
        
        <div className="grid md:grid-cols-2 gap-6 mb-8 text-left">
            {Object.entries(results).map(([category, result]: any) => (
                <Card key={category} className="bg-muted/50">
                    <CardHeader className="pb-2">
                        <CardTitle className="text-xl capitalize flex items-center gap-2">
                            {category === 'depression' && <Annoyed className="h-6 w-6 text-primary" />}
                            {category === 'anxiety' && <Activity className="h-6 w-6 text-primary" />}
                            {category}
                        </CardTitle>
                    </CardHeader>
                    <CardContent>
                        <p className="text-2xl font-bold">{result.level}</p>
                        <p className="text-muted-foreground">Score: {result.score} out of {result.maxScore}</p>
                    </CardContent>
                </Card>
            ))}
        </div>

        <Card className="mb-8">
            <CardHeader>
                <CardTitle>Your Progress</CardTitle>
                <CardDescription>Tracking your well-being over time.</CardDescription>
            </CardHeader>
            <CardContent>
                {chartData.length > 1 ? (
                    <ChartContainer config={chartConfig} className="min-h-[200px] w-full">
                        <RechartsLineChart data={chartData} margin={{ top: 5, right: 20, left: -10, bottom: 5 }}>
                            <CartesianGrid vertical={false} />
                            <XAxis dataKey="name" tickLine={false} axisLine={false} tickMargin={8} />
                            <YAxis domain={[0, 100]} hide />
                            <ChartTooltip cursor={false} content={<ChartTooltipContent indicator="line" />} />
                            <Line dataKey="Depression" type="monotone" stroke="var(--color-depression)" strokeWidth={2} dot={true} />
                            <Line dataKey="Anxiety" type="monotone" stroke="var(--color-anxiety)" strokeWidth={2} dot={true} />
                        </RechartsLineChart>
                    </ChartContainer>
                ) : (
                    <div className="text-center py-8">
                        <LineChart className="h-12 w-12 text-muted-foreground mx-auto mb-4" />
                        <p className="text-muted-foreground">Complete the quiz again to see your progress over time.</p>
                    </div>
                )}
            </CardContent>
        </Card>

        <div className="space-y-4">
            <Button onClick={restartQuiz} className="w-full" size="lg">Take Quiz Again</Button>
            <Button asChild variant="outline" className="w-full">
                <Link href="/book-appointment">Book a Confidential Session</Link>
            </Button>
        </div>
  </CardContent>
);


export default function QuizPage() {
  const [quizState, setQuizState] = useState('not-started'); // not-started, in-progress, finished
  const [questions, setQuestions] = useState<any[]>([]);
  const [answers, setAnswers] = useState<{[key: string]: string}>({});
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [results, setResults] = useState<{[key: string]: { score: number; maxScore: number; level: string }}>({});
  const [quizHistory, setQuizHistory] = useState<QuizResult[]>([]);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    if (typeof window !== 'undefined') {
      const storedHistory = localStorage.getItem('quizHistory');
      if (storedHistory) {
        setQuizHistory(JSON.parse(storedHistory));
      }
    }
  }, []);
  
  const startQuiz = useCallback(() => {
    const depressionQuestions = shuffleArray(allQuestions.filter(q => q.category === 'depression')).slice(0, 5);
    const anxietyQuestions = shuffleArray(allQuestions.filter(q => q.category === 'anxiety')).slice(0, 5);
    setQuestions([...depressionQuestions, ...anxietyQuestions]);
    setAnswers({});
    setCurrentQuestionIndex(0);
    setQuizState('in-progress');
  }, []);

  const handleAnswer = (questionId: string, answerIndex: string) => {
    setAnswers(prev => ({...prev, [questionId]: answerIndex}));
    setTimeout(() => {
        if (currentQuestionIndex < questions.length - 1) {
            setCurrentQuestionIndex(prev => prev + 1);
        } else {
            calculateResults();
        }
    }, 300);
  };

  const calculateResults = useCallback(() => {
    const categoryScores: {[key: string]: { score: number; maxScore: number }} = {
      depression: { score: 0, maxScore: 0 },
      anxiety: { score: 0, maxScore: 0 }
    };

    questions.forEach(q => {
      const answerIndex = parseInt(answers[q.id], 10);
      if (!isNaN(answerIndex)) {
        categoryScores[q.category].score += q.score[answerIndex];
      }
      categoryScores[q.category].maxScore += Math.max(...q.score);
    });
    
    const finalResults: any = {};
    for (const category in categoryScores) {
        const { score, maxScore } = categoryScores[category];
        finalResults[category] = {
            score,
            maxScore,
            level: getScoreLevel(score, maxScore),
        };
    }

    setResults(finalResults);
    
    const newHistoryEntry = { 
        date: Date.now(), 
        results: finalResults
    };

    if (typeof window !== 'undefined') {
        const updatedHistory = [...quizHistory, newHistoryEntry];
        setQuizHistory(updatedHistory);
        localStorage.setItem('quizHistory', JSON.stringify(updatedHistory));
    }
    
    setQuizState('finished');
  }, [answers, questions, quizHistory]);


  const chartData = useMemo(() => {
    return quizHistory.map(entry => ({
      name: new Date(entry.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      Depression: entry.results ? (entry.results.depression.score / entry.results.depression.maxScore) * 100 : 0,
      Anxiety: entry.results ? (entry.results.anxiety.score / entry.results.anxiety.maxScore) * 100 : 0,
    }));
  }, [quizHistory]);

  const chartConfig: ChartConfig = {
    Depression: {
      label: "Depression",
      color: "hsl(var(--chart-1))",
    },
    Anxiety: {
      label: "Anxiety",
      color: "hsl(var(--chart-2))",
    },
  };

  if (!isMounted) {
    return <AppLayout><div>Loading...</div></AppLayout>;
  }

  return (
    <AppLayout>
      <div className="max-w-2xl mx-auto">
        <Card>
          {quizState === 'not-started' && (
             <CardContent className="p-6 text-center">
                <BrainCircuit className="h-16 w-16 text-primary mx-auto mb-4" />
                <CardTitle className="text-2xl font-bold font-headline mb-2">Wellness Check-in</CardTitle>
                <CardDescription className="mb-6">Take a few moments to answer 10 questions about your well-being. This is a private, informal way to check in with yourself.</CardDescription>
                <Button onClick={startQuiz} size="lg">Start Quiz</Button>
            </CardContent>
          )}

          {quizState === 'in-progress' && (
            <QuizContent 
                questions={questions}
                answers={answers}
                handleAnswer={handleAnswer}
                currentQuestionIndex={currentQuestionIndex}
                progressValue={((currentQuestionIndex + 1) / questions.length) * 100}
            />
          )}

          {quizState === 'finished' && (
            <ResultsContent 
                results={results}
                chartData={chartData}
                chartConfig={chartConfig}
                restartQuiz={startQuiz}
            />
          )}
        </Card>
      </div>
    </AppLayout>
  );
}
