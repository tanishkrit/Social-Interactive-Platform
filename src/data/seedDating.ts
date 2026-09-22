import { DatingProfile, DatingLike, DatingMatch } from '../types/dating';

export const SEED_DATING_PROFILES: DatingProfile[] = [
  {
    id: 'usr-chloe',
    name: 'Chloe Monet',
    username: 'chloe_art',
    avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&auto=format&fit=crop&q=80',
    age: 24,
    city: 'Downtown Metro',
    distance: '3.1 km away',
    occupation: 'Gallery Curator & Ceramicist',
    verified: true,
    bio: 'Curating modern sculpture by day, exploring hidden natural wine bars & vinyl lounges by night.',
    mbti: 'ENFP • The Campaigner',
    compatibilityScore: 96,
    datingIntentions: 'Long-term connection with deep spontaneity',
    photosWithCaptions: [
      {
        id: 'c1',
        url: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=800&auto=format&fit=crop&q=80',
        caption: 'Natural lighting during the private gallery pre-opening ✨',
      },
      {
        id: 'c2',
        url: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&auto=format&fit=crop&q=80',
        caption: 'Charcoal small plates & pet-nat at Bar Terra 🍷',
      },
      {
        id: 'c3',
        url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=80',
        caption: 'Throwing stoneware cups at the communal ceramics studio 🏺',
      },
      {
        id: 'c4',
        url: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=800&auto=format&fit=crop&q=80',
        caption: 'Dusk walk across the riverfront art district 🌆',
      },
    ],
    prompts: [
      {
        id: 'cp1',
        question: 'The best way to ask me out is...',
        answer: 'Suggest an obscure art exhibit followed by charcoal grilled snacks and natural wine.',
      },
      {
        id: 'cp2',
        question: 'My simple pleasures...',
        answer: 'Bossa nova vinyl, unpasteurized cheese, and 10pm conversations that lose track of time.',
      },
      {
        id: 'cp3',
        question: 'Dating me is like...',
        answer: 'Never having a boring Friday night and always knowing where the secret courtyard tables are.',
      },
    ],
    vibeTags: ['Natural Wine', 'Contemporary Art', 'Vinyl Records', 'Deep Talks', 'Matcha'],
    energyLevel: 'Spontaneous Wildcard',
    weekendStyle: 'Private viewings, listening bars, and Sunday espresso walks',
    idealFirstDate: 'Small plates at Bar Terra followed by an analog jazz listening lounge',
  },
  {
    id: 'usr-elena',
    name: 'Elena Rostova',
    username: 'elena_dj',
    avatar: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=400&auto=format&fit=crop&q=80',
    age: 26,
    city: 'Eastside Arts District',
    distance: '4.8 km away',
    occupation: 'Electronic Music Producer & Sound Designer',
    verified: true,
    bio: 'Analog synthesizers, warehouse techno acoustics, and sunrise pour-overs. Looking for someone who gets into high-gear momentum.',
    mbti: 'ENTP • The Visionary',
    compatibilityScore: 93,
    datingIntentions: 'Electric chemistry & shared creative wavelength',
    photosWithCaptions: [
      {
        id: 'e1',
        url: 'https://images.unsplash.com/photo-1517841905240-472988babdf9?w=800&auto=format&fit=crop&q=80',
        caption: 'Soundcheck in the subterranean acoustics room 🎛️',
      },
      {
        id: 'e2',
        url: 'https://images.unsplash.com/photo-1492684223066-81342ee5ff30?w=800&auto=format&fit=crop&q=80',
        caption: 'Boiler Room after-hours in Berlin 🪩',
      },
      {
        id: 'e3',
        url: 'https://images.unsplash.com/photo-1501386761578-eac5c94b800a?w=800&auto=format&fit=crop&q=80',
        caption: 'Coffee brewing ritual before starting new album stems ☕',
      },
    ],
    prompts: [
      {
        id: 'ep1',
        question: 'A boundary of mine is...',
        answer: 'No shallow small talk. Tell me what weird obsession kept you awake until 3 AM.',
      },
      {
        id: 'ep2',
        question: 'The key to my heart is...',
        answer: 'Unreleased track IDs and finding a 24-hour ramen joint after a 4-hour rave.',
      },
    ],
    vibeTags: ['Deep House', 'Boiler Room', 'Synthesizers', 'Night Drives', 'Espresso'],
    energyLevel: 'High Energy & Raving',
    weekendStyle: 'Warehouse DJ sets, vintage synth shops, and secret rooftop parties',
    idealFirstDate: 'Cocktails at a subterranean lounge with a bespoke sound system',
  },
  {
    id: 'usr-maya',
    name: 'Maya Lin',
    username: 'maya_trail',
    avatar: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=400&auto=format&fit=crop&q=80',
    age: 25,
    city: 'Mountain Ridge Foothills',
    distance: '6.2 km away',
    occupation: 'Architect & Alpine Trail Runner',
    verified: true,
    bio: 'Designing sustainable timber structures. Chasing high-altitude sunrises on weekends. Big believer in laughing at awkward moments.',
    mbti: 'INFJ • The Mystic',
    compatibilityScore: 98,
    datingIntentions: 'Life partner & adventure teammate',
    photosWithCaptions: [
      {
        id: 'm1',
        url: 'https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=800&auto=format&fit=crop&q=80',
        caption: 'Sunrise break on the ridgeline crest 🏔️',
      },
      {
        id: 'm2',
        url: 'https://images.unsplash.com/photo-1506744038136-46273834b3fb?w=800&auto=format&fit=crop&q=80',
        caption: 'Alpine lake dip after a 16km trail run 🌲',
      },
      {
        id: 'm3',
        url: 'https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?w=800&auto=format&fit=crop&q=80',
        caption: 'Architecture model review before submission day 📐',
      },
    ],
    prompts: [
      {
        id: 'mp1',
        question: 'Together, we could...',
        answer: 'Wake up before dawn, drive into the mist, and summit a peak with warm camp coffee in our thermoses.',
      },
      {
        id: 'mp2',
        question: 'I value someone who...',
        answer: 'Is emotionally self-aware, loves being outdoors, and can build a cozy fire from scratch.',
      },
    ],
    vibeTags: ['Alpine Hiking', 'Trail Running', 'Architecture', 'Campfires', 'Specialty Coffee'],
    energyLevel: 'Moderate Momentum',
    weekendStyle: 'Foothill trail runs, cabin cookouts, and acoustic folk listening',
    idealFirstDate: 'Specialty pour-overs at an outdoor timber pavilion overlooking the city',
  },
  {
    id: 'usr-sophia',
    name: 'Sophia Vance',
    username: 'sophia_v',
    avatar: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=400&auto=format&fit=crop&q=80',
    age: 27,
    city: 'Waterfront Promenade',
    distance: '2.5 km away',
    occupation: 'Venture Designer & Padel Enthusiast',
    verified: true,
    bio: 'Obsessed with high-tempo padel rallies, startup incubators, and coastal roadtrips. Looking for an equal sparring partner in life.',
    mbti: 'ENTJ • The Commander',
    compatibilityScore: 91,
    datingIntentions: 'Ambitious power couple dynamic',
    photosWithCaptions: [
      {
        id: 's1',
        url: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?w=800&auto=format&fit=crop&q=80',
        caption: 'Sunset match point on the glass court 🎾',
      },
      {
        id: 's2',
        url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?w=800&auto=format&fit=crop&q=80',
        caption: 'Pacific coast highway drive with the top down 🌊',
      },
    ],
    prompts: [
      {
        id: 'sp1',
        question: 'The best way to ask me out is...',
        answer: 'Book a sunset court, bring fresh electrolyte drinks, and challenge me to a competitive tiebreak.',
      },
      {
        id: 'sp2',
        question: 'Non-negotiable green flag...',
        answer: 'Having passion projects that light you up when you talk about them.',
      },
    ],
    vibeTags: ['Padel 3.5+', 'Coastal Drives', 'Specialty Espresso', 'Design Sprints'],
    energyLevel: 'High Energy & Raving',
    weekendStyle: 'Padel tournaments, seaside seafood bars, and design galleries',
    idealFirstDate: '1 hour friendly padel rally followed by rooftop spritzes',
  },
];

