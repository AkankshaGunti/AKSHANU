import { describe, expect, it } from 'vitest';
import { whatsappLink } from './whatsapp';

describe('whatsappLink', () => {
  it('opens a chat with the AKSHANU number', () => {
    expect(whatsappLink()).toBe('https://wa.me/918639675420');
  });

  it('prefills the message, encoded for a URL', () => {
    expect(whatsappLink('Hi, a box of nine & more?')).toBe('https://wa.me/918639675420?text=Hi%2C%20a%20box%20of%20nine%20%26%20more%3F');
  });
});
