import type { Lesson } from '@/types';

export const MODULE_07_LESSON_01: Partial<Lesson> = {
  title: 'Understanding Business Models & How They Work',
  description:
    'Learn how a business model connects customers, offerings, resources, activities, partnerships, and operating structure across product, service, platform, marketplace, franchise, and hybrid models.',
  readingTime: 15,
  contentBlocks: [
    {
      id: 'm7-l1-obj',
      type: 'objectives',
      items: [
        'Define a business model and explain its purpose in an organisation.',
        'Understand how different parts of a business connect to form one operating system.',
        'Distinguish between a business model, business strategy and business plan.',
        'Identify common business model structures, including product, service, platform and marketplace models.',
        'Understand the role of customers, resources, activities, partners and operations in a business model.',
        "Analyse how a company's business model influences its operations and growth.",
        'Develop a basic understanding of how to design a business model around a real business idea.',
      ],
    },

    // Introduction
    {
      id: 'm7-l1-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm7-l1-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome back to EPEEX. In our previous modules, we explored how businesses identify problems, understand real customers through discovery, and create value. Now we answer the next crucial question: **How do you organise all the parts of a business so that the entire business actually works?**",
    },

    // 01. What Is a Business Model?
    {
      id: 'm7-l1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is a Business Model?',
    },
    {
      id: 'm7-l1-s1-p1',
      type: 'paragraph',
      text: 'A **business model** describes how a business is designed to operate as a complete system—organising activities, resources, people and partnerships to serve customers and operate sustainably. Alexander Osterwalder and Yves Pigneur define it as *the rationale of how an organisation creates, delivers and captures value.*',
    },
    {
      id: 'm7-l1-s1-ex',
      type: 'example',
      company: 'Healthy Snacks Business',
      title: 'How All Decisions Form One System',
      text: 'Starting a healthy snacks business requires answering connected questions: Who buys? Where do ingredients come from? Who manufactures? How do customers find you? How do products ship? Who handles packaging and delivery? Which partners do you depend on? How are operating costs covered? Together, those decisions form the business model.',
    },

    // 02. Why Every Business Needs a Business Model
    {
      id: 'm7-l1-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Why Does Every Business Need a Business Model?',
    },
    {
      id: 'm7-l1-s2-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Business Direction:** Defines what the business does, whom it serves and how it operates.',
        '**Resource Organisation:** Identifies people, technology, equipment, knowledge and resources needed.',
        '**Operational Structure:** Explains how core activities are performed and connected.',
        '**Business Relationships:** Clarifies roles of suppliers, distributors and external partners.',
        '**Business Sustainability:** Tests whether the complete system can operate over time.',
      ],
    },

    // 03. Five Connected Elements of a Business Model
    {
      id: 'm7-l1-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Understand the Five Connected Elements of a Business Model',
    },
    {
      id: 'm7-l1-s3-cards',
      type: 'cards',
      items: [
        {
          title: '1. Customer',
          description:
            'The people or organisations served—e.g., small businesses for software, or pharmacies & hospitals for a pharma distributor.',
        },
        {
          title: '2. Offering',
          description:
            'The product, service or solution provided—e.g., inventory management software helping retailers organise stock.',
        },
        {
          title: '3. Resources & Capabilities',
          description:
            'Employees, tech, equipment, capital, brand/IP, and capabilities (like a logistics firm’s delivery execution).',
        },
        {
          title: '4. Activities & Partnerships',
          description:
            'Core work (development, manufacturing, QC, marketing, support, distribution) and external partners (suppliers, logistics, tech).',
        },
        {
          title: '5. Operating & Economic Structure',
          description:
            'How operations are coordinated and how costs, resources and financial outcomes fit together (monetisation covered in Lesson 02).',
        },
      ],
    },

    // 04. Business Model Structures
    {
      id: 'm7-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Understand the Different Business Model Structures',
    },
    {
      id: 'm7-l1-s4-cards',
      type: 'cards',
      items: [
        {
          title: 'A. Product-Based',
          description:
            'Develops, manufactures or distributes physical products (e.g., Apple, Samsung, Amul)—coordinating R&D, quality, inventory and distribution.',
        },
        {
          title: 'B. Service-Based',
          description:
            'Provides expertise, professional work or activities (e.g., McKinsey, Deloitte, Urban Company)—driven by people, skills and service quality.',
        },
        {
          title: 'C. Platform-Based',
          description:
            'Creates an environment enabling participants to interact (e.g., YouTube, Uber, Shopify) without necessarily producing everything itself.',
        },
        {
          title: 'D. Marketplace',
          description:
            'Brings buyers and sellers together to transact (e.g., Amazon Marketplace, Airbnb, Etsy) without necessarily owning the listed inventory.',
        },
        {
          title: 'E. Franchise',
          description:
            "Lets operators run local outlets using an established brand and operating system under agreement (e.g., McDonald's, Subway, Domino's).",
        },
        {
          title: 'F. Hybrid Model',
          description:
            'Combines two or more structures—like Amazon combining direct retail, third-party marketplace, AWS cloud, subscriptions and ads.',
        },
      ],
    },

    // 05. Business Model vs Strategy vs Plan
    {
      id: 'm7-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Business Model vs Business Strategy vs Business Plan',
    },
    {
      id: 'm7-l1-s5-cards',
      type: 'cards',
      items: [
        {
          title: 'Business Model = How the Business Works',
          description:
            'How the company is organised to serve customers and operate—e.g., cloud inventory software for pharmacies.',
        },
        {
          title: 'Business Strategy = How the Business Competes',
          description:
            'Choices to build an advantage over rivals—e.g., focusing on independent pharmacies with simpler setup and lower cost.',
        },
        {
          title: 'Business Plan = How It Executes',
          description:
            'A structured document covering opportunity, market, operations, first-year budget, hiring targets and launch timeline.',
        },
      ],
    },

    // 06. Real Companies Case Studies
    {
      id: 'm7-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Understand the Business Model Through Real Companies',
    },
    {
      id: 'm7-l1-s6-ex1',
      type: 'example',
      company: 'Apple · Tech & Electronics',
      title: 'Case Study 01 – Integrated Ecosystem',
      text: 'Apple designs hardware & software, manages global suppliers, sells online and in stores, and operates services like the App Store and Apple Music—creating an ecosystem where iPhone, Mac, Watch and iCloud work together.',
    },
    {
      id: 'm7-l1-s6-ex2',
      type: 'example',
      company: 'Uber · Mobility Platform',
      title: 'Case Study 02 – Coordinating Participants Without Owning the Fleet',
      text: 'Instead of owning every vehicle like a traditional taxi firm, Uber coordinates passengers, drivers, navigation/matching tech, and payments through a platform operating system.',
    },
    {
      id: 'm7-l1-s6-ex3',
      type: 'example',
      company: 'McKinsey & Company · Consulting',
      title: 'Case Study 03 – Knowledge & People as Core Assets',
      text: 'McKinsey’s primary capability is skilled consultants, industry research, client relationships, and project execution rather than physical inventory.',
    },
    {
      id: 'm7-l1-s6-ex4',
      type: 'example',
      company: 'Amul · Dairy Cooperative',
      title: 'Case Study 04 – Network-Based Value Creation',
      text: 'Amul connects dairy farmers, village collection centres, processing & QC plants, distribution networks, and retail shops—operating through a vast cooperative network.',
    },

    // 07. How Different Parts Connect (Table)
    {
      id: 'm7-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. How Different Parts of a Business Connect',
    },
    {
      id: 'm7-l1-s7-tbl',
      type: 'table',
      headers: ['Business Element', 'Example (Pharmacy Inventory Software)'],
      rows: [
        ['Customer', 'Independent pharmacies'],
        ['Offering', 'Inventory management software'],
        ['Resources', 'Developers, software, cloud infrastructure'],
        ['Activities', 'Software development, maintenance, customer support'],
        ['Partners', 'Cloud providers, payment providers, technology partners'],
        ['Operations', 'Customer onboarding, software updates, technical support'],
        ['Financial Structure', 'Development costs, hosting expenses, employee costs'],
      ],
    },

    // 08. What Makes a Business Model Strong?
    {
      id: 'm7-l1-s8-h',
      type: 'heading',
      level: 2,
      text: '08. What Makes a Business Model Strong?',
    },
    {
      id: 'm7-l1-s8-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Customer Relevance:** Serves a clearly identified customer group with a genuine requirement.',
        '**Operational Feasibility:** Has (or can build) the resources and capabilities needed to run.',
        '**Internal Alignment:** Offering, activities, resources and partnerships reinforce one another.',
        '**Economic Viability:** Manages costs and generates sustainable financial value over time.',
        '**Adaptability:** Responds effectively as customer habits, tech and competition evolve.',
      ],
    },

    // 09. Business Model Innovation
    {
      id: 'm7-l1-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Business Model Innovation',
    },
    {
      id: 'm7-l1-s9-p1',
      type: 'paragraph',
      text: '**Business model innovation** changes how a business operates—for instance, Netflix shifting from DVD rentals to streaming and original content, or businesses moving from physical to digital delivery, launching platforms, automating manual workflows, or partnering for capabilities. **Innovation can happen in the way a business operates, not only in what it sells.**',
    },

    // 10. 7 Foundational Questions
    {
      id: 'm7-l1-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Your First Business Model Design Framework',
    },
    {
      id: 'm7-l1-s10-tbl',
      type: 'table',
      headers: ['Question', 'What You Need to Understand'],
      rows: [
        ['1. Who?', 'Who are the intended customers?'],
        ['2. What?', 'What product or service will the business provide?'],
        ['3. Why?', 'Why would customers choose this offering?'],
        ['4. How?', 'How will the business create and deliver the offering?'],
        ['5. With What?', 'Which resources and capabilities are required?'],
        ['6. With Whom?', 'Which suppliers, partners or external organisations are needed?'],
        ['7. Can It Work?', 'Can the complete operating structure be sustainable?'],
      ],
    },

    // FOUNDER APPLICATION
    {
      id: 'm7-l1-task-h',
      type: 'heading',
      level: 2,
      text: 'Founder Application – Build Your First Business Model',
    },
    {
      id: 'm7-l1-task-l1',
      type: 'list',
      style: 'numbered',
      items: [
        'What is the name or basic idea of your business?',
        'Who are your intended customers?',
        'What product or service will you provide?',
        'What resources and skills will you require?',
        'Which activities must your business perform?',
        'Which external partners might you need?',
        'How will the complete business operate? (Also pick one real company and map its customers, resources, activities, partnerships and operations.)',
      ],
    },

    // KEY TAKEAWAYS
    {
      id: 'm7-l1-takeaway',
      type: 'takeaway',
      title: 'Key Takeaways',
      points: [
        'A business model explains how a business operates as a connected system.',
        'It connects customers, offerings, resources, activities, partnerships and financial structure.',
        'Product, service, platform, marketplace and franchise are examples of different business model structures.',
        'A business model is different from a business strategy and a business plan.',
        'Companies such as Apple, Uber, McKinsey and Amul demonstrate different ways of organising a business.',
        'Business model innovation can change how an organisation operates without necessarily inventing a new product.',
        'A strong business model must be customer-relevant, operationally feasible, aligned and economically viable.',
      ],
    },

    // FOUNDER'S FINAL THOUGHT
    {
      id: 'm7-l1-final-h',
      type: 'heading',
      level: 2,
      text: "Founder's Final Thought",
    },
    {
      id: 'm7-l1-final-p1',
      type: 'paragraph',
      text: '**A business is not built by a product alone. It is built by the system that makes the product or service possible.** Understanding who does the work, what resources are needed, which partners support you, and how customers receive what you promise prepares you to build a real business.',
    },
    {
      id: 'm7-l1-final-n1',
      type: 'note',
      label: 'Next Up',
      variant: 'blue',
      text: "In Lesson 02, we'll explore how businesses generate income through different revenue and monetisation strategies. **Keep thinking like a founder. Keep learning. Keep building. I'll see you in Lesson 02.**",
    },
  ],
};

