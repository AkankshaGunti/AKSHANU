import { describe, expect, it } from 'vitest';
import { buildEnquiryMessage } from './enquiryMessage';

describe('buildEnquiryMessage', () => {
  it('describes the chosen box in plain words', () => {
    const message = buildEnquiryMessage({ shape: 'heart', chocolate: 'dark', topping: 'pistachio', occasion: 'Birthday' });
    expect(message).toBe(
      'Hello AKSHANU, I would like to enquire about a box of nine hearts in dark chocolate with pistachio, ' +
        'for birthday. Could you confirm availability, price and a delivery slot in Bengaluru?',
    );
  });

  it('names mixed choices without repeating the option label', () => {
    const message = buildEnquiryMessage({ shape: 'mixed', chocolate: 'assorted', topping: 'mixed', occasion: 'Festive gifting' });
    expect(message).toContain('nine mixed shapes in assorted chocolate with a mixed dry-fruit topping');
    expect(message).toContain('for festive gifting.');
  });
});
