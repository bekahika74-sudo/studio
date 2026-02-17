
"use client";

import React, { useMemo } from 'react';
import useLocalStorage from '@/hooks/use-local-storage';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { muscleGroups } from '@/lib/data';
import { type Progress as WorkoutProgress } from './exercise-list';
import { format, subDays } from 'date-fns';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

export function Dashboard() {
  const [progress] = useLocalStorage<WorkoutProgress>('workout-progress', {});

  const stats = useMemo(() => {
    const allExercises = muscleGroups.flatMap(g => g.exercises);
    const completedExercises = Object.entries(progress).filter(([, p]) => p.completed);
    const totalCompleted = completedExercises.length;
    const totalExercises = allExercises.length;
    const completionPercentage = totalExercises > 0 ? (totalCompleted / totalExercises) * 100 : 0;

    const completedByMuscle = muscleGroups.map(group => {
      const groupExerciseIds = group.exercises.map(ex => ex.id);
      const completedInGroup = completedExercises.filter(([id]) => groupExerciseIds.includes(id)).length;
      return { name: group.name, completed: completedInGroup };
    });

    const weeklyData = Array(7).fill(0).map((_, i) => {
        const day = subDays(new Date(), 6 - i);
        return {
            name: format(day, 'EEE'),
            date: day,
            completed: 0
        };
    });

    completedExercises.forEach(([, p]) => {
        if(p.completedAt) {
            const completedDate = new Date(p.completedAt);
            const matchingDay = weeklyData.find(d => format(d.date, 'yyyy-MM-dd') === format(completedDate, 'yyyy-MM-dd'));
            if(matchingDay) {
                matchingDay.completed++;
            }
        }
    });


    return {
      totalCompleted,
      totalExercises,
      completionPercentage,
      completedByMuscle,
      weeklyData,
    };
  }, [progress]);

  return (
    <div className="w-full space-y-8">
       <div>
          <h2 className="text-3xl font-bold tracking-tight">Your Progress</h2>
          <p className="mt-1 text-muted-foreground">
            A summary of your workout history and achievements.
          </p>
        </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Total Completed</CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-4xl font-bold">{stats.totalCompleted}</p>
            <p className="text-sm text-muted-foreground">out of {stats.totalExercises} exercises</p>
          </CardContent>
        </Card>
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Overall Progress</CardTitle>
            </CardHeader>
            <CardContent>
                <Progress value={stats.completionPercentage} className="h-4" />
                <p className="text-sm text-muted-foreground mt-2">{stats.completionPercentage.toFixed(1)}% of all exercises completed</p>
            </CardContent>
        </Card>
      </div>
      
      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-5">
        <Card className="lg:col-span-3">
            <CardHeader>
                <CardTitle>Workouts This Week</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.weeklyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis allowDecimals={false} />
                        <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))' }}/>
                        <Bar dataKey="completed" fill="hsl(var(--primary))" name="Exercises" />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
        <Card className="lg:col-span-2">
            <CardHeader>
                <CardTitle>Muscle Group Focus</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
                 <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                        <Pie
                            data={stats.completedByMuscle.filter(d => d.completed > 0)}
                            dataKey="completed"
                            nameKey="name"
                            cx="50%"
                            cy="50%"
                            outerRadius={80}
                            label
                        >
                            {stats.completedByMuscle.map((entry, index) => (
                                <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                            ))}
                        </Pie>
                        <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))' }} />
                    </PieChart>
                </ResponsiveContainer>
            </CardContent>
        </Card>
      </div>

    </div>
  );
}
