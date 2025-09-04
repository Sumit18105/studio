import AppLayout from '@/components/AppLayout';
import { Card, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';

const poses = [
  {
    name: "Yoga Poses",
    description: "A collection of yoga poses to improve flexibility and strength.",
    videoSrc: "https://www.youtube.com/embed/videoseries?list=PL_OwULbDhSew26HJTe8uCpBIzSUl9_XgX"
  },
  {
    name: "Yoga For Fatigue",
    description: "A gentle morning routine to help relieve fatigue and energize your day.",
    videoSrc: "https://www.youtube.com/embed/cx48mIg6yZY"
  },
  {
    name: "Full Body Stretch",
    description: "A full body stretch, perfect for mornings or after traveling to release tension.",
    videoSrc: "https://www.youtube.com/embed/MYubAmstX_w"
  },
  {
    name: "Full Body Flow",
    description: "A flowing routine to stretch your entire body and increase flexibility.",
    videoSrc: "https://www.youtube.com/embed/eDM6a17rWtI"
  },
  {
    name: "Yoga For Clarity And Focus",
    description: "Improve your concentration and find mental clarity with this focused yoga session.",
    videoSrc: "https://www.youtube.com/embed/ogWz7wg_-Z8"
  },
  {
    name: "20 Min Morning Yoga",
    description: "A 20-minute morning yoga session to start your day with energy and peace.",
    videoSrc: "https://www.youtube.com/embed/vbB_qIGzJh4"
  },
  {
    name: "Daily Routine Yoga For Good Health",
    description: "A daily yoga routine designed to promote good health and overall well-being.",
    videoSrc: "https://www.youtube.com/embed/60KiiBQKQRA"
  },
  {
    name: "Morning Stretches In Bed",
    description: "Wake up your body with gentle stretches you can do right in your bed.",
    videoSrc: "https://www.youtube.com/embed/4TNdIFvlxCs"
  },
  {
    name: "4 Yoga Poses to Beat Fatigue",
    description: "Four powerful yoga poses specifically chosen to help you beat fatigue.",
    videoSrc: "https://www.youtube.com/embed/DMdrNBwAONs"
  },
  {
    name: "Morning Yoga Warm Up",
    description: "A perfect warm-up routine with morning yoga asanas to get your body moving.",
    videoSrc: "https://www.youtube.com/embed/a82wGqjKnWU"
  },
  {
    name: "Top 5 Yoga Poses to Boost Energy",
    description: "Instantly boost your energy and circulation with these top 5 yoga poses.",
    videoSrc: "https://www.youtube.com/embed/NujMov9aaXQ"
  },
  {
    name: "The Plank Pose and its variations",
    description: "Learn the plank pose and its variations to build core strength and stability.",
    videoSrc: "https://www.youtube.com/embed/0E95dDDV4yw"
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
