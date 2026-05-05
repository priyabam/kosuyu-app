// Data.jsx — Lumen mock data

const ME = {
  name: 'Yuna',
  initials: 'Y',
  sun: 'pisces', moon: 'scorpio', rising: 'leo',
  date: 'Mar 14, 1997',
  place: 'Kyoto, JP',
};

const FRIENDS = [
  { id: 'mira', name: 'Mira',   sun: 'leo',         moon: 'cancer',   rising: 'virgo',     hue: '#ff5fa8', score: 92, mood: 'Magnetic' },
  { id: 'jules', name: 'Jules', sun: 'gemini',      moon: 'aquarius', rising: 'libra',     hue: '#4bb8f9', score: 78, mood: 'Curious'   },
  { id: 'theo',  name: 'Theo',  sun: 'capricorn',   moon: 'taurus',   rising: 'scorpio',   hue: '#7e25ef', score: 64, mood: 'Steady'    },
  { id: 'noor',  name: 'Noor',  sun: 'libra',       moon: 'pisces',   rising: 'cancer',    hue: '#ffc56b', score: 88, mood: 'Tender'    },
  { id: 'kai',   name: 'Kai',   sun: 'sagittarius', moon: 'aries',    rising: 'gemini',    hue: '#f215e9', score: 71, mood: 'Restless'  },
  { id: 'ren',   name: 'Ren',   sun: 'aquarius',    moon: 'virgo',    rising: 'pisces',    hue: '#9eff6b', score: 83, mood: 'Distant'   },
];

const TODAY_INSIGHT = {
  title: 'A small door opens',
  body: 'Mercury hums against your Pisces sun today. Conversations you usually let drift will land harder than expected — say the half-formed thing. The shape of it will surprise you both.',
  facets: [
    { label: 'Voice',     value: 'Soft + direct' },
    { label: 'Avoid',     value: 'Long explanations' },
    { label: 'Lucky hour', value: '4:12 PM' },
  ],
  tags: ['Mercury · Pisces', 'Day 17 of cycle', 'Waxing crescent'],
};

const TIMINGS = [
  { date: 'Today',   time: '4:12 PM', title: 'Mercury–Sun trine',     mood: 'soft',  blurb: 'Words flow easier than usual. Make the call.' },
  { date: 'Wed',     time: '8:30 AM', title: 'Moon enters Scorpio',   mood: 'deep',  blurb: 'Your moon sign — old feelings surface. Sit with them.' },
  { date: 'Fri',     time: 'all day', title: 'Venus retrograde nears', mood: 'wary', blurb: 'Postpone the big purchase. The pause is the point.' },
  { date: 'Sun',     time: '11:11 PM', title: 'Full moon in Leo',      mood: 'bold',  blurb: 'Something hidden becomes loud. Witness, do not fix.' },
];

const PATTERNS = [
  { name: 'Re-emergence',  count: 4, last: '6 days ago', hue: '#f215e9', desc: 'Old friendships circling back when you need them.' },
  { name: 'Quiet sundays', count: 9, last: 'this week',  hue: '#7e25ef', desc: 'Low-energy weekends preceding creative bursts.' },
  { name: 'The 4:12 ping', count: 3, last: 'today',      hue: '#4bb8f9', desc: 'Recurring time-stamp on meaningful messages.' },
];

window.LUMEN_DATA = { ME, FRIENDS, TODAY_INSIGHT, TIMINGS, PATTERNS };
