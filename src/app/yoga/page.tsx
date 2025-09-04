import AppLayout from '@/components/AppLayout';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import Image from 'next/image';
import { Droplets } from 'lucide-react';

const poses = [
  {
    name: "Downward-Facing Dog",
    description: "Energizes and rejuvenates the entire body.",
    imgSrc: "https://picsum.photos/600/400",
    aiHint: "yoga downward dog"
  },
  {
    name: "Warrior II",
    description: "Builds strength and confidence.",
    imgSrc: "https://picsum.photos/600/400",
    aiHint: "yoga warrior two"
  },
  {
    name: "Tree Pose",
    description: "Improves balance and concentration.",
    imgSrc: "https://picsum.photos/600/400",
    aiHint: "yoga tree pose"
  },
  {
    name: "Child's Pose",
    description: "A gentle resting pose to calm the mind.",
    imgSrc: "https://picsum.photos/600/400",
    aiHint: "yoga child pose"
  },
  {
    name: "Cat-Cow Stretch",
    description: "Warms up the spine and relieves back tension.",
    imgSrc: "https://picsum.photos/600/400",
    aiHint: "yoga cat cow"
  },
   {
    name: "Bridge Pose",
    description: "Stretches the chest, neck, and spine.",
    imgSrc: "https://picsum.photos/600/400",
    aiHint: "yoga bridge pose"
  }
];

export default function YogaPage() {
  return (
    <AppLayout>
      <div className="max-w-6xl mx-auto">
        <div className="text-center mb-8">
            <h1 className="text-3xl font-bold font-headline">Gentle Yoga & Stretching</h1>
            <p className="text-lg text-muted-foreground mt-2">Simple poses to help you release tension and connect with your body.</p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {poses.map((pose, index) => (
            <Card key={index} className="overflow-hidden shadow-md hover:shadow-lg transition-shadow">
              <div className="relative h-60 w-full">
                <Image
                    src={pose.imgSrc}
                    alt={pose.name}
                    fill
                    className="object-cover"
                    data-ai-hint={pose.aiHint}
                />
              </div>
              <CardHeader>
                <CardTitle>{pose.name}</CardTitle>
                <CardDescription>{pose.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