export const MODULE_07_LESSON_02: Partial<Lesson> = {
  title: 'Revenue Models & Monetisation Strategies',
  description:
    'Master 9 major revenue models, hybrid monetisation, pricing strategies and structures, revenue vs profit vs cash flow, and SaaS/growth metrics (MRR, ARR, ARPU, CAC, LTV, Churn).',
  readingTime: 16,
  contentBlocks: [
    {
      id: 'm7-l2-obj',
      type: 'objectives',
      items: [
        'Explain the meaning of revenue models and monetisation.',
        'Identify different ways businesses generate income from their products and services.',
        'Distinguish between one-time, recurring, usage-based and transaction-based revenue.',
        'Understand how pricing strategies influence customer purchasing decisions and business income.',
        'Differentiate between revenue, profit, cash flow and recurring revenue.',
        'Understand important revenue performance metrics such as MRR, ARR, CAC, LTV and churn.',
        'Evaluate which monetisation approach may be suitable for a particular business.',
      ],
    },

    // Introduction
    {
      id: 'm7-l2-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm7-l2-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome back to EPEEX. Imagine you build an educational platform students love and recommend—but there is one crucial question: **How will this platform make money?** Monthly subscriptions, single course purchases, B2B plans, or advertising? These choices determine how the business generates income and sustains operations.",
    },

    // 01. What Is a Revenue Model?
    {
      id: 'm7-l2-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is a Revenue Model?',
    },
    {
      id: 'm7-l2-s1-p1',
      type: 'paragraph',
      text: 'A **revenue model** explains how a business earns money by answering four questions: (1) Who pays? (2) What are they paying for? (3) How much do they pay? (4) How and when do they pay? Netflix charges recurring subscriptions for its library; a clothing store earns per transaction. A business model covers the whole system, while a revenue model focuses on how income arrives.',
    },

    // 02. Revenue Model vs Monetisation vs Pricing
    {
      id: 'm7-l2-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Revenue Model vs Monetisation vs Pricing',
    },
    {
      id: 'm7-l2-s2-cards',
      type: 'cards',
      items: [
        {
          title: 'Revenue Model',
          description: 'How money comes in—e.g., subscription-based revenue.',
        },
        {
          title: 'Monetisation Strategy',
          description:
            'How value or assets convert into income—e.g., offering basic software free and charging for advanced features.',
        },
        {
          title: 'Pricing Strategy',
          description:
            'How much and under what conditions customers pay—e.g., ₹499/month for a premium plan.',
        },
      ],
    },

    // 03. Major Revenue Models
    {
      id: 'm7-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Understand the Major Revenue Models',
    },
    {
      id: 'm7-l2-s3-cards1',
      type: 'cards',
      items: [
        {
          title: 'A. One-Time Sales',
          description:
            'Single payment per product or project (smartphone, furniture, logo design). Simple, but requires continuous new customer acquisition.',
        },
        {
          title: 'B. Subscription',
          description:
            'Recurring monthly/quarterly/annual access fees (Netflix, Spotify, Adobe, Zoho). Predictable revenue, but retention is critical.',
        },
        {
          title: 'C. Usage-Based',
          description:
            'Pay per consumption (cloud compute, SMS, API calls, payment volume). Scales with usage, though monthly income can fluctuate.',
        },
        {
          title: 'D. Freemium',
          description:
            'Ongoing free basic tier + paid upgrades (Canva, Dropbox, LinkedIn). Lowers adoption barrier, unlike a time-limited free trial.',
        },
      ],
    },
    {
      id: 'm7-l2-s3-cards2',
      type: 'cards',
      items: [
        {
          title: 'E. Commission-Based',
          description:
            'Percentage/fixed fee per facilitated transaction (Uber, Airbnb, brokers)—e.g., 8% on ₹2,000 = ₹160. Must guard against off-platform deals.',
        },
        {
          title: 'F. Advertising-Based',
          description:
            'Advertisers pay for impressions/clicks to reach your audience (YouTube, Google Search). Free for users, but excessive ads hurt UX.',
        },
        {
          title: 'G. Licensing & Royalty',
          description:
            'Licensing IP, software, content or patents for agreed royalty fees—expanding reach without direct delivery to every end buyer.',
        },
        {
          title: 'H. Rental & Leasing',
          description:
            'Charging for temporary access to reusable assets (commercial property, vehicles, machinery) while managing maintenance and idle time.',
        },
        {
          title: 'I. Service & Retainer',
          description:
            'Charging project/hourly fees for expertise (agencies, consulting, accounting) or recurring retainers for ongoing work.',
        },
      ],
    },

    // 04. Hybrid Revenue Models
    {
      id: 'm7-l2-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Understanding Hybrid Revenue Models',
    },
    {
      id: 'm7-l2-s4-p1',
      type: 'paragraph',
      text: 'A **hybrid revenue model** combines multiple income streams—like Amazon blending direct product sales, marketplace fees, advertising, and cloud computing, or Adobe pairing subscriptions with digital services. Combining streams diversifies income and serves varied segments, provided each stream makes commercial and operational sense.',
    },

    // 05. Pricing Strategies
    {
      id: 'm7-l2-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Understanding Pricing Strategies',
    },
    {
      id: 'm7-l2-s5-cards',
      type: 'cards',
      items: [
        {
          title: '1. Cost-Plus Pricing',
          description:
            'Selling Price = Cost + Markup (e.g., ₹500 cost + ₹200 markup = ₹700). Simple, but may ignore willingness to pay.',
        },
        {
          title: '2. Value-Based Pricing',
          description:
            'Priced on customer benefit—e.g., software saving 20 hours/month can command far more than its basic build cost.',
        },
        {
          title: '3. Competitor-Based Pricing',
          description:
            'Benchmarking rivals (e.g., ₹500–₹900/month SaaS peers)—never copy blindly without checking your own value and costs.',
        },
        {
          title: '4. Penetration Pricing',
          description:
            'Starting with a lower price to win fast adoption—must include a clear path to sustainable margins.',
        },
        {
          title: '5. Premium Pricing',
          description:
            'Higher pricing backed by differentiated brand, quality and customer experience—high price alone never creates premium value.',
        },
      ],
    },

    // 06. Advanced Pricing Structures
    {
      id: 'm7-l2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Understand Advanced Pricing Structures',
    },
    {
      id: 'm7-l2-s6-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Tiered Pricing:** Multiple plans with distinct limits/features (e.g., Basic ₹299, Pro ₹699, Business ₹1,499/month).',
        '**Bundled Pricing:** Combining products/features in one package (accounting + inventory + reporting).',
        '**Per-User Pricing:** Charging per active seat (e.g., ₹300/user/month).',
        '**Dynamic Pricing:** Adjusting prices by demand, timing or supply (e.g., ride-hailing surge).',
        '**Outcome-Based Pricing:** Linking fees to measurable, attributable project results.',
      ],
    },

    // 07. Revenue Is Not the Same as Profit
    {
      id: 'm7-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Revenue Is Not the Same as Profit',
    },
    {
      id: 'm7-l2-s7-p1',
      type: 'paragraph',
      text: 'Track **Revenue** (total sales before expenses), **Expenses** (operating costs), **Profit** (what remains after expenses), and **Cash Flow** (actual money moving in and out) separately. Unpaid invoices can show revenue on paper while cash is tight.',
    },
    {
      id: 'm7-l2-s7-tbl',
      type: 'table',
      headers: ['Particulars', 'Monthly Amount'],
      rows: [
        ['Monthly Revenue', '₹1,00,000'],
        ['Employee Expenses', '₹35,000'],
        ['Software & Hosting', '₹10,000'],
        ['Marketing', '₹15,000'],
        ['Other Expenses', '₹10,000'],
        ['**Total Expenses**', '**₹70,000**'],
        ['**Operating Profit Before Other Items**', '**₹30,000**'],
      ],
    },

    // 08. Important Revenue Metrics
    {
      id: 'm7-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Important Revenue Metrics Every Founder Should Know',
    },
    {
      id: 'm7-l2-s8-formula',
      type: 'formula',
      label: 'Core Revenue & Growth Formulas',
      lines: [
        { label: 'MRR', expression: 'Active Subscribers × Monthly Fee (e.g., 100 × ₹499 = ₹49,900)', tone: 'blue' },
        { label: 'ARR', expression: 'MRR × 12 (e.g., ₹50,000 × 12 = ₹6,00,000)', tone: 'blue' },
        { label: 'ARPU', expression: 'Total Revenue ÷ Active Users (e.g., ₹60,000 ÷ 200 = ₹300)', tone: 'white' },
        { label: 'CAC', expression: 'Total Acquisition Spend ÷ New Customers (e.g., ₹20,000 ÷ 40 = ₹500)', tone: 'white' },
        { label: 'Churn Rate', expression: '(Lost Customers ÷ Starting Customers) × 100 (10 ÷ 200 = 5%)', tone: 'green' },
      ],
    },
    {
      id: 'm7-l2-s8-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'blue',
      text: '**LTV (Customer Lifetime Value)** estimates total value generated across a customer relationship. Revenue growth requires both acquiring customers and retaining them by delivering ongoing value.',
    },

    // 09. CAC, LTV & Sustainable Growth
    {
      id: 'm7-l2-s9-h',
      type: 'heading',
      level: 2,
      text: '09. The Relationship Between CAC, LTV & Sustainable Growth',
    },
    {
      id: 'm7-l2-s9-tbl',
      type: 'table',
      headers: ['Metric', 'Company A', 'Company B'],
      rows: [
        ['Customer Acquisition Cost (CAC)', '₹1,000', '₹300'],
        ['Estimated Lifetime Value (LTV)', '₹3,000', '₹1,200'],
        ['LTV : CAC Ratio', '3 : 1', '4 : 1'],
      ],
    },
    {
      id: 'm7-l2-s9-p1',
      type: 'paragraph',
      text: 'Even with a higher LTV:CAC ratio, founders must also check gross margin, retention, payback period, service costs, and whether LTV estimates are realistic.',
    },

    // 10. Real-World Business Applications
    {
      id: 'm7-l2-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Real-World Business Applications',
    },
    {
      id: 'm7-l2-s10-cards',
      type: 'cards',
      items: [
        {
          title: 'Netflix — Subscription (+ Ads)',
          description: 'Continuous content access requires ongoing value to keep subscribers renewing.',
        },
        {
          title: 'Uber — Transaction Platform Fees',
          description: 'Earns platform fees on facilitated rides without owning every vehicle; separates gross booking value from platform revenue.',
        },
        {
          title: 'Canva — Freemium & Subscription',
          description: 'Free core design tools drive wide adoption; paid tiers add advanced value worth upgrading for.',
        },
        {
          title: 'Adobe — Recurring Cloud Software',
          description: 'Creative Cloud pairs recurring access with continuous updates and services.',
        },
        {
          title: 'Amazon — Multiple Revenue Streams',
          description: 'Combines retail sales, third-party seller services, ads and AWS cloud across distinct segments.',
        },
      ],
    },

    // 11. Choose the Right Revenue Model
    {
      id: 'm7-l2-s11-h',
      type: 'heading',
      level: 2,
      text: '11. How to Choose the Right Revenue Model',
    },
    {
      id: 'm7-l2-s11-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**What are customers purchasing?** Product, completed service, continuous access, convenience or usage?',
        '**How frequently do they need it?** One-time or recurring?',
        '**Who is willing to pay?** End user directly or another organisation?',
        '**How do customers prefer to pay?** One-time, subscription, usage or project fee?',
        '**What does it cost to serve them?** Delivery, support, tech and maintenance.',
        '**Can the model scale?** Can you serve more buyers without costs rising at the same pace?',
        '**Can the business retain customers?** Will ongoing value drive renewals and repeat buys?',
      ],
    },

    // 12. Founder Application
    {
      id: 'm7-l2-task-h',
      type: 'heading',
      level: 2,
      text: '12. Founder Application – Design Your Revenue Strategy',
    },
    {
      id: 'm7-l2-task-p1',
      type: 'paragraph',
      text: 'Pick one business idea and define: (1) target customers, (2) what they pay for, (3) primary revenue model, (4) secondary stream if any, (5) pricing approach & estimate, (6) delivery costs, (7) why buyers will pay, and (8) one major financial risk. Then compare two real competitors in the same industry to understand what is free vs paid and why.',
    },

    // KEY TAKEAWAYS
    {
      id: 'm7-l2-takeaway',
      type: 'takeaway',
      title: 'Key Takeaways',
      points: [
        'A revenue model explains how a business generates income.',
        'Monetisation converts the value of a product, service or audience into income.',
        'One-time sales, subscriptions, usage-based fees, commissions, advertising, licensing and rentals are common revenue approaches.',
        'Businesses can combine multiple revenue models to create hybrid systems.',
        'Pricing strategies influence customer decisions and business profitability.',
        'Revenue, profit and cash flow are different financial concepts.',
        'MRR, ARR, ARPU, CAC, LTV and churn help founders evaluate revenue performance.',
        'Sustainable growth requires more than acquiring customers; it requires delivering value and retaining them.',
      ],
    },

    // FOUNDER'S FINAL THOUGHT
    {
      id: 'm7-l2-final-h',
      type: 'heading',
      level: 2,
      text: "Founder's Final Thought",
    },
    {
      id: 'm7-l2-final-p1',
      type: 'paragraph',
      text: '**A business does not become sustainable simply because people like its product. It becomes sustainable when the value it creates can support a reliable economic system.** Never copy a revenue model blindly—understand your customers first, then design monetisation that fits.',
    },
    {
      id: 'm7-l2-final-n1',
      type: 'note',
      label: 'Next Module',
      variant: 'blue',
      text: "In Module 08, we'll turn these ideas into a structured business design using the Business Model Canvas and Lean Startup approach. **I'll see you in Module 08, Founder.**",
    },
  ],
};

