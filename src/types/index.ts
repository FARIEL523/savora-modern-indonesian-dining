export type MenuItem = {
  id: string;
  category: 'Starters' | 'Main Course' | 'Dessert';
  name: string;
  description: string;
  price: string;
  image: string;
  isSignature?: boolean;
};

export type ExperienceCategory = {
  id: string;
  number: string;
  title: string;
  description: string;
  ctaText: string;
  image: string;
};

export type HeritageRegion = {
  id: string;
  region: string;
  description: string;
  tag: string;
  accent: string;
};

export type ReservationFormState = {
  date: string;
  guests: string;
  time: string;
  name?: string;
  email?: string;
  phone?: string;
  specialRequests?: string;
};