export const SEED_INCOMING_LIKES: DatingLike[] = [
  {
    id: 'like-chloe',
    fromUser: SEED_DATING_PROFILES[0],
    toUserId: 'usr-current',
    comment: 'I know the exact natural wine courtyard on Old Town Lane for our first date! Let’s get charcoal small plates 🍷✨',
    targetItem: {
      type: 'photo',
      content: 'https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?w=800&auto=format&fit=crop&q=80',
      label: 'Natural wine & small plates date',
    },
    timestamp: '15m ago',
  },
  {
    id: 'like-maya',
    fromUser: SEED_DATING_PROFILES[2],
    toUserId: 'usr-current',
    comment: 'You had me at sunrise trail runs and pour-overs. Ready for a weekend ridge hike? 🏔️',
    targetItem: {
      type: 'prompt',
      content: 'Suggest an obscure art exhibit followed by charcoal grilled snacks and natural wine.',
      label: 'The best way to ask me out is...',
    },
    timestamp: '2h ago',
  },
];

export const SEED_DATING_MATCHES: DatingMatch[] = [
  {
    id: 'match-elena',
    user: SEED_DATING_PROFILES[1],
    matchedAt: 'Yesterday',
    initialComment: 'We both love subterranean analog acoustics! That ID you shared is insane.',
    isNew: true,
  },
];
