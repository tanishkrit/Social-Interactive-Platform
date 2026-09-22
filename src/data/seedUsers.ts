import { UserProfile } from '../types/user';

export const TAKEN_USERNAMES = new Set([
  'admin',
  'system',
  'dt_official',
  'marcus_padel',
  'elena_dj',
  'chloe_art',
  'ryo_apex',
  'maya_trail',
  'viktor_synth',
  'secret_selector',
  'tanish_k',
]);

export const VIBE_TAG_OPTIONS = [
  'Deep House',
  'Padel 3.5+',
  'Specialty Coffee',
  'Natural Wine',
  'Bouldering',
  'Indie RPGs',
  'Boiler Room',
  'Film Photography',
  'Road Trips',
  'Matcha Ceremony',
  'Vinyl Records',
  'HIIT & Hyrox',
  'Live Jazz',
  'Contemporary Art',
  'Sushi Omakase',
  'Alpine Hiking',
  'Secret Speakeasy',
  'Anime & Manga',
  'Board Games',
];

export const PROMPT_OPTIONS = [
  'The best way to invite me out is...',
  'My ideal Sunday afternoon hangout...',
  'A green flag in a hangout companion...',
  'My go-to order at a speakeasy or cafe...',
  'An activity I have been dying to try...',
  'Never do this on a first hangout...',
];

export const DEFAULT_USER_PROFILE: UserProfile = {
  id: 'usr-current',
  name: 'Tanish K',
  username: 'tanish_k',
  email: 'tanish@dt.app',
  avatar: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=400&auto=format&fit=crop&q=80',
  photos: [
    'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&auto=format&fit=crop&q=80',
    'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=800&auto=format&fit=crop&q=80',
  ],
  photosWithCaptions: [
    {
      id: 'p1',
      url: 'https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=800&auto=format&fit=crop&q=80',
      caption: 'Testing the acoustic reflections before the soundcheck 🎧',
    },
    {
      id: 'p2',
      url: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=800&auto=format&fit=crop&q=80',
      caption: 'Sunset tiebreak win at the downtown waterfront padel court 🎾',
    },
    {
      id: 'p3',
      url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=80',
      caption: 'Scouting Ethiopian pour-overs across the arts district ☕',
    },
    {
      id: 'p4',
      url: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=800&auto=format&fit=crop&q=80',
      caption: 'Modular synthesizer patch experiments in my home studio 🎛️',
    },
    {
      id: 'p5',
      url: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=800&auto=format&fit=crop&q=80',
      caption: 'Spontaneous coastal road trip whenever the weather hits 24°C 🌊',
    },
  ],
  age: 25,
  dob: '2001-04-15',
  gender: 'Male',
  occupation: 'Product Engineer & Resident DJ',
  languages: ['English', 'Spanish', 'Hindi'],
  city: 'Downtown Metro',
  bio: 'Building experiences, playing padel on weekends, and looking for techno & travel squads. Big on good audio setups and punctuality.',
  rating: 4.96,
  hangoutsCompleted: 18,
  verified: true,
  activeModes: ['clubbing', 'sports', 'travel', 'gaming'],
  vibeTags: ['Deep House', 'Padel 3.5+', 'Specialty Coffee', 'Road Trips', 'Boiler Room'],
  goingOutVibes: {
    energyLevel: 'High Energy & Raving',
    weekendStyle: 'Underground Techno & Sunset Padel matches',
    billSplitPreference: 'Always split equally',
    spontaneityScale: 85,
    drinkVibe: 'Mezcal Paloma & Flat White',
    idealFirstHangout: 'Espresso walk through the arts quarter followed by 90-min Padel',
  },
  prompts: [
    {
      id: 'pr1',
      question: 'The best way to invite me out is...',
      answer: 'Drop a message with a specific time and location: "Padel at 6pm, drinks after?" and I am 100% locked in.',
    },
    {
      id: 'pr2',
      question: 'My ideal Sunday afternoon hangout...',
      answer: 'A long post-workout brunch with flat whites, digging for vinyl in secondhand bins, and zero phone scrolling.',
    },
    {
      id: 'pr3',
      question: 'A green flag in a hangout companion...',
      answer: 'Shows up when they say they will, hypes up the rest of the squad, and never complains about the music.',
    },
  ],
  badges: [
    { id: 'b1', name: 'Top Host', icon: 'star', color: '#F59E0B' },
    { id: 'b2', name: 'Reliable 100%', icon: 'shield-checkmark', color: '#10B981' },
    { id: 'b3', name: 'Verified ID', icon: 'checkmark-circle', color: '#6366F1' },
  ],
  privacy: {
    showAge: true,
    showDistance: true,
    incognitoMode: false,
    allowSquadInvites: true,
  },
  createdAt: '2026-01-10',
};

