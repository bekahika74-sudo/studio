
'use client';

import { BarChart2, Dumbbell, ListChecks, Sparkles } from 'lucide-react';
import { cn } from '@/lib/utils';

type Section = 'trainer' | 'exercises' | 'workouts' | 'dashboard';

interface BottomNavigationProps {
  activeSection: Section;
  onSectionChange: (section: Section) => void;
}

const navItems = [
  { id: 'exercises', label: 'Exercises', icon: Dumbbell },
  { id: 'workouts', label: 'Workouts', icon: ListChecks },
  { id: 'trainer', label: 'AI Trainer', icon: Sparkles },
  { id: 'dashboard', label: 'Progress', icon: BarChart2 },
];

export function BottomNavigation({ activeSection, onSectionChange }: BottomNavigationProps) {
  return (
    <nav className="fixed bottom-0 left-0 right-0 z-20 border-t bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-around">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => onSectionChange(item.id as Section)}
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
