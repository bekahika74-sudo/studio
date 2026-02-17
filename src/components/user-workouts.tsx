
"use client";

import React, { useState } from 'react';
import useLocalStorage from '@/hooks/use-local-storage';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { PlusCircle, Trash2, Edit } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Label } from '@/components/ui/label';
import { useI18n } from '@/lib/i18n';
import { motion, AnimatePresence } from 'framer-motion';
import { useSettings } from '@/contexts/settings-context';
import { useSound } from '@/hooks/use-sound';

type CustomExercise = {
  id: string;
  name: string;
  reps: string;
  notes: string;
};

function CustomExerciseForm({ onSave, exercise }: { onSave: (exercise: Omit<CustomExercise, 'id'>) => void; exercise?: CustomExercise | null }) {
    const { t } = useI18n();
    const [name, setName] = useState(exercise?.name || '');
    const [reps, setReps] = useState(exercise?.reps || '');
    const [notes, setNotes] = useState(exercise?.notes || '');
    
    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if(!name) return;
        onSave({ name, reps, notes });
    }

    return (
        <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-2">
                <Label htmlFor="name">{t('userWorkouts.form.nameLabel')}</Label>
                <Input id="name" value={name} onChange={e => setName(e.target.value)} placeholder={t('userWorkouts.form.namePlaceholder')} required />
            </div>
            <div className="space-y-2">
                <Label htmlFor="reps">{t('userWorkouts.form.repsLabel')}</Label>
                <Input id="reps" value={reps} onChange={e => setReps(e.target.value)} placeholder={t('userWorkouts.form.repsPlaceholder')} />
            </div>
            <div className="space-y-2">
                <Label htmlFor="notes">{t('userWorkouts.form.notesLabel')}</Label>
                <Textarea id="notes" value={notes} onChange={e => setNotes(e.target.value)} placeholder={t('userWorkouts.form.notesPlaceholder')} />
            </div>
            <DialogFooter>
                <DialogClose asChild>
                    <Button type="submit">{t('userWorkouts.form.save')}</Button>
                </DialogClose>
            </DialogFooter>
        </form>
    )
}

export function UserWorkouts() {
  const [workouts, setWorkouts] = useLocalStorage<CustomExercise[]>('user-workouts', []);
  const [editingWorkout, setEditingWorkout] = useState<CustomExercise | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const { t } = useI18n();
  const { animationsEnabled } = useSettings();
  const playSuccessSound = useSound('/success.mp3');
  const playDeleteSound = useSound('/click.mp3', 0.7);
  
  const simpleId = () => `id_${Date.now()}_${Math.random()}`;

  const handleAddWorkout = (workout: Omit<CustomExercise, 'id'>) => {
    setWorkouts(current => [...current, { ...workout, id: simpleId() }]);
    setIsFormOpen(false);
    playSuccessSound();
  };
  
  const handleEditWorkout = (workout: CustomExercise) => {
    setWorkouts(current => current.map(w => w.id === workout.id ? workout : w));
    setEditingWorkout(null);
    setIsFormOpen(false);
    playSuccessSound();
  }

  const handleDeleteWorkout = (id: string) => {
    playDeleteSound();
    setWorkouts(current => current.filter(w => w.id !== id));
  };
  
  const openEditDialog = (workout: CustomExercise) => {
      setEditingWorkout(workout);
      setIsFormOpen(true);
  }
  
  const openNewDialog = () => {
      setEditingWorkout(null);
      setIsFormOpen(true);
  }
  
  const onSave = (data: Omit<CustomExercise, 'id'>) => {
      if(editingWorkout) {
          handleEditWorkout({ ...data, id: editingWorkout.id });
      } else {
          handleAddWorkout(data);
      }
  }

  return (
    <div className="w-full max-w-4xl mx-auto">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h2 className="text-3xl font-bold tracking-tight">{t('userWorkouts.title')}</h2>
          <p className="mt-1 text-muted-foreground">
            {t('userWorkouts.description')}
          </p>
        </div>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
                <Button onClick={openNewDialog}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  {t('userWorkouts.addWorkout')}
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{editingWorkout ? t('userWorkouts.editWorkout') : t('userWorkouts.addNewWorkout')}</DialogTitle>
                    <DialogDescription>
                        {editingWorkout ? t('userWorkouts.editDescription') : t('userWorkouts.addDescription')}
                    </DialogDescription>
                </DialogHeader>
                <CustomExerciseForm onSave={onSave} exercise={editingWorkout} />
            </DialogContent>
        </Dialog>
      </div>

      {workouts.length > 0 ? (
        <div className="space-y-4">
          <AnimatePresence>
          {workouts.map(workout => (
            <motion.div
                key={workout.id}
                layout
                initial={animationsEnabled ? { opacity: 0, scale: 0.8 } : false}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            >
            <Card>
              <CardHeader>
                <CardTitle>{workout.name}</CardTitle>
                {workout.reps && <CardDescription>{workout.reps}</CardDescription>}
              </CardHeader>
              {workout.notes && (
                <CardContent>
                  <p className="text-sm text-muted-foreground whitespace-pre-wrap">{workout.notes}</p>
                </CardContent>
              )}
              <CardFooter className="flex justify-end gap-2">
                <Button variant="ghost" size="icon" onClick={() => openEditDialog(workout)}>
                    <Edit className="h-4 w-4" />
                </Button>
                <Button variant="ghost" size="icon" className="text-destructive hover:text-destructive" onClick={() => handleDeleteWorkout(workout.id)}>
                    <Trash2 className="h-4 w-4" />
                </Button>
              </CardFooter>
            </Card>
            </motion.div>
          ))}
          </AnimatePresence>
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h3 className="text-lg font-semibold">{t('userWorkouts.noWorkoutsTitle')}</h3>
            <p className="text-sm text-muted-foreground mt-1">{t('userWorkouts.noWorkoutsDescription')}</p>
        </div>
      )}
    </div>
  );
}
