import type { Chapter, Concept, SeamState } from './types';

export const BRAND = {
  name: 'AKSHANU',
  instagram: 'https://www.instagram.com/akshanu.chocolates/',
  whatsappNumber: '918639675420',
  city: 'Bengaluru',
};

export const CHAPTERS: Chapter[] = [
  { id: 'hero', label: 'Home' },
  { id: 'craft', label: 'The craft' },
  { id: 'seam', label: 'One heart' },
  { id: 'edit', label: 'The edit' },
  { id: 'build', label: 'Build a box' },
  { id: 'story', label: 'Our story' },
  { id: 'enquire', label: 'Enquire' },
];

export const CONCEPTS: Concept[] = [
  {
    tag: 'Signature',
    name: 'The Heart Edit',
    description: 'Heart-shaped chocolate pieces finished with a generous dry-fruit topping.',
    shown: 'Shown: heart, milk chocolate, pistachio, rose petal and gold leaf',
    shape: 'heart',
    enquiryPreset: { shape: 'heart', chocolate: 'milk' },
  },
  {
    tag: 'Crunch and craft',
    name: 'Mewa Medallions',
    description: 'Round chocolate bites with a colourful mix of chopped nuts and dried fruit.',
    shown: 'Shown: medallion, milk chocolate, mixed mewa',
    shape: 'medallion',
    enquiryPreset: { shape: 'medallion', chocolate: 'milk', topping: 'mixed' },
  },
  {
    tag: 'For giving',
    name: 'The Celebration Box',
    description: 'A curated assortment designed for birthdays, thank-yous and special moments.',
    shown: 'Shown: assorted shapes in dark, milk and white',
    shape: 'mixed',
    enquiryPreset: { shape: 'mixed', chocolate: 'assorted' },
  },
  {
    tag: 'Rich and bold',
    name: 'Dark Cocoa Crunch',
    description: 'A dark-chocolate concept finished with a crunchy nut topping.',
    shown: 'Shown: square, dark chocolate, almond and cashew',
    shape: 'square',
    enquiryPreset: { shape: 'square', chocolate: 'dark', topping: 'almond' },
  },
  {
    tag: 'Creamy favourite',
    name: 'Milk Chocolate Mewa',
    description: 'A creamy milk-chocolate concept paired with a mixed dry-fruit finish.',
    shown: 'Shown: square, milk chocolate, mixed dry fruit',
    shape: 'square',
    enquiryPreset: { shape: 'square', chocolate: 'milk', topping: 'mixed' },
  },
  {
    tag: 'Little indulgences',
    name: 'Petite Chocolate Bites',
    description: 'Small-format assorted bites for sharing, sampling or everyday treats.',
    shown: 'Shown: six small medallions, assorted',
    shape: 'medallion',
    enquiryPreset: { shape: 'medallion', chocolate: 'assorted' },
  },
];

export const SEAM_STATES: SeamState[] = [
  {
    chocolate: 'dark',
    name: 'Dark',
    toppings: 'Pistachio, rose petal and gold leaf',
    mix: ['pistachio', 'pistachio', 'rose', 'pistachio', 'gold', 'rose'],
  },
  {
    chocolate: 'milk',
    name: 'Milk',
    toppings: 'Mixed mewa: almond, cashew, raisin, apricot',
    mix: ['almond', 'cashew', 'raisin', 'apricot', 'pistachio', 'almond'],
  },
  {
    chocolate: 'white',
    name: 'White',
    toppings: 'Almond, rose petal and pistachio',
    mix: ['almond', 'almond', 'rose', 'pistachio', 'rose', 'almond'],
  },
];
