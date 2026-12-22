import { Lesson } from '../../types';

export const MODULE_23_CONTENT: Partial<Lesson> = {
  title:
    'Business Expansion: From Building a Business to Building a Bigger Business',
  contentBlocks: [
    {
      id: 'b23-0',
      type: 'objectives',
      items: [
        'Distinguish Growth from Expansion and assess readiness across Product-Market Fit, Unit Economics, Operations, Finance, and Leadership.',
        'Apply the Ansoff Matrix (Market Penetration, Market Development, Product Development, Diversification).',
        'Evaluate seven expansion routes: Geographic, Product-Line, Channel, Franchising, Partnerships/JVs, M&A, and International.',
        'Select target markets using a structured 5-step Market Scorecard and balance Standardisation vs Localisation.',
        'Separate Scaling from Expansion, build SOPs/systems before multiplying locations, and model expansion Payback Period.',
        'Execute a 7-stage Expansion Roadmap, build distribution networks, and evolve from Founder to CEO.',
        'Apply the EPEEX S.C.A.L.E. framework and monitor an Expansion Dashboard.',
      ],
    },
    {
      id: 'b23-1',
      type: 'heading',
      level: 2,
      text: 'Welcome to Module 23, Founder!',
    },
    {
      id: 'b23-2',
      type: 'paragraph',
      text: "Hello, Founder! Imagine you started a small business three years ago with five customers, and today you have 5,000 customers. Your revenue is growing, your team is expanding, and people recognise your brand. Now comes a very important question: **What's next?** Open another branch, enter a new city, launch a new product, sell internationally, franchise, or acquire another company?",
    },
    {
      id: 'b23-3',
      type: 'note',
      label: 'EXPANSION PRINCIPLE',
      text: '**Expansion is not simply about becoming bigger. It is about growing without destroying what made your business successful in the first place.** A company can increase its revenue and still become weaker if its costs, complexity, debt and operational problems grow faster than its capabilities.',
    },

    {
      id: 'b23-4',
      type: 'heading',
      level: 2,
      text: '1. What Does Business Expansion Actually Mean?',
    },
    {
      id: 'b23-5',
      type: 'paragraph',
      text: "**Business expansion** is the process of increasing a company's market reach, customer base, product or service offerings, operational capacity, geographic presence or overall business activities. Growth and expansion are related, but not identical: a business can grow without opening a new branch (e.g., increasing repeat purchases or conversion rates), whereas expansion usually involves extending into additional markets, channels, products, locations or operating activities. Your objective is not to have the most locations — it is to build a business that creates sustainable value.",
    },

    {
      id: 'b23-6',
      type: 'heading',
      level: 2,
      text: '2. The First Big Question: Is Your Business Ready to Expand?',
    },
    {
      id: 'b23-7',
      type: 'cards',
      items: [
        {
          title: 'A. Product-Market Fit',
          description:
            'Consistent demand, repeat purchases, positive retention, willingness to pay, referrals, and a clear problem solved (not just temporary discounts).',
        },
        {
          title: 'B. Unit Economics',
          description:
            'Check contribution after extra expansion costs (e.g., ₹1,000 price − ₹700 cost = ₹300 contribution; if new-city delivery adds ₹150, contribution drops to ₹150).',
        },
        {
          title: 'C. Operational Readiness',
          description:
            'Can processes handle 10× orders without quality failure? Needs inventory systems, SOPs, additional suppliers, tech, QC, and trained employees.',
        },
        {
          title: 'D. Financial Readiness',
          description:
            'Calculate not only opening costs, but also working capital needed to operate until the expanded unit becomes financially sustainable.',
        },
        {
          title: 'E. Leadership Readiness',
          description:
            'Can the business operate when you are not personally supervising every activity? Requires capable managers, clear responsibilities and reporting.',
        },
      ],
    },
    {
      id: 'b23-8',
      type: 'note',
      label: 'READINESS CHECK',
      text: 'Before asking, "How quickly can we expand?", ask: **"Can our business deliver its existing promise consistently at a larger scale?"**',
    },

    {
      id: 'b23-9',
      type: 'heading',
      level: 2,
      text: '3. The Four Growth Strategies — Understanding the Ansoff Matrix',
    },
    {
      id: 'b23-10',
      type: 'table',
      headers: ['Strategy', 'Product', 'Market', 'Example'],
      rows: [
        [
          'Market penetration',
          'Existing',
          'Existing',
          'Sell more to current customers',
        ],
        ['Market development', 'Existing', 'New', 'Enter a new city'],
        [
          'Product development',
          'New',
          'Existing',
          'Launch a new product line',
        ],
        ['Diversification', 'New', 'New', 'Enter a new industry'],
      ],
    },
    {
      id: 'b23-11',
      type: 'cards',
      items: [
        {
          title: '1. Market Penetration (Existing + Existing)',
          description:
            'Increase retention, loyalty, availability, repeat purchases, conversion, and share within a market you already understand.',
        },
        {
          title: '2. Market Development (Existing + New)',
          description:
            'Enter new cities, customer segments, distribution channels, institutional markets or online marketplaces (mind local preferences).',
        },
        {
          title: '3. Product Development (New + Existing)',
          description:
            'Offer new products/services (e.g., shoes, bags, accessories) to loyal customers — leveraging trust, though adding cost and execution risk.',
        },
        {
          title: '4. Diversification (New + New)',
          description:
            'Launch a new product in an unfamiliar industry (e.g., clothing brand launching packaged food) — highest uncertainty.',
        },
      ],
    },

    {
      id: 'b23-12',
      type: 'heading',
      level: 2,
      text: '4. The Seven Ways a Business Can Expand',
    },
    {
      id: 'b23-13',
      type: 'cards',
      items: [
        {
          title: '4.1 Geographic Expansion',
          description:
            'Enter new cities, states or countries after checking local demand, purchasing power, competition, rent, talent, regulations and distribution.',
        },
        {
          title: '4.2 Product-Line Expansion',
          description:
            'Add complementary products/services for existing customers — avoid launching too many offerings that dilute focus.',
        },
        {
          title: '4.3 Channel Expansion',
          description:
            'Sell across physical stores, own website, marketplaces, distributors, institutional partnerships and social commerce with consistent experience.',
        },
        {
          title: '4.4 Franchising',
          description:
            'Franchisor licenses brand & system to Franchisee for fees/royalties. Requires teachable, reproducible SOPs, training, auditing, legal docs and QC. ("Don\'t franchise a business that you cannot successfully teach someone else to operate.")',
        },
        {
          title: '4.5 Strategic Partnerships & Joint Ventures',
          description:
            'Collaborate with partners who already have local distribution, relationships, regulatory knowledge or facilities — clearly define ownership, decision rights, profit sharing, IP, disputes and exit.',
        },
        {
          title: '4.6 Mergers & Acquisitions (M&A)',
          description:
            'Combine (Merger) or acquire control (Acquisition) for markets, tech, talent or distribution. Buying is one decision; integration (people, tech, customers, culture) and thorough due diligence determine success.',
        },
        {
          title: '4.7 International Expansion',
          description:
            'Selling abroad introduces currency, import/export rules, taxation, product standards, IP, data protection, local competition and cultural complexity.',
        },
      ],
    },

    {
      id: 'b23-14',
      type: 'heading',
      level: 2,
      text: '5. Market Selection — Where Should You Expand?',
    },
    {
      id: 'b23-15',
      type: 'flow',
      title: 'Five-Step Market Selection Process',
      steps: [
        { label: 'Step 1 — Measure Market Attractiveness' },
        { label: 'Step 2 — Study Customer Fit' },
        { label: 'Step 3 — Understand the Competition' },
        { label: 'Step 4 — Calculate Cost of Entry' },
        { label: 'Step 5 — Assess Your Ability to Win' },
      ],
    },
    {
      id: 'b23-16',
      type: 'table',
      headers: [
        'Selection factor (1–5 Fictional Example)',
        'Bhubaneswar',
        'Hyderabad',
        'Bengaluru',
      ],
      rows: [
        ['Customer demand', '4', '5', '5'],
        ['Competition attractiveness', '4', '3', '2'],
        ['Operating cost attractiveness', '4', '3', '2'],
        ['Distribution readiness', '5', '3', '3'],
        ['Strategic fit', '4', '4', '3'],
      ],
    },

    {
      id: 'b23-17',
      type: 'heading',
      level: 2,
      text: '6. Standardisation vs Localisation & 7. Scaling vs Expansion',
    },
    {
      id: 'b23-18',
      type: 'compare',
      leftTitle: 'Standardisation (Consistent)',
      leftTone: 'blue',
      leftItems: [
        'Brand identity, Quality principles, Core technology, Financial controls, Customer service standards, Core operating procedures.',
      ],
      rightTitle: 'Localisation (Adapted)',
      rightTone: 'green',
      rightItems: [
        'Product features, Language, Packaging, Pricing, Marketing messages, Payment methods, Distribution channels, Customer support.',
        'Protect your core value proposition, but respect the market you are entering.',
      ],
    },
    {
      id: 'b23-19',
      type: 'compare',
      leftTitle: 'Expansion (Business A)',
      leftTone: 'rose',
      leftItems: [
        'Increasing scope of business activities (new branches, markets, products, channels).',
        'Manual work: 100 → 500 orders forces hiring many more employees and costs rise sharply.',
      ],
      rightTitle: 'Scaling (Business B)',
      rightTone: 'green',
      rightItems: [
        'Increasing output or reach while improving economics and efficiency.',
        'Automated order processing, documented SOPs, centralised inventory — handles 500 orders without proportional cost spikes (mind diseconomies of scale too).',
      ],
    },

    {
      id: 'b23-20',
      type: 'heading',
      level: 2,
      text: '8. Build Systems Before You Multiply Locations',
    },
    {
      id: 'b23-21',
      type: 'chips',
      label: 'Five Systems Needed Before Expansion:',
      items: [
        '1. Standard Operating Procedures (SOPs)',
        '2. Training Systems',
        '3. Technology Infrastructure (ERP, CRM, Dashboards)',
        '4. Quality Control',
        '5. Management Structure',
      ],
    },

    {
      id: 'b23-22',
      type: 'heading',
      level: 2,
      text: '9. Expansion Economics — Can You Afford to Grow?',
    },
    {
      id: 'b23-23',
      type: 'table',
      headers: ['Initial Investment (Second Retail Store)', 'Amount'],
      rows: [
        ['Security deposit and setup', '₹4,00,000'],
        ['Equipment and interiors', '₹5,00,000'],
        ['Initial inventory', '₹4,00,000'],
        ['Hiring and training', '₹1,00,000'],
        ['Launch marketing', '₹1,00,000'],
        ['Working capital reserve', '₹5,00,000'],
        ['Total', '₹20,00,000'],
      ],
    },
    {
      id: 'b23-24',
      type: 'formula',
      label: 'SIMPLIFIED STORE PROFIT & PAYBACK',
      lines: [
        {
          label: 'Monthly Operating Profit (₹3.6L GP − ₹2L rent/sal − ₹80k opex)',
          expression: '₹3,60,000 − ₹2,00,000 − ₹80,000 = ₹80,000 / month',
          tone: 'blue',
        },
        {
          label: 'Simple Payback Period',
          expression:
            'Payback Period = Initial Investment ÷ Monthly Cash Inflow = 20,00,000 ÷ 80,000 = 25 months',
          tone: 'green',
        },
      ],
    },
    {
      id: 'b23-25',
      type: 'paragraph',
      text: 'Funding options include Retained Earnings, Bank Loans, Equity Funding, Strategic Investors, Joint Ventures, and Leasing. Capital should follow a clear business plan — decide how much is needed, where it will be used, milestones, runway, and contingency if growth is slower than expected.',
    },

    {
      id: 'b23-26',
      type: 'heading',
      level: 2,
      text: '10. The Expansion Roadmap & 11. International Expansion',
    },
    {
      id: 'b23-27',
      type: 'flow',
      title: 'Seven-Stage Expansion Roadmap (The Pilot Mindset)',
      steps: [
        { label: 'Stage 1 — Research' },
        { label: 'Stage 2 — Validate (Pilot)' },
        { label: 'Stage 3 — Build Operating Model' },
        { label: 'Stage 4 — Launch' },
        { label: 'Stage 5 — Monitor' },
        { label: 'Stage 6 — Improve' },
        { label: 'Stage 7 — Replicate' },
      ],
    },
    {
      id: 'b23-28',
      type: 'paragraph',
      text: '**International Expansion (5 Steps):** 1. Select the Country, 2. Select the Entry Mode (Exporting, Licensing, Franchising, Strategic Alliance, Joint Venture, Direct Investment), 3. Adapt Your Offering, 4. Understand Compliance (IEC via DGFT, Customs, GST/export docs, FX, product approvals, destination rules, IP), 5. Build Local Relationships.',
    },

    {
      id: 'b23-29',
      type: 'heading',
      level: 2,
      text: '12. Distribution Networks, 13. Leadership & 14. Disciplined Scaling',
    },
    {
      id: 'b23-30',
      type: 'flow',
      title: 'Typical Indirect Distribution Network',
      steps: [
        { label: 'Manufacturer' },
        { label: 'Super Stockist' },
        { label: 'Distributor' },
        { label: 'Retailer' },
        { label: 'Customer' },
      ],
    },
    {
      id: 'b23-31',
      type: 'compare',
      leftTitle: 'Direct Distribution',
      leftTone: 'blue',
      leftItems: [
        'Own website, direct sales team, own retail stores.',
        'Greater control over customer relationships, but higher infrastructure/operations investment.',
      ],
      rightTitle: 'Indirect Distribution',
      rightTone: 'green',
      rightItems: [
        'Distributors, dealers, retail partners, resellers.',
        'Increases reach through established partners, with less direct control over customer experience.',
      ],
    },
    {
      id: 'b23-32',
      type: 'paragraph',
      text: '**Founder to CEO:** When growing from 3 to 300 employees, evolve through Delegation, Leadership Structure, Management Systems, Culture, Talent Development, and Governance. As McKinsey’s scaling research emphasises: **A business should not scale merely because it wants to grow. It should scale when the business model and organisation are capable of supporting that growth.**',
    },

    {
      id: 'b23-33',
      type: 'heading',
      level: 2,
      text: '15. Ten Common Expansion Mistakes Founders Must Avoid',
    },
    {
      id: 'b23-34',
      type: 'cards',
      items: [
        {
          title: '1. Expanding Before Product-Market Fit',
          description:
            'Entering new markets will not fix an unsatisfied core customer base.',
        },
        {
          title: '2. Choosing a Market Because It Is Popular',
          description:
            'Research demand, competition, costs and your ability to compete.',
        },
        {
          title: '3. Ignoring Unit Economics',
          description:
            'Higher revenue does not automatically mean better profitability.',
        },
        {
          title: '4. Expanding Too Many Things at Once',
          description:
            'Entering 3 cities, 5 products and 50 hires simultaneously creates complexity.',
        },
        {
          title: '5. Copying Without Local Research',
          description:
            'Customers in new locations may have different expectations.',
        },
        {
          title: '6. Hiring Too Late / 7. Ignoring Working Capital',
          description:
            'Waiting until overloaded hurts quality; growth consumes cash before generating cash.',
        },
        {
          title: '8. Poor Franchise & 9. Weak M&A Integration',
          description:
            'Uncontrolled franchising damages brand; unintegrated acquisitions fail to create value.',
        },
        {
          title: '10. Losing Focus',
          description:
            'Never sacrifice the core customer experience just to chase a bigger headline.',
        },
      ],
    },

    {
      id: 'b23-35',
      type: 'heading',
      level: 2,
      text: '16. Real-World Expansion Lessons',
    },
    {
      id: 'b23-36',
      type: 'example',
      company: "McDonald's",
      title: "Case 1 — McDonald's: Standardisation and Local Adaptation",
      text: 'Maintains recognisable global identity and operating standards while adapting menu offerings and marketing to local customer preferences.',
    },
    {
      id: 'b23-37',
      type: 'example',
      company: 'IKEA',
      title: 'Case 2 — IKEA: Adapting the Retail Experience',
      text: 'Understands local housing, customer behaviour, purchasing power and shopping habits when entering new countries.',
    },
    {
      id: 'b23-38',
      type: 'example',
      company: 'Starbucks',
      title: 'Case 3 — Starbucks: Strategic Partnership',
      text: 'Entered India through a joint venture with Tata Consumer Products — accessing local market knowledge, relationships and operational understanding.',
    },
    {
      id: 'b23-39',
      type: 'example',
      company: 'Amul',
      title: 'Case 4 — Amul: Distribution and Cooperative Scale',
      text: 'Connects producers, processing, distribution and consumers through a cooperative structure — proving a strong distribution and supply network can be a major growth engine.',
    },
    {
      id: 'b23-40',
      type: 'example',
      company: 'Indian Software Company',
      title: 'Case 5 — Digital Distribution Without Physical Offices',
      text: 'Builds a reliable cloud product, online onboarding, remote support, subscription billing and documented implementation to serve other cities without opening physical offices everywhere.',
    },

    {
      id: 'b23-41',
      type: 'heading',
      level: 2,
      text: '17. The EPEEX S.C.A.L.E. Framework & 18. Expansion Dashboard',
    },
    {
      id: 'b23-42',
      type: 'cards',
      items: [
        {
          title: 'S — Strengthen the Core',
          description:
            'Verify customer satisfaction, PMF, unit economics, operational consistency and financial stability.',
        },
        {
          title: 'C — Choose the Right Opportunity',
          description:
            'New geography, product, segment, channel, partnership, franchise or acquisition.',
        },
        {
          title: 'A — Assess the Market and Resources',
          description:
            'Evaluate demand, competition, entry costs, regulations, capital, operations and leadership.',
        },
        {
          title: 'L — Launch a Controlled Pilot',
          description:
            'Test on a manageable scale with clear objectives, budgets, timelines and metrics.',
        },
        {
          title: 'E — Expand, Evaluate and Evolve',
          description:
            'Review pilot results, improve the model, and expand further only when evidence supports it.',
        },
      ],
    },
    {
      id: 'b23-43',
      type: 'table',
      headers: ['Dashboard Area', 'Important measurements'],
      rows: [
        ['Market', 'Demand, market share, customer growth'],
        ['Financial', 'Revenue, contribution margin, cash flow, payback'],
        ['Customer', 'Acquisition cost, retention, complaints, satisfaction'],
        ['Operations', 'Capacity, quality, delivery, productivity'],
        ['Organisation', 'Hiring, employee retention, management readiness'],
      ],
    },

    {
      id: 'b23-44',
      type: 'heading',
      level: 2,
      text: '19. Books Every Founder Should Explore for Business Expansion',
    },
    {
      id: 'b23-45',
      type: 'table',
      headers: ['Book', 'Author(s)', 'Why it matters'],
      rows: [
        [
          'The 10X Rule',
          'Grant Cardone',
          'Ambition, activity & growth thinking (read critically)',
        ],
        [
          'Scaling Up',
          'Verne Harnish',
          'People, strategy, execution & cash management during growth',
        ],
        [
          'Blitzscaling',
          'Reid Hoffman & Chris Yeh',
          'Rapid growth under uncertainty and trade-offs',
        ],
        [
          'Good to Great',
          'Jim Collins',
          'Organisational discipline and long-term performance',
        ],
        [
          'The E-Myth Revisited',
          'Michael E. Gerber',
          'Building systems instead of depending on the founder',
        ],
        [
          'The Lean Startup',
          'Eric Ries',
          'Testing assumptions before committing resources',
        ],
        [
          'Crossing the Chasm',
          'Geoffrey A. Moore',
          'Moving from early adopters to mainstream markets',
        ],
        [
          'Playing to Win',
          'A.G. Lafley & Roger L. Martin',
          'Strategic choices about where to play and how to win',
        ],
        [
          '7 Powers',
          'Hamilton Helmer',
          'Sources of enduring competitive advantage',
        ],
        [
          'The Goal',
          'Eliyahu M. Goldratt',
          'Identifying constraints limiting operational growth',
        ],
        [
          'The Culture Map',
          'Erin Meyer',
          'Cultural differences in international business',
        ],
        [
          'The Art of M&A',
          'Reed, Lajoux & Nesvold',
          'Understanding mergers, acquisitions and transactions',
        ],
      ],
    },

    {
      id: 'b23-46',
      type: 'heading',
      level: 2,
      text: '20. FOUNDER CHALLENGE — BUILD YOUR EXPANSION STRATEGY',
    },
    {
      id: 'b23-47',
      type: 'callout',
      variant: 'application',
      title: 'Founder Challenge — NovaGrowth Technologies Business Expansion Strategy',
      text: 'You are the CEO of NovaGrowth Technologies (Kolkata; 500 paying SMB customers, ₹8L MRR, 25 employees, remote support) with a ₹30 lakh expansion budget and three options:\n• Opportunity A: Geographic Expansion (Bengaluru & Hyderabad)\n• Opportunity B: Product Expansion (New financial analytics module for existing customers)\n• Opportunity C: International Expansion (Sell existing software in Singapore)\n\nTasks:\n• Task 1 — Evaluate all three opportunities (demand, attractiveness, competition, investment, operations, financials, risks, strategic fit).\n• Task 2 — Apply the Ansoff Matrix to classify each opportunity.\n• Task 3 — Choose one initial strategy for the ₹30 lakh budget based on evidence.\n• Task 4 — Prepare a ₹30 lakh Expansion Budget (research, hiring, marketing, tech, ops, legal/compliance, working capital, contingency).\n• Task 5 — Design a 90-Day Pilot (Days 1–30 research, Days 31–60 pilot launch, Days 61–90 measurement & review).\n• Task 6 — Build an Expansion Dashboard with at least 8 KPIs and review frequencies.\n• Task 7 — Prepare CEO Presentation: "NovaGrowth Technologies — Business Expansion Strategy".',
    },

    {
      id: 'b23-48',
      type: 'heading',
      level: 2,
      text: 'A Final Conversation Between Us',
    },
    {
      id: 'b23-49',
      type: 'paragraph',
      text: "Founder, don't become obsessed with the number of branches, employees or countries. The real question is whether your company can continue creating value as it becomes larger — maintaining quality, serving customers consistently, developing leaders, managing money responsibly, adapting to market changes, and operating without depending on the founder for every small decision. **Start with a valuable solution. Build a reliable business model. Create strong systems. Then expand with discipline.**",
    },
    {
      id: 'b23-50',
      type: 'note',
      label: 'EXPANSION TRUTH',
      text: 'Remember: **Don\'t expand just to become bigger. Expand because you have a meaningful opportunity and the capability to serve it well.**',
    },
    {
      id: 'b23-51',
      type: 'paragraph',
      text: "I'll see you in the next module, Founder!",
    },
  ],
  summary: [
    'Expansion should begin with a strong existing business, validated product-market fit, and healthy unit economics.',
    'The Ansoff Matrix identifies four growth directions: Market Penetration, Market Development, Product Development, and Diversification.',
    'Businesses can expand geographically, through products, channels, franchises, partnerships, M&A, and international markets.',
    'Market selection must be based on demand, competition, entry costs, and strategic fit.',
    'Standardisation and localisation must be balanced; scaling requires systems, SOPs, technology, and delegation.',
    'Pilot programmes validate opportunities before committing full capital.',
    'Monitor expansion through customer, financial, operational, market, and organisational KPIs.',
  ],
  references: [],
};
