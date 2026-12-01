export const weddingConfig = {
  couple: {
    groom: {
      firstName: 'Prateek',
      lastName: 'Saxena',
      father: 'Mr. Rakesh Saxena',
      mother: 'Mrs. Manju Saxena'
    },
    bride: {
      firstName: 'Rishita',
      lastName: 'Tripathi',
      father: 'Mr. Jitendra Mani Tripathi',
      mother: 'Mrs. Shweta Tripathi'
    },
    displayName: 'Prateek & Rishita',
    initials: 'P & R',
    blessing: 'Shree Ganeshaya Namah',
    blessingDevanagari: 'श्री गणेशाय नमः',
    tagline: 'Wedding Invitation',
    invitationMessage:
      'With the blessings of the Almighty and our beloved families, we joyfully invite you to celebrate the beginning of a beautiful journey of love, togetherness, and lifelong companionship.'
  },

  wedding: {
    // ISO string with IST offset (+05:30)
    dateISO: '2027-01-27T20:00:00+05:30',
    dateDisplay: '27th January 2027',
    day: 'Wednesday',
    time: '8:00 PM',
    year: '2027',
    timezone: 'Asia/Kolkata',
    city: 'New Delhi'
  },

  events: [
    {
      id: 'wedding',
      name: 'Wedding Ceremony',
      emoji: '💍',
      date: '27 January 2027',
      day: 'Wednesday',
      time: '8:00 PM',
      venueId: 'lavanya-grand',
      dresscode: 'Traditional Indian Attire',
      description:
        'Join us for the sacred wedding ceremony as we exchange vows and begin our journey together.'
    },
    {
      id: 'reception',
      name: 'Wedding Reception',
      emoji: '🌸',
      date: '29 January 2027',
      day: 'Friday',
      time: '8:00 PM',
      venueId: 'lavanya-grand',
      dresscode: 'Traditional or Formal Attire',
      description:
        'Celebrate with us at the reception as we welcome the new chapter of our lives surrounded by family and friends.'
    }
  ],

  venues: {
    'lavanya-grand': {
      name: 'Lavanya Grand',
      address: 'C-144, Mayapuri Rd, Mayapuri Industrial Area Phase II',
      area: 'Mayapuri, New Delhi, Delhi',
      pincode: '110064',
      landmark: 'Near Mayapuri Chowk',
      mapsUrl:
        'https://www.google.com/maps/dir//Lavanya+Grand,+C-144,+Mayapuri+Rd,+Mayapuri+Industrial+Area+Phase+II,+Mayapuri,+New+Delhi,+Delhi,+110064/@28.3916169,79.4591372,15z/data=!4m8!4m7!1m0!1m5!1m1!1s0x390d034b891d3e61:0xc365738098208ca7!2m2!1d77.1167899!2d28.6215661?entry=ttu&g_ep=EgoyMDI2MTEyMy4wIKXMDSoASAFQAw%3D%3D',
      mapsEmbed: 'https://maps.google.com/maps?q=Lavanya+Grand,+Mayapuri,+New+Delhi&output=embed'
    }
  },

  gallery: [
    { src: './images/couple-1.jpg', alt: 'Prateek & Rishita' },
    { src: './images/couple-2.jpg', alt: 'Prateek & Rishita at Diya Beach' },
    { src: './images/couple-3.jpg', alt: 'Prateek & Rishita' },
    { src: './images/couple-4.jpg', alt: 'Prateek & Rishita' }
  ],

  rsvp: {
    // Replace with your Google Form URL
    googleFormUrl: 'https://forms.google.com',
    enabled: true
  },

  contact: {
    groom: { name: 'Prateek Saxena', phone: '' },
    bride: { name: 'Rishita Tripathi', phone: '' }
  },

  whatsapp: {
    siteUrl: 'https://prateekiitp.github.io/wedding-invitation/',
    shareMessage:
      'You are cordially invited to celebrate the wedding of Prateek & Rishita! 💍\n\n27th January 2027 · Lavanya Grand, New Delhi\n\nOpen your invitation: '
  },

  audio: {
    // Place a royalty-free MP3 at public/audio/wedding.mp3
    // Recommended: freemusicarchive.org or pixabay.com/music (filter by Indian/Classical)
    src: './audio/wedding.mp3',
    enabled: true
  }
};

export type VenueId = keyof typeof weddingConfig.venues;
export type Event = (typeof weddingConfig.events)[number];
