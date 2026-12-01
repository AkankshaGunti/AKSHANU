import type { Chocolate, NutType, Topping } from '../content/types';

export const CHOCOLATE_COLORS: Record<Chocolate, string> = {
  dark: '#3A2117',
  milk: '#7A4A2C',
  white: '#EADCC4',
};

export const NUT_COLORS: Record<NutType, string> = {
  pistachio: '#8DAE4C',
  almond: '#B5773F',
  cashew: '#E8CF9E',
  raisin: '#4B1D2A',
  rose: '#9B2F55',
  apricot: '#E39A3B',
  gold: '#E0B24E',
};

export const NUT_HALF_HEIGHT: Record<NutType, number> = {
  pistachio: 0.05,
  almond: 0.035,
  cashew: 0.035,
  raisin: 0.04,
  rose: 0.01,
  apricot: 0.035,
  gold: 0.004,
};

export const TOPPING_MIXES: Record<Topping, NutType[]> = {
  mixed: ['pistachio', 'almond', 'cashew', 'raisin', 'rose', 'apricot'],
  pistachio: ['pistachio', 'pistachio', 'pistachio', 'rose'],
  almond: ['almond', 'almond', 'almond', 'rose'],
  cashew: ['cashew', 'cashew', 'cashew', 'raisin'],
};

export const SEAM_GLOW_COLOR = '#FFC46B';
