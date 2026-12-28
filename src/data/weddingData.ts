export interface WeddingEvent {
  id: string;
  title: string;
  subtitle: string;
  date: string;
  day: string;
  time: string;
  venueId: 'groom-home' | 'murugan-temple' | 'ramakrishna';
  dressCode?: string;
}

export const WEDDING_DATA = {
  invocation: '|| Shri Ganeshaya Namah ||',
  couple: {
    bride: {
      firstName: 'Neha',
      fullName: 'Neha Singh Latwal',
      displayName: 'Nehal',
      parents: 'Daughter of Late Shri Dharmendra Singh Latwal & Smt. Madhvi Singh',
      grandparents: 'Granddaughter of Late Shri Diwan Singh Latwal & Late Smt. Bhagirathi Devi',
      hometown: 'Lamachaur, Haldwani (Uttarakhand)',
    },
    groom: {
      firstName: 'Gokkul',
      fullName: 'Budol Prakash Gokkul',
      shortName: 'B.P. Gokkul',
      parents: 'Son of Budol Chandran Prakash (Prakash C) & Prakash Indumathi (Indumathi P)',
      hometown: 'M.C. Palli, Krishnagiri, Tamil Nadu - 635120',
    },
    weddingDateISO: '2027-01-20T04:00:00+05:30',
  },

  venues: {
    'groom-home': {
      name: "Groom's Residence",
      address: 'M.C. Palli, Krishnagiri, Tamil Nadu',
      mapUrl: 'https://maps.app.goo.gl/pXAMab7Nzgva5wjC7',
    },
    'murugan-temple': {
      name: 'Arulmigu Sri Katnampatti Murugan Temple',
      address: 'Krishnagiri, Tamil Nadu',
      mapUrl: 'https://maps.google.com/?q=Arulmigu+Sri+Katnampatti+Murugan+Temple+Krishnagiri',
    },
    ramakrishna: {
      name: 'Ramakrishna Mahal',
      address: 'Near Kaattinayanapalli Temple, Old Madras Road, Giddampatti, Krishnagiri, Tamil Nadu - 635002',
      mapUrl: 'https://maps.app.goo.gl/6XojZwN252fbDHpf7',
    },
  },

  events: [
    {
      id: 'pandha-kaal',
      title: 'Pandha Kaal Muhurtham',
      subtitle: 'An auspicious beginning',
      date: '18 January 2027',
      day: 'Monday',
      time: '11:00 AM',
      venueId: 'groom-home',
      dressCode: 'Ethnic & Traditional',
    },
    {
      id: 'nalangu',
      title: 'Nalangu (Haldi)',
      subtitle: 'Turmeric, laughter and blessings',
      date: '19 January 2027',
      day: 'Tuesday',
      time: '12:00 PM',
      venueId: 'groom-home',
      dressCode: 'Shades of Yellow & Marigold',
    },
    {
      id: 'muhurtham',
      title: 'Muhurtham',
      subtitle: 'The sacred wedding ceremony',
      date: '20 January 2027',
      day: 'Wednesday',
      time: '4:00 AM',
      venueId: 'murugan-temple',
      dressCode: 'Traditional Royal Silk & Ethnic',
    },
    {
      id: 'reception',
      title: 'Reception',
      subtitle: 'A celebration of families',
      date: '20 January 2027',
      day: 'Wednesday',
      time: '6:00 PM',
      venueId: 'ramakrishna',
      dressCode: 'Evening Formals & Heritage Wear',
    },
  ] as WeddingEvent[],

  family: {
    hosts: 'Late Shri Dharmendra Singh Latwal (Father), Smt. Madhvi Singh (Mother) & Entire Latwal Family',
    brideFamily: {
      contacts: [
        { name: 'Saurabh', phone: '+919616980852', display: '+91 96169 80852' },
      ],
    },
    groomFamily: {
      parents: 'Budol Chandran Prakash (Prakash C) & Prakash Indumathi (Indumathi P)',
      contactName: 'Kabil Karthick',
      contactPhone: '+919786290698',
      contactDisplay: '+91 97862 90698',
    },
    contacts: [
      { label: 'Family Contact', phone: '+919786290698', display: '+91 97862 90698' },
    ],
  },
};