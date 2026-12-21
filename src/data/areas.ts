export interface Area {
  id: string;
  name: string;
  short: string;
  body: string;
  /** Places inside the area, as examples only. */
  places: string[];
}

export const areas: Area[] = [
  {
    id: 'cape-town',
    name: 'Cape Town',
    short: 'City Bowl, Atlantic Seaboard and surrounds',
    body: 'Staying in a city hotel, renting an apartment near the sea or working in the CBD, you can book a mobile massage in Cape Town and skip the drive home afterwards. If you are at a hotel or in a secure building, tell us how visitors sign in.',
    places: ['City Centre', 'Gardens', 'Sea Point', 'Green Point', 'Camps Bay', 'Woodstock'],
  },
  {
    id: 'southern-suburbs',
    name: 'Southern Suburbs',
    short: 'From Observatory to Constantia and beyond',
    body: 'Mobile massage in the Southern Suburbs suits busy homes, where getting out for an hour takes planning. Book for one person, or ask about appointments for two people at the same address.',
    places: ['Claremont', 'Newlands', 'Rondebosch', 'Constantia', 'Wynberg', 'Observatory'],
  },
  {
    id: 'northern-suburbs',
    name: 'Northern Suburbs',
    short: 'Durbanville, Bellville and the N1 corridor',
    body: 'We take enquiries for homes and offices across the Northern Suburbs. For a workplace visit, let us know how many people would like a massage and what sort of room you have available.',
    places: ['Durbanville', 'Bellville', 'Parow', 'Brackenfell', 'Plattekloof', 'Kuils River'],
  },
  {
    id: 'stellenbosch',
    name: 'Stellenbosch',
    short: 'Town, estates and guest houses',
    body: 'A massage in Stellenbosch can come to your guest house after a day on the wine route, or to your home in town. Send the name of the estate or guest house with your enquiry so the trip can be planned.',
    places: ['Stellenbosch Central', 'Die Boord', 'Paradyskloof', 'Technopark'],
  },
  {
    id: 'somerset-west',
    name: 'Somerset West',
    short: 'Somerset West and the Helderberg',
    body: 'Book a massage in Somerset West at home, at your holiday accommodation or at work. The more notice you give, the easier it is to find a time that suits you.',
    places: ['Somerset West Central', 'Helderberg Estate', 'Heldervue', 'Spanish Farm'],
  },
];
