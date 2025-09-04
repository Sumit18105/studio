import AppLayout from '@/components/AppLayout';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const poses = [
  {
    name: "Yoga Poses",
    description: "A collection of yoga poses to improve flexibility and strength.",
    videoSrc: "https://www.youtube.com/embed/videoseries?list=PL_OwULbDhSew26HJTe8uCpBIzSUl9_XgX"
  },
  {
    name: "Downward-Facing Dog",
    description: "Energizes and rejuvenates the entire body.",
    videoSrc: "https://www.youtube.com/embed/ayQoxw8sRTk"
  },
  {
    name: "Warrior II",
    description: "Builds strength and confidence.",
    videoSrc: "https://www.youtube.com/embed/424-r9tX-tM"
  },
  {
    name: "Tree Pose",
    description: "Improves balance and concentration.",
    videoSrc: "https://www.youtube.com/embed/yVE4XXFFO7I"
  },
  {
    name: "Child's Pose",
    description: "A gentle resting pose to calm the mind.",
    videoSrc: "https://www.youtube.com/embed/2M-x1i4knaA"
  },
  {
    name: "Cat-Cow Stretch",
    description: "Warms up the spine and relieves back tension.",
    videoSrc: "https://www.youtube.com/embed/qkJH5B_hK8I"
  },
   {
    name: "Bridge Pose",
    description: "Stretches the chest, neck, and spine.",
    videoSrc: "https://www.youtube.com/embed/NnbIu_d2M2E"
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
              <div className="relative aspect-video w-full">
                <iframe
                    src={pose.videoSrc}
                    title={pose.name}
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                    className="absolute top-0 left-0 w-full h-full"
                ></iframe>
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
