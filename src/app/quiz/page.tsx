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
  // ... 40 more depression questions
  { id: 'd21', question: "How often have you felt emotionally numb?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
  { id: 'd22', question: "Have you been finding it hard to enjoy your favorite activities?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'depression' },
  { id_d23: 'd23', question: "How often have you felt irritable or easily annoyed?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },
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
  { id: 'd60', question: "How often have you felt completely alone, even with others?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'depression' },

  // Anxiety
  { id: 'a1', question: "Over the last 2 weeks, how often have you been bothered by feeling nervous, anxious, or on edge?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a2', question: "Over the last 2 weeks, how often have you been bothered by not being able to stop or control worrying?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a3', question: "Over the last 2 weeks, how often have you been bothered by worrying too much about different things?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a4', question: "Over the last 2 weeks, how often have you been bothered by trouble relaxing?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a5', question: "Over the last 2 weeks, how often have you been bothered by being so restless that it is hard to sit still?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a6', question: "Over the last 2 weeks, how often have you been bothered by becoming easily annoyed or irritable?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a7', question: "Over the last 2 weeks, how often have you been bothered by feeling as though something awful might happen?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a8', question: "Have you been experiencing a racing heart or palpitations?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a9', question: "How often have you felt a sense of impending doom?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a10', question: "Have you been sweating or trembling?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a11', question: "How often have you felt a shortness of breath?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a12', question: "Have you felt a choking sensation?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a13', question: "How often have you had an upset stomach or nausea?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a14', question: "Have you felt dizzy, lightheaded, or faint?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a15', question: "How often have you felt detached from yourself or your surroundings?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a16', question: "Have you had a fear of losing control or going crazy?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a17', question: "How often have you had hot or cold flashes?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a18', question: "Have you experienced tingling or numbness in parts of your body?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a19', question: "How often have your muscles been tense?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a20', question: "Have you been avoiding situations that make you anxious?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  // ... 50 more anxiety questions
  { id: 'a21', question: "How often have you had difficulty concentrating because of worry?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a22', question: "Have you been startling easily?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a23', question: "How much have you been worrying about your health?", options: ["Not at all", "A little", "A moderate amount", "A lot"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a24', question: "Have you had nightmares about a stressful experience?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a25', question: "How often have you felt on guard or watchful?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a26', question: "Have you been seeking reassurance from others more than usual?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a27', question: "How often have you felt a need to check things repeatedly?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a28', question: "Have you experienced a sudden, intense feeling of fear or panic?", options: ["Not at all", "Once or twice", "Several times", "Frequently"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a29', question: "How much have you been worrying about social situations?", options: ["Not at all", "A little", "A moderate amount", "A lot"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a30', question: "Have you had thoughts that you can't get out of your head?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a31', question: "How often have you felt like you're on a constant state of high alert?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a32', question: "Have you been having trouble sleeping because your mind won't shut off?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a33', question: "How often have you felt a lump in your throat?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a34', question: "Have you felt like you need to escape from certain situations?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a35', question: "How much have you been worrying about things that might go wrong?", options: ["Not at all", "A little", "A moderate amount", "A lot"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a36', question: "Have you been experiencing tension headaches?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a37', question: "How often have you felt overwhelmed by your own thoughts?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a38', question: "Have you felt a fear of being judged by others?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a39', question: "How often have you felt you need to be perfect in what you do?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a40', question: "Have you been clenching your jaw or grinding your teeth?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a41', question: "How often have you felt like your worries are uncontrollable?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a42', question: "Have you been feeling restless or fidgety?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a43', question: "How much have you been procrastinating on tasks that make you anxious?", options: ["Not at all", "A little", "A moderate amount", "A lot"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a44', question: "Have you had a dry mouth more often than usual?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a45', question: "How often have you felt a sense of dread when thinking about the future?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a46', question: "Have you been more irritable or snappy with people?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a47', question: "How often have you had trouble swallowing?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a48', question: "Have you felt like you're living in a fog?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a49', question: "How much have you been replaying conversations or events in your mind?", options: ["Not at all", "A little", "A moderate amount", "A lot"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a50', question: "Have you been feeling a constant need for the bathroom?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a51', question: "How often have you felt that you can't handle your emotions?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a52', question: "Have you been having 'what if' thoughts constantly?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a53', question: "How much have you been worrying about past mistakes?", options: ["Not at all", "A little", "A moderate amount", "A lot"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a54', question: "Have you felt a sense of panic when in a crowded place?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a55', question: "How often have you felt that you are losing touch with reality?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a56', question: "Have you been overly concerned with details and organization?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a57', question: "How often have you felt physically weak or tired from anxiety?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a58', question: "Have you been afraid of being alone?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a59', question: "How much have you been worrying about what others think of you?", options: ["Not at all", "A little", "A moderate amount", "A lot"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a60', question: "Have you had a fear of dying?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a61', question: "How often have you felt like you are a failure?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a62', question: "Have you been feeling like you're on the verge of a breakdown?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a63', question: "How much have you been concerned about your heart rate?", options: ["Not at all", "A little", "A moderate amount", "A lot"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a64', question: "Have you been having trouble making decisions because of anxiety?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a65', question: "How often have you felt that everything is a threat?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a66', question: "Have you been avoiding eye contact with others?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a67', question: "How often have you felt that you're going crazy?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a68', question: "Have you had a fear of specific objects or situations?", options: ["Not at all", "A little", "A moderate amount", "A lot"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a69', question: "How much have you been thinking about worst-case scenarios?", options: ["Not at all", "A little", "A moderate amount", "A lot"], score: [0, 1, 2, 3], category: 'anxiety' },
  { id: 'a70', question: "Have you been feeling that you can't breathe properly?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'anxiety' },

  // Stress
  { id: 's1', question: "Over the last 2 weeks, how often have you felt that you were unable to control the important things in your life?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's2', question: "Over the last 2 weeks, how often have you felt confident about your ability to handle your personal problems?", options: ["Nearly every day", "More than half the days", "Several days", "Not at all"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's3', question: "Over the last 2 weeks, how often have you felt that things were going your way?", options: ["Nearly every day", "More than half the days", "Several days", "Not at all"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's4', question: "Over the last 2 weeks, how often have you felt that difficulties were piling up so high that you could not overcome them?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's5', question: "How often have you felt stressed at work or school?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's6', question: "Have you been feeling overwhelmed by your to-do list?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's7', question: "How would you rate your current stress level?", options: ["Very low", "Low", "Moderate", "High"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's8', question: "Have you been experiencing stress-related headaches?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's9', question: "How often have you found it hard to wind down?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's10', question: "Have you been feeling under pressure from deadlines?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's11', question: "How often have you felt that you have too many responsibilities?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's12', question: "Have you been having difficulty managing your time effectively?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's13', question: "How often have you felt that you have no time for yourself?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's14', question: "Have you been feeling emotionally drained from your work or studies?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's15', question: "How often have you had arguments or conflicts due to stress?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's16', question: "Have you been using unhealthy habits to cope with stress (e.g., smoking, drinking, overeating)?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's17', question: "How would you rate your work-life or study-life balance?", options: ["Very good", "Good", "Fair", "Poor"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's18', question: "Have you been feeling cynical or detached from your work or studies?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's19', question: "How often have you felt that you are not accomplishing much?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's20', question: "Have you been feeling unsupported by colleagues or classmates?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  // ... 49 more stress questions
  { id: 's21', question: "How often have you had trouble sleeping due to stress?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's22', question: "Have you been feeling constantly rushed?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's23', question: "How much have financial concerns been a source of stress?", options: ["Not at all", "A little", "A moderate amount", "A lot"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's24', question: "Have you felt that you are not in control of your life?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's25', question: "How often have you felt that your efforts are not appreciated?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's26', question: "Have you been feeling mentally exhausted at the end of the day?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's27', question: "How would you rate your ability to cope with unexpected problems?", options: ["Very good", "Good", "Fair", "Poor"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's28', question: "Have you been feeling more forgetful or disorganized under pressure?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's29', question: "How often have you felt that you have to be 'on' all the time?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's30', question: "Have you been neglecting your personal relationships due to stress?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's31', question: "How often have you felt that you're just going through the motions?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's32', question: "Have you been experiencing digestive issues related to stress?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's33', question: "How much has noise or crowding been a source of stress for you?", options: ["Not at all", "A little", "A moderate amount", "A lot"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's34', question: "Have you felt a lack of purpose or motivation in your daily activities?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's35', question: "How often have you felt that you're not living up to your own standards?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's36', question: "Have you been feeling less patient with others?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's37', question: "How would you rate your ability to relax and let go of work/school thoughts?", options: ["Very good", "Good", "Fair", "Poor"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's38', question: "Have you been feeling a sense of dread about the upcoming week?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's39', question: "How often have you felt that you have to hide your feelings of stress?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's40', question: "Have you been feeling that your achievements go unnoticed?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's41', question: "How often have you had trouble concentrating because of stress?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's42', question: "Have you been feeling overwhelmed with information (e.g., emails, notifications)?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's43', question: "How much has your social life been a source of stress?", options: ["Not at all", "A little", "A moderate amount", "A lot"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's44', question: "Have you felt that you are not respected by others in your work/school environment?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's45', question: "How often have you felt that you are losing control over your life?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's46', question: "Have you been grinding your teeth or clenching your jaw?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's47', question: "How would you rate your energy levels throughout the day?", options: ["High", "Medium", "Low", "Very low"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's48', question: "Have you been feeling more accident-prone than usual?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's49', question: "How often have you felt that you have to take on other people's stress?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's50', question: "Have you been feeling that you can't switch off from work/school?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's51', question: "How often have you felt that you are about to burn out?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's52', question: "Have you been experiencing changes in your appetite due to stress?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's53', question: "How much has your commute or travel been a source of stress?", options: ["Not at all", "A little", "A moderate amount", "A lot"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's54', question: "Have you felt that you are not getting enough recognition for your efforts?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's55', question: "How often have you felt that you have to make important decisions too quickly?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's56', question: "Have you been feeling that you have no one to confide in about your stress?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's57', question: "How would you rate your ability to say 'no' to additional responsibilities?", options: ["Very good", "Good", "Fair", "Poor"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's58', question: "Have you been feeling that you are not making a meaningful contribution?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's59', question: "How often have you felt that you are taken for granted?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's60', question: "Have you been feeling that you have to compromise your values at work/school?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's61', question: "How often have you felt that your workload is unmanageable?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's62', question: "Have you been feeling that you are not paid or rewarded enough for your efforts?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's63', question: "How much has your relationship with your boss or teachers been a source of stress?", options: ["Not at all", "A little", "A moderate amount", "A lot"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's64', question: "Have you felt that you are not learning or growing in your role?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's65', question: "How often have you felt that you are in a dead-end job or field of study?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's66', question: "Have you been feeling that you have to work or study in a physically uncomfortable environment?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's67', question: "How often have you felt that you have to deal with difficult people?", options: ["Not at all", "Several days", "More than half the days", "Nearly every day"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's68', question: "Have you been feeling that you are not getting enough sleep because of work/school?", options: ["Not at all", "Sometimes", "Often", "Almost always"], score: [0, 1, 2, 3], category: 'stress' },
  { id: 's69', question: "How much has technology (e.g., social media, emails) been a source of stress for you?", options: ["Not at all", "A little", "A moderate amount", "A lot"], score: [0, 1, 2, 3], category: 'stress' },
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

type Question = typeof allQuestions[0];

export default function QuizPage() {
  const [questions, setQuestions] = useState<Question[]>([]);
  const [currentQuestion, setCurrentQuestion] = useState(0);
  const [answers, setAnswers] = useState<(number | null)[]>([]);
  const [showResult, setShowResult] = useState(false);
  const [quizHistory, setQuizHistory] = useState<QuizResult[]>([]);
  const [isMounted, setIsMounted] = useState(false);
  const [lastResult, setLastResult] = useState<ReturnType<typeof getResult> | null>(null);

  const startQuiz = useCallback(() => {
    const randomQuestions = shuffleArray(allQuestions).slice(0, 10);
    setQuestions(randomQuestions);
    setAnswers(new Array(10).fill(null));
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
      if (currentQuestion < questions.length - 1) {
        setCurrentQuestion(currentQuestion + 1);
      } else {
        calculateAndSaveResult(newAnswers);
        setShowResult(true);
      }
    }, 300); // Small delay for user to see their selection

    return () => clearTimeout(timer);
  };

  const calculateAndSaveResult = (finalAnswers: (number | null)[]) => {
     const result = getResult(finalAnswers, questions);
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
  
  const getResult = (finalAnswers: (number | null)[], questionsForCalc: Question[]) => {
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
  
  const progressValue = showResult ? 100 : ((currentQuestion) / questions.length) * 100;
  
  if (!isMounted || questions.length === 0) {
    return <AppLayout><div>Loading...</div></AppLayout>;
  }
  
  const formattedHistory = quizHistory.map(item => ({
    date: new Date(item.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
    stressScore: item.score
  }));
  
  const activeQuestion = questions[currentQuestion];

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
                <div className="text-center text-sm text-muted-foreground">Question {currentQuestion + 1} of {questions.length}</div>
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
