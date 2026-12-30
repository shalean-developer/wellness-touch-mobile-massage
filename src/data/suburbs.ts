/**
 * One entry per suburb page. Write every entry from scratch about the place itself:
 * Google treats copies with only the name changed as spam. Keep to facts that can be checked.
 */
export interface Suburb {
  id: string;
  /** Id of the area it belongs to. */
  area: string;
  name: string;
  intro: string;
  description: string;
  /** Heading above the main text, about this place only. */
  heading: string;
  body: string[];
  access: string[];
  /** Three massages that suit this place, with a reason. */
  picks: { service: string; why: string }[];
  faqs: { q: string; a: string }[];
  /** Ids of neighbouring suburb pages. */
  near: string[];
}

export const suburbs: Suburb[] = [
  {
    id: 'sea-point', area: 'atlantic-seaboard', name: 'Sea Point',
    intro: 'A massage in your flat or hotel room, a few steps from the Promenade.',
    description: 'Mobile massage in Sea Point, at your flat, hotel or holiday rental near the Promenade. Swedish, deep tissue and reflexology from R450. Enquire on WhatsApp.',
    heading: 'Massage in a Sea Point apartment',
    body: [
      'Sea Point is mostly apartment living, from older blocks around Main Road and Regent Road to newer buildings facing the sea. That suits a mobile massage well. A lounge with the coffee table pushed aside is usually enough space, and you can keep the sliding door open for the sound of the waves.',
      'Many people here walk, run or cycle the Promenade before or after work. If your calves and hips are the ones complaining, say so when you book, and more of the session can go there.',
    ],
    access: ['Give the name of the block as well as the street number, because several buildings look alike.', 'Tell us whether there is a doorman, an intercom or a lift that needs a tag.', 'Street parking near Beach Road fills up on sunny days, so a visitor bay helps if your building has one.'],
    picks: [{ service: 'deep-tissue-massage', why: 'For legs and hips after a Promenade run.' }, { service: 'swedish-massage', why: 'For a slow evening at home with the balcony door open.' }, { service: 'reflexology', why: 'For feet that have walked to Camps Bay and back.' }],
    faqs: [{ q: 'Is a small Sea Point flat big enough for a massage table?', a: 'Often, yes. The therapist needs to be able to walk around the table. Send us a photo of the room on WhatsApp and we will tell you honestly whether it will work.' }, { q: 'Can I book for the evening after work?', a: 'You can ask for any time. Tell us the earliest you will be home and a second option, and we will reply with what is available.' }],
    near: ['green-point', 'camps-bay', 'city-centre'],
  },
  {
    id: 'green-point', area: 'atlantic-seaboard', name: 'Green Point',
    intro: 'Between the stadium, the park and the Waterfront, without the traffic.',
    description: 'Mobile massage in Green Point, close to the V&A Waterfront and Cape Town Stadium. Book at your apartment, guest house or hotel. See prices and enquire on WhatsApp.',
    heading: 'Massage near the stadium and the Waterfront',
    body: [
      'Green Point is where a lot of visitors base themselves. The V&A Waterfront, Cape Town Stadium and Green Point Urban Park are all close by, which makes for long days on your feet. A massage in your room means the day can end there.',
      'Residents book for the same reason. After a week of work in the city, it is easier to have the table come up in the lift than to go out again.',
    ],
    access: ['Check the stadium calendar. On match and concert days, roads close and traffic is slow, so we may suggest another time.', 'For guest houses, let the owner know that a therapist is visiting.', 'If your entrance is on a side street, send a location pin.'],
    picks: [{ service: 'reflexology', why: 'After a day around the Waterfront.' }, { service: 'massage-combinations', why: 'Feet first, then back and shoulders, in one visit.' }, { service: 'swedish-massage', why: 'For the first evening after a long flight.' }],
    faqs: [{ q: 'Can you come on a day with an event at the stadium?', a: 'Sometimes, but it depends on road closures and timing. Mention the event when you enquire. A morning appointment, or the day before, is usually simpler.' }, { q: 'Do you visit guest houses in Green Point?', a: 'Yes, as long as the guest house is happy for an outside therapist to come to your room. Please ask them before you book.' }],
    near: ['sea-point', 'city-centre', 'gardens'],
  },
  {
    id: 'camps-bay', area: 'atlantic-seaboard', name: 'Camps Bay',
    intro: 'For villas, holiday rentals and homes below the Twelve Apostles.',
    description: 'Mobile massage in Camps Bay, at your villa, holiday rental or home. Relax after the beach without driving anywhere. See prices and enquire on WhatsApp.',
    heading: 'Massage at your Camps Bay villa or home',
    body: [
      'Camps Bay is made for staying put. You have the beach in front, the Twelve Apostles behind, and very little reason to get into a car. A massage at the villa fits a slow day, and a covered deck can work as well as a bedroom if there is no wind.',
      'If a few of you are sharing a house, ask about one session after another on the same day. Tell us how many people and roughly how long each would like, and we will let you know what is possible.',
    ],
    access: ['In summer, the roads into Camps Bay are busy from late morning. An early or later slot is often easier.', 'Many houses are built up the slope. Tell us about steps between the parking and the room.', 'Villa guests should send the name of the managing agent if the gate needs a code from them.'],
    picks: [{ service: 'swedish-massage', why: 'The holiday choice: slow, flowing and unhurried.' }, { service: 'aromatherapy', why: 'For a quiet evening after a day in the sun.' }, { service: 'foot-soak-and-scrub', why: 'For feet that have been in sand all week.' }],
    faqs: [{ q: 'Can I have a massage if I am sunburnt?', a: 'Please wait until the burn has settled, because pressure and oil on burnt skin hurt. If only your shoulders are red, ask about reflexology instead.' }, { q: 'Can the massage be outside on the deck?', a: 'It can, if the deck is level, shaded, private and out of the wind. It is worth having an indoor room ready in case the south-easter picks up.' }],
    near: ['sea-point', 'gardens', 'city-centre'],
  },
  {
    id: 'city-centre', area: 'atlantic-seaboard', name: 'Cape Town City Centre',
    intro: 'For hotels, apartments and offices in the CBD.',
    description: 'Mobile massage in the Cape Town City Centre, at your hotel, apartment or office in the CBD. Deep tissue, Swedish and more from R450. Enquire on WhatsApp.',
    heading: 'Massage in the CBD, between meetings or after them',
    body: [
      'The City Centre is a mix of hotels, offices and converted apartment buildings. If you are here for a conference or a few days of meetings, a massage in your hotel room is a good use of the hour before dinner. There is nothing to find and nowhere to walk back from afterwards.',
      'Working in the CBD? A 45 minute back, neck and shoulder massage fits into a long lunch, provided there is a meeting room with a door that closes.',
    ],
    access: ['Hotels: ask reception how a visiting therapist should sign in.', 'Office towers: register the visit with security and tell us which floor.', 'Let us know the nearest parking garage or loading zone, since street bays are limited on weekdays.'],
    picks: [{ service: 'deep-tissue-massage', why: 'For shoulders that have spent the week over a laptop.' }, { service: 'swedish-massage', why: 'For travellers who mainly need to sleep well.' }, { service: 'head-massage', why: 'A 20 minute add-on after a day of screens.' }],
    faqs: [{ q: 'Can I book a massage during a conference in Cape Town?', a: 'Yes. Send the hotel name, the dates you are here and the gaps in your programme. Evenings are popular, so it helps to ask before you travel.' }, { q: 'Do you offer massages at offices in the City Centre?', a: 'Yes, for one person or a team. Tell us the number of people, the hours you have and what kind of room is free.' }],
    near: ['gardens', 'green-point', 'woodstock'],
  },
  {
    id: 'gardens', area: 'atlantic-seaboard', name: 'Gardens',
    intro: 'Below the mountain, close to Kloof Street.',
    description: 'Mobile massage in Gardens, Cape Town, at your home, guest house or apartment near Kloof Street. Good after Table Mountain or Lion’s Head. Enquire on WhatsApp.',
    heading: 'Massage after the mountain',
    body: [
      'Gardens sits between the city and Table Mountain, so plenty of people come home here with tired legs. Platteklip Gorge is hard on the knees and calves on the way down, and Lion’s Head is not much kinder. A massage the same evening or the next day gives those muscles some attention.',
      'It is also an area of guest houses, older homes and apartments around Kloof Street, where a quiet hour indoors is a pleasant change from the restaurants outside.',
    ],
    access: ['Some streets are steep and narrow. Tell us the best place to stop and unload a table.', 'In older houses, mention stairs and tight passages.', 'If your gate is on a lane behind the house, send a pin.'],
    picks: [{ service: 'deep-tissue-massage', why: 'For calves and thighs after Platteklip Gorge.' }, { service: 'leg-massage', why: 'Half an hour added to any massage, just for the legs.' }, { service: 'swedish-massage', why: 'If you would rather relax than work on anything.' }],
    faqs: [{ q: 'Should I have a massage on the same day as a big hike?', a: 'You can, but keep the pressure gentle if your legs are very sore. Many people prefer deep tissue a day or two later. Do not book a massage on a fresh injury.' }, { q: 'Do you also visit Tamboerskloof, Oranjezicht and Vredehoek?', a: 'They are right next to Gardens, so please ask. Send your street name on WhatsApp and we will confirm.' }],
    near: ['city-centre', 'woodstock', 'camps-bay'],
  },
  {
    id: 'woodstock', area: 'atlantic-seaboard', name: 'Woodstock',
    intro: 'For studios, lofts and terraced homes.',
    description: 'Mobile massage in Woodstock, Cape Town, at your home, loft, studio or office. Helpful for people who stand or make things all day. Enquire on WhatsApp.',
    heading: 'Massage for people who work with their hands',
    body: [
      'Woodstock is full of studios, workshops, kitchens and creative offices, many of them around Albert Road and the Old Biscuit Mill. Standing at a bench or leaning over a table all day has its own kind of ache, usually in the lower back, forearms and hands.',
      'At home, the Victorian terraces can be narrow, but a front room with the sofa moved back is often just right. In a loft, we need a corner that can be made private.',
    ],
    access: ['Say whether we should use the street door or a parking area behind the building.', 'In a shared building, give the unit number and a phone number that works at the gate.', 'Weekend markets bring extra traffic, so allow for that on Saturdays.'],
    picks: [{ service: 'hand-massage', why: 'For makers, cooks and anyone who types all day.' }, { service: 'deep-tissue-massage', why: 'For a lower back that has been standing since morning.' }, { service: 'aromatherapy', why: 'For a softer end to a noisy week.' }],
    faqs: [{ q: 'Can you come to a studio or shared workspace?', a: 'Yes, if there is a private room or a corner that can be screened off, and the space is quiet for the length of the massage.' }, { q: 'What if there is no parking at my house?', a: 'Tell us before the visit. We can plan to stop, unload and park a little further away.' }],
    near: ['observatory', 'city-centre', 'gardens'],
  },
  {
    id: 'claremont', area: 'southern-suburbs', name: 'Claremont',
    intro: 'For busy homes, apartments and offices around Cavendish.',
    description: 'Mobile massage in Claremont, Cape Town, at your home, apartment or office near Cavendish Square. Back, neck and shoulder from R500. Enquire on WhatsApp.',
    heading: 'Massage between the office and home',
    body: [
      'Claremont is one of the busiest parts of the Southern Suburbs, with offices, apartments and shops packed around Main Road and Cavendish Square. If your day already includes one trip through that traffic, a massage at home saves you a second.',
      'On the quieter residential streets, evenings and weekends work well. For offices, a 45 minute session for the back, neck and shoulders fits neatly at the end of the day.',
    ],
    access: ['Apartment blocks here often need a visitor code. Please arrange it before the appointment.', 'Late afternoon traffic on Main Road is slow, so a time before four or after six is kinder.', 'For offices, tell us which parking area visitors may use.'],
    picks: [{ service: 'deep-tissue-massage', why: 'For desk shoulders at the end of the week.' }, { service: 'massage-combinations', why: 'Half for your feet, half for your back.' }, { service: 'swedish-massage', why: 'For an unhurried hour on a Sunday.' }],
    faqs: [{ q: 'Can two people in the same home book one after the other?', a: 'Yes, ask for two sessions in one visit. Tell us which massage each person would like, and we will check that there is enough time.' }, { q: 'Do you visit offices in Claremont?', a: 'Yes. A small meeting room with a door that closes is usually fine. See our office massage page for what to send us.' }],
    near: ['newlands', 'rondebosch', 'wynberg'],
  },
  {
    id: 'newlands', area: 'southern-suburbs', name: 'Newlands',
    intro: 'For quiet homes under the trees, and legs fresh from the forest.',
    description: 'Mobile massage in Newlands, Cape Town, at your home or guest house near Newlands Forest and the cricket ground. See prices and enquire on WhatsApp.',
    heading: 'Massage close to the forest and the mountain',
    body: [
      'Newlands is green, shady and one of the wetter corners of Cape Town. In winter that makes a warm room and a massage very appealing. In summer, it is the trails in Newlands Forest and the paths above Kirstenbosch that send people home with stiff legs.',
      'Most homes here have space for a massage table in a spare room or study. If you are visiting for a match at the cricket ground, your guest house room works too.',
    ],
    access: ['Tell us about dogs, gates and long driveways.', 'On match days, roads near the cricket ground are busy, so mention it when you enquire.', 'In winter, warm the room for half an hour before the session.'],
    picks: [{ service: 'deep-tissue-massage', why: 'For trail runners and hikers.' }, { service: 'aromatherapy', why: 'For a rainy afternoon indoors.' }, { service: 'leg-massage', why: 'An add-on for tired calves.' }],
    faqs: [{ q: 'Which massage is best for trail runners?', a: 'Many runners like deep tissue on an easy training day. Avoid firm leg work in the day or two before a race, and tell us about any injury.' }, { q: 'Is there anything special to do in winter?', a: 'Only warmth. Heat the room beforehand and keep an extra blanket nearby, since you lie still for an hour.' }],
    near: ['claremont', 'rondebosch', 'wynberg'],
  },
  {
    id: 'rondebosch', area: 'southern-suburbs', name: 'Rondebosch',
    intro: 'For families, academics and students near UCT.',
    description: 'Mobile massage in Rondebosch, Cape Town, at your home or flat near UCT and Rondebosch Common. Book a time that fits your week. Enquire on WhatsApp.',
    heading: 'Massage around term time and family time',
    body: [
      'Life in Rondebosch tends to follow the school and university calendar. Exam weeks mean long hours bent over a desk, and that shows up in the neck and between the shoulder blades. A short back, neck and shoulder massage at home can be a welcome break from the books.',
      'For families near the Common, the easiest time is often after bedtime or while the children are at sport. You are still at home if someone needs you, just not available for an hour.',
    ],
    access: ['In a shared house, choose a room where housemates will not walk through.', 'Main Road and the roads around the schools are busy at drop-off and pick-up.', 'If you are in a residence, check whether visitors are allowed before you enquire.'],
    picks: [{ service: 'swedish-massage', why: 'Gentle and easy for a first massage.' }, { service: 'deep-tissue-massage', why: 'For a neck that has been studying for weeks.' }, { service: 'head-massage', why: 'Twenty quiet minutes added at the end.' }],
    faqs: [{ q: 'Do you give massages to people under 18?', a: 'Please message us first. A parent or guardian should make the enquiry, be present for the whole session and tell us about any health conditions.' }, { q: 'What is the shortest massage I can book?', a: 'The shortest full session is 45 minutes. Hand and head massages are 20 minutes each, and are add-ons to a longer massage.' }],
    near: ['newlands', 'claremont', 'observatory'],
  },
  {
    id: 'constantia', area: 'southern-suburbs', name: 'Constantia',
    intro: 'For larger homes, guest cottages and wine estate stays.',
    description: 'Mobile massage in Constantia, Cape Town, at your home, guest cottage or wine estate accommodation. Relax without leaving the garden. Enquire on WhatsApp.',
    heading: 'Massage in the Constantia valley',
    body: [
      'Constantia has space, gardens and quiet, which is most of what a good massage needs. A guest cottage or a room that opens onto the garden is ideal. If you are staying on or near one of the wine estates, a massage pairs well with a day when you plan to do very little.',
      'It is also a good setting for a small celebration at home. For a birthday or a weekend with friends, tell us how many people would like a massage, and we will say what fits into the time.',
    ],
    access: ['Properties are large and house numbers can be hard to see from the road. Please send a location pin.', 'Give the gate code, or a number to call from the gate.', 'Tell us where on the property the massage will be, so the table is not carried further than needed.'],
    picks: [{ service: 'aromatherapy', why: 'For a calm afternoon in a garden room.' }, { service: 'swedish-massage', why: 'A 90 minute session if you have the time.' }, { service: 'massage-combinations', why: 'For a longer, bit-of-everything treat.' }],
    faqs: [{ q: 'Can I book massages for a small group at home?', a: 'Yes, you can ask. Send the number of people, the date and how long each session should be. We will confirm what is possible and agree the price first.' }, { q: 'Should I have a massage after a wine tasting?', a: 'Rather not on the same day. Alcohol and massage do not mix well. Book the massage for the morning, before the tasting, or for the next day.' }],
    near: ['wynberg', 'claremont', 'newlands'],
  },
  {
    id: 'wynberg', area: 'southern-suburbs', name: 'Wynberg',
    intro: 'From Chelsea Village cottages to homes on the hill.',
    description: 'Mobile massage in Wynberg, Cape Town, at your home, cottage or workplace, from Chelsea Village to Wynberg Hill. See prices and enquire on WhatsApp.',
    heading: 'Massage in the middle of the Southern Suburbs',
    body: [
      'Wynberg changes from street to street. There are historic cottages in Chelsea Village, larger homes up the hill and a busy centre around Main Road. Wherever you are, the plan is the same: a quiet room, space around a table and an hour without interruptions.',
      'In the smaller cottages, the bedroom is often a better choice than the lounge once the bed is pushed to one side. If you are unsure, send a photo.',
    ],
    access: ['In Chelsea Village the streets are narrow, so tell us where it is easiest to park.', 'During the summer theatre season at Maynardville, evenings around the park are busier.', 'Mention low doorways or steep steps in older cottages.'],
    picks: [{ service: 'swedish-massage', why: 'A classic full body in the comfort of your own room.' }, { service: 'reflexology', why: 'Needs the least space of all our massages.' }, { service: 'deep-tissue-massage', why: 'For a stiff back after a weekend in the garden.' }],
    faqs: [{ q: 'My cottage is tiny. What are my options?', a: 'Reflexology needs less space than a full-body massage, since the work is on your feet. Send a photo of the room and we will suggest what could work.' }, { q: 'Do you visit Plumstead and Kenilworth as well?', a: 'They are close by, so please ask. Send us your suburb and street, and we will confirm whether we can come.' }],
    near: ['constantia', 'claremont', 'newlands'],
  },
  {
    id: 'observatory', area: 'southern-suburbs', name: 'Observatory',
    intro: 'For shift workers, students and everyone around Lower Main Road.',
    description: 'Mobile massage in Observatory, Cape Town, at your home near Groote Schuur Hospital or Lower Main Road. Ask about times that suit shifts. Enquire on WhatsApp.',
    heading: 'Massage for people who are on their feet',
    body: [
      'With Groote Schuur Hospital on its doorstep, Observatory is home to many people who work long shifts standing up. If that is you, tell us your roster. A massage works best when you can go straight to bed afterwards, whatever time of day that is.',
      'The houses are mostly Victorian, with a long passage and high ceilings. The front room usually has the space. If it faces Lower Main Road, a room at the back may be quieter.',
    ],
    access: ['Parking on the smaller streets is tight in the evening.', 'If you share the house, let your housemates know the time.', 'Tell us if the bell does not work, which is common in older houses.'],
    picks: [{ service: 'reflexology', why: 'For feet after a twelve-hour shift.' }, { service: 'foot-soak-and-scrub', why: 'A warm start before a foot massage.' }, { service: 'swedish-massage', why: 'To slow down before you sleep.' }],
    faqs: [{ q: 'Can I book around night shifts?', a: 'Send us your roster and the times when you are awake. We cannot promise every slot, but we will tell you what is available.' }, { q: 'Will a foot massage help after standing all day?', a: 'Many people find it relaxing after a day on their feet. If your feet or legs are swollen or painful, speak to a doctor before booking.' }],
    near: ['woodstock', 'rondebosch', 'newlands'],
  },
  {
    id: 'durbanville', area: 'northern-suburbs', name: 'Durbanville',
    intro: 'For family homes and estates near the winelands of the north.',
    description: 'Mobile massage in Durbanville at your family home or estate. Swedish, deep tissue, aromatherapy and reflexology from R450. See prices and enquire on WhatsApp.',
    heading: 'Massage at home while the house keeps going',
    body: [
      'Durbanville is family territory, with schools, sports fields and weekend visits to the wine farms just outside the suburb. Finding two free hours to drive to a spa is not always realistic. An hour in your own bedroom with the door closed often is.',
      'Many homes here are in security estates. That is no problem, but it does need a little planning, because a visitor who is not on the list can lose fifteen minutes at the gate.',
    ],
    access: ['Register us as a visitor with estate security on the day before.', 'Share the estate name, the street and the house number.', 'Weekday mornings after school drop-off are often the quietest time at home.'],
    picks: [{ service: 'massage-combinations', why: 'Ninety minutes for feet and full body when you finally have the time.' }, { service: 'swedish-massage', why: 'For parents who mainly want an hour of quiet.' }, { service: 'deep-tissue-massage', why: 'After a ride on the Tygerberg trails.' }],
    faqs: [{ q: 'Can I have a massage while the children are at home?', a: 'Yes, as long as another adult is looking after them. Choose a room that locks, so that you are not interrupted halfway through.' }, { q: 'Do you come to security estates in Durbanville?', a: 'Yes. Please arrange the visitor code or registration before the appointment, and tell us what identification the gate will ask for.' }],
    near: ['bellville', 'plattekloof', 'brackenfell'],
  },
  {
    id: 'bellville', area: 'northern-suburbs', name: 'Bellville',
    intro: 'For offices, hotels and homes around Tyger Valley.',
    description: 'Mobile massage in Bellville at your home, hotel or office near Tyger Valley. Back, neck and shoulder sessions from R500. See prices and enquire on WhatsApp.',
    heading: 'Massage in the business hub of the north',
    body: [
      'A lot of the work in the Northern Suburbs happens in Bellville, in the office parks around Tyger Valley. Business travellers stay here too. That makes it a good place for a massage at the end of a working day, in a hotel room or in a meeting room after hours.',
      'For teams, short sessions one after another keep things moving. Send the number of people and how long the room is free.',
    ],
    access: ['Office parks: tell us the building name, since one address can cover several.', 'Hotels: check that visiting therapists are allowed.', 'Avoid the start and end of the working day if you can, when the roads around the N1 are heavy.'],
    picks: [{ service: 'deep-tissue-massage', why: 'Forty-five minutes for back, neck and shoulders.' }, { service: 'hand-massage', why: 'An easy add-on for people who type all day.' }, { service: 'swedish-massage', why: 'For a business trip that needs a soft landing.' }],
    faqs: [{ q: 'Can you do several short massages at our office?', a: 'You can ask for a team visit. Our shortest full session is 45 minutes per person. Tell us your numbers and hours, and we will work out what is possible.' }, { q: 'Can I book for a weekday evening in Bellville?', a: 'You can ask for any day and time. Give us two options and we will confirm which one is available.' }],
    near: ['durbanville', 'parow', 'plattekloof'],
  },
  {
    id: 'parow', area: 'northern-suburbs', name: 'Parow',
    intro: 'For homes near Voortrekker Road and Tygerberg Hospital.',
    description: 'Mobile massage in Parow at your home or flat, close to Tygerberg Hospital and Voortrekker Road. See prices from R450 and send your enquiry on WhatsApp.',
    heading: 'Massage after a long day in Parow',
    body: [
      'Parow is a working suburb. Between the shops and workshops along Voortrekker Road and the wards of nearby Tygerberg Hospital, many people here spend the day lifting, standing and walking. By evening, the lower back and feet have usually had enough.',
      'A visit at home means no taxi, no traffic and no getting dressed to go out again. A lounge with the coffee table moved is all the space most people need.',
    ],
    access: ['Tell us if you are north or south of the N1, which makes planning the route easier.', 'For flats, include the block name and which entrance to use.', 'Shift workers can send a photo of their roster to help find a time.'],
    picks: [{ service: 'deep-tissue-massage', why: 'For a lower back that has been lifting all day.' }, { service: 'reflexology', why: 'Forty-five minutes only for your feet.' }, { service: 'massage-combinations', why: 'Feet and back together, from R600.' }],
    faqs: [{ q: 'I have back pain. Can I book a massage?', a: 'A massage can feel good on tired muscles, but it does not treat an injury. See a doctor first if the pain is severe, follows an accident, or comes with numbness or weakness.' }, { q: 'What is the most affordable option?', a: 'Reflexology for 45 minutes is R450, and a 45 minute back, neck and shoulder massage is R500. A foot soak and scrub is R300.' }],
    near: ['bellville', 'plattekloof', 'kuils-river'],
  },
  {
    id: 'brackenfell', area: 'northern-suburbs', name: 'Brackenfell',
    intro: 'For townhouses and family homes near Cape Gate.',
    description: 'Mobile massage in Brackenfell at your townhouse or family home near Cape Gate. Easy to fit around work and weekends. See prices and enquire on WhatsApp.',
    heading: 'Massage for commuters coming home',
    body: [
      'Plenty of people in Brackenfell spend a good part of the day on the N1 or the R300. Sitting in traffic with your shoulders up around your ears is a fine reason to book a massage, and a poor reason to get back into the car for one.',
      'Townhouses and complexes are common here. The main bedroom upstairs is often quietest, though a room downstairs saves carrying the table.',
    ],
    access: ['For complexes, give the unit number and how the gate opens.', 'Tell us if the massage room is upstairs.', 'Traffic near Cape Gate is heavy at month end and on Saturdays.'],
    picks: [{ service: 'swedish-massage', why: 'To shake off the drive home.' }, { service: 'deep-tissue-massage', why: 'For neck and shoulders after hours at the wheel.' }, { service: 'aromatherapy', why: 'For a Friday night with nothing planned.' }],
    faqs: [{ q: 'Is upstairs all right for the massage table?', a: 'Usually, yes. Tell us beforehand and mention narrow or winding stairs, so that we can plan for it.' }, { q: 'How soon after work can I book?', a: 'Give yourself half an hour to get home, shower and settle. If you expect traffic, choose a slightly later time so that you are not rushing.' }],
    near: ['durbanville', 'kuils-river', 'bellville'],
  },
  {
    id: 'plattekloof', area: 'northern-suburbs', name: 'Plattekloof',
    intro: 'For homes on the Tygerberg slopes with the long view.',
    description: 'Mobile massage in Plattekloof at your home on the Tygerberg slopes. Relax with a view and no drive afterwards. See prices and enquire on WhatsApp.',
    heading: 'Massage with a view of the mountain',
    body: [
      'Plattekloof is built on the side of the Tygerberg hills, and many houses look out across the city to Table Mountain. If you have a room with that view, use it. A massage late in the afternoon, with the light changing outside, is hard to improve on.',
      'The hills also mean wind and steep driveways. An indoor room is a safer choice than a patio for most of the summer.',
    ],
    access: ['Tell us if the driveway is steep and where the flattest place to park is.', 'Give the gate or complex code beforehand.', 'If the best room is on a lower level, mention how to reach it from outside.'],
    picks: [{ service: 'swedish-massage', why: 'Ninety slow minutes in a room with a view.' }, { service: 'aromatherapy', why: 'For the end of a demanding week.' }, { service: 'head-massage', why: 'A quiet add-on before the sun goes down.' }],
    faqs: [{ q: 'Can we book back-to-back massages as a couple?', a: 'Yes, ask for two sessions, one after the other. While one of you has a massage, the other can relax at home.' }, { q: 'Do you visit Panorama and Welgelegen too?', a: 'They border Plattekloof, so please ask. Send your street name on WhatsApp for a quick answer.' }],
    near: ['parow', 'bellville', 'durbanville'],
  },
  {
    id: 'kuils-river', area: 'northern-suburbs', name: 'Kuils River',
    intro: 'Halfway between the city and Stellenbosch.',
    description: 'Mobile massage in Kuils River at your home or at guest accommodation near Zevenwacht. See clear prices from R450 and send your enquiry on WhatsApp.',
    heading: 'Massage on the edge of the winelands',
    body: [
      'Kuils River lies between Bellville and Stellenbosch, at the foot of the Bottelary hills. It is a residential area first, but Zevenwacht and the farms nearby also bring wedding guests and weekend visitors.',
      'If you are here for a wedding, the day before is the best time for a massage. It leaves the morning of the day free, and any oil in your hair has time to be washed out.',
    ],
    access: ['For a farm or venue, send the name of the cottage and the gate you use.', 'At home, tell us about dogs and locked gates.', 'If you are on a new estate that maps do not show yet, send a live location.'],
    picks: [{ service: 'swedish-massage', why: 'The day before a wedding.' }, { service: 'foot-soak-and-scrub', why: 'Before a night in new shoes.' }, { service: 'deep-tissue-massage', why: 'For everyone who carried the tables.' }],
    faqs: [{ q: 'Can you visit a wedding party?', a: 'You can ask. Tell us the venue, the number of people and the hours available. We will agree the times and the price with you before confirming.' }, { q: 'How far ahead should I book for a wedding weekend?', a: 'As soon as you know the date, especially between spring and autumn. We confirm by reply, so please do not count on a time until we have agreed it.' }],
    near: ['brackenfell', 'bellville', 'parow'],
  },
  {
    id: 'die-boord', area: 'stellenbosch', name: 'Die Boord',
    intro: 'For family homes a short walk from the centre of Stellenbosch.',
    description: 'Mobile massage in Die Boord, Stellenbosch, at your home or guest house close to Dorp Street. Swedish, deep tissue and more. Enquire on WhatsApp.',
    heading: 'Massage in a quiet part of Stellenbosch',
    body: [
      'Die Boord is close enough to walk to Dorp Street, yet far enough from the student streets to be peaceful at night. The houses have gardens and, usually, a spare room that is perfect for a massage table.',
      'Guest houses here are popular with visiting parents and wine lovers. If you are staying in one, check with the owner, then choose a time after your last tasting of the trip rather than between two.',
    ],
    access: ['Tell us which side of the river or main road you are on.', 'Guest house visitors should send the room name and the owner’s number.', 'Traffic into Stellenbosch is slow on weekday mornings, so late morning is easier.'],
    picks: [{ service: 'swedish-massage', why: 'For a slow morning before lunch in town.' }, { service: 'reflexology', why: 'After a day walking the old streets.' }, { service: 'aromatherapy', why: 'For an early night.' }],
    faqs: [{ q: 'Is there an extra charge for travelling to Die Boord?', a: 'Ask us when you enquire. The listed prices are for the massage itself, and we will tell you about any travel cost before you confirm.' }, { q: 'Can I book for a visiting parent as a gift?', a: 'Yes. Make the enquiry in your name and give us theirs, with any health conditions we should know about.' }],
    near: ['paradyskloof', 'technopark'],
  },
  {
    id: 'paradyskloof', area: 'stellenbosch', name: 'Paradyskloof',
    intro: 'For riders, runners and families below Stellenbosch Mountain.',
    description: 'Mobile massage in Paradyskloof, Stellenbosch, at your home below the mountain trails. Good for riders and runners. See prices and enquire on WhatsApp.',
    heading: 'Massage near the trails',
    body: [
      'The trails above Paradyskloof and Eden are a big part of life here. Mountain bikers and trail runners use the slopes of Stellenbosch Mountain in every season, and hips, thighs and lower backs carry most of the load.',
      'Plan a firm massage for a rest day. If you have an event coming up, book it at least two or three days before, or keep to something lighter.',
    ],
    access: ['Give the complex or estate name and the gate code.', 'Leave time for a shower after your ride, before we arrive.', 'If you live high up the slope, mention steps from the street.'],
    picks: [{ service: 'deep-tissue-massage', why: 'For thighs and hips on a rest day.' }, { service: 'leg-massage', why: 'Thirty extra minutes after a long ride.' }, { service: 'swedish-massage', why: 'Lighter work in the week of a race.' }],
    faqs: [{ q: 'When should I book a massage around a race?', a: 'Many athletes prefer firm work a few days before an event, and a lighter massage a day or two afterwards. Tell us your race date and we will keep it in mind.' }, { q: 'Can you massage a muscle that I have just strained?', a: 'No. Let a doctor or physiotherapist look at a new injury first. We can work on other areas once they say it is fine.' }],
    near: ['technopark', 'die-boord', 'heldervue'],
  },
  {
    id: 'technopark', area: 'stellenbosch', name: 'Technopark',
    intro: 'For offices and teams in the Stellenbosch business park.',
    description: 'Office massage in Technopark, Stellenbosch. Back, neck and shoulder sessions in a private meeting room, for one person or a team. Enquire on WhatsApp.',
    heading: 'Massage at work in Technopark',
    body: [
      'Technopark is a business park on a hill above the R44, about three kilometres from the centre of Stellenbosch. It is full of people who spend the day in front of a screen, so the request is nearly always the same: neck, shoulders and upper back.',
      'All we need is a meeting room with a door that closes. Book for yourself at the end of the day, or ask about a visit for the team after a big deadline.',
    ],
    access: ['Send the street, building and company name, because reception may be shared.', 'Reserve the room for fifteen minutes before and after the first and last session.', 'Tell us where visitors park and whether they need an access card.'],
    picks: [{ service: 'deep-tissue-massage', why: 'Forty-five minutes for desk shoulders.' }, { service: 'swedish-massage', why: 'The gentler choice before going back to work.' }, { service: 'hand-massage', why: 'For hands that live on a keyboard.' }],
    faqs: [{ q: 'Do people undress for an office massage?', a: 'Only as far as they are comfortable, and in a private room. If you would rather stay dressed, tell us in your enquiry and we will let you know what we can offer.' }, { q: 'Who should make the booking for a team?', a: 'One person is best. Send the headcount, the date, the hours and the room. We will agree the timetable and the price with that person.' }],
    near: ['paradyskloof', 'die-boord'],
  },
  {
    id: 'helderberg-estate', area: 'somerset-west', name: 'Helderberg Estate',
    intro: 'For homes on the lower slopes of the Helderberg.',
    description: 'Mobile massage in Helderberg Estate, Somerset West, at your home below the mountain. Quiet, private and close to the nature reserve. Enquire on WhatsApp.',
    heading: 'Massage below the Helderberg',
    body: [
      'Helderberg Estate lies on the mountain side of Somerset West, next to Spanish Farm. The Helderberg Nature Reserve is close by, so a walk in the morning and a massage in the afternoon is an easy day to plan.',
      'Homes here are generally spacious, and it is worth choosing the room that stays cool in the afternoon. A study or guest room on the shady side of the house is often better than the lounge.',
    ],
    access: ['Tell us the street name as well as the suburb, because “Helderberg” appears in several local names.', 'Let us know about gates, alarms and pets.', 'Weekend visitors to the reserve add some traffic in the morning.'],
    picks: [{ service: 'reflexology', why: 'After a walk in the nature reserve.' }, { service: 'swedish-massage', why: 'For a peaceful afternoon in.' }, { service: 'massage-combinations', why: 'When your feet and back both need attention.' }],
    faqs: [{ q: 'Is massage suitable for older people?', a: 'Often, with lighter pressure. Tell us about medicines such as blood thinners, recent surgery, brittle bones or heart conditions, and ask your doctor first.' }, { q: 'Can someone else be in the room with me?', a: 'Yes. A partner, friend or carer is welcome to stay if that makes you more comfortable.' }],
    near: ['spanish-farm', 'heldervue'],
  },
  {
    id: 'heldervue', area: 'somerset-west', name: 'Heldervue',
    intro: 'For young families and professionals near the R44.',
    description: 'Mobile massage in Heldervue, Somerset West, at your home close to Waterstone Village and the R44. See prices and send your enquiry on WhatsApp.',
    heading: 'Massage for full weeks',
    body: [
      'Heldervue is on the western side of Somerset West, near Waterstone Village and the R44 to Stellenbosch. It is popular with young families, and with people who drive to work in one direction and take children to school in the other.',
      'If a whole hour feels like too much to ask of a weekday, start with 45 minutes for your back, neck and shoulders. You can always book a full body for the weekend.',
    ],
    access: ['The R44 is busy at peak times, so mid-morning or later in the evening is easier.', 'Tell us if a baby or toddler naps at a certain time.', 'Leave a parking space free in the driveway if you can.'],
    picks: [{ service: 'swedish-massage', why: 'Forty-five minutes that fit into nap time.' }, { service: 'deep-tissue-massage', why: 'For shoulders that carry school bags and toddlers.' }, { service: 'foot-soak-and-scrub', why: 'A small treat for R300.' }],
    faqs: [{ q: 'Can I have a massage after having a baby?', a: 'Ask your doctor or midwife first, and tell us how long ago the birth was and whether it was a caesarean. We will let you know whether we can help.' }, { q: 'What if I need to cancel because a child is sick?', a: 'Message us as early as you can. Ask about our cancellation terms when we confirm your appointment, so that you know where you stand.' }],
    near: ['helderberg-estate', 'spanish-farm', 'paradyskloof'],
  },
  {
    id: 'spanish-farm', area: 'somerset-west', name: 'Spanish Farm',
    intro: 'For homes and guest villas high above False Bay.',
    description: 'Mobile massage in Spanish Farm, Somerset West, at your home or guest villa above False Bay. A quiet hour with a view. See prices and enquire on WhatsApp.',
    heading: 'Massage high on the mountain',
    body: [
      'Spanish Farm sits high on the southern slopes of the Helderberg, off Lourensford Road, with the nature reserve above it and False Bay spread out below. It is one of the quietest parts of Somerset West, and quiet is half of a good massage.',
      'There are guest villas here as well as private homes. If you are on holiday, a massage on the first day helps you arrive properly. On the last evening, it is a good way to finish.',
    ],
    access: ['The roads wind and phone maps can be out by a few houses, so please send a pin.', 'Mention steps, since many homes are built on several levels.', 'For guest villas, give us the villa name and the host’s number.'],
    picks: [{ service: 'aromatherapy', why: 'For the first evening of a holiday.' }, { service: 'swedish-massage', why: 'Ninety minutes, windows open, no plans.' }, { service: 'deep-tissue-massage', why: 'After hiking in the reserve.' }],
    faqs: [{ q: 'Can I have the massage on my terrace?', a: 'Yes, if it is level, private and sheltered. Mountain wind can pick up quickly, so please have an indoor room ready as well.' }, { q: 'Do you visit guest villas in Spanish Farm?', a: 'Yes. Ask your host whether outside therapists may visit, then send us the villa name, your dates and two possible times.' }],
    near: ['helderberg-estate', 'heldervue'],
  },
];

export const suburbHref = (id: string) => `/service-areas/${id}/`;
