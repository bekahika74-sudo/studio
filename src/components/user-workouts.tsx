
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

type CustomExercise = {
  id: string;
  name: string;
  reps: string;
  notes: string;
};

function CustomExerciseForm({ onSave, exercise }: { onSave: (exercise: Omit<CustomExercise, 'id'>) => void; exercise?: CustomExercise | null }) {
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
                <Label htmlFor="name">Exercise Name</Label>
                <Input id="name" value={name} onChange={e => setName(e.target.value)} placeholder="e.g., Barbell Curls" required />
            </div>
            <div className="space-y-2">
                <Label htmlFor="reps">Sets / Reps</Label>
                <Input id="reps" value={reps} onChange={e => setReps(e.target.value)} placeholder="e.g., 3 sets of 12 reps" />
            </div>
            <div className="space-y-2">
                <Label htmlFor="notes">Notes</Label>
                <Textarea id="notes" value={notes} onChange={e => setNotes(e.target.value)} placeholder="e.g., Focus on slow, controlled movement" />
            </div>
            <DialogFooter>
                <DialogClose asChild>
                    <Button type="submit">Save Workout</Button>
                </DialogClose>
            </DialogFooter>
        </form>
    )
}

export function UserWorkouts() {
  const [workouts, setWorkouts] = useLocalStorage<CustomExercise[]>('user-workouts', []);
  const [editingWorkout, setEditingWorkout] = useState<CustomExercise | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);
  
  const simpleId = () => `id_${Date.now()}_${Math.random()}`;

  const handleAddWorkout = (workout: Omit<CustomExercise, 'id'>) => {
    setWorkouts(current => [...current, { ...workout, id: simpleId() }]);
    setIsFormOpen(false);
  };
  
  const handleEditWorkout = (workout: CustomExercise) => {
    setWorkouts(current => current.map(w => w.id === workout.id ? workout : w));
    setEditingWorkout(null);
    setIsFormOpen(false);
  }

  const handleDeleteWorkout = (id: string) => {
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
          <h2 className="text-3xl font-bold tracking-tight">My Workouts</h2>
          <p className="mt-1 text-muted-foreground">
            Create and manage your custom exercises and workout routines.
          </p>
        </div>
        <Dialog open={isFormOpen} onOpenChange={setIsFormOpen}>
            <DialogTrigger asChild>
                <Button onClick={openNewDialog}>
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Workout
                </Button>
            </DialogTrigger>
            <DialogContent>
                <DialogHeader>
                    <DialogTitle>{editingWorkout ? 'Edit Workout' : 'Add a New Workout'}</DialogTitle>
                    <DialogDescription>
                        {editingWorkout ? 'Update the details for your custom exercise.' : 'Add a new exercise to your personal list.'}
                    </DialogDescription>
                </DialogHeader>
                <CustomExerciseForm onSave={onSave} exercise={editingWorkout} />
            </DialogContent>
        </Dialog>
      </div>

      {workouts.length > 0 ? (
        <div className="space-y-4">
          {workouts.map(workout => (
            <Card key={workout.id}>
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
          ))}
        </div>
      ) : (
        <div className="text-center py-16 border-2 border-dashed rounded-lg">
            <h3 className="text-lg font-semibold">No custom workouts yet</h3>
            <p className="text-sm text-muted-foreground mt-1">Click "Add Workout" to create your first one.</p>
        </div>
      )}
    </div>
  );
}
