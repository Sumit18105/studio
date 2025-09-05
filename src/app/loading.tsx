
import { HeartPulse } from 'lucide-react';

export default function Loading() {
  // This component is kept for Next.js conventions,
  // but the primary loading indicator is now handled in AppLayout for instant feedback.
  return (
    <div className="flex min-h-screen items-center justify-center bg-background">
      <div className="flex flex-col items-center gap-4">
        <HeartPulse className="h-16 w-16 text-primary animate-pulse" />
        <p className="text-muted-foreground">Loading...</p>
      </div>
    </div>
  );
}
