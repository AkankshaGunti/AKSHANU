export type PieceKind = 'heart' | 'square' | 'medallion';
export type Chocolate = 'dark' | 'milk' | 'white';
export type NutType = 'pistachio' | 'almond' | 'cashew' | 'raisin' | 'rose' | 'apricot' | 'gold';
export type Topping = 'mixed' | 'pistachio' | 'almond' | 'cashew';

export type BoxShape = PieceKind | 'mixed';
export type BoxChocolate = Chocolate | 'assorted';
export type Occasion = 'Just because' | 'Birthday' | 'Anniversary' | 'Festive gifting' | 'Thank you';

export interface BoxConfig {
  shape: BoxShape;
  chocolate: BoxChocolate;
  topping: Topping;
}

export interface EnquiryDraft extends BoxConfig {
  occasion: Occasion;
}

export interface Concept {
  tag: string;
  name: string;
  description: string;
  shown: string;
  shape: BoxShape;
  enquiryPreset: Partial<BoxConfig>;
}

export interface SeamState {
  chocolate: Chocolate;
  name: string;
  toppings: string;
  mix: NutType[];
}

export type ChapterId = 'hero' | 'craft' | 'seam' | 'edit' | 'build' | 'story' | 'enquire';

export interface Chapter {
  id: ChapterId;
  label: string;
}
