import { site } from './site';

export const faqs = [
  {
    q: 'How do I book a mobile massage?',
    a: `Choose a treatment, fill in the booking form and send it to us ${site.formSendsEmail ? 'by email or WhatsApp' : 'on WhatsApp'}. You can also call or message us on ${site.phoneDisplay}.`,
  },
  {
    q: 'How much does a mobile massage cost in Cape Town?',
    a: 'With us, a 45 minute back, neck and shoulder massage is R500 and a one hour full-body Swedish or deep tissue massage is R600. A 90 minute full-body massage is R750 to R800. The full price list is on our pricing page.',
  },
  {
    q: 'Is my appointment confirmed once I send the form?',
    a: 'Not yet. The form sends an enquiry. Your appointment is confirmed only when we reply and agree the date, time and address with you.',
  },
  {
    q: 'Where can the massage take place?',
    a: 'At your home, your hotel or guest house, or your workplace. A quiet, private space with room to move around works best. We can talk through your space on WhatsApp.',
  },
  {
    q: 'What is the difference between Swedish and deep tissue massage?',
    a: 'Swedish massage uses long, flowing strokes with light to medium pressure and is mainly about relaxing. Deep tissue massage is slower and firmer, and spends more time on tight areas.',
  },
  {
    q: 'Do you travel outside Cape Town?',
    a: 'We cover the City Bowl and Atlantic Seaboard, the Southern and Northern Suburbs, the Western Seaboard, Stellenbosch and Somerset West. We welcome enquiries from the rest of South Africa, but those bookings depend on travel arrangements and availability.',
  },
  {
    q: 'What should I tell you before my massage?',
    a: 'Let us know about injuries, recent surgery, pregnancy, allergies, skin conditions or any medical condition. If you are unsure whether massage is suitable for you, ask your doctor first.',
  },
  {
    q: 'Do I pay on the website?',
    a: 'No. This website does not take payments or card details. We discuss payment when we confirm your appointment.',
  },
];
