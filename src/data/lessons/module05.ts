import type { Lesson } from '@/types';

export const MODULE_05_CONTENT: Partial<Lesson> = {
  title: 'Market Intelligence',
  description:
    'Market intelligence vs. market information, industry value chains, six market forces, PESTLE analysis, primary/secondary research, evidence validation, market metrics, scenario analysis, and the M.A.R.K.E.T. framework.',
  readingTime: 26,
  contentBlocks: [
    {
      id: 'm5-obj',
      type: 'objectives',
      items: [
        'Differentiate between market information and actionable market intelligence across markets, industries and businesses.',
        'Map an industry value chain and analyse the six forces shaping a market.',
        'Conduct structured PESTLE analysis and combine primary and credible secondary research (including Indian official sources).',
        'Separate verified facts, estimates, forecasts and opinions using the Three-Source Rule.',
        'Distinguish trends, fads and structural shifts, and interpret industry life cycles, concentration and key metrics (Growth Rate, CAGR, Market Share, ASP, Capacity Utilisation).',
        'Build a monitoring dashboard, run Scenario Analysis and apply the EPEEX M.A.R.K.E.T. Framework.',
      ],
    },
    // 01. Welcome Back, Founder!
    {
      id: 'm5-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Welcome Back, Founder!',
    },
    {
      id: 'm5-s1-p1',
      type: 'paragraph',
      text: "I hope you have completed the Founder Challenge from our previous module. I also hope you are beginning to notice something interesting: every business around you is operating inside a much bigger system. A restaurant is affected by food prices, customer spending, delivery platforms, rental costs and changing lifestyles. A smartphone company is affected by technology, global supply chains, consumer preferences, component prices and government policies. A software company is affected by artificial intelligence, cybersecurity, business spending, regulations and the changing needs of organisations. None of these businesses operates in isolation. Hello Founder! I'm Satyajit Das, and welcome back to EPEEX.",
    },
    {
      id: 'm5-s1-compare',
      type: 'compare',
      leftTitle: 'Founder A (Guesswork)',
      leftTone: 'rose',
      leftItems: [
        '"This industry is growing. Everyone is talking about it. I think there is a huge opportunity."',
      ],
      rightTitle: 'Founder B (Market Intelligence)',
      rightTone: 'green',
      rightItems: [
        '"I have studied the industry\'s growth, major developments, customer spending patterns, distribution channels, regulations, technology shifts and major uncertainties. I understand which parts of the market are changing and why."',
      ],
    },
    {
      id: 'm5-s1-p5',
      type: 'paragraph',
      text: 'Who is making a more informed decision? Founder B. That is the difference between simply observing a market and developing market intelligence. In Module 3, we learned how to discover opportunities. In Module 4, we explored creative innovation. Now we will learn how to understand the environment in which a business operates. By the end of this module, I want you to think beyond individual products and companies. I want you to understand entire industries.',
    },

    // 02. What Is Market Intelligence?
    {
      id: 'm5-s2-h',
      type: 'heading',
      level: 2,
      text: '02. What Is Market Intelligence?',
    },
    {
      id: 'm5-s2-def',
      type: 'note',
      variant: 'blue',
      label: 'DEFINITION',
      text: '**Market intelligence is the systematic process of collecting, analysing and interpreting information** about a market, its industry, customers, competitors, suppliers, distribution systems and external environment to make better business decisions.',
    },
    {
      id: 'm5-s2-p1',
      type: 'paragraph',
      text: "Let's simplify this. Suppose you want to start a packaged food business. You should not immediately start designing packaging or manufacturing products. First, understand the market:",
    },
    {
      id: 'm5-s2-list',
      type: 'list',
      style: 'bullet',
      items: [
        'What categories of packaged food are growing?',
        'What products are customers purchasing?',
        'Which companies dominate different categories?',
        'What are the common price ranges?',
        'How do products reach customers?',
        'What are the important raw materials?',
        'Are input costs increasing or decreasing?',
        'What regulations apply to food production?',
        'What new technologies are changing manufacturing or distribution?',
      ],
    },
    {
      id: 'm5-s2-p3',
      type: 'paragraph',
      text: 'You are collecting information, but the real work begins when you connect the information and understand what it means. For example: you discover that a particular category is growing, but its packaging costs are increasing, retailers expect reliable supply and customers are sensitive to price. These findings may influence your packaging choices, pricing, production volume and distribution strategy. That is market intelligence becoming a business decision.',
    },
    {
      id: 'm5-s2-compare',
      type: 'compare',
      leftTitle: 'Market Information',
      leftTone: 'blue',
      leftItems: [
        'A report says that demand for a particular category has increased.',
        'Information tells you something.',
      ],
      rightTitle: 'Market Intelligence',
      rightTone: 'green',
      rightItems: [
        'You investigate why demand increased, which customer segments are contributing to the increase, whether the growth is sustainable and how your business could respond.',
        'Intelligence helps you decide what to do with it.',
      ],
    },

    // 03. Understand the Market, Industry and Business
    {
      id: 'm5-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Understand the Market, Industry and Business',
    },
    {
      id: 'm5-s3-p1',
      type: 'paragraph',
      text: 'Before analysing anything, you must understand three different levels:',
    },
    {
      id: 'm5-s3-cards',
      type: 'cards',
      items: [
        {
          title: 'Market',
          description:
            'Consists of buyers and sellers involved in exchanging a particular product or service (e.g., the Indian smartphone market includes buyers and supplying businesses).',
        },
        {
          title: 'Industry',
          description:
            'Consists of businesses producing or providing related products and services (e.g., smartphone manufacturers, component suppliers, chip designers, OS providers, assembly partners, distributors, repair providers).',
        },
        {
          title: 'Business',
          description:
            'An individual organisation operating within an industry and serving a particular market (e.g., Samsung operating in consumer electronics, smartphones and semiconductors).',
        },
      ],
    },
    {
      id: 'm5-s3-note',
      type: 'note',
      variant: 'amber',
      label: 'THINK LIKE A PROFESSIONAL',
      text: 'A company may operate in multiple industries, and an industry may serve multiple markets. **Never assume that one company, one product and one market are the same thing.**',
    },

    // 04. Understand the Structure of an Industry
    {
      id: 'm5-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Understand the Structure of an Industry',
    },
    {
      id: 'm5-s4-p1',
      type: 'paragraph',
      text: 'Every industry has a structure. Products do not simply appear in stores — they pass through different stages involving suppliers, manufacturers, distributors, retailers, service providers and customers. This complete system is often studied through an industry value chain.',
    },
    {
      id: 'm5-s4-flow',
      type: 'flow',
      title: 'A Simplified Smartphone Industry Value Chain',
      steps: [
        { label: '1. Raw Materials', detail: 'Silicon, copper, lithium & specialised materials' },
        { label: '2. Components', detail: 'Processors, displays, batteries, sensors, cameras' },
        { label: '3. Design & Eng.', detail: 'Device design, integration & software' },
        { label: '4. Manufacturing', detail: 'Assembled into finished devices' },
        { label: '5. Distribution', detail: 'Distributors, retailers & online channels' },
        { label: '6. Purchase', detail: 'Individuals & organisations buy product' },
        { label: '7. After-Sales', detail: 'Repairs, updates, accessories & warranties' },
      ],
    },
    {
      id: 'm5-s4-note',
      type: 'note',
      variant: 'blue',
      label: 'ECOSYSTEM LESSON',
      text: "**You do not always need to compete at the final product level.** You can build a business by serving one important part of an industry's ecosystem (accessories, repair services, device management software, specialised components) — useful across pharmaceuticals, agriculture, food processing, education, logistics, manufacturing and software.",
    },

    // 05. The Six Forces That Shape a Market
    {
      id: 'm5-s5-h',
      type: 'heading',
      level: 2,
      text: '05. The Six Forces That Shape a Market',
    },
    {
      id: 'm5-s5-p1',
      type: 'paragraph',
      text: 'A market changes because different forces influence businesses and customers. Learn to observe these forces instead of focusing only on product popularity:',
    },
    {
      id: 'm5-s5-cards',
      type: 'cards',
      items: [
        {
          title: '1. Demand',
          description:
            'Quantity customers are willing and able to purchase at different prices. Driven by income, preferences, population, availability, price changes, seasonal needs and technology (e.g., AC demand shaped by temperature, income, electricity costs and urbanisation).',
        },
        {
          title: '2. Supply',
          description:
            'Quantity businesses are willing and able to offer. Affected by raw materials, capacity, labour, transport, technology, regulations and production costs. Strong demand without consistent supply still causes failure.',
        },
        {
          title: '3. Pricing Environment',
          description:
            'Influenced by demand, supply, costs, expectations, substitutes, distribution and market conditions. Study average selling prices, category differences, discounts, input cost shifts, price sensitivity and channel differences.',
        },
        {
          title: '4. Technology',
          description:
            'Changes how industries produce, distribute, sell and support (e.g., cloud computing, AI). Ask which technologies are becoming accessible, what can be automated, and what new risks emerge.',
        },
        {
          title: '5. Regulation and Policy',
          description:
            'Food safety, drug regulations, financial rules, privacy & data protection. Ignoring regulation can create a serious problem after investing money.',
        },
        {
          title: '6. Society & Consumer Behaviour',
          description:
            'Income, education, lifestyles, family structures, culture and tech adoption (e.g., digital payments). Investigate who is adopting a change, how quickly and under what conditions.',
        },
      ],
    },

    // 06. PESTLE Analysis: Read the External Environment
    {
      id: 'm5-s6-h',
      type: 'heading',
      level: 2,
      text: '06. PESTLE Analysis: Read the External Environment',
    },
    {
      id: 'm5-s6-p1',
      type: 'paragraph',
      text: 'PESTLE is one of the most useful frameworks for analysing the external environment of a business across six categories of external forces:',
    },
    {
      id: 'm5-s6-cards',
      type: 'cards',
      items: [
        {
          title: 'P — Political Factors',
          description:
            'Government policies, taxation priorities, trade restrictions, public investment and political stability (e.g., import duty changes affecting imported components).',
        },
        {
          title: 'E — Economic Factors',
          description:
            'Inflation, interest rates, exchange rates, employment, income levels and economic growth (e.g., higher borrowing costs delaying expansion).',
        },
        {
          title: 'S — Social Factors',
          description:
            'Demographics, lifestyle changes, education, culture, population patterns and social attitudes (e.g., changing work patterns driving coworking, collaboration software & ready-to-eat food).',
        },
        {
          title: 'T — Technological Factors',
          description:
            'AI, automation, research, digital infrastructure, manufacturing methods and adoption (e.g., battery tech influencing EV supply chains).',
        },
        {
          title: 'L — Legal Factors',
          description:
            'Business laws, labour regulations, licensing, consumer protection, IP and data protection.',
        },
        {
          title: 'E — Environmental Factors',
          description:
            'Climate change, energy consumption, resource availability, pollution, waste management and sustainability expectations (e.g., rethinking packaging & waste).',
        },
      ],
    },
    {
      id: 'm5-s6-table',
      type: 'table',
      headers: ['External factor', 'Market development', 'Possible business impact'],
      rows: [
        ['Economic', 'Raw material prices increase', 'Higher production costs'],
        ['Technological', 'Automation becomes more affordable', 'Opportunity to improve efficiency'],
        ['Legal', 'New compliance requirements', 'Additional operating responsibilities'],
        ['Social', 'Customers prefer convenient services', 'Changing product and delivery expectations'],
        ['Environmental', 'Greater focus on waste reduction', 'Need to improve packaging and processes'],
      ],
    },
    {
      id: 'm5-s6-p3',
      type: 'paragraph',
      text: 'A common mistake is to create six lists and assume the analysis is complete. For each factor, ask: (1) What is changing? (2) Why is it changing? (3) Which businesses are affected? (4) How important is the change? (5) What should a founder monitor or do? PESTLE is not a prediction machine — it is a structured way to avoid overlooking important external developments.',
    },

    // 07. Market Research: Where Does Reliable Information Come From?
    {
      id: 'm5-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Market Research: Where Does Reliable Information Come From?',
    },
    {
      id: 'm5-s7-p1',
      type: 'paragraph',
      text: 'Founder, you cannot develop strong market intelligence using random social media posts, forwarded messages or one attractive industry report. You need reliable evidence across two major categories:',
    },
    {
      id: 'm5-s7-compare',
      type: 'compare',
      leftTitle: '1. Primary Research',
      leftTone: 'green',
      leftItems: [
        'Collecting information directly for your own research objective.',
        'Interviews with industry professionals, surveys, visits to shops and factories, discussions with distributors, direct observation, pilot projects, experiments.',
        'Example (packaged drinking water): visit local retailers to see brands stocked, fast movers, reorder frequency, delivery issues and shelf space.',
      ],
      rightTitle: '2. Secondary Research',
      rightTone: 'blue',
      rightItems: [
        'Using information already collected or published by someone else.',
        'Government reports, industry association reports, company annual reports, academic research, economic surveys, regulatory publications, market research & business newspapers.',
        'Helps you understand the bigger picture before spending time and money collecting your own data.',
      ],
    },
    {
      id: 'm5-s7-sub3-h',
      type: 'heading',
      level: 3,
      text: 'Important Indian Market Intelligence Sources',
    },
    {
      id: 'm5-s7-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Ministry of Statistics and Programme Implementation (MoSPI):** National accounts, industrial production, prices and labour statistics — https://mospi.gov.in/',
        '**Reserve Bank of India (RBI):** Banking, monetary policy, inflation, financial statistics and credit — https://www.rbi.org.in/ & https://data.rbi.org.in/',
        '**Ministry of Commerce and Industry:** Trade-related information, exports, imports and industrial developments — https://commerce.gov.in/',
        '**Department for Promotion of Industry and Internal Trade (DPIIT):** Industrial policy, investment developments and India startup ecosystem — https://dpiit.gov.in/',
        '**National Stock Exchange and BSE:** Listed companies, financial disclosures, announcements and annual reports — https://www.nseindia.com/ & https://www.bseindia.com/',
        '**Industry Associations:** Sector developments, industry practices, regulations and challenges (FICCI, CII, ASSOCHAM, NASSCOM, ACMA).',
        '**Company Annual Reports:** How established businesses describe operations, risks, market conditions and financial performance (investor-relations sites & exchange filings).',
      ],
    },
    {
      id: 'm5-s7-note',
      type: 'note',
      variant: 'amber',
      label: 'MY ADVICE',
      text: '**Start with official and primary sources whenever possible.** Use market research firms, consulting reports and news publications to add context, but always examine their assumptions and methodology.',
    },

    // 08. Learn to Separate Facts, Estimates and Opinions
    {
      id: 'm5-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Learn to Separate Facts, Estimates and Opinions',
    },
    {
      id: 'm5-s8-p1',
      type: 'paragraph',
      text: 'Imagine you find three statements: "The industry generated ₹10,000 crore in revenue last year" (historical figure), "The industry could grow significantly over the next five years" (forecast), and "This is the best industry to enter right now" (opinion). Never treat all three as established facts.',
    },
    {
      id: 'm5-s8-cards',
      type: 'cards',
      items: [
        {
          title: 'Verified Fact',
          description: 'Supported by a credible source and a clearly defined measurement.',
        },
        {
          title: 'Estimate',
          description: 'A calculated approximation based on available information and assumptions.',
        },
        {
          title: 'Forecast',
          description: 'A projection about what may happen in the future.',
        },
        {
          title: 'Opinion',
          description: 'An interpretation or personal judgement.',
        },
      ],
    },
    {
      id: 'm5-s8-sub2-h',
      type: 'heading',
      level: 3,
      text: 'The Three-Source Rule (Triangulation)',
    },
    {
      id: 'm5-s8-sub2-p1',
      type: 'paragraph',
      text: 'For important market decisions, compare information from three independent sources (e.g., for EVs: (1) official government/industry data, (2) company disclosures and industry reports, (3) independent research or credible reporting). Also check publication date, research methodology, geographic coverage, sample size, definitions used, and who funded or published the research.',
    },

    // 09. Market Trends, Fads and Structural Shifts
    {
      id: 'm5-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Market Trends, Fads and Structural Shifts',
    },
    {
      id: 'm5-s9-cards',
      type: 'cards',
      items: [
        {
          title: 'Trend',
          description:
            'A pattern of change that develops over time (e.g., increasing adoption of cloud-based software across business activities).',
        },
        {
          title: 'Fad',
          description:
            'A short-lived surge in popularity that may fade quickly (e.g., temporary social media attention).',
        },
        {
          title: 'Structural Shift',
          highlight: 'Long-Term Change',
          description:
            'A deeper change in how an industry, economy or society operates (e.g., business activities moving towards digital systems, online distribution and connected platforms).',
        },
      ],
    },
    {
      id: 'm5-s9-sub1-h',
      type: 'heading',
      level: 3,
      text: 'How to Identify a Serious Market Trend',
    },
    {
      id: 'm5-s9-list',
      type: 'list',
      style: 'numbered',
      items: [
        'Is the change happening over multiple years or only a few weeks?',
        'Is adoption increasing across different customer groups?',
        'Is there evidence beyond social media attention?',
        'Are companies investing money in this direction?',
        'Is the technology or infrastructure improving?',
        'Are regulations or economic conditions supporting or limiting adoption?',
        'Does the change solve a lasting problem?',
      ],
    },
    {
      id: 'm5-s9-p2',
      type: 'paragraph',
      text: 'Example — Artificial Intelligence: When AI becomes popular, ask which AI applications are used in real businesses, which activities companies pay to automate, implementation costs, accuracy/reliability, privacy/security risks, and strongest practical use cases. Popularity of a technology is not the same as commercial success of every business built around it.',
    },

    // 10. Understand the Market Life Cycle
    {
      id: 'm5-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Understand the Market Life Cycle',
    },
    {
      id: 'm5-s10-flow',
      type: 'flow',
      title: 'Industry Life-Cycle Model',
      steps: [
        {
          label: '1. Introduction',
          detail: 'Low awareness, developing tech, high costs, uncertain models',
        },
        {
          label: '2. Growth',
          detail: 'Customer adoption rises, new entrants, better distribution',
        },
        {
          label: '3. Maturity',
          detail: 'Growth slows, established competition, focus on efficiency & retention',
        },
        {
          label: '4. Decline / Transform',
          detail: 'Substitutes, new tech or changing behaviour',
        },
      ],
    },
    {
      id: 'm5-s10-note',
      type: 'note',
      variant: 'amber',
      label: 'FOUNDER PERSPECTIVE',
      text: 'Not every industry follows a neat four-stage sequence — some remain mature for decades or experience repeated disruption. **An emerging market requires experimentation and customer education; a mature market requires operational efficiency, specialised positioning or a new model; a declining market requires adaptation or a considered exit.**',
    },

    // 11. Market Concentration: Who Holds the Power?
    {
      id: 'm5-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Market Concentration: Who Holds the Power?',
    },
    {
      id: 'm5-s11-compare',
      type: 'compare',
      leftTitle: 'Fragmented Industry (Industry A)',
      leftTone: 'blue',
      leftItems: [
        'Ten thousand small businesses operate with relatively small individual market shares.',
        'Opportunities may exist to improve organisation, technology, service quality or distribution.',
        'Low margins, poor demand or operational complexity can still make it difficult.',
      ],
      rightTitle: 'Concentrated Industry (Industry B)',
      rightTone: 'rose',
      rightItems: [
        'Four companies control most of the industry sales.',
        'Established players hold advantages in distribution, brand recognition, technology, capital, supplier relationships and economies of scale.',
      ],
    },
    {
      id: 'm5-s11-p3',
      type: 'paragraph',
      text: 'Do not confuse revenue with market share. Before making a market-share claim, define: the exact product category, geographical market, measurement period, metric (revenue, units sold or customers) and data source.',
    },

    // 12. Market Intelligence Through Numbers
    {
      id: 'm5-s12-h',
      type: 'heading',
      level: 2,
      text: '12. Market Intelligence Through Numbers',
    },
    {
      id: 'm5-s12-formula',
      type: 'formula',
      label: 'ESSENTIAL MARKET METRICS',
      lines: [
        {
          label: '1. Market Growth Rate',
          expression: 'Growth Rate = ((Current Value − Previous Value) / Previous Value) × 100   [e.g., ₹100 Cr → ₹120 Cr = 20%]',
          tone: 'blue',
        },
        {
          label: '2. CAGR (Compound Annual Growth Rate)',
          expression: 'CAGR = (Ending Value / Beginning Value)^(1/n) − 1   [e.g., ₹100 Cr → ₹172.8 Cr in 3 yrs ≈ 20%]',
          tone: 'green',
        },
        {
          label: '3. Market Share',
          expression: 'Market Share = (Company Sales / Total Market Sales) × 100   [e.g., ₹20 Cr / ₹100 Cr = 20%]',
          tone: 'blue',
        },
        {
          label: '4. Average Selling Price (ASP)',
          expression: 'ASP = Total Sales Revenue / Units Sold',
          tone: 'white',
        },
        {
          label: '5. Capacity Utilisation',
          expression: 'Capacity Utilisation = (Actual Output / Maximum Practical Capacity) × 100   [e.g., 7,000 / 10,000 = 70%]',
          tone: 'green',
        },
      ],
    },
    {
      id: 'm5-s12-note',
      type: 'note',
      variant: 'amber',
      label: 'A PROFESSIONAL WARNING',
      text: '**Never use a number without understanding its definition.** Revenue growth does not necessarily mean profit growth. Market growth does not guarantee that every company in that market will grow. High market share does not automatically mean high profitability.',
    },

    // 13. Build an Intelligence System, Not a One-Time Report
    {
      id: 'm5-s13-h',
      type: 'heading',
      level: 2,
      text: '13. Build an Intelligence System, Not a One-Time Report',
    },
    {
      id: 'm5-s13-p1',
      type: 'paragraph',
      text: 'Market intelligence should not happen only when you start a business. Markets keep changing. Identify the indicators that could materially affect your business (for example, in agricultural equipment: agricultural production, policies, equipment prices, fuel/energy costs, rural income, competitor launches, dealer feedback and tech).',
    },
    {
      id: 'm5-s13-compare',
      type: 'compare',
      leftTitle: 'Leading Indicators (Early Signals)',
      leftTone: 'green',
      leftItems: [
        'New investment announcements',
        'Changes in customer enquiries',
        'New product registrations',
        'Supplier order activity',
        'Hiring trends',
        'Early adoption of new technology',
      ],
      rightTitle: 'Lagging Indicators (Already Occurred)',
      rightTone: 'blue',
      rightItems: [
        'Reported annual revenue',
        'Historical sales',
        'Completed production figures',
        'Published unemployment statistics',
        'Previous-period financial results',
      ],
    },
    {
      id: 'm5-s13-table',
      type: 'table',
      headers: ['Intelligence area', 'What to monitor', 'Frequency'],
      rows: [
        ['Industry', 'Growth, capacity and major developments', 'Monthly'],
        ['Economy', 'Inflation, interest rates and income trends', 'Monthly'],
        ['Technology', 'New products and important innovations', 'Monthly'],
        ['Regulation', 'Relevant policy and compliance updates', 'As announced'],
        ['Distribution', 'Channel developments and supply issues', 'Monthly'],
        ['Customer market', 'Demand patterns and purchasing changes', 'Monthly'],
        ['Financial environment', 'Input prices and relevant costs', 'Monthly'],
      ],
    },

    // 14. Think Like a Professional: Scenario Analysis
    {
      id: 'm5-s14-h',
      type: 'heading',
      level: 2,
      text: '14. Think Like a Professional: Scenario Analysis',
    },
    {
      id: 'm5-s14-p1',
      type: 'paragraph',
      text: 'You cannot know the future with certainty, but you can prepare for different possible futures (Scenario Analysis). Suppose you are planning a business that imports electronic components:',
    },
    {
      id: 'm5-s14-cards',
      type: 'cards',
      items: [
        {
          title: 'Scenario A: Favourable Conditions',
          highlight: 'Expand Carefully',
          description:
            'Import costs remain manageable, demand increases, supply is reliable. Response: Expand carefully while monitoring margins and working capital.',
        },
        {
          title: 'Scenario B: Challenging Conditions',
          description:
            'Currency movements increase import costs, demand slows, customers become price-sensitive. Response: Reassess pricing, reduce unnecessary inventory and explore alternative suppliers.',
        },
        {
          title: 'Scenario C: Major Industry Change',
          description:
            'New technology reduces demand for current components and customers shift. Response: Explore new product categories, reassess supplier agreements and plan a transition.',
        },
      ],
    },
    {
      id: 'm5-s14-list',
      type: 'list',
      style: 'numbered',
      items: [
        'What if the market grows faster than expected?',
        'What if the market performs worse than expected?',
        'What if the market changes in a way we did not originally anticipate?',
      ],
    },

    // 15. Case Studies: How Different Businesses Read Their Markets
    {
      id: 'm5-s15-h',
      type: 'heading',
      level: 2,
      text: '15. Case Studies: How Different Businesses Read Their Markets',
    },
    {
      id: 'm5-s15-ex1',
      type: 'example',
      company: 'Netflix',
      title: 'Case Study 1: Netflix — Understanding a Changing Entertainment Market',
      text: 'Began as a DVD rental business and transitioned towards internet-based streaming as internet access, digital distribution, viewing habits and delivery tech evolved.\n\nFounder takeaway: Do not study only what customers are buying today. Study how the way they access, consume and experience a product may change.',
    },
    {
      id: 'm5-s15-ex2',
      type: 'example',
      company: 'Toyota',
      title: 'Case Study 2: Toyota — Understanding the Wider Production Ecosystem',
      text: 'Toyota Production System emphasises continuous improvement and reducing waste across supplier relationships, production flow, inventory and quality.\n\nFounder takeaway: A market opportunity can be attractive, but your supply chain and operating environment determine whether you can serve it reliably.',
    },
    {
      id: 'm5-s15-ex3',
      type: 'example',
      company: 'NVIDIA',
      title: 'Case Study 3: NVIDIA — Understanding a Shift in Computing Demand',
      text: 'Evolved from graphics-focused computing towards accelerated computing and AI-related infrastructure (processors, networking, data centres).\n\nFounder takeaway: Watch the developments happening around an industry, not just inside your immediate product category.',
    },
    {
      id: 'm5-s15-ex4',
      type: 'example',
      company: 'IKEA',
      title: "Case Study 4: IKEA — Understanding the Customer's Complete Experience",
      text: "Developed retail around product design, store formats, self-service, flat-pack packaging and distribution.\n\nFounder takeaway: A product's market position can depend on its complete journey — from design and manufacturing to packaging, transportation and customer use.",
    },
    {
      id: 'm5-s15-ex5',
      type: 'example',
      company: 'Amul',
      title: 'Case Study 5: Amul — Understanding an Industry Ecosystem',
      text: 'Organised cooperative ecosystem connecting producer network, collection systems, processing infrastructure, cold-chain, distribution, product categories and consumer demand.\n\nFounder takeaway: Sometimes the strength of a business depends on how effectively it coordinates an entire ecosystem.',
    },
    {
      id: 'm5-s15-ex6',
      type: 'example',
      company: 'UPI',
      title: 'Case Study 6: UPI — Understanding Market Infrastructure',
      text: 'Enabled interoperable real-time payments across participating banks and apps, transforming how customers, merchants, banks and digital businesses interact.\n\nFounder takeaway: Market opportunities can emerge when the underlying infrastructure of an industry changes.',
    },

    // 16. Common Market Intelligence Mistakes
    {
      id: 'm5-s16-h',
      type: 'heading',
      level: 2,
      text: '16. Common Market Intelligence Mistakes',
    },
    {
      id: 'm5-s16-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Believing Every Industry Report:** Reports may have old data, limited geography or mismatched assumptions.',
        '**Confusing Popularity with Demand:** Millions of online views do not mean willingness to pay.',
        '**Using Global Data to Make Local Decisions:** US or China trends may not apply directly to a small Indian city.',
        '**Ignoring Informal Markets:** In India, local retailers, small manufacturers, distributors and unorganised businesses are vital.',
        '**Studying Only Large Companies:** Study small businesses and specialised players too.',
        '**Assuming Past Growth Will Continue:** Markets can slow down, change direction or face disruption.',
        '**Collecting Data Without Making Decisions:** A 100-page report is useless if it does not answer a business question.',
        '**Ignoring Contradictory Evidence:** Investigate contradictions instead of cherry-picking supportive data.',
      ],
    },

    // 17. The EPEEX M.A.R.K.E.T. Intelligence Framework
    {
      id: 'm5-s17-h',
      type: 'heading',
      level: 2,
      text: '17. The EPEEX M.A.R.K.E.T. Intelligence Framework',
    },
    {
      id: 'm5-s17-p1',
      type: 'paragraph',
      text: 'This is an original EPEEX learning framework designed to help founders organise their market analysis:',
    },
    {
      id: 'm5-s17-cards',
      type: 'cards',
      items: [
        {
          title: 'M — Map the Market',
          description:
            'Define the industry, geographical area, product category, important participants and where your business fits.',
        },
        {
          title: 'A — Analyse the Environment',
          description:
            'Study demand, supply, pricing, economic conditions, technology, society, regulation and environmental factors (PESTLE).',
        },
        {
          title: 'R — Research Reliable Evidence',
          description:
            'Collect primary and secondary information. Compare sources, check publication dates and record assumptions.',
        },
        {
          title: 'K — Know the Industry Structure',
          description:
            'Understand the value chain, distribution channels, market concentration, suppliers and important dependencies.',
        },
        {
          title: 'E — Examine Market Movements',
          description:
            'Study trends, structural shifts, market life cycles, leading indicators and changes in business activity.',
        },
        {
          title: 'T — Translate Intelligence into Decisions',
          highlight: 'Action',
          description:
            'Identify risks, possible scenarios, business implications and actions worth considering.',
        },
      ],
    },

    // 18. FOUNDER CHALLENGE: Become a Market Intelligence Analyst
    {
      id: 'm5-s18-h',
      type: 'heading',
      level: 2,
      text: '18. FOUNDER CHALLENGE: Become a Market Intelligence Analyst',
    },
    {
      id: 'm5-s18-p1',
      type: 'paragraph',
      text: 'Select one real industry (Pharmaceutical, Smartphone, Electric Vehicle, Food & Beverage, AI, Software & SaaS, E-commerce, Renewable Energy, EdTech, or Logistics) and prepare a structured Market Intelligence Report with headings, tables, source links and a short executive summary in your own words:',
    },
    {
      id: 'm5-s18-task',
      type: 'callout',
      variant: 'application',
      title: '8-Part Market Intelligence Report (Parts A–H)',
      text: '• Part A — Define Your Market: Industry, geographical market, category, and why you chose it.\n• Part B — Understand Industry Structure: Suppliers, manufacturers/providers, distributors/channels, customer groups, supporting businesses, infrastructure, and a value-chain diagram.\n• Part C — Study Market Conditions: Growth/stability/decline, demand & supply drivers, pricing, changing tech, regulations (with credible sources & dates).\n• Part D — Complete a PESTLE Analysis: At least one meaningful factor per PESTLE category and its business impact.\n• Part E — Identify Market Movements: 2 trends, 1 structural shift, 1 temporary fad (if relevant), and 1 major uncertainty.\n• Part F — Analyse the Evidence: At least 3 credible independent sources — record info, source, date, classification (fact/estimate/forecast/opinion), and meaning.\n• Part G — Build Three Future Scenarios: Favourable, Challenging, and Major-Change scenarios + business responses.\n• Part H — Your Founder Recommendation: Should you enter? Which part of the value chain? Biggest risks? Missing info? Next investigation? (A well-researched "no" can be more valuable than weak enthusiasm.)',
    },
    {
      id: 'm5-s18-q',
      type: 'note',
      variant: 'blue',
      label: 'FINAL FOUNDER QUESTION',
      text: 'Imagine your research tells you the industry is growing rapidly, but the market is already crowded, operating costs are increasing and customer demand is uncertain. Would you still enter? **A professional founder considers evidence, business model, resources, risks and specialised entry points.**',
    },

    // 19. Founder's Final Thought
    {
      id: 'm5-s19-h',
      type: 'heading',
      level: 2,
      text: "19. Founder's Final Thought",
    },
    {
      id: 'm5-s19-p1',
      type: 'paragraph',
      text: 'Founder, market intelligence is the ability to understand the environment in which a business operates and use that understanding to make informed decisions. A founder who understands only their own product may miss what is happening around the business. A founder who understands the market can recognise changes, prepare for uncertainty and make more informed decisions.',
    },
    {
      id: 'm5-s19-note',
      type: 'note',
      variant: 'blue',
      label: 'MARKET REALITY',
      text: "**Keep observing. Keep questioning. Keep researching.** I'll see you in the next module, Founder!",
    },
  ],
  summary: [
    'Never enter a market based only on popularity.',
    'Understand the complete industry ecosystem, not just the final product.',
    'Separate facts, estimates, forecasts and opinions.',
    'Use multiple reliable sources to validate important findings (The Three-Source Rule / Triangulation).',
    'Distinguish temporary popularity (fad) from long-term structural change.',
    'Monitor the market continuously using both leading and lagging indicators instead of researching only once.',
    'Turn every important market insight into a business question, scenario plan or decision using PESTLE and M.A.R.K.E.T.',
  ],
  references: [],
};
