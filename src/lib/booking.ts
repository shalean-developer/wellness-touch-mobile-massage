import { findOption, formatPrice, optionLabel } from '../data/pricing';
import { site } from '../data/site';

export interface Booking {
  name: string;
  phone: string;
  email: string;
  treatment: string;
  date: string;
  time: string;
  address: string;
  notes: string;
}

export type BookingErrors = Partial<Record<keyof Booking, string>>;

/** Collapses control characters and trims, so a field can never break the message layout. */
export const clean = (value: string, max = 200) =>
  value.replace(/\p{Cc}+/gu, ' ').replace(/ {2,}/g, ' ').trim().slice(0, max);

/** Accepts South African numbers (0… or 27…) and other international numbers for visitors. */
export const isPhone = (value: string) => {
  const v = value.replace(/[\s().-]/g, '');
  return /^0\d{9}$/.test(v) || /^\+[1-9]\d{7,14}$/.test(v) || /^27\d{9}$/.test(v);
};

export const isEmail = (value: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(value.trim());

/** Today's date in South Africa as YYYY-MM-DD. */
export const todayInSA = (now = new Date()) =>
  new Date(now.getTime() + 2 * 60 * 60 * 1000).toISOString().slice(0, 10);

const isDate = (iso: string) => {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(iso)) return false;
  const d = new Date(`${iso}T00:00:00Z`);
  return !Number.isNaN(d.getTime()) && d.toISOString().startsWith(iso);
};

export const formatDate = (iso: string) =>
  new Intl.DateTimeFormat('en-GB', {
    weekday: 'long', day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC',
  }).format(new Date(`${iso}T00:00:00Z`));

export function validateBooking(b: Booking, today = todayInSA()): BookingErrors {
  const e: BookingErrors = {};
  if (!findOption(b.treatment)) e.treatment = 'Choose a massage from the list.';
  if (!isDate(b.date)) e.date = 'Choose the date you would like.';
  else if (b.date < today) e.date = 'Choose today or a later date.';
  if (!/^([01]\d|2[0-3]):[0-5]\d$/.test(b.time)) e.time = 'Choose the time you would like.';
  if (clean(b.name).length < 2) e.name = 'Enter your name.';
  if (!isPhone(b.phone)) e.phone = 'Enter a full phone number. Start with + and the country code if it is not South African.';
  if (!isEmail(b.email)) e.email = 'Enter an email address, such as name@example.com.';
  if (clean(b.address).length < 3) e.address = 'Enter your suburb or address.';
  return e;
}

export function bookingMessage(b: Booking): string {
  const found = findOption(b.treatment);
  if (!found) throw new Error(`Unknown treatment: ${b.treatment}`);
  const lines = [
    `Hello ${site.shortName}, I would like to enquire about a mobile massage.`,
    '',
    `Massage: ${optionLabel(found.group, found.option)}`,
    `Listed price: ${formatPrice(found.option.price)}`,
    `Preferred date: ${formatDate(b.date)}`,
    `Preferred time: ${b.time}`,
    '',
    `Name: ${clean(b.name)}`,
    `Phone: ${clean(b.phone)}`,
    `Email: ${clean(b.email)}`,
    `Address/suburb: ${clean(b.address)}`,
  ];
  const notes = clean(b.notes, 600);
  if (notes) lines.push(`Additional information: ${notes}`);
  lines.push('', 'Please let me know if this is available.');
  return lines.join('\n');
}

/** What the contact form posts to send-enquiry.php. */
export const emailFields = (b: Booking, trap = ''): Record<string, string> => {
  const found = findOption(b.treatment);
  if (!found) throw new Error(`Unknown treatment: ${b.treatment}`);
  return {
    treatment: optionLabel(found.group, found.option),
    price: formatPrice(found.option.price),
    date: formatDate(b.date),
    time: b.time,
    name: clean(b.name, 100),
    phone: clean(b.phone, 24),
    email: clean(b.email, 120),
    address: clean(b.address),
    notes: clean(b.notes, 600),
    leave_blank: trap,
  };
};

/** What the contact form posts to save-booking.php. The notes can hold health details, so they stay out of the database. */
export const savedFields = (b: Booking, ref: string, trap = ''): Record<string, string> => {
  const { treatment, price, time, name, phone, email, address, notes, leave_blank } = emailFields(b, trap);
  return { treatment, price, day: b.date, time, name, phone, email, address, has_notes: notes ? '1' : '0', ref, leave_blank };
};

export const areaMessage = (place: string) =>
  `Hello ${site.shortName}, do you offer mobile massage in ${clean(place, 100)}? Please let me know about availability and any travel arrangements.`;

export const whatsappUrl = (message: string) =>
  `https://wa.me/${site.phoneIntl}?text=${encodeURIComponent(message)}`;

export const generalWhatsapp = whatsappUrl(
  `Hello ${site.shortName}, I would like to enquire about a mobile massage.`,
);
