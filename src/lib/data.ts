
import { PlaceHolderImages } from "./placeholder-images";

export type Exercise = {
  id: string;
  name: string;
  description: string;
  reps: string;
  image: string;
  imageHint: string;
};

export type MuscleGroup = {
  name: string;
  exercises: Exercise[];
};

// Helper function to find image URL from placeholder data
const getImageUrl = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    return image ? image.imageUrl : 'https://picsum.photos/seed/placeholder/600/400';
};
const getImageHint = (id: string) => {
    const image = PlaceHolderImages.find(img => img.id === id);
    return image ? image.imageHint : 'exercise fitness';
}

export const muscleGroups: MuscleGroup[] = [
  {
    name: 'Chest',
    exercises: [
      {
        id: 'chest_1',
        name: 'Push-ups',
        description: 'A classic bodyweight exercise that works the chest, shoulders, and triceps. Keep your body in a straight line.',
        reps: '3 sets of 10-15 reps',
        image: getImageUrl('chest_1'),
        imageHint: getImageHint('chest_1'),
      },
      {
        id: 'chest_2',
        name: 'Dumbbell Bench Press',
        description: 'Lie on a flat bench and press dumbbells up from your chest. Great for building chest mass and strength.',
        reps: '3 sets of 8-12 reps',
        image: getImageUrl('chest_2'),
        imageHint: getImageHint('chest_2'),
      },
      {
        id: 'chest_3',
        name: 'Incline Dumbbell Press',
        description: 'Similar to the flat bench press, but on an inclined bench to target the upper chest more effectively.',
        reps: '3 sets of 8-12 reps',
        image: getImageUrl('chest_3'),
        imageHint: getImageHint('chest_3'),
      },
      {
        id: 'chest_4',
        name: 'Dumbbell Flyes',
        description: 'Lying on a bench, hold dumbbells above your chest with a slight bend in the elbows. Lower the weights in a wide arc until you feel a stretch in your chest, then bring them back to the start.',
        reps: '3 sets of 12-15 reps',
        image: getImageUrl('chest_4'),
        imageHint: getImageHint('chest_4'),
      },
      {
        id: 'chest_5',
        name: 'Cable Crossover',
        description: 'Stand between two high-pulley cables. Grab the handles and, with a slight bend in your elbows, bring your hands together in front of your chest in a hugging motion.',
        reps: '3 sets of 12-15 reps',
        image: getImageUrl('chest_5'),
        imageHint: getImageHint('chest_5'),
      },
    ],
  },
  {
    name: 'Back',
    exercises: [
      {
        id: 'back_1',
        name: 'Pull-ups',
        description: 'A challenging bodyweight exercise that targets the lats and upper back. Use an assisted machine if needed.',
        reps: '3 sets of as many reps as possible',
        image: getImageUrl('back_1'),
        imageHint: getImageHint('back_1'),
      },
      {
        id: 'back_2',
        name: 'Bent-over Rows',
        description: 'Hinge at your hips with a flat back, and pull a barbell or dumbbells towards your lower chest.',
        reps: '3 sets of 8-12 reps',
        image: getImageUrl('back_2'),
        imageHint: getImageHint('back_2'),
      },
      {
        id: 'back_3',
        name: 'Lat Pulldowns',
        description: 'A machine exercise that mimics a pull-up, allowing for adjustable weight to build back width.',
        reps: '3 sets of 10-15 reps',
        image: getImageUrl('back_3'),
        imageHint: getImageHint('back_3'),
      },
      {
        id: 'back_4',
        name: 'T-Bar Row',
        description: 'Using a T-bar machine or a barbell in a landmine setup, pull the weight towards your chest, squeezing your back muscles.',
        reps: '3 sets of 8-12 reps',
        image: getImageUrl('back_4'),
        imageHint: getImageHint('back_4'),
      },
      {
        id: 'back_5',
        name: 'Seated Cable Rows',
        description: 'Sit at a cable station with your feet on the platform. Pull the handle towards your waist, keeping your back straight.',
        reps: '3 sets of 10-15 reps',
        image: getImageUrl('back_5'),
        imageHint: getImageHint('back_5'),
      },
    ],
  },
  {
    name: 'Legs',
    exercises: [
      {
        id: 'legs_1',
        name: 'Squats',
        description: 'The king of leg exercises. Works the quads, hamstrings, and glutes. Keep your chest up and back straight.',
        reps: '3 sets of 8-12 reps',
        image: getImageUrl('legs_1'),
        imageHint: getImageHint('legs_1'),
      },
      {
        id: 'legs_2',
        name: 'Lunges',
        description: 'Step forward with one leg and lower your hips until both knees are bent at a 90-degree angle. Great for single-leg strength.',
        reps: '3 sets of 10-12 reps per leg',
        image: getImageUrl('legs_2'),
        imageHint: getImageHint('legs_2'),
      },
      {
        id: 'legs_3',
        name: 'Leg Press',
        description: 'A machine-based exercise that allows you to press a heavy weight with your legs, targeting the quads.',
        reps: '3 sets of 10-15 reps',
        image: getImageUrl('legs_3'),
        imageHint: getImageHint('legs_3'),
      },
      {
        id: 'legs_4',
        name: 'Romanian Deadlifts',
        description: 'Stand with a barbell or dumbbells and hinge at your hips, keeping your legs mostly straight. Lower the weight until you feel a stretch in your hamstrings.',
        reps: '3 sets of 10-12 reps',
        image: getImageUrl('legs_4'),
        imageHint: getImageHint('legs_4'),
      },
      {
        id: 'legs_5',
        name: 'Calf Raises',
        description: 'Stand on a flat surface or a step and press through the balls of your feet to raise your heels. Hold, then lower.',
        reps: '4 sets of 15-20 reps',
        image: getImageUrl('legs_5'),
        imageHint: getImageHint('legs_5'),
      },
    ],
  },
  {
    name: 'Shoulders',
    exercises: [
      {
        id: 'shoulders_1',
        name: 'Overhead Press',
        description: 'Press a barbell or dumbbells from your shoulders to overhead. A fundamental exercise for shoulder strength.',
        reps: '3 sets of 8-12 reps',
        image: getImageUrl('shoulders_1'),
        imageHint: getImageHint('shoulders_1'),
      },
      {
        id: 'shoulders_2',
        name: 'Lateral Raises',
        description: 'Lift dumbbells out to your sides to target the medial (side) deltoids, creating broader shoulders.',
        reps: '3 sets of 12-15 reps',
        image: getImageUrl('shoulders_2'),
        imageHint: getImageHint('shoulders_2'),
      },
      {
        id: 'shoulders_3',
        name: 'Face Pulls',
        description: 'Using a cable machine, pull the rope towards your face, retracting your shoulder blades. Excellent for rear delts and shoulder health.',
        reps: '3 sets of 15-20 reps',
        image: getImageUrl('shoulders_3'),
        imageHint: getImageHint('shoulders_3'),
      },
      {
        id: 'shoulders_4',
        name: 'Front Raises',
        description: 'Hold dumbbells in front of your thighs and raise them straight in front of you to shoulder height.',
        reps: '3 sets of 10-15 reps',
        image: getImageUrl('shoulders_4'),
        imageHint: getImageHint('shoulders_4'),
      },
      {
        id: 'shoulders_5',
        name: 'Shrugs',
        description: 'Hold heavy dumbbells or a barbell and elevate your shoulders towards your ears. Targets the trapezius muscles.',
        reps: '3 sets of 12-15 reps',
        image: getImageUrl('shoulders_5'),
        imageHint: getImageHint('shoulders_5'),
      },
    ],
  },
  {
    name: 'Arms',
    exercises: [
      {
        id: 'arms_1',
        name: 'Bicep Curls',
        description: 'The classic arm exercise. Use dumbbells or a barbell to curl the weight up, squeezing your biceps.',
        reps: '3 sets of 10-15 reps',
        image: getImageUrl('arms_1'),
        imageHint: getImageHint('arms_1'),
      },
      {
        id: 'arms_2',
        name: 'Tricep Dips',
        description: 'Using parallel bars or a bench, lower your body by bending your elbows. Targets the triceps.',
        reps: '3 sets of 10-15 reps',
        image: getImageUrl('arms_2'),
        imageHint: getImageHint('arms_2'),
      },
      {
        id: 'arms_3',
        name: 'Hammer Curls',
        description: 'Similar to bicep curls but with a neutral (hammer) grip. This also works the brachialis muscle underneath the bicep.',
        reps: '3 sets of 10-12 reps',
        image: getImageUrl('arms_3'),
        imageHint: getImageHint('arms_3'),
      },
      {
        id: 'arms_4',
        name: 'Tricep Pushdowns',
        description: 'Using a high cable pulley with a rope or bar attachment, push the weight down until your arms are fully extended.',
        reps: '3 sets of 12-15 reps',
        image: getImageUrl('arms_4'),
        imageHint: getImageHint('arms_4'),
      },
      {
        id: 'arms_5',
        name: 'Preacher Curls',
        description: 'Using a preacher bench, curl a dumbbell or EZ-bar to isolate the biceps.',
        reps: '3 sets of 10-12 reps',
        image: getImageUrl('arms_5'),
        imageHint: getImageHint('arms_5'),
      },
    ],
  },
];
