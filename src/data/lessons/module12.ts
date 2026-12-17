import type { Lesson } from '@/types';

export const MODULE_12_LESSON_01: Partial<Lesson> = {
  title: 'Marketing Strategy: Creating Demand, Value & Customers',
  description:
    'Master STP (Segmentation, Targeting, Positioning), the 4Ps & 7Ps Marketing Mix, Marketing Funnels, the 3R Growth Framework (Return, Repeat, Referral), Inbound vs Outbound, and core Marketing Metrics (CTR, CAC, CLV, ROMI).',
  readingTime: 22,
  contentBlocks: [
    {
      id: 'm12-l1-obj',
      type: 'objectives',
      items: [
        'Explain marketing as a complete business function.',
        'Understand customer value, demand creation and market orientation.',
        'Identify target customers using segmentation, targeting and positioning.',
        'Apply the 4Ps and 7Ps of the marketing mix.',
        'Understand marketing funnels, customer acquisition and retention.',
        'Apply the Return, Repeat and Referral growth framework.',
        'Differentiate traditional, digital, inbound and outbound marketing.',
        'Evaluate marketing performance using meaningful metrics.',
        'Develop a practical marketing strategy for a real business.',
      ],
    },

    // Introduction
    {
      id: 'm12-l1-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm12-l1-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Imagine you have built an incredible product—it solves a genuine problem, its quality is excellent and its price is reasonable. Yet nobody knows about it. Will people purchase it? Probably not.",
    },
    {
      id: 'm12-l1-intro-p2',
      type: 'paragraph',
      text: 'Marketing is not simply posting on Instagram, running ads or making attractive posters. It is the complete process of understanding a market, identifying customers, creating demand, communicating value and building relationships that lead to business growth.',
    },
    {
      id: 'm12-l1-intro-note',
      type: 'note',
      label: 'Core Principle',
      text: '**A product creates value. Marketing helps the right people discover, understand and choose that value.**',
    },

    // 01. What Is Marketing, Really?
    {
      id: 'm12-l1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is Marketing, Really?',
    },
    {
      id: 'm12-l1-s1-p1',
      type: 'paragraph',
      text: 'Marketing is the process of understanding customer needs, creating valuable offerings, communicating their benefits, making them accessible and building profitable customer relationships. It starts before a product is created and continues long after the first sale.',
    },
    {
      id: 'm12-l1-s1-compare',
      type: 'compare',
      leftTitle: 'Basic Pharmacy Approach',
      leftItems: [
        '1. Rent a shop.',
        '2. Purchase medicines.',
        '3. Put up a signboard.',
        '4. Wait for customers.',
      ],
      rightTitle: 'Marketing-Oriented Approach',
      rightItems: [
        '1. Understand local community healthcare needs & nearby pharmacies.',
        '2. Identify target customers and additional value to offer.',
        '3. Communicate services clearly to local customers.',
        '4. Build trust and repeat visits through reliable service.',
      ],
    },
    {
      id: 'm12-l1-s1-note',
      type: 'note',
      variant: 'amber',
      label: 'Remember',
      text: '**Marketing begins with the customer, not the advertisement.**',
    },

    // 02. Marketing vs Advertising vs Sales vs Branding
    {
      id: 'm12-l1-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Marketing vs Advertising vs Sales vs Branding',
    },
    {
      id: 'm12-l1-s2-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Marketing:** The complete system of understanding customers, creating value, communicating and delivering that value (e.g., Apple shaping its product and market strategy).',
        '**Advertising:** A paid method of communicating a product, service or message to an audience (e.g., Apple device campaigns).',
        '**Sales:** Converting interested prospects into paying customers (e.g., Apple stores, website and authorised channels).',
        '**Branding:** Creating a distinct identity and perception in people’s minds (e.g., design, simplicity, innovation and premium experience).',
      ],
    },

    // 03. Customer Value & Demand
    {
      id: 'm12-l1-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Customer Value & Demand',
    },
    {
      id: 'm12-l1-s3-f1',
      type: 'formula',
      label: 'Customer Value Equation',
      lines: [
        {
          label: 'Why customers choose one pharmacy over another at the same permitted price',
          expression: 'Customer Value = Perceived Benefits − Perceived Costs',
          tone: 'blue',
        },
      ],
    },
    {
      id: 'm12-l1-s3-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Need:** A basic requirement, such as healthcare.',
        '**Want:** The particular way someone wishes to satisfy that need.',
        '**Demand:** A want supported by willingness and ability to purchase.',
      ],
    },
    {
      id: 'm12-l1-s3-p1',
      type: 'paragraph',
      text: 'Marketing should connect genuine needs with relevant solutions—never rely on false promises or manipulation.',
    },

    // 04. STP Framework: Find the Right Customer
    {
      id: 'm12-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. STP Framework: Find the Right Customer',
    },
    {
      id: 'm12-l1-s4-p1',
      type: 'paragraph',
      text: 'STP stands for **Segmentation → Targeting → Positioning**:',
    },
    {
      id: 'm12-l1-s4-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Segmentation:** Dividing a broad market into smaller groups via **Demographic** (age, income, occupation, education), **Geographic** (country, city, locality, climate), **Psychographic** (lifestyle, interests, values), and **Behavioural** (buying frequency, usage, loyalty).',
        '**Targeting:** Selecting which segment(s) to serve—e.g., focusing initially on college students wanting practical entrepreneurship education rather than every student in India.',
        '**Positioning:** Creating a distinct place in the customer’s mind (e.g., Volvo — safety; IKEA — functional accessible furniture; Rolex — luxury and prestige).',
      ],
    },

    // 05. The Marketing Mix: 4Ps and 7Ps
    {
      id: 'm12-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. The Marketing Mix: 4Ps and 7Ps',
    },
    {
      id: 'm12-l1-s5-compare',
      type: 'compare',
      leftTitle: 'The Core 4Ps',
      leftItems: [
        '1. Product — What you offer, problem solved, quality, features and UX.',
        '2. Price — Cost-based, competitor-based, value-based, penetration or premium pricing.',
        '3. Place — Physical stores, websites, mobile apps, distributors and marketplaces.',
        '4. Promotion — Advertising, PR, content, social media, influencers and email.',
      ],
      rightTitle: 'Extended 7Ps (For Services)',
      rightItems: [
        '5. People — Employees and everyone delivering the service.',
        '6. Process — Systems and steps through which service is delivered.',
        '7. Physical Evidence — Visible quality cues (premises, websites, documents, packaging).',
      ],
    },

    // 06. The Marketing Funnel
    {
      id: 'm12-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. The Marketing Funnel: From Attention to Loyalty',
    },
    {
      id: 'm12-l1-s6-flow',
      type: 'flow',
      title: 'Simplified Marketing Funnel',
      steps: [
        { label: '1. Awareness', detail: 'The customer discovers your business.' },
        { label: '2. Interest', detail: 'The customer wants to understand more.' },
        { label: '3. Consideration', detail: 'The customer compares your offering with alternatives.' },
        { label: '4. Conversion', detail: 'The customer purchases.' },
        { label: '5. Retention', detail: 'The business gives reasons to return.' },
        { label: '6. Advocacy', detail: 'Satisfied customers recommend the business.' },
      ],
    },

    // 07. The 3R Customer Growth Framework
    {
      id: 'm12-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. The 3R Customer Growth Framework: Return → Repeat → Referral',
    },
    {
      id: 'm12-l1-s7-p1',
      type: 'paragraph',
      text: 'Acquiring a customer for ₹500 who buys once and leaves forces endless ad spend. Sustainable growth comes from **RETURN → REPEAT → REFERRAL**:',
    },
    {
      id: 'm12-l1-s7-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**R1. RETURN — Give Customers a Reason to Come Back:** Deliver what was promised, provide reliable support, keep buying convenient, maintain quality and resolve complaints professionally (e.g., Amazon). *Your first sale creates a customer; a good experience creates a relationship.*',
        '**R2. REPEAT — Turn Satisfaction into Repeat Purchases:** Crucial for recurring needs, consumables and subscriptions—using loyalty programmes, reorder reminders (with consent), relevant recommendations and consistent quality (pharmacies, coffee shops, SaaS).',
        '**R3. REFERRAL — Turn Happy Customers into Advocates:** Make sharing easy, ask for honest feedback and offer fair incentives without ever buying fake reviews (e.g., Dropbox rewarding extra storage for referrals).',
      ],
    },
    {
      id: 'm12-l1-s7-table',
      type: 'table',
      headers: ['R', 'What to Measure'],
      rows: [
        ['Return', 'Customer return rate'],
        ['Repeat', 'Repeat purchase rate and purchase frequency'],
        ['Referral', 'Referral-generated customers and referral conversion rate'],
      ],
    },

    // 08. Traditional vs Digital & Inbound vs Outbound
    {
      id: 'm12-l1-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Traditional vs Digital & Inbound vs Outbound Marketing',
    },
    {
      id: 'm12-l1-s8-compare',
      type: 'compare',
      leftTitle: 'Traditional vs Digital Channels',
      leftItems: [
        'Traditional: TV, radio, newspapers, outdoor ads, flyers, events, direct sales (strong for local/broad reach).',
        'Digital: SEO, SEM, social media, content, email, influencers, online ads, affiliates (measurable, not automatically cheaper).',
      ],
      rightTitle: 'Inbound vs Outbound',
      rightItems: [
        'Inbound: Attracting people with useful content, search visibility, education and relevant experiences.',
        'Outbound: Reaching prospects via ads, direct outreach, calls and promotions. Choose based on customer, market and budget.',
      ],
    },

    // 09. How Great Companies Think About Marketing
    {
      id: 'm12-l1-s9-h',
      type: 'heading',
      level: 2,
      text: '09. How Great Companies Think About Marketing',
    },
    {
      id: 'm12-l1-s9-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Nike — Selling More Than a Product:** Connects products with athletic identity and ambition; meaning sticks longer than feature lists.',
        '**Coca-Cola — Emotional Associations:** Consistent brand assets and emotional storytelling build recognition.',
        '**Apple — Product Experience & Brand Perception:** Marketing promises match the actual customer experience.',
        '**Airbnb — Trust as a Marketing Asset:** Reviews, host profiles and protections reduce perceived marketplace risk.',
        '**Zomato — Understanding Local Behaviour:** Reflects how customers actually behave around convenience, choice and pricing.',
      ],
    },

    // 10. Marketing Metrics: Measure What Matters
    {
      id: 'm12-l1-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Marketing Metrics: Measure What Matters',
    },
    {
      id: 'm12-l1-s10-p1',
      type: 'paragraph',
      text: '**Reach** is unique people exposed; **Impressions** are total views; **CLV** is estimated total value over a customer relationship. Views, likes and followers alone are not business success. Track core performance formulas:',
    },
    {
      id: 'm12-l1-s10-f1',
      type: 'formula',
      label: 'Key Marketing Formulas',
      lines: [
        {
          label: 'Click-Through Rate (100 clicks / 5,000 impressions = 2%)',
          expression: 'CTR = (Clicks ÷ Impressions) × 100',
          tone: 'blue',
        },
        {
          label: 'Conversion Rate (50 purchases / 1,000 visitors = 5%)',
          expression: 'Conversion Rate = (Conversions ÷ Visitors) × 100',
          tone: 'green',
        },
        {
          label: 'Customer Acquisition Cost (₹10,000 / 20 customers = ₹500)',
          expression: 'CAC = Total Acquisition Cost ÷ New Customers Acquired',
          tone: 'white',
        },
        {
          label: 'Return on Marketing Investment (profit vs spend, not revenue)',
          expression: 'ROMI = ((Incremental Gross Profit − Marketing Investment) ÷ Marketing Investment) × 100',
          tone: 'blue',
        },
      ],
    },

    // 11. The Marketing Strategy Framework
    {
      id: 'm12-l1-s11-h',
      type: 'heading',
      level: 2,
      text: '11. The Marketing Strategy Framework (13 Questions)',
    },
    {
      id: 'm12-l1-s11-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Market:** Which market are we entering?',
        '**Customer:** Who exactly are we trying to serve?',
        '**Problem:** What need or problem are we addressing?',
        '**Value:** Why should customers choose our offering?',
        '**Positioning:** What should customers remember about us?',
        '**Offer:** What exactly are we asking customers to purchase?',
        '**Channels:** Where can we reach them?',
        '**Message:** What should we communicate?',
        '**Budget:** How much can we responsibly invest?',
        '**Measurement:** How will we know whether it worked?',
        '**Retention:** What will make customers return?',
        '**Repeat:** What will encourage another purchase?',
        '**Referral:** What will make customers recommend us?',
      ],
    },

    // The Founder's Challenge
    {
      id: 'm12-l1-ch-h',
      type: 'heading',
      level: 2,
      text: "The Founder's Challenge — Build a Real Marketing Strategy",
    },
    {
      id: 'm12-l1-ch-p1',
      type: 'paragraph',
      text: 'Choose one business idea and prepare **MY FIRST MARKETING STRATEGY BLUEPRINT** with a ₹5,000 first-month budget:',
    },
    {
      id: 'm12-l1-ch-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Part A — Business & Customer:** Name, offering, problem solved, ideal customer, 3 segments, and primary target segment.',
        '**Part B — Positioning & Value:** Value delivered, 2+ competitors, reason to choose you, and a one-sentence positioning statement.',
        '**Part C — Marketing Mix:** Product, Price (+ logic), Place/channels, Promotion, and People/Process/Physical Evidence if service-based.',
        '**Part D — Customer Acquisition:** Discovery, consideration, conversion, and repeat/referral plan.',
        '**Part E — The 3R Growth Plan:** One practical strategy each for Return, Repeat and Referral.',
        '**Part F — Marketing Budget & Performance (₹5,000/month):** Allocate across channels, set 3 KPIs, define success criteria and fallback changes.',
        '**Final Founder Question:** If you built an excellent product and after 3 months hardly anyone knows about it, what do you change first—product, message, target audience or channels—and why?',
      ],
    },

    // Final Thoughts
    {
      id: 'm12-l1-final-h',
      type: 'heading',
      level: 2,
      text: 'Final Word From Satyajit',
    },
    {
      id: 'm12-l1-final-note',
      type: 'note',
      variant: 'amber',
      label: 'Three Key Thoughts',
      text: '**Marketing is the king of business—without marketing, even an excellent product can remain invisible. Without customer satisfaction, repeat business becomes difficult. Without trust, referrals cannot become a reliable growth engine.** Never confuse being visible with being valuable. Next lesson: **Branding**—identity, recognition, perception and long-term brand equity!',
    },
  ],
  references: [],
};

