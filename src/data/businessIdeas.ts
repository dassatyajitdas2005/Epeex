export interface BusinessIdea {
  id: string;
  title: string;
  tagline: string;
  category: string;
  published: boolean;
  investmentRange: string;
  difficulty: 'Low' | 'Medium' | 'High';
  timeToLaunch: string;
  potentialMargin: string;
  summary: string;
  marketResearch: {
    overview: string;
    demandDrivers: string[];
    keyInsights: string[];
  };
  targetAudience: {
    primarySegment: string;
    profile: string;
    painPoints: string[];
  };
  investment: {
    totalEstimate: string;
    breakdown: { item: string; amount: string }[];
  };
  businessModel: {
    valueProposition: string;
    deliveryModel: string;
    unitEconomicsNote: string;
  };
  revenueStreams: string[];
  marketingStrategy: {
    positioning: string;
    channels: string[];
    launchTactics: string[];
  };
  requiredResources: {
    teamAndSkills: string[];
    toolsAndTech: string[];
    suppliersAndCompliance: string[];
  };
  challenges: {
    risk: string;
    mitigation: string;
  }[];
  executionRoadmap: {
    phase: string;
    title: string;
    steps: string[];
  }[];
}

/**
 * HOW TO ADD & PUBLISH A NEW BUSINESS IDEA:
 * 1. Copy one object below and give it a unique `id` (e.g. 'bi-04').
 * 2. Fill in all blueprint fields and set `published: true`.
 * 3. Save this file — it will automatically appear in the BI section & categories.
 */
