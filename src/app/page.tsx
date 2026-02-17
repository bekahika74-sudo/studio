
'use client';

import { useState } from 'react';
import { Dumbbell } from 'lucide-react';
import { ThemeToggle } from '@/components/theme-toggle';
import { ExerciseList } from '@/components/exercise-list';
import { AITrainer } from '@/components/ai-trainer';
import { UserWorkouts } from '@/components/user-workouts';
import { Dashboard } from '@/components/dashboard';
import { BottomNavigation } from '@/components/bottom-navigation';
import { useI18n } from '@/lib/i18n';
import { Settings } from '@/components/settings';
import { motion, AnimatePresence } from 'framer-motion';
import { useSettings } from '@/contexts/settings-context';

type Section = 'trainer' | 'exercises' | 'workouts' | 'dashboard';

export default function Home() {
  const [activeSection, setActiveSection] = useState<Section>('exercises');
  const { t } = useI18n();
  const { animationsEnabled } = useSettings();

  const pageVariants = {
    initial: { opacity: 0, y: 20 },
    in: { opacity: 1, y: 0 },
    out: { opacity: 0, y: -20 },
  };

  const pageTransition = {
    type: 'tween',
    ease: 'anticipate',
    duration: 0.4,
  };

  const renderSection = () => {
    switch (activeSection) {
      case 'trainer':
        return <AITrainer />;
      case 'exercises':
        return <ExerciseList />;
      case 'workouts':
        return <UserWorkouts />;
      case 'dashboard':
        return <Dashboard />;
      default:
        return <ExerciseList />;
    }
  };
  
  const getHeaderTitle = () => {
    switch (activeSection) {
      case 'trainer':
        return t('header.trainer');
      case 'exercises':
        return t('header.exercises');
      case 'workouts':
        return t('header.workouts');
      case 'dashboard':
        return t('header.dashboard');
      default:
        return t('appName');
    }
  };

  return (
    <div className="flex flex-col min-h-screen">
      <header className="sticky top-0 z-10 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
        <div className="container flex h-14 items-center">
          <div className="mr-4 flex items-center">
            <Dumbbell className="h-6 w-6 mr-2 text-primary" />
            <h1 className="text-lg font-semibold tracking-tight">{getHeaderTitle()}</h1>
          </div>
          <div className="flex flex-1 items-center justify-end space-x-2">
            <ThemeToggle />
            <Settings />
          </div>
        </div>
      </header>

      <main className="flex-1 container mx-auto p-4 md:p-8 pb-24 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={animationsEnabled ? 'initial' : false}
            animate="in"
            exit="out"
            variants={pageVariants}
            transition={pageTransition}
          >
            {renderSection()}
          </motion.div>
        </AnimatePresence>
      </main>

      <BottomNavigation activeSection={activeSection} onSectionChange={setActiveSection} />
    </div>
  );
}
