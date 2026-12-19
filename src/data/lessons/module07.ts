import type { Lesson } from '@/types';

export const MODULE_07_CONTENT: Partial<Lesson> = {
  title: 'Business Models',
  description:
    'Designing how a business creates, delivers and captures value: forms of value, the Business Model Canvas, 10 revenue/business models, Zero to One, unit economics (CAC, LTV, Contribution), scalability, and the B.U.S.I.N.E.S.S. framework.',
  readingTime: 30,
  contentBlocks: [
    {
      id: 'm7-obj',
      type: 'objectives',
      items: [
        'Explain how a business model creates, delivers and captures value as one commercial system.',
        'Explore different forms of value from The Personal MBA beyond selling standalone products.',
        'Map all nine connected building blocks of the Business Model Canvas.',
        'Compare major business models (transaction, subscription, freemium, marketplace, razor-and-blades, ads, licensing, franchise, D2C, platform/ecosystem).',
        'Calculate and interpret unit economics (CAC, LTV, Contribution Margin) and test risky model assumptions.',
        'Evaluate scalability and design a complete Business Model Blueprint using the EPEEX B.U.S.I.N.E.S.S. Framework.',
      ],
    },

    // Welcome Back, Founder!
    {
      id: 'm7-s0-h',
      type: 'heading',
      level: 2,
      text: 'Welcome Back, Founder!',
    },
    {
      id: 'm7-s0-p1',
      type: 'paragraph',
      text: "I hope you have completed the Founder Challenge from our previous module. In Module 6, we worked on understanding customers — their problems, behaviour, expectations and reasons for choosing one solution over another. Now, let's take the next step. Imagine two founders identify exactly the same customer problem and build almost identical products. One builds a profitable, growing company. The other struggles to generate enough revenue to survive. Why? Because having a good product and having a good business are two different things. The difference often lies in the **business model**.",
    },
    {
      id: 'm7-s0-p2',
      type: 'paragraph',
      text: "I'm Satyajit Das, and in this module, I want you to think beyond simply launching a product. I want you to understand how money, customers, value, delivery, partnerships and costs connect to create a sustainable business. We'll bring together practical ideas from books such as *The Personal MBA* by Josh Kaufman, *Zero to One* by Peter Thiel and Blake Masters, and *The Hard Thing About Hard Things* by Ben Horowitz, along with established business-design tools. Let's begin.",
    },

    // 1. What Exactly Is a Business Model?
    {
      id: 'm7-s1-h',
      type: 'heading',
      level: 2,
      text: '1. What Exactly Is a Business Model?',
    },
    {
      id: 'm7-s1-flow',
      type: 'flow',
      title: 'A Business Model Explains How a Company:',
      steps: [
        { label: '1. Creates Value', detail: 'What useful benefit does it provide?' },
        { label: '2. Delivers Value', detail: 'How does that benefit reach the customer?' },
        { label: '3. Captures Value', detail: 'How does the company earn enough money from it?' },
      ],
    },
    {
      id: 'm7-s1-p1',
      type: 'paragraph',
      text: "Consider a fitness centre vs. an online fitness platform: a physical gym creates value by improving fitness, delivers via trainers/equipment/facilities, and captures via monthly memberships and personal training; an online platform doesn't own a gym, instead connecting customers with independent trainers. Both serve people wanting better health, yet their operating structures, costs, experiences and revenue models are different.",
    },
    {
      id: 'm7-s1-note',
      type: 'note',
      variant: 'blue',
      label: 'DEFINITION',
      text: '**A business model is the logic behind how your business works and makes money.** A product describes what you offer. **A business model explains how the entire commercial system works around that offer.**',
    },

    // 2. The Three Layers of Every Business Model
    {
      id: 'm7-s2-h',
      type: 'heading',
      level: 2,
      text: '2. The Three Layers of Every Business Model',
    },
    {
      id: 'm7-s2-cards',
      type: 'cards',
      items: [
        {
          title: 'Layer 1 — Value Creation',
          description:
            'Give customers a reason to choose you: What problem are we solving? What benefit does the customer receive? Why does it matter? What makes it valuable? A product nobody needs does not become valuable just because the founder worked hard.',
        },
        {
          title: 'Layer 2 — Value Delivery',
          description:
            'Deliver reliably: Where will customers access it? How will it reach them? Who manufactures, maintains or supports it? What tech, people and partners are needed? Can we deliver consistently as demand grows?',
        },
        {
          title: 'Layer 3 — Value Capture',
          highlight: 'Economic Return',
          description:
            'Generate sufficient economic returns: Who pays? How much and how frequently? What does it cost to serve them? Does the business retain enough money after costs? A company can create huge value and still fail if it cannot capture enough economic value.',
        },
      ],
    },

    // 3. Learn from The Personal MBA: Understand the Forms of Value
    {
      id: 'm7-s3-h',
      type: 'heading',
      level: 2,
      text: '3. Learn from The Personal MBA: Understand the Forms of Value',
    },
    {
      id: 'm7-s3-p1',
      type: 'paragraph',
      text: "Josh Kaufman's *The Personal MBA* explains that businesses can create value in several different forms — products and services are not the only possibilities (others also include lending, insurance, options and investment capital):",
    },
    {
      id: 'm7-s3-table',
      type: 'table',
      headers: ['Form of value', 'How it works', 'Example'],
      rows: [
        ['Product', 'Create and sell a physical or digital item', 'A furniture manufacturer'],
        ['Service', 'Charge for work or expertise', 'A consulting firm'],
        ['Subscription', 'Charge repeatedly for ongoing access or benefits', 'Business software'],
        ['Resale', 'Buy and sell products at a margin', 'A retail shop'],
        ['Lease', 'Charge for temporary use of an asset', 'Equipment rental'],
        ['Agency', "Sell or arrange another party's offering for a fee", 'A marketing agency'],
        ['Shared resource', 'Allow multiple users to access a resource', 'A coworking space'],
        ['Audience aggregation', 'Build an audience and monetise access to it', 'An advertising-supported media business'],
        ['Licensing', 'Allow others to use intellectual property under agreed terms', 'Software or brand licensing'],
      ],
    },
    {
      id: 'm7-s3-p2',
      type: 'paragraph',
      text: 'One asset can support several business models — for example, a camera owner can sell the camera, rent it to photographers, offer photography services, create an online photography course, or build a platform connecting camera owners with people needing equipment.',
    },
    {
      id: 'm7-s3-note',
      type: 'note',
      variant: 'amber',
      label: 'FOUNDER INSIGHT',
      text: 'Don\'t limit your thinking to selling products. **Sometimes the opportunity is not in creating a completely new product. It is in discovering a better way to package, deliver or monetise existing value.**',
    },

    // 4. The Business Model Canvas: See the Entire Business on One Page
    {
      id: 'm7-s4-h',
      type: 'heading',
      level: 2,
      text: '4. The Business Model Canvas: See the Entire Business on One Page',
    },
    {
      id: 'm7-s4-p1',
      type: 'paragraph',
      text: 'Developed by Alexander Osterwalder and Yves Pigneur, the **Business Model Canvas** helps entrepreneurs understand the nine building blocks of a business and how they depend on each other:',
    },
    {
      id: 'm7-s4-cards',
      type: 'cards',
      items: [
        {
          title: 'A — Customer Segments',
          description:
            'Who you serve (students, small business owners, hospitals, enterprises, freelancers, retail customers). Avoid writing "everyone".',
        },
        {
          title: 'B — Value Propositions',
          description:
            'The specific value offered (e.g., traditional bookkeeping & tax support vs. automated invoices, reports and expense tracking).',
        },
        {
          title: 'C — Channels',
          description:
            'How customers discover, purchase and receive your offering (stores, websites, apps, distributors, retail partners, social media, direct sales, marketplaces).',
        },
        {
          title: 'D — Customer Relationships',
          description:
            'How you attract, support and retain customers (personal assistance, self-service, automated support, dedicated account managers, communities, memberships).',
        },
        {
          title: 'E — Revenue Streams',
          description:
            'Where money comes from (one-time purchases, monthly subscriptions, annual contracts, commissions, ads, licensing, service charges, membership fees).',
        },
        {
          title: 'F — Key Resources',
          description:
            'Essential assets needed: skilled employees, technology, IP, manufacturing facilities, brand reputation, data, distribution networks, financial capital.',
        },
        {
          title: 'G — Key Activities',
          description:
            'What the company must do well: product development, manufacturing, software maintenance, marketing, logistics, customer support, platform management.',
        },
        {
          title: 'H — Key Partnerships',
          description:
            'External organisations or individuals helping operate: suppliers, payment gateways, logistics, tech providers, distributors, manufacturing partners, alliances.',
        },
        {
          title: 'I — Cost Structure',
          description:
            'Major operating expenses: salaries, rent, tech infrastructure, manufacturing, marketing, logistics, customer support, payment processing.',
        },
      ],
    },
    {
      id: 'm7-s4-note',
      type: 'note',
      variant: 'blue',
      label: 'FOUNDER EXERCISE',
      text: 'These nine blocks are one connected system — changing your customer segment affects channels, relationships, resources, activities and costs. **Take any business you know and try to explain its nine building blocks on a single page.**',
    },

    // 5. Understand the Most Important Business Models
    {
      id: 'm7-s5-h',
      type: 'heading',
      level: 2,
      text: '5. Understand the Most Important Business Models',
    },
    {
      id: 'm7-s5-p1',
      type: 'paragraph',
      text: 'A business model is not the same as an industry. Two companies in the same industry can use completely different revenue and delivery systems:',
    },
    {
      id: 'm7-s5-cards',
      type: 'cards',
      items: [
        {
          title: '5.1 Transaction-Based Model',
          description:
            'Customer orders → Business delivers → Customer pays (clothing store, restaurant, furniture retailer, electronics shop). Simple for occasional purchases, but revenue is unpredictable and repeat purchases are not guaranteed.',
        },
        {
          title: '5.2 Subscription Model',
          description:
            'Regular monthly/annual payments (Salesforce, productivity software, streaming, online learning). Predictable revenue, but renewal requires ongoing value. Track MRR, ARR, Churn, LTV and CAC.',
        },
        {
          title: '5.3 Freemium Model',
          description:
            'Free basic version + paid upgrades. Challenge: Free users are not automatically future paying customers — know what drives upgrades and what each free user costs.',
        },
        {
          title: '5.4 Marketplace Model',
          description:
            'Connects two or more groups (buyers/sellers, students/tutors) for commissions or fees. Relies on Network Effects, but must solve trust, quality, payment, safety and two-sided liquidity.',
        },
        {
          title: '5.5 Razor-and-Blades Model',
          description:
            'Initial product brings customers into the ecosystem; repeat complementary purchases generate revenue (razors/blades, printers/ink, coffee machines/capsules). Overpricing replacements damages trust.',
        },
        {
          title: '5.6 Advertising-Based Model',
          description:
            'Build an audience with free content and earn from advertisers (display ads, sponsorships, video ads, brand partnerships). Must balance ad revenue against user experience.',
        },
        {
          title: '5.7 Licensing Model',
          description:
            'Allow others to use technology, brand, software, design or IP for fixed fees, usage-based fees, royalties or contractual payments without operating every market directly.',
        },
        {
          title: '5.8 Franchise Model',
          description:
            'Allow operators to run businesses using established brand, systems and operating methods for initial fees, royalties and supply deals. Depends on repeatable operations, training, quality control and local economics.',
        },
        {
          title: '5.9 Direct-to-Consumer (D2C) Model',
          description:
            'Sell directly via own website, app, brand stores or campaigns. Gives stronger customer relationships and control, but requires handling acquisition, fulfilment, returns and service.',
        },
        {
          title: '5.10 Platform and Ecosystem Model',
          description:
            'Connect users, developers, suppliers and partners through a shared system (e.g., Nintendo combining hardware, software, IP and entertainment experiences) rather than one isolated product.',
        },
      ],
    },
    {
      id: 'm7-s5-formula',
      type: 'formula',
      label: 'SUBSCRIPTION EXAMPLE (MRR)',
      lines: [
        {
          label: 'Monthly Subscription',
          expression: '100 customers × ₹1,000 / month = ₹1,00,000 MRR',
          tone: 'green',
        },
        {
          label: 'Important Reminder',
          expression: 'MRR is recurring revenue, not profit (still subtract delivery, staff, infra & marketing)',
          tone: 'blue',
        },
      ],
    },

    // 6. Business Model Design: Learn from Shopify
    {
      id: 'm7-s6-h',
      type: 'heading',
      level: 2,
      text: '6. Business Model Design: Learn from Shopify',
    },
    {
      id: 'm7-s6-ex',
      type: 'example',
      company: 'Shopify',
      title: 'Shopify — Combining Multiple Revenue Streams Around One Customer Relationship',
      text: 'Shopify provides commerce infrastructure combining two major revenue components: (1) Subscription Solutions (recurring plans and related services) and (2) Merchant Solutions (revenue tied to merchants\' business activity and supporting services).\n\nWhat should an entrepreneur learn? A business can combine multiple revenue streams around one core customer relationship (e.g., retail software offering monthly subscriptions, extra staff accounts, premium reporting, payment services and setup). Do not add every revenue stream from day one — first validate the primary value customers pay for, then expand carefully.',
    },

    // 7. Business Model Innovation: The Zero to One Perspective
    {
      id: 'm7-s7-h',
      type: 'heading',
      level: 2,
      text: '7. Business Model Innovation: The Zero to One Perspective',
    },
    {
      id: 'm7-s7-compare',
      type: 'compare',
      leftTitle: '1 to N (Replicating)',
      leftTone: 'rose',
      leftItems: [
        'Replicating or expanding something that already exists.',
        'Launching the 101st online clothing store with the same products, experience and revenue approach creates little advantage.',
      ],
      rightTitle: '0 to 1 (Creating New Value)',
      rightTone: 'green',
      rightItems: [
        'Creating something meaningfully new — e.g., helping independent clothing brands manage inventory, fulfil orders and sell across channels.',
        'Creates a different kind of value and commercial structure.',
      ],
    },
    {
      id: 'm7-s7-list',
      type: 'list',
      style: 'bullet',
      items: [
        'Can an existing service be delivered at a significantly lower cost?',
        'Can customers access something that was previously difficult to obtain?',
        'Can two disconnected industries be combined?',
        'Can a traditional business process be redesigned using technology?',
        'Can a business earn money in a way that better aligns with customer success?',
      ],
    },
    {
      id: 'm7-s7-note',
      type: 'note',
      variant: 'amber',
      label: 'IMPORTANT',
      text: 'The goal is not to invent complexity — it is to find a better way to create and capture value. **A new business model does not guarantee a successful business. It still needs customer demand, operational capability and sustainable economics.**',
    },

    // 8. The Hard Thing About Business Models: Reality Is Different from the Plan
    {
      id: 'm7-s8-h',
      type: 'heading',
      level: 2,
      text: '8. The Hard Thing About Business Models: Reality Is Different from the Plan',
    },
    {
      id: 'm7-s8-p1',
      type: 'paragraph',
      text: 'Ben Horowitz\'s *The Hard Thing About Hard Things* reminds founders that building a company involves difficult decisions and uncertainty that neat formulas cannot always solve.',
    },
    {
      id: 'm7-s8-compare',
      type: 'compare',
      leftTitle: 'Original Plan (Delivery Business)',
      leftTone: 'blue',
      leftItems: [
        'Customer pays ₹100',
        'Delivery cost ₹40 + other variable costs ₹20',
        'Retain ₹40 before fixed expenses — looks attractive.',
      ],
      rightTitle: 'Real-World Friction',
      rightTone: 'rose',
      rightItems: [
        'Customers cancel orders; delivery partners unavailable at peak hours.',
        'Support costs higher than expected; discounts reduce net collection; some locations expensive to serve.',
        'Original model may no longer work.',
      ],
    },
    {
      id: 'm7-s8-list',
      type: 'list',
      style: 'numbered',
      items: [
        'Are customers genuinely willing to pay?',
        'Can we deliver the promised value consistently?',
        'Are our costs increasing faster than revenue?',
        'Can we acquire customers without spending too much?',
        'Can this business survive if growth is slower than expected?',
      ],
    },
    {
      id: 'm7-s8-note',
      type: 'note',
      variant: 'amber',
      label: 'REMEMBER',
      text: '**Your first business model is a hypothesis, not a permanent truth.** A founder must be willing to change the model when evidence shows the original assumptions are wrong.',
    },

    // 9. Unit Economics: Understand Whether Each Customer Makes Financial Sense
    {
      id: 'm7-s9-h',
      type: 'heading',
      level: 2,
      text: '9. Unit Economics: Understand Whether Each Customer Makes Financial Sense',
    },
    {
      id: 'm7-s9-p1',
      type: 'paragraph',
      text: '**Unit economics** means understanding the revenue and costs associated with one defined unit of business activity (one customer, order, product, subscription, delivery or transaction).',
    },
    {
      id: 'm7-s9-formula',
      type: 'formula',
      label: 'ONLINE STATIONERY STORE — UNIT ECONOMICS & METRICS',
      lines: [
        {
          label: 'Order Revenue & Variable Costs',
          expression: '₹500 Payment − (₹250 Stock + ₹20 Pack + ₹50 Delivery + ₹10 Payment Fee) = ₹170 Contribution',
          tone: 'blue',
        },
        {
          label: 'After Acquisition Cost',
          expression: '₹170 Contribution − ₹120 CAC = ₹50 (before fixed costs & taxes)',
          tone: 'green',
        },
        {
          label: '1. CAC',
          expression: 'CAC = Total acquisition and marketing costs ÷ New customers acquired',
          tone: 'white',
        },
        {
          label: '2. LTV',
          expression: 'LTV = Average revenue per customer × Average customer lifespan (prefer gross margin/contribution)',
          tone: 'white',
        },
        {
          label: '3. Contribution Margin',
          expression: 'Contribution = Revenue − Variable costs',
          tone: 'green',
        },
      ],
    },
    {
      id: 'm7-s9-note',
      type: 'note',
      variant: 'amber',
      label: 'ONE IMPORTANT WARNING',
      text: 'A business can show rapid revenue growth while losing money on every transaction. **Growth does not automatically fix bad unit economics.** If every additional customer creates a larger loss, scaling can make the problem worse.',
    },

    // 10. The Four Questions Behind a Scalable Business Model
    {
      id: 'm7-s10-h',
      type: 'heading',
      level: 2,
      text: '10. The Four Questions Behind a Scalable Business Model',
    },
    {
      id: 'm7-s10-cards',
      type: 'cards',
      items: [
        {
          title: 'A. Repeatability',
          description:
            'Can you deliver the same value consistently? If every customer requires a completely different process, expansion becomes difficult.',
        },
        {
          title: 'B. Profitability',
          description:
            'Does the business retain enough economic value after serving customers? Revenue growth without financial discipline creates serious problems.',
        },
        {
          title: 'C. Capacity',
          description:
            'Can your team, technology, suppliers and operations handle higher demand?',
        },
        {
          title: 'D. Customer Retention',
          highlight: 'Compounding',
          description:
            'Do customers continue using or purchasing your offering? Strong retention means you do not have to replace every customer you acquire.',
        },
      ],
    },
    {
      id: 'm7-s10-note',
      type: 'note',
      variant: 'blue',
      label: 'THE FOUNDER TEST',
      text: '**"Can I serve ten times more customers without my costs, complexity and operational problems increasing at the same rate?"** There is no universal answer — it depends on the business model.',
    },

    // 11. How to Choose the Right Business Model
    {
      id: 'm7-s11-h',
      type: 'heading',
      level: 2,
      text: '11. How to Choose the Right Business Model',
    },
    {
      id: 'm7-s11-table',
      type: 'table',
      headers: ['Question', 'What it helps you decide'],
      rows: [
        ['How frequently does the customer need the solution?', 'One-time or recurring model'],
        ['Who receives the value?', 'Customer and user structure'],
        ['Who is willing to pay?', 'Payer and revenue design'],
        ['What must be delivered?', 'Operational model'],
        ['What costs increase with every sale?', 'Unit economics'],
        ['What makes customers return?', 'Retention strategy'],
        ['What can be standardised?', 'Scalability'],
      ],
    },
    {
      id: 'm7-s11-cards',
      type: 'cards',
      items: [
        {
          title: 'Model A — Project-Based (Digital Agency)',
          description:
            'Build a website, charge a one-time project fee, deliver, and generate revenue from the next project.',
        },
        {
          title: 'Model B — Retainer-Based',
          description:
            'Build and maintain websites, charge a monthly service fee, and provide agreed maintenance, updates and support.',
        },
        {
          title: 'Model C — Productised Service',
          description:
            'Offer predefined website packages, standardise features/steps/pricing, reduce customisation and improve delivery efficiency.',
        },
        {
          title: 'Model D — SaaS',
          highlight: 'Scalable Platform',
          description:
            'Build a software product allowing multiple businesses to use the same platform and charge recurring subscription fees.',
        },
      ],
    },
    {
      id: 'm7-s11-p1',
      type: 'paragraph',
      text: 'The founder may have the same technical skills, yet each model creates a different business — affecting pricing, customer relationships, staffing, technology, cash flow and long-term growth.',
    },

    // 12. Test Your Business Model Before Investing Heavily
    {
      id: 'm7-s12-h',
      type: 'heading',
      level: 2,
      text: '12. Test Your Business Model Before Investing Heavily',
    },
    {
      id: 'm7-s12-p1',
      type: 'paragraph',
      text: 'Assumptions like "Customers will pay ₹999/mo", "CAC is ₹300", or "Delivery cost stays below ₹200" are not facts until you have evidence. Use this testing process:',
    },
    {
      id: 'm7-s12-flow',
      type: 'flow',
      title: '5-Step Business Model Testing Process',
      steps: [
        {
          label: 'Step 1 — Write Assumptions',
          detail: 'List the most important beliefs behind your business model',
        },
        {
          label: 'Step 2 — Riskiest Assumption',
          detail: 'Identify which wrong assumption could damage the whole business',
        },
        {
          label: 'Step 3 — Small Experiment',
          detail: 'Paid pilot, landing page enquiries, pre-sell, small trial, pricing test',
        },
        {
          label: 'Step 4 — Measure Behaviour',
          detail: 'Look for payments, repeat usage, renewals & referrals (not compliments)',
        },
        {
          label: 'Step 5 — Improve Model',
          detail: 'Adjust pricing, segment, delivery or revenue structure from evidence',
        },
      ],
    },

    // 13. An EPEEX Original Framework: The B.U.S.I.N.E.S.S. Model
    {
      id: 'm7-s13-h',
      type: 'heading',
      level: 2,
      text: '13. An EPEEX Original Framework: The B.U.S.I.N.E.S.S. Model',
    },
    {
      id: 'm7-s13-p1',
      type: 'paragraph',
      text: 'This is an original EPEEX learning framework, not an established academic model. Use these eight checkpoints before investing significant resources:',
    },
    {
      id: 'm7-s13-cards',
      type: 'cards',
      items: [
        { title: 'B — Buyer', description: 'Who actually pays for the offering?' },
        {
          title: 'U — Unique Value',
          description: 'What valuable outcome makes the customer choose you?',
        },
        {
          title: 'S — Structure',
          description: 'How will the business operate and deliver its promise?',
        },
        {
          title: 'I — Income',
          description: 'What are the revenue streams and payment methods?',
        },
        {
          title: 'N — Numbers',
          description: 'Do the unit economics and financial assumptions make sense?',
        },
        {
          title: 'E — Engagement',
          description: 'Why will customers return, renew or recommend the business?',
        },
        {
          title: 'S — Scalability',
          description: 'Can the model grow without creating unsustainable complexity?',
        },
        {
          title: 'S — Sustainability',
          highlight: 'Long-Term Viability',
          description: 'Can the business remain financially and operationally viable over time?',
        },
      ],
    },

    // 14. Founder Challenge — Design a Business Model from Scratch
    {
      id: 'm7-s14-h',
      type: 'heading',
      level: 2,
      text: '14. Founder Challenge — Design a Business Model from Scratch',
    },
    {
      id: 'm7-s14-task',
      type: 'callout',
      variant: 'application',
      title: 'Business Model Blueprint (Parts A–E)',
      text: '• Part A — Define the Business: Business name, product/service, target customer segment, specific value created, and who actually pays.\n• Part B — Select Your Business Model: Choose primary model (Transaction, Subscription, Freemium, Marketplace, Advertising, Licensing, Franchise, D2C, Service/Agency, or Hybrid) and explain why others are less suitable.\n• Part C — Complete the Business Model Canvas: Answer all 9 sections (Customer Segments, Value Propositions, Channels, Customer Relationships, Revenue Streams, Key Resources, Key Activities, Key Partnerships, Cost Structure).\n• Part D — Build a Basic Financial Model: Using realistic sample assumptions (e.g., Price ₹1,000, Variable Cost ₹400, Fixed Costs ₹20,000/mo, Monthly Sales 100), calculate (1) Monthly revenue, (2) Total variable costs, (3) Contribution, (4) Estimated operating profit before unlisted expenses.\n• Part E — Test the Model: Identify 3 assumptions that could be wrong, 1 experiment per assumption, the biggest financial/operational risk, and 1 change if customers do not respond as expected.',
    },
    {
      id: 'm7-s14-q',
      type: 'note',
      variant: 'blue',
      label: 'FINAL FOUNDER QUESTION',
      text: '**If your business receives 1,000 customers tomorrow, will your current business model be able to serve them profitably and reliably? Why or why not?** You are expected to think like someone who understands how a business actually works.',
    },

    // 15. Founder's Final Thought
    {
      id: 'm7-s15-h',
      type: 'heading',
      level: 2,
      text: "15. Founder's Final Thought",
    },
    {
      id: 'm7-s15-note',
      type: 'note',
      variant: 'blue',
      label: 'BUSINESS MODEL TRUTH',
      text: "You don't build a company simply by selling something. **You build a company by creating a system in which customers repeatedly receive value, the business delivers that value reliably, and the economics allow the organisation to continue and grow.** Don't fall in love with your first business model. Fall in love with understanding the customer and building a model that genuinely works. In the next module, we'll take the business model you have designed and learn how to structure it into a practical, resource-conscious business. I'll see you in the next module, Founder!",
    },
  ],
  summary: [
    'A business model explains how a company creates, delivers and captures value.',
    'A great product does not automatically create a sustainable business.',
    'Businesses can generate value through products, services, subscriptions, access, licensing, resale and many other forms.',
    'The Business Model Canvas helps founders understand nine connected parts of a business.',
    'Different revenue models have different advantages, risks and operating requirements.',
    'Business model innovation can create new ways to serve customers and generate revenue.',
    'Unit economics helps you understand whether serving each customer or completing each transaction makes financial sense.',
    'Revenue is not profit, and growth does not automatically mean sustainability.',
    'Your first business model is a hypothesis that must be tested against real customer behaviour.',
    'A strong business model must be desirable to customers, operationally feasible and economically viable.',
  ],
  references: [],
};
