import { Dumbbell } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { ExerciseList } from '@/components/exercise-list';
import { AITrainer } from '@/components/ai-trainer';

export default function Home() {
  return (
    <div className="min-h-screen w-full">
      <header className="sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex items-center">
            <Dumbbell className="h-6 w-6 mr-2 text-primary" />
            <h1 className="text-lg font-semibold tracking-tight">MuscleMentor</h1>
          </div>
          <div className="flex flex-1 items-center justify-end space-x-2">
            <ThemeToggle />
          </div>
        </div>
      </header>

      <main className="container mx-auto p-4 md:p-8">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="lg:col-span-2">
            <ExerciseList />
          </div>
          <div className="lg:col-span-1">
            <AITrainer />
          </div>
        </div>
      </main>

      <footer className="border-t py-6 md:py-8">
        <div className="container flex items-center justify-center">
          <p className="text-center text-sm text-muted-foreground">
            Built with ❤️ for the gym community.
          </p>
        </div>
      </footer>
    </div>
  );
}
