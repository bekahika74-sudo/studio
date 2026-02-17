
"use client";

import React from 'react';
import Image from 'next/image';
import { muscleGroups, type Exercise } from '@/lib/data';
import useLocalStorage from '@/hooks/use-local-storage';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '@/components/ui/accordion';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Checkbox } from '@/components/ui/checkbox';
import { Textarea } from '@/components/ui/textarea';
import { Label } from './ui/label';
import { Separator } from './ui/separator';
import { Button } from './ui/button';
import { Bookmark } from 'lucide-react';
import { cn } from '@/lib/utils';

export type Progress = {
  [key: string]: {
    completed: boolean;
    notes: string;
    completedAt?: number;
  };
};

export type Bookmarked = string[];

function ExerciseCard({
  exercise,
  progress,
  isBookmarked,
  onProgressChange,
  onBookmark,
}: {
  exercise: Exercise;
  progress: Progress[string];
  isBookmarked: boolean;
  onProgressChange: (exerciseId: string, data: Partial<Progress[string]>) => void;
  onBookmark: (exerciseId: string) => void;
}) {
  const [localNotes, setLocalNotes] = React.useState(progress?.notes || '');
  const debounceTimeout = React.useRef<NodeJS.Timeout | null>(null);

  React.useEffect(() => {
    setLocalNotes(progress?.notes || '');
  }, [progress?.notes]);

  const handleCompletedChange = React.useCallback((checked: boolean | 'indeterminate') => {
    onProgressChange(exercise.id, { completed: checked === true, completedAt: checked ? Date.now() : undefined });
  }, [onProgressChange, exercise.id]);

  const handleNotesChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const newNotes = e.target.value;
    setLocalNotes(newNotes);

    if (debounceTimeout.current) {
      clearTimeout(debounceTimeout.current);
    }

    debounceTimeout.current = setTimeout(() => {
      onProgressChange(exercise.id, {
        notes: newNotes,
      });
    }, 500);
  };

  React.useEffect(() => {
    return () => {
      if (debounceTimeout.current) {
        clearTimeout(debounceTimeout.current);
      }
    };
  }, []);

  return (
    <Card className="overflow-hidden">
        <div className="relative aspect-[3/2] w-full">
            <Image 
              src={exercise.image} 
              alt={exercise.name} 
              fill
              className="object-cover"
              data-ai-hint={exercise.imageHint}
            />
        </div>
      <CardHeader className="relative">
        <CardTitle>{exercise.name}</CardTitle>
        <CardDescription>{exercise.reps}</CardDescription>
        <Button
          variant="ghost"
          size="icon"
          className="absolute top-4 right-4"
          onClick={() => onBookmark(exercise.id)}
        >
          <Bookmark className={cn('h-6 w-6', isBookmarked ? 'fill-primary text-primary' : 'text-muted-foreground')} />
        </Button>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{exercise.description}</p>
      </CardContent>
      <Separator />
      <CardFooter className="flex flex-col items-start gap-4 p-6">
        <div className="flex items-center space-x-2">
          <Checkbox
            id={`completed-${exercise.id}`}
            checked={progress?.completed || false}
            onCheckedChange={handleCompletedChange}
          />
          <Label
            htmlFor={`completed-${exercise.id}`}
            className="text-sm font-medium leading-none"
          >
            Mark as Completed
          </Label>
        </div>
        <div className="grid w-full gap-1.5">
          <Label htmlFor={`notes-${exercise.id}`}>Your Notes</Label>
          <Textarea
            placeholder="e.g., Felt a good stretch, increase weight next time."
            id={`notes-${exercise.id}`}
            value={localNotes}
            onChange={handleNotesChange}
          />
        </div>
      </CardFooter>
    </Card>
  );
}

export function ExerciseList() {
  const [progress, setProgress] = useLocalStorage<Progress>('workout-progress', {});
  const [bookmarked, setBookmarked] = useLocalStorage<Bookmarked>('bookmarked-exercises', []);
  const [activeTab, setActiveTab] = React.useState('all');

  const handleProgressChange = React.useCallback((exerciseId: string, data: Partial<Progress[string]>) => {
    setProgress(currentProgress => {
        const existingProgress = currentProgress[exerciseId] || { completed: false, notes: '' };
        return {
            ...currentProgress,
            [exerciseId]: { ...existingProgress, ...data },
        };
    });
  }, [setProgress]);

  const handleBookmark = React.useCallback((exerciseId: string) => {
    setBookmarked(current => {
      if (current.includes(exerciseId)) {
        return current.filter(id => id !== exerciseId);
      } else {
        return [...current, exerciseId];
      }
    });
  }, [setBookmarked]);
  
  const allExercises = React.useMemo(() => muscleGroups.flatMap(g => g.exercises), []);
  const bookmarkedExercises = React.useMemo(() => allExercises.filter(ex => bookmarked.includes(ex.id)), [allExercises, bookmarked]);

  const renderExercises = (exercises: Exercise[]) => {
      const exercisesByGroup = exercises.reduce((acc, exercise) => {
          const group = muscleGroups.find(g => g.exercises.some(e => e.id === exercise.id));
          if(group) {
              if(!acc[group.name]) {
                  acc[group.name] = [];
              }
              acc[group.name].push(exercise);
          }
          return acc;
      }, {} as Record<string, Exercise[]>);
      
      return Object.entries(exercisesByGroup).map(([groupName, groupExercises]) => (
           <AccordionItem value={groupName} key={groupName}>
              <AccordionTrigger className="text-xl font-semibold">
                {groupName}
              </AccordionTrigger>
              <AccordionContent>
                <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
                  {groupExercises.map((exercise) => (
                    <ExerciseCard
                      key={exercise.id}
                      exercise={exercise}
                      progress={progress[exercise.id] || { completed: false, notes: '' }}
                      isBookmarked={bookmarked.includes(exercise.id)}
                      onProgressChange={handleProgressChange}
                      onBookmark={handleBookmark}
                    />
                  ))}
                </div>
              </AccordionContent>
            </AccordionItem>
      ))
  }


  return (
    <div className="w-full">
        <div className="flex border-b mb-4">
            <button onClick={() => setActiveTab('all')} className={cn("py-2 px-4 text-sm font-medium", activeTab === 'all' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground')}>All Exercises</button>
            <button onClick={() => setActiveTab('bookmarked')} className={cn("py-2 px-4 text-sm font-medium", activeTab === 'bookmarked' ? 'border-b-2 border-primary text-primary' : 'text-muted-foreground')}>Bookmarked ({bookmarked.length})</button>
        </div>

        <Accordion
          type="multiple"
          defaultValue={muscleGroups.map(g => g.name)}
          className="w-full"
        >
          {activeTab === 'all' && renderExercises(allExercises)}
          {activeTab === 'bookmarked' && (bookmarkedExercises.length > 0 ? renderExercises(bookmarkedExercises) : <p className="text-center text-muted-foreground py-8">You have no bookmarked exercises yet.</p>)}
        </Accordion>
    </div>
  );
}
