import type { BoxConfig, EnquiryDraft, Occasion } from '../../content/types';

export interface Option<T extends string> {
  value: T;
  label: string;
  icon?: 'heart' | 'square' | 'medallion' | 'mixed';
}

export interface OptionGroup<K extends keyof BoxConfig> {
  key: K;
  legend: string;
  options: Option<BoxConfig[K]>[];
}

export const SHAPE_OPTIONS: OptionGroup<'shape'> = {
  key: 'shape',
  legend: 'Shape',
  options: [
    { value: 'heart', label: 'Hearts', icon: 'heart' },
    { value: 'square', label: 'Squares', icon: 'square' },
    { value: 'medallion', label: 'Medallions', icon: 'medallion' },
    { value: 'mixed', label: 'Mixed shapes', icon: 'mixed' },
  ],
};

export const CHOCOLATE_OPTIONS: OptionGroup<'chocolate'> = {
  key: 'chocolate',
  legend: 'Chocolate',
  options: [
    { value: 'dark', label: 'Dark' },
    { value: 'milk', label: 'Milk' },
    { value: 'white', label: 'White' },
    { value: 'assorted', label: 'Assorted' },
  ],
};

export const TOPPING_OPTIONS: OptionGroup<'topping'> = {
  key: 'topping',
  legend: 'Topping',
  options: [
    { value: 'mixed', label: 'Mixed dry fruits' },
    { value: 'pistachio', label: 'Pistachio' },
    { value: 'almond', label: 'Almond' },
    { value: 'cashew', label: 'Cashew' },
  ],
};

export const OCCASIONS: Occasion[] = ['Just because', 'Birthday', 'Anniversary', 'Festive gifting', 'Thank you'];

export const DEFAULT_DRAFT: EnquiryDraft = {
  shape: 'heart',
  chocolate: 'dark',
  topping: 'mixed',
  occasion: 'Birthday',
};
