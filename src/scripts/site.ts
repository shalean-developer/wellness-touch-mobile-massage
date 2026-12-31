import { site } from '../data/site';
import { areaMessage, bookingMessage, clean, emailFields, savedFields, todayInSA, validateBooking, whatsappUrl, type Booking } from '../lib/booking';

const $ = <T extends HTMLElement>(id: string) => document.getElementById(id) as T | null;
document.documentElement.classList.add('js');

/* The skip link moves focus itself, so the address stays clean */
document.querySelector('.skip')?.addEventListener('click', (e) => {
  e.preventDefault();
  $('main')?.focus();
  $('main')?.scrollIntoView();
});

/* Mobile navigation */
const menu = document.querySelector<HTMLButtonElement>('.menu');
const nav = $('nav');
const setMenu = (open: boolean) => {
  menu?.setAttribute('aria-expanded', String(open));
  nav?.classList.toggle('on', open);
};
menu?.addEventListener('click', () => setMenu(menu.getAttribute('aria-expanded') !== 'true'));
nav?.addEventListener('click', (e) => { if ((e.target as Element).closest('a')) { setMenu(false); (document.activeElement as HTMLElement | null)?.blur(); } });
document.addEventListener('keydown', (e) => {
  // Escape also closes an open drop-down list by moving focus back to its page link.
  if (e.key === 'Escape') (document.activeElement?.closest('.list')?.previousElementSibling as HTMLElement | null | undefined)?.focus();
  if (e.key === 'Escape' && menu?.getAttribute('aria-expanded') === 'true') { setMenu(false); menu.focus(); }
});
document.addEventListener('click', (e) => { if (!(e.target as Element).closest('.top')) setMenu(false); });

/* Show the listed price of the chosen massage */
const showPrice = (select: HTMLSelectElement) => {
  const quote = document.querySelector(`[data-quote="${select.id}"]`);
  const price = select.selectedOptions[0]?.dataset.price;
  quote?.classList.toggle('empty', !price);
  quote?.querySelector('b')?.replaceChildren(price ?? 'Choose a massage first');
};
const selects = document.querySelectorAll<HTMLSelectElement>('select[name="treatment"]');
selects.forEach((s) => { s.addEventListener('change', () => showPrice(s)); showPrice(s); });

const openWhatsapp = (url: string) => {
  const a = document.createElement('a');
  a.href = url; a.target = '_blank'; a.rel = 'noopener';
  document.body.append(a); a.click(); a.remove();
};

/* Booking enquiry */
const form = $<HTMLFormElement>('booking-form');
const sent = $('booking-sent');
const treatment = $<HTMLSelectElement>('treatment');

const pick = (id: string | null) => {
  if (!id || !treatment || ![...treatment.options].some((o) => o.value === id)) return;
  treatment.value = id;
  showPrice(treatment);
};
const wanted = new URLSearchParams(location.search).get('treatment');
if (wanted) {
  pick(wanted);
  // The choice is in the form now, so the address can go back to its short form.
  history.replaceState(history.state, '', location.pathname);
}