export const MODULE_07_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision – Business Models',
  description:
    'Revise all key concepts from Module 07: business model system, 6 structures, model vs strategy vs plan, real company cases, revenue models, and monetisation decisions.',
  readingTime: 6,
  contentBlocks: [
    // Welcome
    {
      id: 'm7-sr-intro-h',
      type: 'heading',
      level: 2,
      text: 'Welcome to Smart Revision',
    },
    {
      id: 'm7-sr-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome to your Module 07 Smart Revision. You have now completed both lessons of Business Models—let's connect how a business operates as a system and generates income.",
    },

    // 01
    {
      id: 'm7-sr-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Understand What a Business Model Is',
    },
    {
      id: 'm7-sr-s1-p1',
      type: 'paragraph',
      text: 'A business model explains how a company is designed to operate as a complete system connecting:',
    },
    {
      id: 'm7-sr-s1-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Customers',
        'Products or services',
        'Resources and capabilities',
        'Activities and operations',
        'Business partners',
        'Financial structure',
      ],
    },
    {
      id: 'm7-sr-s1-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: 'A business model explains how all the important parts of a business work together.',
    },

    // 02
    {
      id: 'm7-sr-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Understand Different Business Model Structures',
    },
    {
      id: 'm7-sr-s2-tbl',
      type: 'table',
      headers: ['Model', 'How It Works', 'Example'],
      rows: [
        ['Product-Based', 'Provides physical or digital products', 'Apple'],
        ['Service-Based', 'Provides professional services or expertise', 'McKinsey'],
        ['Platform-Based', 'Connects different participants', 'Uber'],
        ['Marketplace', 'Brings buyers and sellers together', 'Amazon Marketplace'],
        ['Franchise', 'Allows others to operate using an established brand and system', "McDonald's"],
        ['Hybrid', 'Combines multiple business structures', 'Amazon'],
      ],
    },

    // 03
    {
      id: 'm7-sr-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Business Model vs Strategy vs Business Plan',
    },
    {
      id: 'm7-sr-s3-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Business Model:** Explains how the business works.',
        '**Business Strategy:** Explains how the business competes and achieves its objectives.',
        '**Business Plan:** Explains how the business intends to execute its plans.',
      ],
    },

    // 04
    {
      id: 'm7-sr-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Understand How a Business Creates and Delivers Value',
    },
    {
      id: 'm7-sr-s4-p1',
      type: 'paragraph',
      text: 'For example, a pharmacy inventory software company needs developers, cloud infrastructure, customer support, technology partners, and onboarding/maintenance processes—the software itself is only one part of the complete business system.',
    },

    // 05
    {
      id: 'm7-sr-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Learn from Real Companies',
    },
    {
      id: 'm7-sr-s5-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Apple:** Connects hardware, software, services and an integrated ecosystem.',
        '**Uber:** Coordinates passengers and drivers through a technology platform.',
        '**McKinsey:** Depends on professional expertise, research and consulting capabilities.',
        '**Amul:** Coordinates farmers, milk collection, processing and distribution through a cooperative structure.',
        '**Netflix:** Demonstrates business model innovation by changing how entertainment is delivered.',
      ],
    },

    // 06
    {
      id: 'm7-sr-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Understand Business Model Innovation',
    },
    {
      id: 'm7-sr-s6-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Moving from physical distribution to digital delivery.',
        'Connecting buyers and sellers through a platform.',
        'Automating manual business processes.',
        'Creating partnerships to access external capabilities.',
      ],
    },

    // 07
    {
      id: 'm7-sr-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Understand Revenue Models & Monetisation',
    },
    {
      id: 'm7-sr-s7-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Direct Sales:** Customers purchase products or services.',
        '**Subscription:** Customers pay periodically for continued access.',
        '**Commission:** Percentage or fee earned from transactions.',
        '**Advertising:** Income earned by providing advertising opportunities.',
        '**Licensing:** Customers pay to use intellectual property or technology.',
        '**Freemium:** Basic services are free, while advanced features are paid.',
        '**Usage-Based:** Customers pay according to how much they use a service.',
      ],
    },
    {
      id: 'm7-sr-s7-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: 'A business model explains the complete operating system. **A revenue model focuses specifically on how income is generated.**',
    },

    // 08
    {
      id: 'm7-sr-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Understand Monetisation Decisions',
    },
    {
      id: 'm7-sr-s8-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Who will pay, and what are they paying for?',
        'When and how frequently will they pay?',
        'Does the payment structure match the value received?',
        'Can the business sustain its operations through this structure?',
      ],
    },

    // 09
    {
      id: 'm7-sr-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Complete Founder Framework',
    },
    {
      id: 'm7-sr-s9-flow',
      type: 'flow',
      title: 'Understand → Design → Organise → Deliver → Monetise → Improve',
      steps: [
        { label: '1. Understand', detail: 'Identify customers and their needs.' },
        { label: '2. Design', detail: 'Decide what the business will offer.' },
        { label: '3. Organise', detail: 'Arrange resources, activities and partnerships.' },
        { label: '4. Deliver', detail: 'Provide the promised value to customers.' },
        { label: '5. Monetise', detail: 'Decide how the business will generate income.' },
        { label: '6. Improve', detail: 'Adapt the model as the business develops.' },
      ],
    },

    // Founder Reflection
    {
      id: 'm7-sr-ref-h',
      type: 'heading',
      level: 2,
      text: 'Founder Reflection',
    },
    {
      id: 'm7-sr-ref-l1',
      type: 'list',
      style: 'numbered',
      items: [
        'Can you explain how a business model works without simply describing its product?',
        'Which business model structure would suit your business idea, and why?',
        'What resources and partnerships would your business require?',
        'Which revenue model could match your offering?',
        'What would make your business model sustainable over time?',
      ],
    },

    // Final Takeaway
    {
      id: 'm7-sr-final-h',
      type: 'heading',
      level: 2,
      text: 'Final Takeaway',
    },
    {
      id: 'm7-sr-final-p1',
      type: 'paragraph',
      text: 'Founder, a strong business is not simply about having something valuable to sell—it is about building a complete system that creates value, delivers it to customers and generates enough financial value to continue operating.',
    },
    {
      id: 'm7-sr-final-n1',
      type: 'note',
      label: 'Module 07 Complete',
      variant: 'blue',
      text: '**Your idea gives you a starting point. Your business model gives that idea a structure. Your execution turns that structure into a real business.** Next up: Module 08 — designing and testing a complete business model. — Satyajit Das, EPEEX',
    },
  ],
};