export const MODULE_12_LESSON_02: Partial<Lesson> = {
  title: 'Branding: Building Identity, Trust & Brand Equity',
  description:
    'Build a memorable brand name, visual & verbal identity, Jennifer Aaker’s brand personality, David Aaker & Keller’s CBBE Brand Equity models, brand storytelling, architecture, consistency, and reputation management.',
  readingTime: 24,
  contentBlocks: [
    {
      id: 'm12-l2-obj',
      type: 'objectives',
      items: [
        'Explain the difference between a business, product, brand and brand identity.',
        'Develop a meaningful brand name, personality and identity.',
        'Understand visual identity and verbal identity systems.',
        'Create a brand positioning and value proposition.',
        "Apply Keller's Customer-Based Brand Equity model and Aaker's brand equity concepts.",
        'Understand brand architecture and brand extensions.',
        'Build consistency and trust across customer touchpoints.',
        'Develop a practical Brand Strategy Blueprint.',
      ],
    },

    // Introduction
    {
      id: 'm12-l2-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm12-l2-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** When I say **Apple**, you may think of innovation, design or simplicity. When I say **Nike**, you think of sports, performance and ambition. When I say **Coca-Cola**, you immediately picture its red colour, script logo and bottle—even without seeing an ad. That is branding.",
    },
    {
      id: 'm12-l2-intro-note',
      type: 'note',
      label: 'Core Principle',
      text: '**A brand is not just a logo, name or colour.** It is the collection of perceptions, experiences, associations and expectations that people connect with a business. Your job is to build a brand that people can recognise, understand, trust and remember.',
    },

    // 01. What Is a Brand?
    {
      id: 'm12-l2-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is a Brand?',
    },
    {
      id: 'm12-l2-s1-p1',
      type: 'paragraph',
      text: 'Suppose two companies sell shoes of similar quality, comfort and price—yet Company A is recognised for its name, logo, packaging and reputation while Company B has no strong association. Understand four connected concepts:',
    },
    {
      id: 'm12-l2-s1-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Business:** The organisation that creates and delivers products or services.',
        '**Product:** The actual offering that solves a customer’s problem or satisfies a need.',
        '**Brand:** The meaning, perception, reputation and associations customers connect with that offering or organisation.',
        '**Brand Identity:** The identity deliberately created and communicated through name, logo, colours, design, voice, values and behaviour.',
      ],
    },
    {
      id: 'm12-l2-s1-note',
      type: 'note',
      variant: 'amber',
      label: 'Remember',
      text: '**Brand identity is what you intend to communicate. Brand image is how people actually perceive you.** They should be aligned, though they are not automatically the same.',
    },

    // 02. Why Does Branding Matter?
    {
      id: 'm12-l2-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Why Does Branding Matter?',
    },
    {
      id: 'm12-l2-s2-list',
      type: 'list',
      style: 'bullet',
      items: [
        "**A. Recognition:** Customers identify your business easily (e.g., McDonald's golden arches).",
        '**B. Trust:** Consistent quality and honest communication reduce uncertainty (e.g., choosing a familiar hotel brand).',
        '**C. Differentiation:** Clarifies how you differ from alternatives (e.g., Volvo and automotive safety).',
        '**D. Customer Loyalty:** Positive relationships encourage customers to keep choosing you.',
        '**E. Pricing Power:** Strong perceived value can support a premium price—though a premium logo alone never justifies it; the product and experience must back it up.',
      ],
    },

    // 03. Building a Brand Name
    {
      id: 'm12-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Building a Brand Name',
    },
    {
      id: 'm12-l2-s3-p1',
      type: 'paragraph',
      text: 'A strong brand name is **Memorable**, **Pronounceable**, **Relevant**, **Distinctive**, and **Scalable**. Common naming types:',
    },
    {
      id: 'm12-l2-s3-table',
      type: 'table',
      headers: ['Naming Type', 'How It Works', 'Example'],
      rows: [
        ['Descriptive', 'Directly communicates what the business offers', 'General Motors'],
        ['Founder-Based', "Built around a founder's name", 'Ford (Henry Ford)'],
        ['Invented', 'Newly created distinctive word', 'Kodak'],
        ['Suggestive', 'Indirectly communicates an idea or benefit', 'Netflix (internet + films)'],
        ['Acronym-Based', 'Uses initials or shortened forms', 'IBM (International Business Machines)'],
      ],
    },
    {
      id: 'm12-l2-s3-ex',
      type: 'example',
      company: 'Indian Brand Case Study · CA Rahul Malodia',
      title: 'Naming, Perceived Origin & Market Positioning',
      text: 'In his discussions of Indian brands (Lakmé, Da Milano, Peter England, Louis Philippe, Flying Machine), CA Rahul Malodia highlights how a brand’s name, perceived origin and identity shape customer interpretation. A name should support a credible brand strategy rather than merely sounding foreign or fashionable. Watch: [How Big Brands Influence Your Perception](https://www.youtube.com/watch?v=uzlWZLtw1cI) and [How to Choose the Perfect Brand Name](https://www.youtube.com/watch?v=fLkk3B7ekPY).',
    },
    {
      id: 'm12-l2-s3-p2',
      type: 'paragraph',
      text: 'Before finalising a name, check existing businesses, **trademark availability** (via the official IP India database in India), domain availability, social handles, unwanted meanings in local languages and future scalability. **A domain being available does not mean the trademark is legally available.**',
    },

    // 04. Brand Identity: Visual, Verbal & Personality
    {
      id: 'm12-l2-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Brand Identity: Visual, Verbal & Personality',
    },
    {
      id: 'm12-l2-s4-compare',
      type: 'compare',
      leftTitle: 'A. Visual Identity (What People See)',
      leftItems: [
        'Logo (symbol or wordmark)',
        'Colour Palette (consistently associated colours)',
        'Typography (fonts & styles)',
        'Photography & Graphics',
        'Packaging & Layout Language (e.g., Coca-Cola script, red & bottle)',
      ],
      rightTitle: 'B. Verbal Identity (How It Sounds)',
      rightItems: [
        'Brand voice & tone of communication',
        'Vocabulary & messaging style',
        'Tagline & brand story',
        'Luxury = refined; Youth learning = energetic & accessible; Healthcare = responsible & clear',
      ],
    },
    {
      id: 'm12-l2-s4-h3',
      type: 'heading',
      level: 3,
      text: "C. Brand Personality (Jennifer Aaker's 5 Dimensions)",
    },
    {
      id: 'm12-l2-s4-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Sincerity:** Honest, genuine and friendly.',
        '**Excitement:** Energetic, imaginative and innovative.',
        '**Competence:** Reliable, intelligent and capable.',
        '**Sophistication:** Elegant, premium and refined.',
        '**Ruggedness:** Tough, outdoors-oriented and strong.',
      ],
    },

    // 05. Brand Positioning
    {
      id: 'm12-l2-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Brand Positioning: What Should People Remember About You?',
    },
    {
      id: 'm12-l2-s5-note1',
      type: 'note',
      label: 'Positioning Statement',
      text: '**For [target customer], [brand name] is a [category] that provides [primary value] because [reason to believe].** Example: *For college students who want practical entrepreneurship education, EPEEX is a business learning platform that helps them understand how businesses are built through structured lessons, real-world examples and founder-oriented applications.*',
    },
    {
      id: 'm12-l2-s5-p1',
      type: 'paragraph',
      text: 'Three positioning approaches: **Benefit-Based** (e.g., cavity-protection toothpaste), **Quality-Based** (e.g., premium watches), and **Experience-Based** (e.g., personalised hospitality). Also distinguish **Differentiation** (a meaningful reason customers prefer you) from **Distinctiveness** (visual/verbal assets that make you recognisable).',
    },

    // 06. Brand Equity: Aaker & Keller Models
    {
      id: 'm12-l2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Brand Equity: The Value Behind a Brand Name',
    },
    {
      id: 'm12-l2-s6-p1',
      type: 'paragraph',
      text: '**Brand Equity** is the additional value a trusted brand carries over an unknown name. **David Aaker’s Brand Equity Model** covers five assets: **1. Brand Awareness**, **2. Brand Loyalty**, **3. Perceived Quality**, **4. Brand Associations**, and **5. Proprietary Brand Assets** (trademarks, patents).',
    },
    {
      id: 'm12-l2-s6-flow',
      type: 'flow',
      title: "Keller's Customer-Based Brand Equity (CBBE) Pyramid",
      steps: [
        { label: 'Level 1 — Brand Identity (Salience)', detail: 'Who are you? Customers recognise and recall you in buying situations.' },
        { label: 'Level 2 — Brand Meaning (Performance & Imagery)', detail: 'What are you? Product performance + brand personality & associations.' },
        { label: 'Level 3 — Brand Response (Judgements & Feelings)', detail: 'What do customers think & feel? Credibility, quality and emotional response.' },
        { label: 'Level 4 — Brand Relationships (Resonance)', detail: 'What is your relationship? Loyalty, engagement and deep connection.' },
      ],
    },
    {
      id: 'm12-l2-s6-note',
      type: 'note',
      variant: 'amber',
      label: 'Founder Insight',
      text: '**Branding is not achieved by telling people that your company is excellent.** It is built by giving them consistent reasons to believe it.',
    },

    // 07. Brand Storytelling
    {
      id: 'm12-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Brand Storytelling: Give People a Reason to Care',
    },
    {
      id: 'm12-l2-s7-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**The Problem:** What was missing in the market?',
        '**The Motivation:** Why did you decide to address it?',
        '**The Solution:** What are you building?',
        '**The Purpose:** What change do you want to create? (e.g., Patagonia connecting outdoor gear with environmental responsibility.)',
        '**The Promise:** What can customers reasonably expect from you?',
      ],
    },
    {
      id: 'm12-l2-s7-p1',
      type: 'paragraph',
      text: 'Never invent an imaginary history or exaggerate achievements—an honest, specific story beats an impressive but misleading one.',
    },

    // 08. Brand Architecture & Brand Extensions
    {
      id: 'm12-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Brand Architecture & Brand Extensions',
    },
    {
      id: 'm12-l2-s8-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**1. Branded House:** One master brand supports multiple products (e.g., Google Maps, Google Drive, Google Meet).',
        '**2. House of Brands:** Parent owns distinct independent brands (e.g., Unilever owning Dove and Knorr).',
        '**3. Endorsed Brands:** Individual brands keep their own identity while endorsed by a parent brand.',
        '**Brand Extension:** Using an established brand to enter a related category (e.g., skincare to personal care)—expand only when it makes sense for customers and won’t dilute trust.',
      ],
    },

    // 09. Brand Consistency & Customer Experience
    {
      id: 'm12-l2-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Brand Consistency & Customer Experience',
    },
    {
      id: 'm12-l2-s9-flow',
      type: 'flow',
      title: 'The Brand Consistency Framework: PROMISE → COMMUNICATION → EXPERIENCE → TRUST',
      steps: [
        { label: 'Promise', detail: 'Make a realistic promise.' },
        { label: 'Communication', detail: 'Communicate it consistently across website, ads, packaging & sales.' },
        { label: 'Experience', detail: 'Deliver the promised product and customer support experience.' },
        { label: 'Trust', detail: 'Earn lasting customer trust over time.' },
      ],
    },

    // 10. Brand Reputation & Crisis Management
    {
      id: 'm12-l2-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Brand Reputation & Crisis Management',
    },
    {
      id: 'm12-l2-s10-p1',
      type: 'paragraph',
      text: 'Misleading ads, poor quality, data privacy failures, unethical practices, poor complaint handling or false sustainability claims can quickly damage trust. When something goes wrong: **identify the issue quickly, verify facts, communicate honestly, take responsibility, correct the problem and explain prevention steps**—never delete legitimate criticism.',
    },

    // 11. Measuring Brand Performance
    {
      id: 'm12-l2-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Measuring Brand Performance',
    },
    {
      id: 'm12-l2-s11-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Brand Awareness, Recall & Recognition:** Do people remember you unprompted and spot your assets?',
        '**Brand Associations & Perceived Quality:** What meaning and quality do customers connect with you?',
        '**Brand Preference, Retention & Share of Search:** How often do customers choose, stay with and search for you vs competitors?',
      ],
    },

    // The Founder's Brand-Building Framework
    {
      id: 'm12-l2-fw-h',
      type: 'heading',
      level: 2,
      text: "The Founder's Brand-Building Framework",
    },
    {
      id: 'm12-l2-fw-flow',
      type: 'flow',
      title: 'RESEARCH → DEFINE → NAME → POSITION → DESIGN → COMMUNICATE → DELIVER → MEASURE → IMPROVE',
      steps: [
        { label: 'Research & Define', detail: 'Study market/customers; define purpose and personality.' },
        { label: 'Name & Position', detail: 'Verify trademark/domain; set positioning.' },
        { label: 'Design & Communicate', detail: 'Build visual/verbal identity and communicate consistently.' },
        { label: 'Deliver, Measure & Improve', detail: 'Deliver the experience, track perception and evolve.' },
      ],
    },

    // The Founder's Challenge
    {
      id: 'm12-l2-ch-h',
      type: 'heading',
      level: 2,
      text: "The Founder's Challenge — Build Your Own Brand From Zero",
    },
    {
      id: 'm12-l2-ch-p1',
      type: 'paragraph',
      text: 'Choose one business idea and prepare **MY FIRST BRAND STRATEGY BLUEPRINT**:',
    },
    {
      id: 'm12-l2-ch-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Part A — Brand Foundation:** Idea, problem solved, target customers, why it exists, Purpose, Vision & Mission.',
        '**Part B — Brand Name & Identity:** 3 name ideas + logic, final choice, 5 personality traits, colour palette, logo direction, voice/style, 1 tagline (check trademark, domain & social availability).',
        '**Part C — Positioning:** Primary target, 2+ competitors, differentiation, key takeaway and one-sentence positioning statement.',
        "**Part D — Brand Equity:** Apply both Keller's 4 CBBE levels and Aaker's 5 equity assets.",
        '**Part E — Brand Experience:** Brand promise, consistency across website/packaging/ads/support, and complaint-handling plan.',
        '**Final Founder Question:** If customers perceive your intended "premium and reliable" brand as "expensive and ordinary", what strategy would you use to correct that perception?',
      ],
    },

    // A Final Message From Satyajit Das
    {
      id: 'm12-l2-final-h',
      type: 'heading',
      level: 2,
      text: 'A Final Message From Satyajit Das',
    },
    {
      id: 'm12-l2-final-note',
      type: 'note',
      label: 'Congratulations · Module 12 Lessons Complete',
      text: 'A logo can be designed in a day, a website in a week, and an ad can reach thousands in hours—but **a respected brand is built through repeated customer experiences, consistent communication, genuine value and trust.** Focus on making your brand worth remembering. **Congratulations on completing both lessons of Module 12!**',
    },
  ],
  references: [],
};

