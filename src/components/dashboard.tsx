
"use client";

import React, { useMemo } from 'react';
import useLocalStorage from '@/hooks/use-local-storage';
import { Progress } from '@/components/ui/progress';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, PieChart, Pie, Cell } from 'recharts';
import { muscleGroups } from '@/lib/data';
import { type Progress as WorkoutProgress } from './exercise-list';
import { format, subDays } from 'date-fns';
import { enUS, arSA, ptBR, de, es } from 'date-fns/locale';
import { useI18n } from '@/lib/i18n';
import { motion } from 'framer-motion';
import { useSettings } from '@/contexts/settings-context';

const COLORS = ['#0088FE', '#00C49F', '#FFBB28', '#FF8042', '#8884d8'];

export function Dashboard() {
  const [progress] = useLocalStorage<WorkoutProgress>('workout-progress', {});
  const { t, locale: i18nLocale } = useI18n();
  const { animationsEnabled } = useSettings();

  const cardAnimationProps = (delay: number) => animationsEnabled ? {
      initial: { opacity: 0, y: 20 },
      animate: { opacity: 1, y: 0 },
      transition: { delay: delay * 0.1, type: 'spring', stiffness: 120 }
  } : {};

  const dateLocale = useMemo(() => ({
    en: enUS,
    ar: arSA,
    pt: ptBR,
    de: de,
    es: es,
  })[i18nLocale] || enUS, [i18nLocale]);


  const stats = useMemo(() => {
    const allExercises = muscleGroups.flatMap(g => g.exercises);
    const completedExercises = Object.entries(progress).filter(([, p]) => p.completed);
    const totalCompleted = completedExercises.length;
    const totalExercises = allExercises.length;
    const completionPercentage = totalExercises > 0 ? (totalCompleted / totalExercises) * 100 : 0;

    const completedByMuscle = muscleGroups.map(group => {
      const groupExerciseIds = group.exercises.map(ex => ex.id);
      const completedInGroup = completedExercises.filter(([id]) => groupExerciseIds.includes(id)).length;
      return { name: t(`exercises.${group.name}`), completed: completedInGroup };
    });

    const weeklyData = Array(7).fill(0).map((_, i) => {
        const day = subDays(new Date(), 6 - i);
        return {
            name: format(day, 'EEE', { locale: dateLocale }),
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
  }, [progress, t, dateLocale]);

  return (
    <div className="w-full space-y-8">
       <div>
          <h2 className="text-3xl font-bold tracking-tight">{t('dashboard.title')}</h2>
          <p className="mt-1 text-muted-foreground">
            {t('dashboard.description')}
          </p>
        </div>

      <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
        <motion.div {...cardAnimationProps(0)}>
            <Card>
            <CardHeader>
                <CardTitle>{t('dashboard.totalCompleted')}</CardTitle>
            </CardHeader>
            <CardContent>
                <p className="text-4xl font-bold">{stats.totalCompleted}</p>
                <p className="text-sm text-muted-foreground">{t('dashboard.totalCompletedSubtitle', { total: stats.totalExercises })}</p>
            </CardContent>
            </Card>
        </motion.div>
        <motion.div {...cardAnimationProps(1)} className="lg:col-span-2">
            <Card>
                <CardHeader>
                    <CardTitle>{t('dashboard.overallProgress')}</CardTitle>
                </CardHeader>
                <CardContent>
                    <Progress value={stats.completionPercentage} className="h-4" />
                    <p className="text-sm text-muted-foreground mt-2">{t('dashboard.overallProgressSubtitle', { percentage: stats.completionPercentage.toFixed(1) })}</p>
                </CardContent>
            </Card>
        </motion.div>
      </div>
      
      <div className="grid gap-4 md:grid-cols-1 lg:grid-cols-5">
        <motion.div {...cardAnimationProps(2)} className="lg:col-span-3">
            <Card>
            <CardHeader>
                <CardTitle>{t('dashboard.workoutsThisWeek')}</CardTitle>
            </CardHeader>
            <CardContent className="h-[300px]">
                <ResponsiveContainer width="100%" height="100%">
                    <BarChart data={stats.weeklyData}>
                        <CartesianGrid strokeDasharray="3 3" />
                        <XAxis dataKey="name" />
                        <YAxis allowDecimals={false} />
                        <Tooltip contentStyle={{ backgroundColor: 'hsl(var(--background))' }}/>
                        <Bar dataKey="completed" fill="hsl(var(--primary))" name={t('dashboard.chartExercises')} />
                    </BarChart>
                </ResponsiveContainer>
            </CardContent>
            </Card>
        </motion.div>
        <motion.div {...cardAnimationProps(3)} className="lg:col-span-2">
            <Card>
            <CardHeader>
                <CardTitle>{t('dashboard.muscleGroupFocus')}</CardTitle>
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
        </motion.div>
      </div>

    </div>
  );
}
