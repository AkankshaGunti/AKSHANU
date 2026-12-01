import { BRAND } from '../../content/catalog';
import type { BoxChocolate, BoxShape, EnquiryDraft, Topping } from '../../content/types';

const SHAPE_TEXT: Record<BoxShape, string> = {
  heart: 'hearts',
  square: 'squares',
  medallion: 'medallions',
  mixed: 'mixed shapes',
};

const CHOCOLATE_TEXT: Record<BoxChocolate, string> = {
  dark: 'dark chocolate',
  milk: 'milk chocolate',
  white: 'white chocolate',
  assorted: 'assorted chocolate',
};

const TOPPING_TEXT: Record<Topping, string> = {
  mixed: 'a mixed dry-fruit topping',
  pistachio: 'pistachio',
  almond: 'almond',
  cashew: 'cashew',
};

export function buildEnquiryMessage(draft: EnquiryDraft): string {
  return (
    `Hello ${BRAND.name}, I would like to enquire about a box of nine ${SHAPE_TEXT[draft.shape]} ` +
    `in ${CHOCOLATE_TEXT[draft.chocolate]} with ${TOPPING_TEXT[draft.topping]}, ` +
    `for ${draft.occasion.toLowerCase()}. ` +
    `Could you confirm availability, price and a delivery slot in ${BRAND.city}?`
  );
}
