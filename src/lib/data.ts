
import { PlaceHolderImages } from "./placeholder-images";

export type Exercise = {
  id: string;
  image: string;
  imageHint: string;
};

export type MuscleGroup = {
  name: 'chest' | 'back' | 'legs' | 'shoulders' | 'arms';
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
    name: 'chest',
    exercises: [
      { id: 'chest_1', image: getImageUrl('chest_1'), imageHint: getImageHint('chest_1') },
      { id: 'chest_2', image: getImageUrl('chest_2'), imageHint: getImageHint('chest_2') },
      { id: 'chest_3', image: getImageUrl('chest_3'), imageHint: getImageHint('chest_3') },
      { id: 'chest_4', image: getImageUrl('chest_4'), imageHint: getImageHint('chest_4') },
      { id: 'chest_5', image: getImageUrl('chest_5'), imageHint: getImageHint('chest_5') },
    ],
  },
  {
    name: 'back',
    exercises: [
      { id: 'back_1', image: getImageUrl('back_1'), imageHint: getImageHint('back_1') },
      { id: 'back_2', image: getImageUrl('back_2'), imageHint: getImageHint('back_2') },
      { id: 'back_3', image: getImageUrl('back_3'), imageHint: getImageHint('back_3') },
      { id: 'back_4', image: getImageUrl('back_4'), imageHint: getImageHint('back_4') },
      { id: 'back_5', image: getImageUrl('back_5'), imageHint: getImageHint('back_5') },
    ],
  },
  {
    name: 'legs',
    exercises: [
      { id: 'legs_1', image: getImageUrl('legs_1'), imageHint: getImageHint('legs_1') },
      { id: 'legs_2', image: getImageUrl('legs_2'), imageHint: getImageHint('legs_2') },
      { id: 'legs_3', image: getImageUrl('legs_3'), imageHint: getImageHint('legs_3') },
      { id: 'legs_4', image: getImageUrl('legs_4'), imageHint: getImageHint('legs_4') },
      { id: 'legs_5', image: getImageUrl('legs_5'), imageHint: getImageHint('legs_5') },
    ],
  },
  {
    name: 'shoulders',
    exercises: [
      { id: 'shoulders_1', image: getImageUrl('shoulders_1'), imageHint: getImageHint('shoulders_1') },
      { id: 'shoulders_2', image: getImageUrl('shoulders_2'), imageHint: getImageHint('shoulders_2') },
      { id: 'shoulders_3', image: getImageUrl('shoulders_3'), imageHint: getImageHint('shoulders_3') },
      { id: 'shoulders_4', image: getImageUrl('shoulders_4'), imageHint: getImageHint('shoulders_4') },
      { id: 'shoulders_5', image: getImageUrl('shoulders_5'), imageHint: getImageHint('shoulders_5') },
    ],
  },
  {
    name: 'arms',
    exercises: [
      { id: 'arms_1', image: getImageUrl('arms_1'), imageHint: getImageHint('arms_1') },
      { id: 'arms_2', image: getImageUrl('arms_2'), imageHint: getImageHint('arms_2') },
      { id: 'arms_3', image: getImageUrl('arms_3'), imageHint: getImageHint('arms_3') },
      { id: 'arms_4', image: getImageUrl('arms_4'), imageHint: getImageHint('arms_4') },
      { id: 'arms_5', image: getImageUrl('arms_5'), imageHint: getImageHint('arms_5') },
    ],
  },
];