export const SEED_USERS: Record<string, UserProfile> = {
  'usr-current': DEFAULT_USER_PROFILE,
  'u_elena': {
    id: 'u_elena',
    name: 'Elena Rostova',
    username: 'elena_dj',
    email: 'elena@dt.app',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    photos: [
      'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&auto=format&fit=crop&q=80',
    ],
    photosWithCaptions: [
      {
        id: 'ep1',
        url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80',
        caption: 'Backstage before my 2-hour melodic techno closing set in Amsterdam 🖤',
      },
      {
        id: 'ep2',
        url: 'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=800&auto=format&fit=crop&q=80',
        caption: 'When the Funktion-One subwoofers hit just right at 3:00 AM 🔥',
      },
      {
        id: 'ep3',
        url: 'https://images.unsplash.com/photo-1524368535928-5b5e00ddc76b?w=800&auto=format&fit=crop&q=80',
        caption: 'Crate digging rare 90s Detroit techno pressings in Kreuzberg 💿',
      },
      {
        id: 'ep4',
        url: 'https://images.unsplash.com/photo-1574391884720-bbc3740c59d1?w=800&auto=format&fit=crop&q=80',
        caption: 'Secret rooftop courtyard sunrise party with the core rave crew 🌅',
      },
      {
        id: 'ep5',
        url: 'https://images.unsplash.com/photo-1514525253161-7a46d19cd819?w=800&auto=format&fit=crop&q=80',
        caption: 'Specialty double espresso is non-negotiable before getting behind the decks ☕',
      },
      {
        id: 'ep6',
        url: 'https://images.unsplash.com/photo-1508700115892-45ecd05ae2ad?w=800&auto=format&fit=crop&q=80',
        caption: 'Neon corridors behind the warehouse loft entrance 🟣',
      },
    ],
    age: 24,
    dob: '2002-02-18',
    gender: 'Female',
    occupation: 'Resident DJ & Sound Designer',
    languages: ['English', 'German', 'Russian'],
    city: 'Arts Warehouse District',
    bio: 'Touring melodic techno DJ, vinyl addict, and late-night culinary explorer. If you love underground acoustics, warehouse lofts, and post-rave matcha, we will get along.',
    rating: 5.0,
    hangoutsCompleted: 42,
    verified: true,
    activeModes: ['clubbing', 'blind_date', 'travel'],
    vibeTags: ['Deep House', 'Boiler Room', 'Natural Wine', 'Specialty Coffee', 'Live Jazz'],
    goingOutVibes: {
      energyLevel: 'High Energy & Raving',
      weekendStyle: 'Loft raves, bespoke cocktail dens, & vinyl popups',
      billSplitPreference: 'Always split equally',
      spontaneityScale: 92,
      drinkVibe: 'Orange natural wine & Japanese Whiskey',
      idealFirstHangout: 'Secret basement listening bar followed by an unannounced DJ set',
    },
    prompts: [
      {
        id: 'epr1',
        question: 'The best way to invite me out is...',
        answer: 'Tell me you found a venue with great sound treatment and zero commercial pop music.',
      },
      {
        id: 'epr2',
        question: 'My go-to order at a speakeasy or cafe...',
        answer: 'A smoked rosemary mezcal sour or an iced ceremonial grade matcha.',
      },
      {
        id: 'epr3',
        question: 'Never do this on a first hangout...',
        answer: 'Spend 40 minutes filming for social media instead of feeling the room and conversation.',
      },
    ],
    badges: [
      { id: 'b1', name: 'Elite Host', icon: 'sparkles', color: '#A855F7' },
      { id: 'b2', name: 'Show-up 100%', icon: 'checkmark-done-circle', color: '#10B981' },
      { id: 'b3', name: 'Sound Verified', icon: 'musical-notes', color: '#FF2E63' },
    ],
    privacy: {
      showAge: true,
      showDistance: true,
      incognitoMode: false,
      allowSquadInvites: true,
    },
    createdAt: '2025-11-04',
  },
  'u_marcus': {
    id: 'u_marcus',
    name: 'Marcus Vance',
    username: 'marcus_padel',
    email: 'marcus@dt.app',
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
    photos: [
      'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1526676037777-05a232554f77?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format&fit=crop&q=80',
    ],
    photosWithCaptions: [
      {
        id: 'mp1',
        url: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=800&auto=format&fit=crop&q=80',
        caption: 'Bayside Marina court ready for our 4-player Saturday morning league 🎾',
      },
      {
        id: 'mp2',
        url: 'https://images.unsplash.com/photo-1554068865-24cecd4e34b8?w=800&auto=format&fit=crop&q=80',
        caption: 'Nothing beats intense padel rallies followed by high-carb recovery lunch 🥗',
      },
      {
        id: 'mp3',
        url: 'https://images.unsplash.com/photo-1526676037777-05a232554f77?w=800&auto=format&fit=crop&q=80',
        caption: 'Morning 10k run along the seawall before the courts open 🏃‍♂️',
      },
      {
        id: 'mp4',
        url: 'https://images.unsplash.com/photo-1517838277536-f5f99be501cd?w=800&auto=format&fit=crop&q=80',
        caption: 'Strength training & mobility session with the sports crew 💪',
      },
      {
        id: 'mp5',
        url: 'https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&auto=format&fit=crop&q=80',
        caption: 'Sunday coastal cycle route stopping for açai bowls and pour-overs 🚴',
      },
    ],
    age: 27,
    dob: '1999-07-22',
    gender: 'Male',
    occupation: 'Sports Performance Coach & Triathlete',
    languages: ['English', 'French'],
    city: 'Bayside Marina Pier 7',
    bio: 'Competitive padel (level 3.8+), marathon training, and high-energy outdoor activities. Always have 2 spare carbon rackets in my trunk for anyone down to rally.',
    rating: 4.95,
    hangoutsCompleted: 35,
    verified: true,
    activeModes: ['sports', 'dating', 'travel'],
    vibeTags: ['Padel 3.5+', 'HIIT & Hyrox', 'Alpine Hiking', 'Specialty Coffee', 'Road Trips'],
    goingOutVibes: {
      energyLevel: 'Moderate Momentum',
      weekendStyle: 'Early morning sports, açai bowls, beach chill, & evening dinners',
      billSplitPreference: 'Always split equally',
      spontaneityScale: 70,
      drinkVibe: 'Electrolytes by day, crisp cold IPA by night',
      idealFirstHangout: '45-min padel drill session or scenic run followed by smoothies',
    },
    prompts: [
      {
        id: 'mpr1',
        question: 'A green flag in a hangout companion...',
        answer: 'Competitiveness without ego. We can battle for points on court and laugh over coffee right after.',
      },
      {
        id: 'mpr2',
        question: 'The best way to invite me out is...',
        answer: '"Need a 4th for padel doubles tomorrow at 7am?" — answer is always yes.',
      },
    ],
    badges: [
      { id: 'b1', name: 'Court Master', icon: 'trophy', color: '#FFD600' },
      { id: 'b2', name: 'Show-up 100%', icon: 'shield-checkmark', color: '#10B981' },
    ],
    privacy: {
      showAge: true,
      showDistance: true,
      incognitoMode: false,
      allowSquadInvites: true,
    },
    createdAt: '2025-10-12',
  },
  'u_viktor': {
    id: 'u_viktor',
    name: 'Viktor Kane',
    username: 'viktor_synth',
    email: 'viktor@dt.app',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    photos: [
      'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&auto=format&fit=crop&q=80',
    ],
    photosWithCaptions: [
      {
        id: 'vp1',
        url: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=800&auto=format&fit=crop&q=80',
        caption: 'Euro-train journey towards Montreux Jazz Festival with portable recorders 🚂',
      },
      {
        id: 'vp2',
        url: 'https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?w=800&auto=format&fit=crop&q=80',
        caption: 'Eurorack modular wall patching during late night composition sessions 🎛️',
      },
      {
        id: 'vp3',
        url: 'https://images.unsplash.com/photo-1470225620780-dba8ba36b745?w=800&auto=format&fit=crop&q=80',
        caption: 'Laser installations at the industrial warehouse party ⚡',
      },
      {
        id: 'vp4',
        url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&auto=format&fit=crop&q=80',
        caption: 'Backstage green room moments sharing synths with visiting artists 🎹',
      },
      {
        id: 'vp5',
        url: 'https://images.unsplash.com/photo-1517457373958-b7bdd4587205?w=800&auto=format&fit=crop&q=80',
        caption: 'Tonkotsu ramen counter in little Tokyo at 2:30 AM after the gig 🍜',
      },
    ],
    age: 28,
    dob: '1998-09-03',
    gender: 'Male',
    occupation: 'Audio Engineer & Modular Synthesist',
    languages: ['English', 'German'],
    city: 'East River Lofts',
    bio: 'Synth builder, analog enthusiast, and explorer of underground club spaces. Always down for late-night food crawls and music tech deep dives.',
    rating: 4.92,
    hangoutsCompleted: 29,
    verified: true,
    activeModes: ['clubbing', 'travel', 'gaming'],
    vibeTags: ['Deep House', 'Boiler Room', 'Vinyl Records', 'Indie RPGs', 'Live Jazz'],
    goingOutVibes: {
      energyLevel: 'High Energy & Raving',
      weekendStyle: 'Live music venues, synth jam sessions, & rooftop hangs',
      billSplitPreference: 'Always split equally',
      spontaneityScale: 88,
      drinkVibe: 'Negroni & Japanese lager',
      idealFirstHangout: 'Live indie jazz set or synth bar hangout',
    },
    prompts: [
      {
        id: 'vpr1',
        question: 'My go-to order at a speakeasy or cafe...',
        answer: 'Classic Negroni or an espresso tonic on sunny afternoons.',
      },
      {
        id: 'vpr2',
        question: 'An activity I have been dying to try...',
        answer: 'All-night ambient drone sleep concert in an abandoned observatory.',
      },
    ],
    badges: [
      { id: 'b1', name: 'Synth Guru', icon: 'hardware-chip', color: '#00F59B' },
      { id: 'b2', name: 'Reliable 98%', icon: 'shield-checkmark', color: '#10B981' },
    ],
    privacy: {
      showAge: true,
      showDistance: true,
      incognitoMode: false,
      allowSquadInvites: true,
    },
    createdAt: '2025-09-18',
  },
  'u_maya': {
    id: 'u_maya',
    name: 'Maya Chen',
    username: 'maya_trail',
    email: 'maya@dt.app',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80',
    photos: [
      'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1522163182402-834f871fd851?w=800&auto=format&fit=crop&q=80',
    ],
    photosWithCaptions: [
      {
        id: 'yp1',
        url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop&q=80',
        caption: 'Morning summit air on the eastern ridge before the sun breaks 🏔️',
      },
      {
        id: 'yp2',
        url: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=800&auto=format&fit=crop&q=80',
        caption: 'Dolomite passes in late summer — best multi-day trek of my life 🥾',
      },
      {
        id: 'yp3',
        url: 'https://images.unsplash.com/photo-1519904981063-b0cf448d479e?w=800&auto=format&fit=crop&q=80',
        caption: 'Bouldering gym warmups: currently projecting V6 crimp problems 🧗‍♀️',
      },
      {
        id: 'yp4',
        url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
        caption: 'Alpine lake dip after 18km elevation gain — freezing but worth it 🌲',
      },
      {
        id: 'yp5',
        url: 'https://images.unsplash.com/photo-1522163182402-834f871fd851?w=800&auto=format&fit=crop&q=80',
        caption: 'Trailhead pour-overs on the tailgate at dawn ☕',
      },
    ],
    age: 25,
    dob: '2001-05-14',
    gender: 'Female',
    occupation: 'Wilderness Guide & Geological Researcher',
    languages: ['English', 'Mandarin'],
    city: 'Mountain Foothills',
    bio: 'Outdoor junkie, alpine trail runner, and amateur astrophotographer. Looking for weekend camping companions, climbing belay partners, and road trip co-pilots.',
    rating: 4.98,
    hangoutsCompleted: 31,
    verified: true,
    activeModes: ['travel', 'sports', 'blind_date'],
    vibeTags: ['Alpine Hiking', 'Bouldering', 'Road Trips', 'Specialty Coffee', 'Film Photography'],
    goingOutVibes: {
      energyLevel: 'Moderate Momentum',
      weekendStyle: 'Trail runs, backcountry tents, & sunset ridge views',
      billSplitPreference: 'Always split equally',
      spontaneityScale: 80,
      drinkVibe: 'Campfire cider & dark roast aero-press',
      idealFirstHangout: 'Scenic 5k trail loop followed by coffee on a scenic overlook',
    },
    prompts: [
      {
        id: 'ypr1',
        question: 'The best way to invite me out is...',
        answer: 'Give me coordinates and departure time. If there is a trailhead involved, I am packed.',
      },
      {
        id: 'ypr2',
        question: 'A green flag in a hangout companion...',
        answer: 'Respects Leave No Trace principles, checks trail conditions in advance, and shares trail mix.',
      },
    ],
    badges: [
      { id: 'b1', name: 'Trail Guide', icon: 'compass', color: '#00D2FC' },
      { id: 'b2', name: 'Show-up 100%', icon: 'shield-checkmark', color: '#10B981' },
    ],
    privacy: {
      showAge: true,
      showDistance: true,
      incognitoMode: false,
      allowSquadInvites: true,
    },
    createdAt: '2025-12-01',
  },
  'u_chloe': {
    id: 'u_chloe',
    name: 'Chloe Dubois',
    username: 'chloe_art',
    email: 'chloe@dt.app',
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400&auto=format&fit=crop&q=80',
    photos: [
      'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&auto=format&fit=crop&q=80',
      'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&auto=format&fit=crop&q=80',
    ],
    photosWithCaptions: [
      {
        id: 'cp1',
        url: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=800&auto=format&fit=crop&q=80',
        caption: 'Gallery vernissage opening for the neo-expressionism retrospective 🎨',
      },
      {
        id: 'cp2',
        url: 'https://images.unsplash.com/photo-1547891654-e66ed7ebb968?w=800&auto=format&fit=crop&q=80',
        caption: 'Throwing large stoneware vases in the community ceramics collective 🏺',
      },
      {
        id: 'cp3',
        url: 'https://images.unsplash.com/photo-1513364776144-60967b0f800f?w=800&auto=format&fit=crop&q=80',
        caption: 'Natural biodynamic wine cellar tasting with local sommeliers 🍷',
      },
      {
        id: 'cp4',
        url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&auto=format&fit=crop&q=80',
        caption: 'Film camera portrait series developed by hand on 35mm Tri-X 📷',
      },
      {
        id: 'cp5',
        url: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&auto=format&fit=crop&q=80',
        caption: 'Dimly lit underground live jazz quartet in the historic quarter 🎷',
      },
    ],
    age: 26,
    dob: '2000-03-29',
    gender: 'Female',
    occupation: 'Contemporary Art Curator',
    languages: ['English', 'French', 'Italian'],
    city: 'Historic Quartier',
    bio: 'Curating modern installations, drinking skin-contact natural wines, and shooting black & white 35mm film. Always open to gallery walks and secret speakeasies.',
    rating: 4.97,
    hangoutsCompleted: 26,
    verified: true,
    activeModes: ['dating', 'blind_date', 'travel'],
    vibeTags: ['Contemporary Art', 'Natural Wine', 'Film Photography', 'Live Jazz', 'Secret Speakeasy'],
    goingOutVibes: {
      energyLevel: 'Chill & Casual',
      weekendStyle: 'Gallery openings, pottery workshops, candlelit bistros, & jazz bars',
      billSplitPreference: 'Always split equally',
      spontaneityScale: 75,
      drinkVibe: 'Skin-contact Pet-Nat & Dry Gin Martini with a twist',
      idealFirstHangout: 'Gallery walkthrough then glasses of natural wine at a counter',
    },
    prompts: [
      {
        id: 'cpr1',
        question: 'My ideal Sunday afternoon hangout...',
        answer: 'Browsing independent art bookshops followed by a slow espresso and people watching.',
      },
      {
        id: 'cpr2',
        question: 'A green flag in a hangout companion...',
        answer: 'Curiosity about culture they know nothing about, and being comfortable with conversational pauses.',
      },
    ],
    badges: [
      { id: 'b1', name: 'Curator', icon: 'color-palette', color: '#FF2E63' },
      { id: 'b2', name: 'Verified ID', icon: 'checkmark-circle', color: '#6366F1' },
    ],
    privacy: {
      showAge: true,
      showDistance: true,
      incognitoMode: false,
      allowSquadInvites: true,
    },
    createdAt: '2025-11-20',
  },
};

export function getUserByIdOrUsername(idOrUsername: string): UserProfile | null {
  if (!idOrUsername) return null;
  const clean = idOrUsername.trim().toLowerCase().replace(/^@/, '');

  // Exact ID check
  if (SEED_USERS[idOrUsername]) {
    return SEED_USERS[idOrUsername];
  }

  // Also support alias variations like usr-elena -> u_elena
  const normalized = clean.replace(/^usr[-_]/, 'u_').replace(/-/g, '_');
  if (SEED_USERS[normalized]) {
    return SEED_USERS[normalized];
  }

  // Find by ID or username
  for (const user of Object.values(SEED_USERS)) {
    if (
      user.id.toLowerCase() === clean ||
      user.username.toLowerCase() === clean ||
      user.id.toLowerCase() === normalized
    ) {
      return user;
    }
  }

  return null;
}
