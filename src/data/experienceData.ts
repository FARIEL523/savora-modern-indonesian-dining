import { ExperienceCategory } from '@/types';

export const experienceCategories: ExperienceCategory[] = [
  {
    id: 'dining-room',
    number: '01',
    title: 'The Dining Room',
    description:
      'Warm textures, intimate lighting, and quiet details create a dining room designed for lingering conversations and memorable evenings.',
    ctaText: 'DISCOVER THE ROOM',
    image: '/images/dining-room.png',
  },
  {
    id: 'chefs-table',
    number: '02',
    title: "The Chef's Table",
    description:
      "Come closer to the craft. Watch each plate take shape and experience the kitchen's rhythm from a seat at the heart of SAVORA.",
    ctaText: 'MEET THE KITCHEN',
    image: '/images/chefs-table.png',
  },
  {
    id: 'private-dining',
    number: '03',
    title: 'Private Dining',
    description:
      'An intimate setting for celebrations, gatherings, and occasions that deserve a table of their own.',
    ctaText: 'INQUIRE',
    image: '/images/private-dining.png',
  },
];
