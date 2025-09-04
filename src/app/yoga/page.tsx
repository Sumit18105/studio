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
    videoSrc: "https://www.youtube.com/embed/4Ejz7IgODlU"
  },
  {
    name: "Tree Pose",
    description: "Improves balance and concentration.",
    videoSrc: "https://www.youtube.com/embed/yVE4XXFFO70"
  },
  {
    name: "Child's Pose",
    description: "A gentle resting pose to calm the mind.",
    videoSrc: "https://www.youtube.com/embed/eqVMAPM00DM"
  },
  {
    name: "Cat-Cow Stretch",
    description: "Warms up the spine and relieves back tension.",
    videoSrc: "https://www.youtube.com/embed/y39PrKY_4JM"
  },
   {
    name: "Bridge Pose",
    description: "Stretches the chest, neck, and spine.",
    videoSrc: "https://www.youtube.com/embed/NnbvPeAIhmA"
  },
  {
    name: "Plank Pose and its variations",
    description: "Strengthen your core with various plank poses.",
    videoSrc: "https://www.youtube.com/embed/0E95dDDV4yw"
  },
  {
    name: "5 Yoga Asanas for Beginners – Part 02 (Morning Yoga)",
    description: "Continue your yoga journey with these beginner-friendly asanas.",
    videoSrc: "https://www.youtube.com/embed/MpGmzTSFAjQ"
  },
  {
    name: "5 Yoga Poses for Spine Flexibility & Mobility",
    description: "Improve your spine's flexibility and mobility with these targeted poses.",
    videoSrc: "https://www.youtube.com/embed/XgJLm5YrnSk"
  },
  {
    name: "Yoga for Anxiety – Calming Yoga Postures for Stress Relief",
    description: "Find your calm with these yoga postures designed to relieve stress.",
    videoSrc: "https://www.youtube.com/embed/2RXPl8_Sqzo"
  },
  {
    name: "5 Yoga Poses for Flat Stomach",
    description: "Engage your core with these five yoga poses.",
    videoSrc: "https://www.youtube.com/embed/oAsr5w45y08"
  },
  {
    name: "3 Standing Yoga Poses to Improve Your Balance",
    description: "Enhance your stability and balance with these standing poses.",
    videoSrc: "https://www.youtube.com/embed/fThytsCRyqA"
  },
  {
    name: "7 Essential Yoga Poses for Desk Workers",
    description: "Counteract the effects of sitting with these essential poses.",
    videoSrc: "https://www.youtube.com/embed/yY8j9vKwErQ"
  },
  {
    name: "Yin Yoga for Hips and Legs (15 Min Yin Yoga)",
    description: "A 15-minute yin yoga session focused on hips and legs.",
    videoSrc: "https://www.youtube.com/embed/mnctkAX0v4Y"
  },
  {
    name: "50 Must-know BEGINNER YOGA POSES",
    description: "A comprehensive guide to 50 essential yoga poses for beginners.",
    videoSrc: "https://www.youtube.com/embed/J65GxJ2v9Wg"
  },
  {
    name: "5 Advanced Yoga Asanas to Practice at Home",
    description: "Challenge yourself with these advanced yoga asanas.",
    videoSrc: "https://www.youtube.com/embed/higAEnYNl-k"
  },
  {
    name: "Top 10 Hardest Yoga Poses with Names",
    description: "A 5-minute look at some of the most challenging yoga poses.",
    videoSrc: "https://www.youtube.com/embed/3BqmVNuciCo"
  },
  {
    name: "Top 6 Advanced Yoga Poses",
    description: "Explore six advanced yoga poses to deepen your practice.",
    videoSrc: "https://www.youtube.com/embed/FjJjq8R2c88"
  },
  {
    name: "How to Do Yoga Poses",
    description: "A playlist of tutorials on how to do various yoga poses.",
    videoSrc: "https://www.youtube.com/embed/videoseries?list=PLCt_FzY6JsJ5h1dcD064yG5Dt9aBNWgTm"
  },
  {
    name: "Yoga Pose Tutorials",
    description: "A collection of yoga pose tutorials.",
    videoSrc: "https://www.youtube.com/embed/videoseries?list=PLW0v0k7UCVrmQClv_-a5jCDlun3vXLwjF"
  },
  {
    name: "30 BASIC BEGINNER YOGA POSES",
    description: "30 basic yoga poses perfect for those just starting out.",
    videoSrc: "https://www.youtube.com/embed/rylnYQ5Eunc"
  },
  {
    name: "English and Sanskrit Names of POPULAR Yoga Postures",
    description: "Learn the English and Sanskrit names of popular yoga postures.",
    videoSrc: "https://www.youtube.com/embed/tfFILsynI4Q"
  },
  {
    name: "Yoga Pose Breakdowns",
    description: "Alignment hacks, tips, tricks, and how-tos for various yoga poses.",
    videoSrc: "https://www.youtube.com/embed/videoseries?list=PLPJTnhnYa-pNkS_VDaB5663v6zGB3E8Hz"
  },
  {
    name: "Advanced and intermediate yoga poses",
    description: "Challenging asanas like Crow Pose and transitions.",
    videoSrc: "https://www.youtube.com/embed/videoseries?list=PL8y8cdkEPf0JUQ_QgJOzbClUi66jxAqPo"
  },
  {
    name: "Yoga Tutorials",
    description: "Individual pose breakdowns with alignment and mod suggestions.",
    videoSrc: "https://www.youtube.com/embed/videoseries?list=PLX1N87NsjNr6nZ94cHWd2Nt06AOdpPI-X"
  }
].filter(pose => pose.videoSrc);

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
                <CardTitle className="text-lg">{pose.name}</CardTitle>
                <CardDescription className="text-sm">{pose.description}</CardDescription>
              </CardHeader>
            </Card>
          ))}
        </div>
      </div>
    </AppLayout>
  );
}
