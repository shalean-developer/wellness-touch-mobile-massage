/**
 * THE PRICE LIST. This is the only place prices are written.
 * Edit `price` (whole rand) and the pricing page, homepage, services page,
 * booking form, WhatsApp message and structured data all update.
 * Keep each `id` unchanged: links and tests refer to it.
 */
export interface PriceOption {
  id: string;
  minutes: number;
  /** What the time covers. Leave empty when the price list does not say. */
  detail: string;
  /** South African rand. */
  price: number;
}

export interface PriceGroup {
  id: string;
  name: string;
  options: PriceOption[];
}

export const priceList: PriceGroup[] = [
  {
    id: 'deep-tissue-massage',
    name: 'Deep Tissue Massage',
    options: [
      { id: 'deep-tissue-45', minutes: 45, detail: 'Back, neck and shoulder', price: 500 },
      { id: 'deep-tissue-60', minutes: 60, detail: 'Full body', price: 600 },
      { id: 'deep-tissue-90', minutes: 90, detail: 'Full body', price: 750 },
    ],
  },
  {
    id: 'swedish-massage',
    name: 'Swedish Massage',
    options: [
      { id: 'swedish-45', minutes: 45, detail: 'Back, neck and shoulder', price: 500 },
      { id: 'swedish-60', minutes: 60, detail: 'Classic full body', price: 600 },
      { id: 'swedish-90', minutes: 90, detail: 'Classic full body', price: 800 },
    ],
  },
  {
    id: 'aromatherapy',
    name: 'Aromatherapy',
    options: [
      { id: 'aromatherapy-45', minutes: 45, detail: '', price: 550 },
      { id: 'aromatherapy-60', minutes: 60, detail: 'Full body', price: 650 },
      { id: 'aromatherapy-90', minutes: 90, detail: 'Full body', price: 750 },
    ],
  },
  {
    id: 'reflexology',
    name: 'Reflexology',
    options: [
      { id: 'reflexology-45', minutes: 45, detail: 'Classic foot massage', price: 450 },
      { id: 'reflexology-60', minutes: 60, detail: 'Wellness foot', price: 500 },
    ],
  },
  {
    id: 'combos',
    name: 'Combos',
    options: [
      { id: 'combo-foot30-back30', minutes: 60, detail: '30 minutes foot + 30 minutes back/neck/shoulder', price: 600 },
      { id: 'combo-foot45-back45', minutes: 90, detail: '45 minutes foot + 45 minutes back/neck/shoulder', price: 750 },
      { id: 'combo-foot30-body60', minutes: 90, detail: '30 minutes foot + 1 hour full body', price: 750 },
    ],
  },
  {
    id: 'add-ons',
    name: 'Add-ons',
    options: [
      { id: 'hand-20', minutes: 20, detail: 'Hand massage', price: 250 },
      { id: 'head-20', minutes: 20, detail: 'Head massage', price: 250 },
      { id: 'leg-30', minutes: 30, detail: 'Leg massage', price: 300 },
    ],
  },
  {
    id: 'foot-soak-and-scrub',
    name: 'Foot Soak and Scrub',
    options: [{ id: 'foot-soak-20', minutes: 20, detail: '', price: 300 }],
  },
];

export const formatPrice = (rand: number) => `R${rand}`;

export const formatDuration = (minutes: number) => (minutes === 60 ? '1 hour' : `${minutes} minutes`);

export const findOption = (id: string) => {
  for (const group of priceList) {
    const option = group.options.find((o) => o.id === id);
    if (option) return { group, option };
  }
  return undefined;
};

/** Heading of a row in the price list. Combos and add-ons lead with what they are, the rest with time. */
export const optionTitle = (group: PriceGroup, o: PriceOption) =>
  group.id === 'combos' || group.id === 'add-ons' ? o.detail : formatDuration(o.minutes);

/** Second line of a row in the price list. */
export const optionNote = (group: PriceGroup, o: PriceOption) =>
  group.id === 'combos' ? `${o.minutes} minutes in total` : group.id === 'add-ons' ? formatDuration(o.minutes) : o.detail;

/** Full wording for the booking form and the WhatsApp message. */
export const optionLabel = (group: PriceGroup, o: PriceOption) => {
  if (group.id === 'combos') return `Combo: ${o.detail}`;
  if (group.id === 'add-ons') return `${o.detail} (add-on), ${formatDuration(o.minutes)}`;
  return [group.name, formatDuration(o.minutes), o.detail.toLowerCase()].filter(Boolean).join(', ');
};
