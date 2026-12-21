import { expect, test } from 'vitest';
import { formatPrice, optionLabel, priceList } from '../src/data/pricing';

// The approved price list, written out by hand. If prices change on purpose, change them here too.
const approved = {
  'Deep Tissue Massage, 45 minutes, back, neck and shoulder': 'R500',
  'Deep Tissue Massage, 1 hour, full body': 'R600',
  'Deep Tissue Massage, 90 minutes, full body': 'R750',
  'Swedish Massage, 45 minutes, back, neck and shoulder': 'R500',
  'Swedish Massage, 1 hour, classic full body': 'R600',
  'Swedish Massage, 90 minutes, classic full body': 'R800',
  'Aromatherapy, 45 minutes': 'R550',
  'Aromatherapy, 1 hour, full body': 'R650',
  'Aromatherapy, 90 minutes, full body': 'R750',
  'Reflexology, 45 minutes, classic foot massage': 'R450',
  'Reflexology, 1 hour, wellness foot': 'R500',
  'Combo: 30 minutes foot + 30 minutes back/neck/shoulder': 'R600',
  'Combo: 45 minutes foot + 45 minutes back/neck/shoulder': 'R750',
  'Combo: 30 minutes foot + 1 hour full body': 'R750',
  'Hand massage (add-on), 20 minutes': 'R250',
  'Head massage (add-on), 20 minutes': 'R250',
  'Leg massage (add-on), 30 minutes': 'R300',
  'Foot Soak and Scrub, 20 minutes': 'R300',
};

test('the price list matches the approved prices, with nothing added or missing', () => {
  const actual = Object.fromEntries(priceList.flatMap((g) => g.options.map((o) => [optionLabel(g, o), formatPrice(o.price)])));
  expect(actual).toEqual(approved);
});

test('option ids are unique', () => {
  const ids = priceList.flatMap((g) => g.options.map((o) => o.id));
  expect(new Set(ids).size).toBe(ids.length);
});
