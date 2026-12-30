export interface Area {
  id: string;
  name: string;
  short: string;
  /** Name as it reads in a sentence, such as 'the Southern Suburbs'. */
  within: string;
  /** Title shown in search results. */
  title: string;
  body: string;
  /** Places inside the area, as examples only. */
  places: string[];
  /** Search result text for the area's own page. */
  description: string;
  more: string[];
  tips: string[];
}

export const areas: Area[] = [
  {
    id: 'atlantic-seaboard',
    name: 'City Bowl and Atlantic Seaboard',
    within: 'the City Bowl and Atlantic Seaboard',
    title: 'Mobile Massage Atlantic Seaboard and City Bowl, Cape Town',
    short: 'City Centre, Sea Point, Camps Bay, Hout Bay and nearby',
    body: 'Staying in a city hotel, renting an apartment near the sea or working in the CBD, you can have a massage in your own room and skip the drive home afterwards. If you are at a hotel or in a secure building, tell us how visitors sign in.',
    places: ['Sea Point', 'Green Point', 'Camps Bay', 'City Centre', 'Gardens', 'Woodstock', 'Hout Bay'],
    description: 'Massage at your home, apartment or hotel in Sea Point, Green Point, Camps Bay, Gardens and the City Centre. See prices and send your enquiry on WhatsApp.',
    more: ['After a flight, a long day of meetings or a morning on the mountain, you do not have to go out again. Pick a treatment, tell us where you are staying and suggest a time.', 'Working in the city? Ask about a session at your office, in a meeting room with a door that closes.'],
    tips: ['Hotel guests: ask reception whether outside therapists may visit your room.', 'Share the building name, floor and buzzer number.', 'Tell us which entrance is best for a drop-off.'],
  },
  {
    id: 'southern-suburbs',
    name: 'Southern Suburbs',
    within: 'the Southern Suburbs',
    title: 'Mobile Massage Southern Suburbs, Cape Town',
    short: 'From Observatory to Constantia and beyond',
    body: 'Mobile massage in the Southern Suburbs suits busy homes, where getting out for an hour takes planning. Book for one person, or ask about appointments for two people at the same address.',
    places: ['Claremont', 'Newlands', 'Rondebosch', 'Constantia', 'Wynberg', 'Observatory'],
    description: 'Mobile massage in the Southern Suburbs, including Claremont, Newlands, Rondebosch and Constantia. See prices and send your enquiry on WhatsApp.',
    more: ['An early evening session works well once the children are settled or the working day is done. You go straight from the massage table to your own couch.', 'If two of you would like a massage on the same visit, say so in your enquiry so that enough time can be planned.'],
    tips: ['Clear a space in a bedroom or lounge where you will not be disturbed.', 'Let us know about gates, alarms and dogs.', 'Mention stairs, so carrying the table can be planned.'],
  },
  {
    id: 'northern-suburbs',
    name: 'Northern Suburbs',
    within: 'the Northern Suburbs',
    title: 'Mobile Massage Northern Suburbs, Cape Town',
    short: 'Durbanville, Bellville and the N1 corridor',
    body: 'We take enquiries for homes and offices across the Northern Suburbs. For a workplace visit, let us know how many people would like a massage and what sort of room you have available.',
    places: ['Durbanville', 'Bellville', 'Parow', 'Brackenfell', 'Plattekloof', 'Kuils River'],
    description: 'Mobile massage in the Northern Suburbs, including Durbanville, Bellville, Brackenfell and Plattekloof. See prices and send your enquiry on WhatsApp.',
    more: ['At home, a spare room or a quiet lounge is usually all you need. You choose the music, the temperature and how much you want to talk.', 'For a team, shorter sessions let more people have a turn. Tell us the number of people and the hours you have, and we will let you know what is possible.'],
    tips: ['In an estate, arrange the visitor code before the appointment.', 'For offices, book a private room for the whole visit.', 'Send a location pin on WhatsApp if your street is hard to find.'],
  },
  {
    id: 'western-seaboard',
    name: 'Western Seaboard',
    within: 'the Western Seaboard',
    title: 'Mobile Massage Western Seaboard, Cape Town',
    short: 'Milnerton, Table View, Century City and nearby',
    body: 'Along the coast north of the city, a massage at home means you can keep the sea view and skip the queue on the R27. We take enquiries for houses, apartments, holiday rentals and offices from Century City and Milnerton up to Table View.',
    places: ['Milnerton', 'Table View', 'Century City'],
    description: 'Mobile massage on the Western Seaboard, including Milnerton, Table View and Century City. Book at your home, hotel or office. See prices and enquire online.',
    more: ['The wind decides a lot here. On a south-easter day, an indoor room with the windows shut is far more relaxing than a balcony, however good the view.', 'If you kitesurf, run on the beach or commute into town, tell us what your body has been doing. It helps us suggest the right massage and pressure.'],
    tips: ['For secure complexes, arrange visitor access before the day.', 'Give the building name and floor, as many blocks share one entrance.', 'Morning traffic runs towards the city and afternoon traffic comes back, so midday is easiest.'],
  },
  {
    id: 'stellenbosch',
    name: 'Stellenbosch',
    within: 'Stellenbosch',
    title: 'Mobile Massage in Stellenbosch | Mobile Wellness Touch',
    short: 'Town, estates and guest houses',
    body: 'A massage in Stellenbosch can come to your guest house after a day on the wine route, or to your home in town. Send the name of the estate or guest house with your enquiry so the trip can be planned.',
    places: ['Stellenbosch Central', 'Die Boord', 'Paradyskloof', 'Technopark'],
    description: 'Mobile massage in Stellenbosch at your home, guest house or estate accommodation. See treatments and prices, then send your enquiry on WhatsApp.',
    more: ['It suits a slow weekend away, the day before a wedding or a quiet evening after a day of walking and tasting. If you have been drinking wine, rather plan the massage for the next day.', 'Stellenbosch takes longer to reach than the city, so an enquiry a few days ahead gives the best choice of times.'],
    tips: ['Check that your guest house is happy for a therapist to visit.', 'Give the farm or estate name as well as the road.', 'Suggest two possible times if you can.'],
  },
  {
    id: 'somerset-west',
    name: 'Somerset West',
    within: 'Somerset West',
    title: 'Mobile Massage in Somerset West | Mobile Wellness Touch',
    short: 'Somerset West and the Helderberg',
    body: 'Book a massage in Somerset West at home, at your holiday accommodation or at work. The more notice you give, the easier it is to find a time that suits you.',
    places: ['Somerset West Central', 'Helderberg Estate', 'Heldervue', 'Spanish Farm'],
    description: 'Mobile massage in Somerset West and the Helderberg, at home, at work or where you are staying. See prices and send your enquiry on WhatsApp.',
    more: ['A home session saves the drive along the N2 for something that is meant to be restful. Choose a full-body massage, or keep it short with reflexology and a foot soak.', 'Staying nearby for a holiday or family visit? Tell us the dates you are here and we will look for a time that fits.'],
    tips: ['Share security gate or estate access details early.', 'Choose a room with space to walk around a massage table.', 'Tell us if you are flexible about the day.'],
  },
];
