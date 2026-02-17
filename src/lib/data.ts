
export type Exercise = {
  id: string;
  name: string;
  description: string;
  reps: string;
};

export type MuscleGroup = {
  name: string;
  exercises: Exercise[];
};

export const muscleGroups: MuscleGroup[] = [
  {
    name: 'Chest',
    exercises: [
      {
        id: 'chest_1',
        name: 'Push-ups',
        description:
          'A classic bodyweight exercise that works the chest, shoulders, and triceps. Keep your body in a straight line.',
        reps: '3 sets of 10-15 reps',
      },
      {
        id: 'chest_2',
        name: 'Dumbbell Bench Press',
        description:
          'Lie on a flat bench and press dumbbells up from your chest. Great for building chest mass and strength.',
        reps: '3 sets of 8-12 reps',
      },
      {
        id: 'chest_3',
        name: 'Incline Dumbbell Press',
        description:
          'Similar to the flat bench press, but on an inclined bench to target the upper chest more effectively.',
        reps: '3 sets of 8-12 reps',
      },
    ],
  },
  {
    name: 'Back',
    exercises: [
      {
        id: 'back_1',
        name: 'Pull-ups',
        description:
          'A challenging bodyweight exercise that targets the lats and upper back. Use an assisted machine if needed.',
        reps: '3 sets of as many reps as possible',
      },
      {
        id: 'back_2',
        name: 'Bent-over Rows',
        description:
          'Hinge at your hips with a flat back, and pull a barbell or dumbbells towards your lower chest.',
        reps: '3 sets of 8-12 reps',
      },
      {
        id: 'back_3',
        name: 'Lat Pulldowns',
        description:
          'A machine exercise that mimics a pull-up, allowing for adjustable weight to build back width.',
        reps: '3 sets of 10-15 reps',
      },
    ],
  },
  {
    name: 'Legs',
    exercises: [
      {
        id: 'legs_1',
        name: 'Squats',
        description:
          'The king of leg exercises. Works the quads, hamstrings, and glutes. Keep your chest up and back straight.',
        reps: '3 sets of 8-12 reps',
      },
      {
        id: 'legs_2',
        name: 'Lunges',
        description:
          'Step forward with one leg and lower your hips until both knees are bent at a 90-degree angle. Great for single-leg strength.',
        reps: '3 sets of 10-12 reps per leg',
      },
      {
        id: 'legs_3',
        name: 'Leg Press',
        description:
          'A machine-based exercise that allows you to press a heavy weight with your legs, targeting the quads.',
        reps: '3 sets of 10-15 reps',
      },
    ],
  },
  {
    name: 'Shoulders',
    exercises: [
      {
        id: 'shoulders_1',
        name: 'Overhead Press',
        description:
          'Press a barbell or dumbbells from your shoulders to overhead. A fundamental exercise for shoulder strength.',
        reps: '3 sets of 8-12 reps',
      },
      {
        id: 'shoulders_2',
        name: 'Lateral Raises',
        description:
          'Lift dumbbells out to your sides to target the medial (side) deltoids, creating broader shoulders.',
        reps: '3 sets of 12-15 reps',
      },
      {
        id: 'shoulders_3',
        name: 'Face Pulls',
        description:
          'Using a cable machine, pull the rope towards your face, retracting your shoulder blades. Excellent for rear delts and shoulder health.',
        reps: '3 sets of 15-20 reps',
      },
    ],
  },
  {
    name: 'Arms',
    exercises: [
      {
        id: 'arms_1',
        name: 'Bicep Curls',
        description:
          'The classic arm exercise. Use dumbbells or a barbell to curl the weight up, squeezing your biceps.',
        reps: '3 sets of 10-15 reps',
      },
      {
        id: 'arms_2',
        name: 'Tricep Dips',
        description:
          'Using parallel bars or a bench, lower your body by bending your elbows. Targets the triceps.',
        reps: '3 sets of 10-15 reps',
      },
      {
        id: 'arms_3',
        name: 'Hammer Curls',
        description:
          'Similar to bicep curls but with a neutral (hammer) grip. This also works the brachialis muscle underneath the bicep.',
        reps: '3 sets of 10-12 reps',
      },
    ],
  },
];
