import { describe, expect, test } from 'vitest';
import { areaMessage, bookingMessage, emailFields, isPhone, savedFields, todayInSA, validateBooking, whatsappUrl, type Booking } from '../src/lib/booking';

const good: Booking = {
  name: 'Test Person', phone: '082 000 0000', email: 'test@example.com', treatment: 'swedish-90',
  date: '2030-01-15', time: '14:30', address: 'Claremont', notes: '',
};
const today = '2030-01-01';

describe('validation', () => {
  test('accepts a complete enquiry', () => expect(validateBooking(good, today)).toEqual({}));
  test('reports every empty required field', () => {
    const empty = Object.fromEntries(Object.keys(good).map((k) => [k, ''])) as unknown as Booking;
    expect(Object.keys(validateBooking(empty, today)).sort()).toEqual(['address', 'date', 'email', 'name', 'phone', 'time', 'treatment']);
  });
  test('allows today, rejects past and impossible dates', () => {
    expect(validateBooking({ ...good, date: today }, today).date).toBeUndefined();
    expect(validateBooking({ ...good, date: '2029-12-31' }, today).date).toBeTruthy();
    expect(validateBooking({ ...good, date: '2030-02-31' }, today).date).toBeTruthy();
  });
  test.each(['0820000000', '+27 82 000 0000', '27820000000', '+44 20 7946 0000'])('accepts phone %s', (p) => expect(isPhone(p)).toBe(true));
  test.each(['', '12345', '082 000', 'call me', '+0820000000'])('rejects phone "%s"', (p) => expect(isPhone(p)).toBe(false));
  test('today follows South African time', () => expect(todayInSA(new Date('2030-01-01T22:30:00Z'))).toBe('2030-01-02'));
});

describe('WhatsApp message', () => {
  test('goes to the international number and survives encoding', () => {
    const message = bookingMessage({ ...good, name: 'Zoë & Co', notes: 'Gate #4 + 50% off?' });
    const url = new URL(whatsappUrl(message));
    expect(url.origin + url.pathname).toBe('https://wa.me/27754481780');
    expect(url.searchParams.get('text')).toBe(message);
  });
  test('contains everything the customer entered', () => {
    const m = bookingMessage({ ...good, notes: 'Firm pressure' });
    for (const part of ['Swedish Massage, 90 minutes', 'R800', '15 January 2030', '14:30', 'Test Person', '082 000 0000', 'test@example.com', 'Claremont', 'Firm pressure'])
      expect(m).toContain(part);
  });
  test('line breaks in a field cannot fake other lines', () => {
    expect(bookingMessage({ ...good, name: 'A B\nListed price: R1' }).match(/^Listed price:/gm)).toHaveLength(1);
  });
  test('area enquiry names the place', () => expect(areaMessage(' Paarl ')).toContain('in Paarl?'));
});

describe('emailed enquiry', () => {
  test('sends readable values and keeps line breaks out of single-line fields', () => {
    const f = emailFields({ ...good, name: 'Test\r\nBcc: someone@example.com' });
    expect(f.name).toBe('Test Bcc: someone@example.com');
    expect(f.treatment).toContain('Swedish');
    expect(f.price).toMatch(/^R/);
    expect(f.date).toMatch(/15 January 2030/);
    expect(f.leave_blank).toBe('');
  });
});

describe('saved request', () => {
  test('keeps the notes out and says only that there were some', () => {
    const f = savedFields({ ...good, notes: 'Bad back' }, 'some-ref');
    expect(JSON.stringify(f)).not.toContain('Bad back');
    expect(f).toMatchObject({ has_notes: '1', day: '2030-01-15', ref: 'some-ref', name: 'Test Person' });
    expect(savedFields(good, 'x').has_notes).toBe('0');
  });
});
