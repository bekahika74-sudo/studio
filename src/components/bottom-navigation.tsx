
'use client';

import { BarChart2, Dumbbell, ListChecks, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';
import { useI18n } from '@/lib/i18n';
import { useSound } from '@/hooks/use-sound';

type Section = 'trainer' | 'exercises' | 'workouts' | 'dashboard';

interface BottomNavigationProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
}

export function BottomNavigation({ activeSection, onSectionChange }: BottomNavigationProps) {
  const { t } = useI18n();
  const playClickSound = useSound('/click.mp3');

  const navItems = [
    { id: 'exercises', label: t('nav.exercises'), icon: Dumbbell },
    { id: 'workouts', label: t('nav.workouts'), icon: ListChecks },
    { id: 'trainer', label: t('nav.trainer'), icon: Sparkles },
    { id: 'dashboard', label: t('nav.progress'), icon: BarChart2 },
  ];

  const handleNavClick = (section: Section) => {
    playClickSound();
    onSectionChange(section);
  }

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-around">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.id as Section)}
            className={cn(
              'flex flex-col items-center justify-center gap-1 text-muted-foreground transition-colors hover:text-primary',
              { 'text-primary': activeSection === item.id }
            )}
          >
            <item.icon className="h-6 w-6" />
            <span className="text-xs font-medium">{item.label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
}