if (form && sent) {
  const fields = ['treatment', 'date', 'time', 'name', 'phone', 'email', 'address', 'notes'] as const;
  const input = (k: string) => form.elements.namedItem(k) as HTMLInputElement;
  const read = () => Object.fromEntries(fields.map((k) => [k, input(k).value])) as unknown as Booking;
  const setError = (k: string, message = '') => {
    const out = $(`${k}-err`);
    if (!out) return;
    out.textContent = message;
    if (message) input(k).setAttribute('aria-invalid', 'true');
    else input(k).removeAttribute('aria-invalid');
  };
  input('date').min = todayInSA();
  let tried = false;
  form.addEventListener('input', (e) => {
    const k = (e.target as HTMLInputElement).name as keyof Booking;
    if (tried) setError(k, validateBooking(read())[k]);
  });

  /** Shows any mistakes, and returns the booking only when there are none. */
  const check = (): Booking | null => {
    tried = true;
    const booking = read();
    const errors = validateBooking(booking);
    fields.forEach((k) => setError(k, errors[k]));
    const first = fields.find((k) => errors[k]);
    if (first) { input(first).focus(); return null; }
    return booking;
  };

  const showSent = (title: string, lead: string, whatsapp: boolean, message: string) => {
    $('sent-title')!.textContent = title;
    $('sent-lead')!.textContent = lead;
    $('sent-actions')!.hidden = !whatsapp;
    $('sent-text')!.textContent = message;
    $('sent-status')!.textContent = '';
    form.hidden = true;
    sent.hidden = false;
    $('sent-title')!.focus({ preventScroll: true });
    sent.scrollIntoView({ block: 'start' });
  };
  const problem = $('send-error')!;
  const sendButton = $<HTMLButtonElement>('send-email');

  /* Saves the request for the business. It never holds up the client: if it fails, the message still goes through. */
  let ref = crypto.randomUUID();
  const save = (booking: Booking) => {
    if (!site.savesBookings) return;
    fetch('/save-booking.php', {
      method: 'POST', keepalive: true, body: new URLSearchParams(savedFields(booking, ref, input('leave_blank').value)),
    }).catch(() => {});
  };

  /* Email: the server passes the enquiry on to the business */
  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!sendButton) { sendOnWhatsapp(); return; }
    const booking = check();
    if (!booking || sendButton.disabled) return;
    problem.hidden = true;
    sendButton.disabled = true;
    sendButton.textContent = 'Sending…';
    try {
      const response = await fetch(form.action, {
        method: 'POST', body: new URLSearchParams(emailFields(booking, input('leave_blank').value)), signal: AbortSignal.timeout(20000),
      });
      const result = await response.json();
      if (!response.ok || result.ok !== true) throw new Error(String(response.status));
      save(booking);
      ref = crypto.randomUUID();
      showSent('Thank you, we have your enquiry', 'We will check your date and time and reply by phone, WhatsApp or email. Your appointment is confirmed only once we have agreed the details with you.', false, bookingMessage(booking));
      form.reset();
      tried = false;
      if (treatment) showPrice(treatment);
    } catch {
      // Nothing typed is lost: the client can use WhatsApp or try again.
      problem.textContent = `Your enquiry could not be sent by email just now. Please use “Send on WhatsApp instead”, or call ${site.phoneDisplay}.`;
      problem.hidden = false;
    } finally {
      sendButton.disabled = false;
      sendButton.textContent = 'Send enquiry';
    }
  });

  const sendOnWhatsapp = () => {
    const booking = check();
    if (!booking) return;
    save(booking);
    const message = bookingMessage(booking);
    const url = whatsappUrl(message);
    $<HTMLAnchorElement>('sent-link')!.href = url;
    showSent('Now press send in WhatsApp', 'Your message is ready. We receive the message only once you press send, and your appointment is confirmed only when we reply and agree the details with you.', true, message);
    openWhatsapp(url);
  };
  $('send-whatsapp')?.addEventListener('click', sendOnWhatsapp);

  $('sent-edit')!.addEventListener('click', () => {
    sent.hidden = true;
    form.hidden = false;
    input('treatment').focus();
  });
  $('sent-copy')!.addEventListener('click', async () => {
    let status = 'Message copied.';
    try { await navigator.clipboard.writeText($('sent-text')!.textContent ?? ''); }
    catch { status = 'Your browser blocked copying. Select the message below instead.'; }
    $('sent-status')!.textContent = status;
  });
}

/* Suburb or town enquiry */
const area = $<HTMLFormElement>('area-form');
area?.addEventListener('submit', (e) => {
  e.preventDefault();
  const place = $<HTMLInputElement>('place')!;
  const ok = clean(place.value).length >= 2;
  $('place-err')!.textContent = ok ? '' : 'Enter your suburb or town.';
  if (!ok) { place.setAttribute('aria-invalid', 'true'); place.focus(); return; }
  place.removeAttribute('aria-invalid');
  const link = $<HTMLAnchorElement>('area-link')!;
  link.href = whatsappUrl(areaMessage(place.value));
  $('area-done')!.hidden = false;
  openWhatsapp(link.href);
});
