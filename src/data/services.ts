import type { ImageMetadata } from 'astro';
import cradle from '../assets/images/cradle.jpg';
import towels from '../assets/images/towels.jpg';
import oils from '../assets/images/oils.jpg';
import roller from '../assets/images/roller.jpg';
import throwImg from '../assets/images/throw.jpg';
import foot from '../assets/images/foot.jpg';
import balm from '../assets/images/balm.jpg';

export interface Service {
  id: string;
  name: string;
  /** One line for cards and lists. */
  summary: string;
  body: string[];
  pressure?: string;
  suits: string;
  /** Ids from pricing.ts */
  options: string[];
  image?: ImageMetadata;
  alt?: string;
}

export const services: Service[] = [
  {
    id: 'deep-tissue-massage',
    name: 'Deep Tissue Massage',
    summary: 'Slow, firm work for people who like real pressure.',
    body: [
      'Deep tissue massage uses slower strokes and firmer pressure than a classic relaxation massage. The session starts by warming the muscles, then spends longer on the places that feel tight, often the shoulders, upper back and hips.',
      'Firm should never mean unbearable. Speak up at any point and the pressure can be eased.',
    ],
    pressure: 'Firm, adjusted as you go',
    suits: 'Desk-bound shoulders, active people, and anyone who finds light massage too gentle',
    options: ['deep-tissue-45', 'deep-tissue-60', 'deep-tissue-90'],
    image: cradle,
    alt: 'Massage table with a face cradle, cream linen and rolled towels beside a green panelled wall',
  },
  {
    id: 'swedish-massage',
    name: 'Swedish Massage',
    summary: 'The classic massage, with long, flowing strokes.',
    body: [
      'Swedish massage is the one most people picture: long gliding strokes, gentle kneading and an even, unhurried rhythm. It is an easy place to start if you have never had a massage before.',
      'Choose 45 minutes for the back, neck and shoulders, or a full-body session if you want time to switch off properly.',
    ],
    pressure: 'Light to medium',
    suits: 'First-timers, slow evenings, and anyone who simply wants to relax',
    options: ['swedish-45', 'swedish-60', 'swedish-90'],
    image: towels,
    alt: 'Stack of cream and emerald towels with a small bowl of massage oil',
  },
  {
    id: 'aromatherapy',
    name: 'Aromatherapy',
    summary: 'A gentle massage with scented essential oils.',
    body: [
      'Aromatherapy pairs a soft, flowing massage with essential oils blended into a carrier oil. The scent is as much a part of the session as the touch.',
      'Tell us about allergies, sensitive skin, asthma or pregnancy when you enquire, so that the oils can be discussed before your appointment.',
    ],
    pressure: 'Light to medium',
    suits: 'People who love fragrance and want a calm, gentle session',
    options: ['aromatherapy-45', 'aromatherapy-60', 'aromatherapy-90'],
    image: oils,
    alt: 'Amber bottles of massage oil on a wooden tray with green leaves and a lit candle',
  },
  {
    id: 'reflexology',
    name: 'Reflexology',
    summary: 'Focused thumb and finger pressure on the feet.',
    body: [
      'Our reflexology sessions concentrate on the feet. Traditional practice links points on the foot to other parts of the body, and the session works across them with steady thumb and finger pressure.',
      'We offer it as a relaxing foot treatment. It does not diagnose or treat medical conditions.',
    ],
    pressure: 'Medium, focused on the feet',
    suits: 'Long days standing, travellers, and people who prefer a foot treatment to a body massage',
    options: ['reflexology-45', 'reflexology-60'],
    image: roller,
    alt: 'Wooden foot roller on a table with rolled towels and a bowl of oil',
  },
  {
    id: 'massage-combinations',
    name: 'Massage Combinations',
    summary: 'Feet plus back, or feet plus full body, in one visit.',
    body: [
      'Combos join a foot massage with either back, neck and shoulder work or a full-body massage. You get one appointment, one price and no need to choose between the two.',
    ],
    suits: 'Anyone torn between a foot massage and a back massage',
    options: ['combo-foot30-back30', 'combo-foot45-back45', 'combo-foot30-body60'],
    image: throwImg,
    alt: 'Massage table dressed in cream linen with an emerald throw and rolled towels in afternoon light',
  },
  {
    id: 'hand-massage',
    name: 'Hand Massage',
    summary: 'Palms, fingers and wrists.',
    body: ['Slow work across the palms, fingers and wrists. A welcome extra if you type, drive or work with your hands all day.'],
    suits: 'Adding to a longer massage',
    options: ['hand-20'],
  },
  {
    id: 'head-massage',
    name: 'Head Massage',
    summary: 'Scalp, temples and the base of the neck.',
    body: ['Light, rhythmic pressure over the scalp, temples and the base of the neck. It makes a quiet last twenty minutes to a longer massage.'],
    suits: 'Finishing a session gently',
    options: ['head-20'],
  },
  {
    id: 'leg-massage',
    name: 'Leg Massage',
    summary: 'Thighs, calves and ankles.',
    body: ['Thirty minutes on the thighs, calves and ankles, with the pressure set to your liking. It pairs well with reflexology or a foot soak.'],
    suits: 'Runners, hikers and people on their feet all day',
    options: ['leg-30'],
  },
  {
    id: 'foot-soak-and-scrub',
    name: 'Foot Soak and Scrub',
    summary: 'A warm soak and an exfoliating scrub.',
    body: [
      'A warm soak softens the skin, and a scrub then buffs away roughness and leaves your feet feeling smooth and fresh. It works on its own, and it is a lovely way to begin a foot massage.',
      'Please mention broken skin, foot infections or diabetes when you enquire.',
    ],
    suits: 'Tired feet, sandal season and a small treat between bigger ones',
    options: ['foot-soak-20'],
    image: foot,
    alt: 'Green foot bath with floating petals beside a folded towel and a bowl of salts',
  },
];

export const extrasImage = { image: balm, alt: 'Open jar of balm with a gold lid, an oil bottle and folded towels' };