export const MODULE_12_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision: Marketing & Branding',
  description:
    'Synthesise Module 12: Marketing vs Advertising/Sales/Branding, STP, 4Ps & 7Ps, Funnel, 3R Growth, Marketing Metrics, Brand Identity, Aaker & Keller Brand Equity, Storytelling, Architecture & Consistency.',
  readingTime: 10,
  contentBlocks: [
    // 01. Understanding Marketing
    {
      id: 'm12-sr-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Understanding Marketing',
    },
    {
      id: 'm12-sr-s1-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Marketing:** The complete customer and market strategy.',
        '**Advertising:** Paid communication to reach an audience.',
        '**Sales:** Converting potential customers into buyers.',
        '**Branding:** Creating a distinct identity and perception in people’s minds.',
      ],
    },
    {
      id: 'm12-sr-s1-note',
      type: 'note',
      label: 'Key Lesson',
      text: '**Marketing begins with understanding customers,** not creating advertisements.',
    },

    // 02. Customer Value & Demand
    {
      id: 'm12-sr-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Customer Value & Demand',
    },
    {
      id: 'm12-sr-s2-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Need:** A basic requirement.',
        '**Want:** A particular way to satisfy a need.',
        '**Demand:** A want supported by willingness and ability to purchase.',
        '**Formula:** Customer Value = Perceived Benefits − Perceived Costs.',
      ],
    },

    // 03. STP Framework
    {
      id: 'm12-sr-s3-h',
      type: 'heading',
      level: 2,
      text: '03. STP Framework (Segmentation → Targeting → Positioning)',
    },
    {
      id: 'm12-sr-s3-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Segmentation:** Divide the market into meaningful customer groups.',
        '**Targeting:** Select the group your business wants to serve.',
        '**Positioning:** Create a distinct place for your offering in the customer’s mind.',
      ],
    },

    // 04. Marketing Mix: 4Ps & 7Ps
    {
      id: 'm12-sr-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Marketing Mix: 4Ps & 7Ps',
    },
    {
      id: 'm12-sr-s4-compare',
      type: 'compare',
      leftTitle: 'Core 4Ps',
      leftItems: [
        '1. Product — What are you offering?',
        '2. Price — How much will customers pay?',
        '3. Place — Where can they access it?',
        '4. Promotion — How will they discover it?',
      ],
      rightTitle: 'Additional 3Ps (For Services)',
      rightItems: [
        '5. People — Who delivers the service?',
        '6. Process — How is the service delivered?',
        '7. Physical Evidence — Visible confidence cues.',
      ],
    },

    // 05. Marketing Funnel
    {
      id: 'm12-sr-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Marketing Funnel',
    },
    {
      id: 'm12-sr-s5-list',
      type: 'list',
      style: 'numbered',
      items: ['Awareness', 'Interest', 'Consideration', 'Conversion', 'Retention', 'Advocacy'],
    },

    // 06. The 3R Customer Growth Framework
    {
      id: 'm12-sr-s6-h',
      type: 'heading',
      level: 2,
      text: '06. The 3R Customer Growth Framework (Return → Repeat → Referral)',
    },
    {
      id: 'm12-sr-s6-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Return:** Give customers a reason to come back.',
        '**Repeat:** Encourage customers to purchase again through consistent value.',
        '**Referral:** Turn satisfied customers into genuine advocates.',
      ],
    },

    // 07. Traditional & Digital Marketing
    {
      id: 'm12-sr-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Traditional, Digital, Inbound & Outbound Marketing',
    },
    {
      id: 'm12-sr-s7-p1',
      type: 'paragraph',
      text: '**Traditional:** TV, radio, newspapers, flyers and outdoor ads. **Digital:** SEO, social media, content, email, influencers and online ads. **Inbound** attracts via useful content and experiences; **Outbound** reaches out via ads, calls and direct outreach. The right channel depends on your customer and business model.',
    },

    // 08. Marketing Performance Metrics
    {
      id: 'm12-sr-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Marketing Performance Metrics',
    },
    {
      id: 'm12-sr-s8-table',
      type: 'table',
      headers: ['Metric', 'What It Measures'],
      rows: [
        ['Reach', 'Unique people exposed'],
        ['Impressions', 'Total displays'],
        ['CTR', 'Percentage of impressions that generate clicks'],
        ['Conversion Rate', 'Percentage of visitors who convert'],
        ['CAC', 'Cost to acquire a customer'],
        ['CLV', 'Estimated value of a customer over time'],
        ['ROMI', 'Return generated by marketing investment'],
      ],
    },

    // 09. Understanding a Brand
    {
      id: 'm12-sr-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Understanding a Brand (Part 2 — Branding)',
    },
    {
      id: 'm12-sr-s9-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Business:** The organisation.',
        '**Product:** What the organisation offers.',
        '**Brand:** What customers think, feel and associate with the offering.',
        '**Brand Identity:** What the organisation deliberately creates and communicates.',
        '**Brand Image:** How customers actually perceive the brand.',
      ],
    },

    // 10. Why Branding Matters
    {
      id: 'm12-sr-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Why Branding Matters (5 Benefits)',
    },
    {
      id: 'm12-sr-s10-list',
      type: 'list',
      style: 'numbered',
      items: ['Recognition', 'Trust', 'Differentiation', 'Customer Loyalty', 'Pricing Power'],
    },

    // 11. Building a Brand Identity
    {
      id: 'm12-sr-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Building a Brand Identity',
    },
    {
      id: 'm12-sr-s11-compare',
      type: 'compare',
      leftTitle: 'Visual & Verbal Identity',
      leftItems: [
        'Visual: Logo, colours, typography, photography/graphics, packaging, design language.',
        'Verbal: Brand voice, tone, vocabulary, messaging, tagline, brand story.',
      ],
      rightTitle: "Jennifer Aaker's 5 Personality Dimensions",
      rightItems: [
        '1. Sincerity',
        '2. Excitement',
        '3. Competence',
        '4. Sophistication',
        '5. Ruggedness',
      ],
    },

    // 12. Brand Positioning
    {
      id: 'm12-sr-s12-h',
      type: 'heading',
      level: 2,
      text: '12. Brand Positioning',
    },
    {
      id: 'm12-sr-s12-p1',
      type: 'paragraph',
      text: 'Positioning statement: *For [target customer], [brand] is a [category] that provides [primary value] because [reason to believe].* Remember: **Differentiation** is why customers should prefer your offering; **Distinctiveness** is what helps them recognise and remember it.',
    },

    // 13 & 14. Brand Equity: Aaker & Keller
    {
      id: 'm12-sr-s13-h',
      type: 'heading',
      level: 2,
      text: "13 & 14. Brand Equity — Aaker's 5 Assets & Keller's CBBE Model",
    },
    {
      id: 'm12-sr-s13-compare',
      type: 'compare',
      leftTitle: "David Aaker's 5 Equity Dimensions",
      leftItems: [
        '1. Brand Awareness',
        '2. Brand Loyalty',
        '3. Perceived Quality',
        '4. Brand Associations',
        '5. Proprietary Brand Assets',
      ],
      rightTitle: "Keller's 4 CBBE Stages",
      rightItems: [
        '1. Brand Identity — Who are you? (Salience)',
        '2. Brand Meaning — What are you? (Performance & Imagery)',
        '3. Brand Response — What do customers think/feel? (Judgements & Feelings)',
        '4. Brand Relationships — What is the relationship? (Resonance)',
      ],
    },

    // 15, 16, 17, 18. Storytelling, Architecture, Consistency & Measurement
    {
      id: 'm12-sr-s15-h',
      type: 'heading',
      level: 2,
      text: '15–18. Storytelling, Architecture, Consistency & Measurement',
    },
    {
      id: 'm12-sr-s15-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Brand Storytelling (5 Parts):** The Problem, The Motivation, The Solution, The Purpose, The Promise.',
        '**Brand Architecture:** Branded House (Google), House of Brands (Unilever), Endorsed Brands, and Brand Extension.',
        '**Brand Consistency:** **PROMISE → COMMUNICATION → EXPERIENCE → TRUST** (including how mistakes are handled).',
        '**Measuring Brand Performance:** Awareness, Recall, Recognition, Associations, Perceived Quality, Preference, Retention and Share of Search.',
      ],
    },

    // The Complete Module 12 Framework
    {
      id: 'm12-sr-fw-h',
      type: 'heading',
      level: 2,
      text: 'The Complete Module 12 Framework',
    },
    {
      id: 'm12-sr-fw-flow',
      type: 'flow',
      title: 'Marketing + Branding Dual Engine',
      steps: [
        {
          label: 'Marketing Engine',
          detail: 'UNDERSTAND → SEGMENT → TARGET → POSITION → ATTRACT → CONVERT → RETAIN → REFER',
        },
        {
          label: 'Branding Engine',
          detail: 'DEFINE → NAME → DESIGN → COMMUNICATE → DELIVER → BUILD TRUST → MEASURE → IMPROVE',
        },
      ],
    },

    // Founder Reflection
    {
      id: 'm12-sr-ref-h',
      type: 'heading',
      level: 2,
      text: 'Founder Reflection',
    },
    {
      id: 'm12-sr-ref-list',
      type: 'list',
      style: 'numbered',
      items: [
        'Can you explain why marketing is more than advertising?',
        'Can you identify and select the right target customer?',
        'Can you design a marketing mix using the 4Ps?',
        'How would you encourage Return, Repeat and Referral?',
        'What makes a brand different from a logo?',
        "Can you explain Aaker's and Keller's brand equity models?",
        'How would you build a consistent brand experience?',
        'What would you measure to understand whether your brand is growing?',
      ],
    },

    // A Message From Satyajit Das
    {
      id: 'm12-sr-msg-h',
      type: 'heading',
      level: 2,
      text: 'A Message From Satyajit Das',
    },
    {
      id: 'm12-sr-msg-note',
      type: 'note',
      label: 'Halfway Milestone · Module 12 Complete',
      text: 'Founder, 12 modules completed! **A business needs customers. Marketing helps attract them. Branding gives them reasons to recognise and remember you. Trust gives them reasons to stay.** **Congratulations on completing Module 12!** Keep learning, Founder—we’re halfway through the EPEEX journey.',
    },
  ],
  references: [],
};