export const BUSINESS_IDEAS: BusinessIdea[] = [
  {
    id: 'bi-01',
    title: 'Pharmacy Stock & Expiry Alert SaaS',
    tagline:
      'Simple inventory, expiry tracking & WhatsApp reorder alerts for independent medical stores.',
    category: 'B2B SaaS',
    published: true,
    investmentRange: '₹1.5L – ₹3L',
    difficulty: 'Medium',
    timeToLaunch: '4 – 6 Weeks',
    potentialMargin: '65% – 75% Gross Margin',
    summary:
      'Independent pharmacies lose significant margin each year to expired medicines and manual stockouts. A lightweight, mobile-first SaaS built around barcode scanning, FEFO alerts, and automated distributor reorder lists solves a daily operational pain.',
    marketResearch: {
      overview:
        'India has hundreds of thousands of independent retail pharmacies, most of which still rely on legacy desktop billing software or manual registers without automated expiry or low-stock intelligence.',
      demandDrivers: [
        'Rising SKU counts per pharmacy make manual expiry tracking error-prone.',
        'High working capital gets locked in slow-moving or expired strips.',
        'Store owners increasingly use smartphones and WhatsApp for distributor orders.',
      ],
      keyInsights: [
        'Complex enterprise ERPs fail in small pharmacies because staff prefer 2-minute workflows.',
        'Onboarding within 15 minutes and local-language support drive rapid word-of-mouth.',
      ],
    },
    targetAudience: {
      primarySegment: 'Independent & semi-urban retail pharmacies (1–3 branches)',
      profile:
        'Owners aged 28–55 managing 1,500–4,000 SKUs with 1–4 counter staff and ₹3L–₹15L monthly turnover.',
      painPoints: [
        'Losing 2–4% of inventory value to unnoticed medicine expiry.',
        'Turning away customers because fast-moving medicines ran out.',
        'Spending 1–2 hours daily reconciling purchase bills and stock.',
      ],
    },
    investment: {
      totalEstimate: '₹2,00,000',
      breakdown: [
        { item: 'MVP Product Development & Cloud Setup', amount: '₹90,000' },
        { item: 'Field Sales & Pharmacy Onboarding Pilot', amount: '₹45,000' },
        { item: 'WhatsApp API & Support Tooling', amount: '₹25,000' },
        { item: 'Company Registration, Legal & Working Buffer', amount: '₹40,000' },
      ],
    },
    businessModel: {
      valueProposition:
        'Prevent expiry losses and stockouts in 10 minutes a day without replacing the pharmacy’s existing counter habits.',
      deliveryModel:
        'Cloud web + Android app with barcode/invoice photo scan, automated FEFO alerts, and 1-click WhatsApp POs to distributors.',
      unitEconomicsNote:
        'At ₹799/month subscription and ~₹1,600 CAC via local field reps, payback occurs in ~2.5 months with strong annual retention.',
    },
    revenueStreams: [
      'Monthly / Annual SaaS Subscription (₹799/mo or ₹7,999/yr per store)',
      'Multi-branch Pro Plan (₹1,499/mo with owner analytics dashboard)',
      'Optional GST & Tally export add-on (₹199/mo)',
    ],
    marketingStrategy: {
      positioning:
        'The 10-minute expiry & stock protector built specifically for Indian independent pharmacies.',
      channels: [
        'Direct field demos in local pharmacy clusters',
        'Pharmaceutical distributor & wholesaler partnerships',
        'WhatsApp referral programme (1 month free per referred store)',
      ],
      launchTactics: [
        'Offer a free 14-day Expiry Audit where a rep scans 100 shelves and shows expiring stock value.',
        'Publish short regional video demos showing real ₹ savings per store.',
      ],
    },
    requiredResources: {
      teamAndSkills: [
        'Full-stack / mobile developer (React + Node/Firebase)',
        '1–2 field onboarding specialists familiar with local retail',
        'Customer support & training lead',
      ],
      toolsAndTech: [
        'Cloud hosting & database, barcode scanner library, OCR for purchase bills, WhatsApp Business API',
      ],
      suppliersAndCompliance: [
        'Private Limited or LLP registration, GST compliance, clear SaaS terms & DPDP-ready data privacy policy',
      ],
    },
    challenges: [
      {
        risk: 'Store staff resistance to entering daily stock data',
        mitigation:
          'Use purchase-bill photo OCR and quick barcode scanning so setup takes under 15 minutes.',
      },
      {
        risk: 'High churn after initial setup if value is not visible',
        mitigation:
          'Send a weekly WhatsApp ROI summary showing "₹ saved from near-expiry alerts this week".',
      },
    ],
    executionRoadmap: [
      {
        phase: 'Weeks 1–2',
        title: 'Customer Discovery & Prototype',
        steps: [
          'Interview 15 local pharmacy owners and shadow their evening stock-check routine.',
          'Validate willingness to pay ₹799/month for automated expiry + reorder alerts.',
        ],
      },
      {
        phase: 'Weeks 3–6',
        title: 'MVP Build & 10-Store Pilot',
        steps: [
          'Build core MVP: bill upload, expiry calendar, low-stock alerts, WhatsApp reorder list.',
          'Onboard 10 pilot pharmacies manually and fix workflow friction daily.',
        ],
      },
      {
        phase: 'Weeks 7–12',
        title: 'Paid Launch & Distributor Channel',
        steps: [
          'Convert pilot stores to paid annual/monthly plans based on documented expiry savings.',
          'Partner with 2–3 local pharma distributors to reach 100+ stores in one city.',
        ],
      },
    ],
  },
  {
    id: 'bi-02',
    title: 'Hyperlocal High-Protein Tiffin & Meal Prep',
    tagline:
      'Macro-counted, home-style lunch & dinner subscriptions for students and working professionals.',
    category: 'Food & D2C',
    published: true,
    investmentRange: '₹3L – ₹6L',
    difficulty: 'Medium',
    timeToLaunch: '3 – 5 Weeks',
    potentialMargin: '35% – 45% Contribution Margin',
    summary:
      'Young professionals and college students want affordable, hygienic, protein-rich daily meals without cooking or paying steep restaurant delivery markups. A subscription-based cloud kitchen serving 1–2 dense neighbourhoods maximises kitchen utilisation and predictability.',
    marketResearch: {
      overview:
        'Urban fitness awareness and single-person households have driven strong demand for reliable daily meal subscriptions that balance taste, hygiene, and transparent nutrition.',
      demandDrivers: [
        'Aggregator food apps are too expensive and oily for everyday eating.',
        'Busy professionals lack 60–90 minutes daily for groceries, cooking, and cleanup.',
        'Rising demand for measurable protein (30–40g per meal) at ₹130–₹180/meal.',
      ],
      keyInsights: [
        'Profitability depends on delivery route density — serving one 4 km tech/college hub beats city-wide delivery.',
        'Weekly/monthly subscriptions eliminate daily ad spend and stabilise raw material procurement.',
      ],
    },
    targetAudience: {
      primarySegment: 'Working professionals (22–34) & hostel/PG students near IT parks or coaching hubs',
      profile:
        'Health-conscious individuals ordering 20–40 meals/month with ₹4,000–₹7,500 monthly food budgets.',
      painPoints: [
        'Unreliable local tiffin services with poor hygiene and repetitive menus.',
        'High delivery fees and inconsistent portions on food marketplaces.',
        'Difficulty hitting daily protein goals on a regular Indian diet.',
      ],
    },
    investment: {
      totalEstimate: '₹4,50,000',
      breakdown: [
        { item: 'Cloud Kitchen Setup, Utensils & Cold Storage', amount: '₹2,00,000' },
        { item: 'FSSAI, Rent Deposit & Initial Packaging', amount: '₹1,00,000' },
        { item: 'Initial Raw Materials & 2-Week Trial Marketing', amount: '₹75,000' },
        { item: 'Working Capital Reserve', amount: '₹75,000' },
      ],
    },
    businessModel: {
      valueProposition:
        'Predictable, hygienic, macro-labelled daily meals delivered on schedule at 30% lower cost than food aggregators.',
      deliveryModel:
        'Centralised batch cooking with scheduled 12:30 PM lunch and 8:00 PM dinner route drops via dedicated riders.',
      unitEconomicsNote:
        'At ₹155/meal average price and ₹90 food + packaging + batch delivery cost, contribution is ₹65/meal (~₹3,900/month on a 60-meal plan).',
    },
    revenueStreams: [
      'Monthly Lunch / Dinner Subscription Plans (₹3,999 – ₹7,499/month)',
      '5-Day Trial Pack (₹699) as an entry funnel',
      'Add-on Protein Shakes, Salads & Weekend Healthy Bowls',
    ],
    marketingStrategy: {
      positioning:
        'Your daily fitness-friendly home kitchen — transparent macros, zero restaurant bloat.',
      channels: [
        'Local gym & fitness studio partnerships',
        'Geo-targeted Instagram Reels & WhatsApp trial ordering',
        'Corporate office & co-living (PG/hostel) tasting stalls',
      ],
      launchTactics: [
        'Run a 50-person "5-Day Trial Challenge" in one IT park or hostel cluster.',
        'Print macro & hygiene QR cards inside every tiffin box to drive referrals.',
      ],
    },
    requiredResources: {
      teamAndSkills: [
        '1 experienced head cook + 1 kitchen assistant',
        '2 part-time route delivery riders for peak lunch/dinner slots',
        'Founder handling procurement, QC, and WhatsApp subscriptions',
      ],
      toolsAndTech: [
        'WhatsApp Business catalogue, Razorpay subscription links, Google Sheets / simple kitchen order dashboard',
      ],
      suppliersAndCompliance: [
        'FSSAI registration/licence, local trade licence, wholesale fresh produce & dairy/poultry vendors',
      ],
    },
    challenges: [
      {
        risk: 'Menu fatigue causing subscribers to pause or churn after week 3',
        mitigation:
          'Rotate a 14-day cyclic menu with 2 daily options and collect 1-tap WhatsApp ratings.',
      },
      {
        risk: 'Delivery delays during peak rain or traffic',
        mitigation:
          'Restrict radius to 4 km, dispatch in insulated bags 20 mins early, and use batch drop points at hostels/offices.',
      },
    ],
    executionRoadmap: [
      {
        phase: 'Weeks 1–2',
        title: 'Menu Testing & Route Selection',
        steps: [
          'Select 1 dense residential/office hub and test 5 signature recipes with 15 friends/prospects.',
          'Finalise packaging that stays leak-proof and hot for 45 minutes.',
        ],
      },
      {
        phase: 'Weeks 3–4',
        title: 'Kitchen Setup & Trial Batch',
        steps: [
          'Complete FSSAI registration and set up batch cooking SOPs.',
          'Launch 5-day paid trial packs for the first 30 subscribers.',
        ],
      },
      {
        phase: 'Weeks 5–12',
        title: 'Scale to 150 Daily Subscribers',
        steps: [
          'Convert trial users to monthly plans and partner with 3 nearby gyms.',
          'Tighten food waste (<3%) and optimise procurement via weekly vendor contracts.',
        ],
      },
    ],
  },
  {
    id: 'bi-03',
    title: 'SME WhatsApp Commerce & Automated Booking Agency',
    tagline:
      'Productised setup of WhatsApp catalogues, payment links & automated reminders for local service businesses.',
    category: 'Digital Services',
    published: true,
    investmentRange: '₹25K – ₹75K',
    difficulty: 'Low',
    timeToLaunch: '2 – 3 Weeks',
    potentialMargin: '75% – 85% Gross Margin',
    summary:
      'Clinics, salons, coaching centres, and boutique stores lose 20–30% of leads because they reply late on WhatsApp and miss follow-ups. Offering a fixed-price, 7-day "WhatsApp Growth System" setup plus monthly maintenance creates fast cash flow with minimal capital.',
    marketResearch: {
      overview:
        'Millions of Indian SMBs already use WhatsApp as their primary customer channel, yet most manage enquiries manually without automated booking, catalogue flows, or payment reminders.',
      demandDrivers: [
        'Local service businesses spend on Instagram ads but lose leads due to slow manual replies.',
        'Owners want done-for-you systems rather than learning complex CRM tools themselves.',
      ],
      keyInsights: [
        'Productised fixed-scope packages sell 3x faster than custom agency proposals.',
        'Specialising in one niche (e.g., dental clinics or coaching institutes) builds rapid referral trust.',
      ],
    },
    targetAudience: {
      primarySegment: 'Local clinics, salons, fitness studios, coaching centres & home-service brands',
      profile:
        'Businesses with ₹2L–₹20L monthly revenue receiving 15–100 WhatsApp enquiries daily.',
      painPoints: [
        'Missed enquiries after 7 PM or on weekends.',
        'No structured follow-up or appointment reminder system, causing no-shows.',
        'Staff answering the same pricing and location questions 40 times a day.',
      ],
    },
    investment: {
      totalEstimate: '₹50,000',
      breakdown: [
        { item: 'Website, Demo Flows & Proposal Collateral', amount: '₹15,000' },
        { item: 'Software Subscriptions & Automation Sandbox', amount: '₹15,000' },
        { item: 'Local Outreach & Ad Testing', amount: '₹10,000' },
        { item: 'Operating & Registration Buffer', amount: '₹10,000' },
      ],
    },
    businessModel: {
      valueProposition:
        'Turn missed WhatsApp messages into confirmed bookings and payments in 7 days — without hiring extra front-desk staff.',
      deliveryModel:
        'Standardised 7-day implementation using reusable WhatsApp API templates, Google Calendar/Sheet sync, and Razorpay links.',
      unitEconomicsNote:
        '₹15,000 one-time setup fee + ₹3,500/month retainer. With 15 retainer clients, recurring revenue reaches ₹52,500/month plus setups.',
    },
    revenueStreams: [
      'One-time 7-Day System Setup Fee (₹12,000 – ₹18,000)',
      'Monthly Support, Broadcast & Optimisation Retainer (₹3,500/month)',
      'Performance add-on: Google Business Profile & Local Lead Ads management',
    ],
    marketingStrategy: {
      positioning:
        'We automate your WhatsApp enquiries & appointment reminders in 7 days so you never lose a paid lead.',
      channels: [
        'Direct walk-ins & phone outreach to businesses running Instagram/Google ads',
        'Live 5-minute interactive WhatsApp demo sent to business owners',
        'Referrals from local digital marketers and accountants',
      ],
      launchTactics: [
        'Offer 3 local clinics/salons a discounted pilot in exchange for video testimonials and measurable booking-rate data.',
      ],
    },
    requiredResources: {
      teamAndSkills: [
        'Founder (sales + no-code automation setup)',
        'Part-time automation/API specialist as client count passes 10',
      ],
      toolsAndTech: [
        'WhatsApp Business API provider, Make/Zapier/n8n, Google Workspace, Razorpay, simple CRM',
      ],
      suppliersAndCompliance: [
        'Udyam registration, clear Service Agreement + SLA, WhatsApp opt-in & messaging compliance',
      ],
    },
    challenges: [
      {
        risk: 'Scope creep from clients asking for custom websites or social media posts',
        mitigation:
          'Define a strict 7-day checklist and price any extra work as a separate add-on.',
      },
      {
        risk: 'Clients cancelling monthly retainers after setup',
        mitigation:
          'Bundle monthly automated review requests, festival broadcast campaigns, and monthly booking-ROI reports.',
      },
    ],
    executionRoadmap: [
      {
        phase: 'Week 1',
        title: 'Pick Niche & Build Demo Bot',
        steps: [
          'Choose one niche (e.g., dental & skin clinics) and build a working live demo on your phone.',
          'Create a 1-page fixed-price offer sheet.',
        ],
      },
      {
        phase: 'Weeks 2–4',
        title: 'First 3 Pilot Clients',
        steps: [
          'Contact 50 local clinics running ads and demo the 30-second booking flow.',
          'Deliver 3 setups in 7 days each and document response-time & booking improvements.',
        ],
      },
      {
        phase: 'Weeks 5–12',
        title: 'Systemise SOPs & Scale Retainers',
        steps: [
          'Turn every setup step into a reusable template/SOP (<4 hours per client).',
          'Reach 10–15 active monthly retainer clients with referrals.',
        ],
      },
    ],
  },
];

export const PUBLISHED_BUSINESS_IDEAS = BUSINESS_IDEAS.filter(
  (idea) => idea.published
);
