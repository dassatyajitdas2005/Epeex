export interface FounderQuote {
  text: string;
  author: string;
  company: string;
}

export const FOUNDER_QUOTES: readonly FounderQuote[] = [
  {
    text: 'Stay hungry. Stay foolish.',
    author: 'Steve Jobs',
    company: 'Apple',
  },
  {
    text: 'Our industry does not respect tradition—it only respects innovation.',
    author: 'Satya Nadella',
    company: 'Microsoft',
  },
  {
    text: 'Wear your failure like a badge of honor.',
    author: 'Sundar Pichai',
    company: 'Google',
  },
  {
    text: 'Failure is an option here. If things are not failing, you are not innovating fast enough.',
    author: 'Elon Musk',
    company: 'SpaceX & X',
  },
  {
    text: "Your brand is what people say about you when you're not in the room.",
    author: 'Jeff Bezos',
    company: 'Amazon',
  },
  {
    text: "Success is a lousy teacher. It seduces smart people into thinking they can't lose.",
    author: 'Bill Gates',
    company: 'Microsoft',
  },
  {
    text: 'Always work hard on something uncomfortably exciting.',
    author: 'Larry Page',
    company: 'Google',
  },
  {
    text: 'Move fast and break things.',
    author: 'Mark Zuckerberg',
    company: 'Meta',
  },
  {
    text: "Failure doesn't hurt me. It just gives me data to do better next time.",
    author: 'Jensen Huang',
    company: 'NVIDIA',
  },
  {
    text: "I don't believe in taking right decisions. I take decisions and then make them right.",
    author: 'Ratan Tata',
    company: 'Tata Group',
  },
  {
    text: 'Great execution is at least 10 times more important and 100 times harder than a good idea.',
    author: 'Sam Altman',
    company: 'OpenAI',
  },
  {
    text: "If you are not embarrassed by the first version of your product, you've launched too late.",
    author: 'Reid Hoffman',
    company: 'LinkedIn',
  },
  {
    text: 'Build something 100 people love, not something 1 million people kind of like.',
    author: 'Brian Chesky',
    company: 'Airbnb',
  },
  {
    text: 'Price is what you pay. Value is what you get.',
    author: 'Warren Buffett',
    company: 'Berkshire Hathaway',
  },
  {
    text: "Think big, think fast, think ahead. Ideas are no one's monopoly.",
    author: 'Dhirubhai Ambani',
    company: 'Reliance',
  },
  {
    text: "Whether you think you can, or you think you can't—you're right.",
    author: 'Henry Ford',
    company: 'Ford',
  },
  {
    text: 'If you can dream it, you can do it.',
    author: 'Walt Disney',
    company: 'Disney',
  },
  {
    text: 'The sidelines are not where you want to live your life. The world needs you in the arena.',
    author: 'Tim Cook',
    company: 'Apple',
  },
  {
    text: "Most companies fail because they don't innovate enough, not because they over-innovate.",
    author: 'Reed Hastings',
    company: 'Netflix',
  },
  {
    text: 'The business of business is improving the state of the world.',
    author: 'Marc Benioff',
    company: 'Salesforce',
  },
  {
    text: 'You cannot over-invest in communication skills.',
    author: 'Indra Nooyi',
    company: 'PepsiCo',
  },
  {
    text: 'Innovation distinguishes between a leader and a follower.',
    author: 'Steve Jobs',
    company: 'Apple',
  },
  {
    text: 'The biggest risk is not taking any risk.',
    author: 'Ratan Tata',
    company: 'Tata Group',
  },
  {
    text: "Ideas don't come out fully formed, they only become clearer as you work on them.",
    author: 'Mark Zuckerberg',
    company: 'Meta',
  },
  {
    text: "If you never want to be criticized, for goodness' sake don't do anything new.",
    author: 'Jeff Bezos',
    company: 'Amazon',
  },
  {
    text: 'Progress is often equal to the difference between mind and mindset.',
    author: 'Narayana Murthy',
    company: 'Infosys',
  },
  {
    text: "Opportunities do not float like clouds in the sky. They're attached to people.",
    author: 'Reid Hoffman',
    company: 'LinkedIn',
  },
  {
    text: 'Compound yourself.',
    author: 'Sam Altman',
    company: 'OpenAI',
  },
  {
    text: "A company's culture is the foundation for future innovation.",
    author: 'Brian Chesky',
    company: 'Airbnb',
  },
  {
    text: 'You never lose a dream, it just incubates as a hobby.',
    author: 'Larry Page',
    company: 'Google',
  },
];

/**
 * Returns one quote per local calendar day and repeats cleanly every 30 days.
 */
export function getDailyFounderQuote(date: Date = new Date()): FounderQuote {
  const utcDay = Math.floor(
    Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / 86_400_000
  );
  const index =
    ((utcDay % FOUNDER_QUOTES.length) + FOUNDER_QUOTES.length) %
    FOUNDER_QUOTES.length;
  return FOUNDER_QUOTES[index];
}
