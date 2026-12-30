import type { ImageMetadata } from 'astro';
import linen from '../assets/images/setup-linen.jpg';
import deck from '../assets/images/setup-deck.jpg';
import hotel from '../assets/images/setup-hotel.jpg';

/** Extra words for each massage's own page. The key is the service id. */
export interface ServiceDetail {
  title: string;
  description: string;
  session: string[];
  tips: string[];
  faqs: { q: string; a: string }[];
  /** Banner photo for massages that have no picture of their own. */
  image?: { src: ImageMetadata; alt: string };
}

export const details: Record<string, ServiceDetail> = {
  'deep-tissue-massage': {
    title: 'Deep Tissue Massage Cape Town | Mobile Wellness Touch',
    description: 'Mobile deep tissue massage in Cape Town, at your home, hotel or work. Slow, firm pressure from R500 for 45 minutes. See prices and enquire on WhatsApp.',
    session: [
      'The first few minutes are lighter, so the muscles can warm up before the pressure builds. After that the strokes become slower and more deliberate, following the length of the muscle and pausing where it feels tight.',
      'In a 45 minute session the time goes to the back, neck and shoulders. One hour covers the full body, and 90 minutes leaves room to stay longer on the areas that need it.',
    ],
    tips: ['Point out the tight spots before you start.', 'Ask for more or less pressure at any time.', 'Some people feel a little tender the next day, so plan something quiet afterwards.'],
    faqs: [
      { q: 'Does a deep tissue massage hurt?', a: 'It is firm, and some spots can feel intense. It should not feel sharp or make you hold your breath. If it does, say so and the pressure is reduced.' },
      { q: 'Should I choose 60 or 90 minutes?', a: 'Choose one hour for an even full-body massage. Choose 90 minutes if you want a full body as well as extra time on your back, neck or legs.' },
    ],
  },
  'swedish-massage': {
    title: 'Swedish Massage Cape Town | Mobile Wellness Touch',
    description: 'Relaxing mobile Swedish massage in Cape Town, at your home, hotel or work. Long, flowing strokes from R500 for 45 minutes. Enquire on WhatsApp.',
    session: [
      'Expect long strokes that glide along the back, arms and legs, mixed with gentle kneading. The pace stays steady from start to finish, so there is little to do except settle in.',
      'The 45 minute session is for the back, neck and shoulders. The one hour and 90 minute sessions are classic full-body massages, and the longer one simply moves more slowly.',
    ],
    tips: ['Say if you like quiet or prefer a chat.', 'Mention any place you would rather not have massaged.', 'Leave some free time afterwards so that you can stay relaxed.'],
    faqs: [
      { q: 'Is Swedish massage good for a first massage?', a: 'Yes. The pressure is light to medium and the rhythm is easy to follow, which makes it a comfortable place to start.' },
      { q: 'Can I ask for firmer pressure?', a: 'Yes, you can ask at any time. If you want firm, slow work for the whole session, deep tissue massage is the better choice.' },
    ],
  },
  aromatherapy: {
    title: 'Aromatherapy Massage Cape Town | Mobile Wellness Touch',
    description: 'Mobile aromatherapy massage in Cape Town with scented essential oils, at your home, hotel or work. From R550 for 45 minutes. Enquire on WhatsApp.',
    session: [
      'Essential oils are strong on their own, so they are blended into a carrier oil before they touch the skin. The massage itself is soft and flowing, and the scent builds gently as the oil warms.',
      'Sessions run for 45 minutes, one hour or 90 minutes. The longer sessions suit an evening when you have nowhere else to be.',
    ],
    tips: ['Tell us which scents you love and which you dislike.', 'Mention allergies, asthma, sensitive skin or pregnancy before the appointment.', 'Wear something afterwards that you do not mind getting a little oil on.'],
    faqs: [
      { q: 'Can I have aromatherapy if I have sensitive skin?', a: 'Tell us when you enquire so the oils can be discussed first. If you have had a skin reaction before, check with your doctor or pharmacist.' },
      { q: 'How is aromatherapy different from Swedish massage?', a: 'The strokes are similar. The difference is the scented oil, which is chosen to be part of the experience.' },
    ],
  },
  reflexology: {
    title: 'Reflexology Cape Town | Foot Massage | Mobile Wellness Touch',
    description: 'Mobile reflexology in Cape Town, at your home, hotel or work. Focused foot massage from R450 for 45 minutes. See prices and enquire on WhatsApp.',
    session: [
      'You stay comfortable while the work moves across the soles, arches, heels and toes. Thumbs and fingers press steadily on one small point at a time, rather than gliding over the whole foot.',
      'Choose the 45 minute classic foot massage, or one hour of wellness foot massage if you want a slower session.',
    ],
    tips: ['Only your feet need to be bare.', 'Say so if a point feels tender or ticklish.', 'Mention foot injuries, infections, diabetes or pregnancy when you enquire.'],
    faqs: [
      { q: 'Do I need to undress for reflexology?', a: 'No. Only your shoes and socks come off. Loose trousers that roll up easily are the most comfortable.' },
      { q: 'Can I add reflexology to a back massage?', a: 'Yes. Our combos join a foot massage with back, neck and shoulder work or with a full-body massage, for one listed price.' },
    ],
  },
  'massage-combinations': {
    title: 'Massage Combos Cape Town | Foot and Body | Mobile Wellness Touch',
    description: 'Foot and back or foot and full-body massage combos in Cape Town, at your home, hotel or work. From R600 for one hour. Enquire on WhatsApp.',
    session: [
      'A combo is one appointment in two parts. One part is for your feet, and the other is for your back, neck and shoulders or your full body.',
      'There are three to choose from: one hour split evenly, 90 minutes split evenly, or 90 minutes with half an hour for the feet and a full hour for the body.',
    ],
    tips: ['Say which part you would like first.', 'Pick the longest combo if you want your legs and arms included.', 'You can still ask for more or less pressure in each part.'],
    faqs: [
      { q: 'Which combo is best value for a full-body massage?', a: 'The 30 minute foot and one hour full-body combo is R750 and lasts 90 minutes in total. The other two combos cover the back, neck and shoulders instead of the full body.' },
      { q: 'Can two people share a combo?', a: 'The combos are priced for one person. If you would like appointments for two people at the same address, ask us on WhatsApp.' },
    ],
  },
  'hand-massage': {
    title: 'Hand Massage Cape Town | Mobile Add-on | Mobile Wellness Touch',
    description: 'A 20 minute hand massage for R250, to add to your mobile massage in Cape Town. Slow work across the palms, fingers and wrists. Enquire on WhatsApp.',
    session: ['Each hand gets its own time. The massage starts at the wrist, opens out across the palm and finishes with each finger. It fits easily at the end of a longer massage.'],
    tips: ['Take off rings and watches first.', 'Mention sore joints, cuts or recent injuries.', 'Try it with a head massage for a quiet finish.'],
    faqs: [
      { q: 'Can I book only a hand massage?', a: 'It is listed as an add-on to another massage. If you would like it on its own, ask us on WhatsApp and we will tell you whether we can come.' },
    ],
    image: { src: linen, alt: 'Massage table made up with clean cream and white towels' },
  },
  'head-massage': {
    title: 'Head Massage Cape Town | Mobile Add-on | Mobile Wellness Touch',
    description: 'A 20 minute head massage for R250, to add to your mobile massage in Cape Town. Gentle work on the scalp, temples and neck. Enquire on WhatsApp.',
    session: ['Fingertips move in slow circles over the scalp and temples, then down to the base of the neck. Many people like it last, when the rest of the body has already settled.'],
    tips: ['Say whether you are happy to have oil in your hair.', 'Tell us about braids, extensions or a sensitive scalp.', 'Mention recent head or neck injuries when you enquire.'],
    faqs: [
      { q: 'Will my hair get oily?', a: 'Only if you want oil. Tell us before the massage starts and it can be done without.' },
    ],
    image: { src: hotel, alt: 'Massage table covered with towels and white linen in a bright room' },
  },
  'leg-massage': {
    title: 'Leg Massage Cape Town | Mobile Add-on | Mobile Wellness Touch',
    description: 'A 30 minute leg massage for R300, to add to your mobile massage in Cape Town. Thighs, calves and ankles, with pressure you choose. Enquire on WhatsApp.',
    session: ['Half an hour gives each leg proper attention. The massage works along the thighs and calves and ends at the ankles, with light or firm pressure as you prefer.'],
    tips: ['Tell us if you have just run a race or finished a long hike.', 'Pair it with reflexology or a foot soak.', 'If a leg is swollen, hot or suddenly painful, see a doctor before booking a massage.'],
    faqs: [
      { q: 'Can I have a leg massage if I have varicose veins?', a: 'Tell us when you enquire, and ask your doctor first. The massage may need to avoid some areas, or may not be suitable.' },
    ],
    image: { src: deck, alt: 'Massage table with clean towels on an outdoor deck' },
  },
  'foot-soak-and-scrub': {
    title: 'Foot Soak and Scrub Cape Town | Mobile Wellness Touch',
    description: 'A 20 minute foot soak and scrub for R300, brought to your home, hotel or work in Cape Town. A soft start to a foot massage. Enquire on WhatsApp.',
    session: ['Your feet rest in warm water first. Once the skin has softened, a scrub is worked over the heels, soles and toes, then rinsed away.'],
    tips: ['Have it before a foot massage.', 'Remove toe rings and anklets first.', 'Leave it for another day if you have cuts, blisters or a foot infection.'],
    faqs: [
      { q: 'Can I have a foot soak if I have diabetes?', a: 'Please ask your doctor first and tell us when you enquire. Heat and scrubbing may not be suitable if you have less feeling in your feet.' },
    ],
  },
};
