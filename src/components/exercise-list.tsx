
"use client";

import React from 'react';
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

type Progress = {
  [key: string]: {
    completed: boolean;
    notes: string;
  };
};

function ExerciseCard({
  exercise,
  progress,
  onProgressChange,
}: {
  exercise: Exercise;
  progress: Progress[string];
  onProgressChange: (exerciseId: string, data: Partial<Progress[string]>) => void;
}) {
  const [localNotes, setLocalNotes] = React.useState(progress?.notes || '');
  const debounceTimeout = React.useRef<NodeJS.Timeout | null>(null);

  React.useEffect(() => {
    setLocalNotes(progress?.notes || '');
  }, [progress?.notes]);

  const handleCompletedChange = React.useCallback((checked: boolean | 'indeterminate') => {
    onProgressChange(exercise.id, { completed: checked === true });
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
    <Card>
      <CardHeader>
        <CardTitle>{exercise.name}</CardTitle>
        <CardDescription>{exercise.reps}</CardDescription>
      </CardHeader>
      <CardContent>
        <p className="text-sm text-muted-foreground">{exercise.description}</p>
      </CardContent>
      <Separator className="my-4" />
      <CardFooter className="flex flex-col items-start gap-4">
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
  const [progress, setProgress] = useLocalStorage<Progress>(
    'workout-progress',
    {}
  );

  const handleProgressChange = React.useCallback((exerciseId: string, data: Partial<Progress[string]>) => {
    setProgress(currentProgress => {
        const existingProgress = currentProgress[exerciseId] || { completed: false, notes: '' };
        return {
            ...currentProgress,
            [exerciseId]: { ...existingProgress, ...data },
        };
    });
  }, [setProgress]);

  return (
    <Accordion
      type="multiple"
      defaultValue={[muscleGroups[0].name]}
      className="w-full"
    >
      {muscleGroups.map((group) => (
        <AccordionItem value={group.name} key={group.name}>
          <AccordionTrigger className="text-xl font-semibold">
            {group.name}
          </AccordionTrigger>
          <AccordionContent>
            <div className="space-y-4">
              {group.exercises.map((exercise) => (
                <ExerciseCard
                  key={exercise.id}
                  exercise={exercise}
                  progress={
                    progress[exercise.id] || { completed: false, notes: '' }
                  }
                  onProgressChange={handleProgressChange}
                />
              ))}
            </div>
          </AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  );
}
