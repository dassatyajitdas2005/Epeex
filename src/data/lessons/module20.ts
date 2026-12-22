import { Lesson } from '../../types';

export const MODULE_20_CONTENT: Partial<Lesson> = {
  title:
    'Digital Transformation: Transform the Business. Empower Technology. Create the Future.',
  contentBlocks: [
    {
      id: 'b20-0',
      type: 'objectives',
      items: [
        'Distinguish Digitisation, Digitalisation, and Digital Transformation with a problem-first strategy.',
        'Understand core business technologies: Cloud, SaaS, ERP, CRM, APIs, IoT, and AI/Machine Learning.',
        'Turn data into decisions (Data → Information → Insight → Decision → Action → Measurement) and eliminate data silos.',
        'Apply The Lean Startup (Build–Measure–Learn, MVP, Innovation Accounting) and Business Process Reengineering (BPR).',
        'Design omnichannel customer experiences, digital revenue models, and evaluate investments using TCO and ROI.',
        'Embed cybersecurity, DPDP privacy, AI governance, and Kotter-style change management into transformation.',
        'Apply the 5-stage Digital Maturity model, EPEEX D.I.G.I.T.A.L. framework, and a 90-day roadmap.',
      ],
    },
    {
      id: 'b20-1',
      type: 'heading',
      level: 2,
      text: 'Hello Founder!',
    },
    {
      id: 'b20-2',
      type: 'paragraph',
      text: "Welcome back to EPEEX. I'm Satyajit Das, and today we're entering an area that is changing almost every industry: Digital Transformation.",
    },
    {
      id: 'b20-3',
      type: 'compare',
      leftTitle: 'Business A (20 Years, Manual)',
      leftTone: 'rose',
      leftItems: [
        'Experienced employees, established customers and a successful traditional business model.',
        'Most work is managed through phone calls, spreadsheets, paper records and manual processes.',
      ],
      rightTitle: 'Business B (3 Years, Digital)',
      rightTone: 'green',
      rightItems: [
        'Uses digital systems to understand customers, manage operations, process orders, communicate with suppliers and make decisions.',
        'Has an advantage if technology helps it operate faster, understand customers better and make more informed decisions.',
      ],
    },
    {
      id: 'b20-4',
      type: 'paragraph',
      text: 'Technology alone does not make a business successful. A business should not adopt technology simply because competitors are using it — it should adopt technology because it solves a meaningful business problem or creates a new opportunity. In this module, you will learn how to think about technology as a business leader rather than simply as a technology user.',
    },

    {
      id: 'b20-5',
      type: 'heading',
      level: 2,
      text: 'PART 1 — UNDERSTANDING DIGITAL TRANSFORMATION',
    },
    {
      id: 'b20-6',
      type: 'heading',
      level: 2,
      text: '1. What Is Digital Transformation?',
    },
    {
      id: 'b20-7',
      type: 'paragraph',
      text: 'Digital transformation is the process of fundamentally improving how an organisation operates, creates value, serves customers and competes by integrating digital technologies into its business — automating manual processes, moving to the cloud, using data for decisions, developing digital products/services, connecting departments, applying AI, creating digital revenue models, and redesigning processes.',
    },
    {
      id: 'b20-8',
      type: 'note',
      label: 'FOUNDER PRINCIPLE',
      text: '**Technology is the instrument. Business transformation is the objective.** (When a clothing retailer connects online and physical stores, personalises recommendations, and uses customer behaviour for inventory and marketing, it is no longer simply using software — it is changing how it creates and delivers value.)',
    },

    {
      id: 'b20-9',
      type: 'heading',
      level: 2,
      text: '2. Digitisation vs Digitalisation vs Digital Transformation',
    },
    {
      id: 'b20-10',
      type: 'table',
      headers: ['Concept', 'Meaning', 'Example'],
      rows: [
        [
          'Digitisation',
          'Converting analogue information into digital form',
          'Scanning paper invoices into PDFs',
        ],
        [
          'Digitalisation',
          'Using digital technology to improve an existing process',
          'Using accounting software to manage invoices',
        ],
        [
          'Digital transformation',
          'Redesigning business operations and value creation through digital capabilities',
          'Creating an integrated digital commerce and fulfilment model',
        ],
      ],
    },
    {
      id: 'b20-11',
      type: 'cards',
      items: [
        {
          title: 'Stage 1 — Digitisation (Pharmacy)',
          description:
            'The pharmacy scans its paper purchase invoices and stores them digitally (changes format of information).',
        },
        {
          title: 'Stage 2 — Digitalisation (Pharmacy)',
          description:
            'It introduces inventory software to track purchases, sales and stock levels (improves an existing process).',
        },
        {
          title: 'Stage 3 — Digital Transformation (Pharmacy)',
          description:
            'It connects inventory, purchasing, customer ordering, delivery, billing and management reporting into a coordinated digital operating model.',
        },
      ],
    },

    {
      id: 'b20-12',
      type: 'heading',
      level: 2,
      text: '3. Why Digital Transformation Matters',
    },
    {
      id: 'b20-13',
      type: 'chips',
      label: 'Digital transformation can help organisations:',
      items: [
        'Improve efficiency',
        'Improve customer experience',
        'Improve decision-making',
        'Create new revenue',
        'Increase scalability',
        'Improve resilience',
        'Increase innovation',
      ],
    },
    {
      id: 'b20-14',
      type: 'paragraph',
      text: 'However, transformation also involves costs, risks and organisational challenges. A company can spend millions on technology and still fail to improve its business performance — because **buying technology is not the same as changing the business**.',
    },

    {
      id: 'b20-15',
      type: 'heading',
      level: 2,
      text: 'PART 2 — DIGITAL BUSINESS STRATEGY',
    },
    {
      id: 'b20-16',
      type: 'heading',
      level: 2,
      text: '4. Start With Business Problems, Not Technology',
    },
    {
      id: 'b20-17',
      type: 'flow',
      title: 'The Problem-First Approach',
      steps: [
        { label: '1. Identify the business problem' },
        { label: '2. Understand the existing process' },
        { label: '3. Find the root cause' },
        { label: '4. Define the desired business outcome' },
        { label: '5. Identify suitable digital solutions' },
        { label: '6. Test the solution' },
        { label: '7. Measure the result' },
        { label: '8. Scale if evidence supports it' },
      ],
    },
    {
      id: 'b20-18',
      type: 'note',
      label: 'STRATEGY RULE',
      text: 'Without a defined business objective, technology becomes an expense rather than an investment. **The right technology is the technology that solves the right problem.**',
    },

    {
      id: 'b20-19',
      type: 'heading',
      level: 2,
      text: '5. The Digital Transformation Strategy Framework',
    },
    {
      id: 'b20-20',
      type: 'table',
      headers: ['Dimension', 'Key question'],
      rows: [
        ['Business vision', 'What business outcome are we pursuing?'],
        ['Customer experience', 'How will customers benefit?'],
        ['Operations', 'Which processes need improvement?'],
        ['Technology', 'What digital capabilities are required?'],
        ['People and culture', 'Who will adopt and manage the change?'],
      ],
    },

    {
      id: 'b20-21',
      type: 'heading',
      level: 2,
      text: 'PART 3 — THE DIGITAL BUSINESS TOOLKIT',
    },
    {
      id: 'b20-22',
      type: 'heading',
      level: 2,
      text: '6. Understanding the Technologies Behind Modern Businesses',
    },
    {
      id: 'b20-23',
      type: 'cards',
      items: [
        {
          title: 'A. Cloud Computing',
          description:
            'Access servers, storage, databases and software over a network (AWS, Azure, Google Cloud). Benefits: flexible capacity, reduced physical infrastructure, distributed teams. Risks: unexpected usage costs, provider lock-in, misconfiguration, security/availability.',
        },
        {
          title: 'B. Software as a Service (SaaS)',
          description:
            'Access software via subscription/usage (Salesforce, Microsoft 365, Shopify, Slack, Zoho). Reduces infrastructure burden, though subscription costs, data access, integration and vendor dependency must be considered.',
        },
        {
          title: 'C. Enterprise Resource Planning (ERP)',
          description:
            'Integrates Finance, Inventory, Procurement, Sales, HR, Manufacturing and Supply Chain (SAP, Oracle NetSuite, Odoo). Benefit: better coordination across the organisation, not merely fewer spreadsheets.',
        },
        {
          title: 'D. Customer Relationship Management (CRM)',
          description:
            'Tracks customer info, sales opportunities, communication history, follow-ups, pipeline and support (Salesforce, HubSpot CRM, Zoho CRM, Dynamics 365).',
        },
        {
          title: 'E. Application Programming Interfaces (APIs)',
          description:
            'Defined ways for software applications to communicate (payment gateway, inventory, delivery, email). Connect existing tools instead of building from scratch — requires authentication, validation, error handling and security.',
        },
        {
          title: 'F. Internet of Things (IoT)',
          description:
            'Connected physical devices collecting/exchanging info (smart meters, industrial sensors, vehicle trackers, cold-storage temperature sensors) for better monitoring and control.',
        },
        {
          title: 'G. Artificial Intelligence & Machine Learning',
          description:
            'Support assistance, demand forecasting, fraud detection, document processing, recommendations, quality inspection, and Generative AI (ChatGPT, Google Gemini, Microsoft Copilot). Can produce errors, expose data or introduce bias — human oversight remains essential.',
        },
      ],
    },

    {
      id: 'b20-24',
      type: 'heading',
      level: 2,
      text: 'PART 4 — DATA AS A BUSINESS ASSET',
    },
    {
      id: 'b20-25',
      type: 'heading',
      level: 2,
      text: '7. Data: The Foundation of Digital Business',
    },
    {
      id: 'b20-26',
      type: 'flow',
      title: 'The Data-to-Decision Process',
      steps: [
        { label: 'Data', detail: '35% of customers abandon shopping carts.' },
        {
          label: 'Information',
          detail: 'Many add products but do not complete checkout.',
        },
        {
          label: 'Insight',
          detail: 'Payment process may be creating friction.',
        },
        {
          label: 'Decision',
          detail: 'Investigate checkout usability and payment failures.',
        },
        {
          label: 'Action',
          detail: 'Test a simplified checkout experience.',
        },
        {
          label: 'Measurement',
          detail: 'Compare checkout completion before and after.',
        },
      ],
    },
    {
      id: 'b20-27',
      type: 'heading',
      level: 2,
      text: '8. Data Architecture and Data Quality',
    },
    {
      id: 'b20-28',
      type: 'chips',
      label: 'Six Data Management Pillars:',
      items: [
        'Data accuracy',
        'Data completeness',
        'Data consistency',
        'Data timeliness',
        'Data accessibility',
        'Data governance',
      ],
    },
    {
      id: 'b20-29',
      type: 'paragraph',
      text: 'A **data silo** exists when information remains isolated in a department or system and is difficult to share appropriately (e.g., sales knows a customer complained, but account managers cannot see support history). Integrated systems and well-designed data processes reduce these problems.',
    },

    {
      id: 'b20-30',
      type: 'heading',
      level: 2,
      text: 'PART 5 — THE LEAN STARTUP AND DIGITAL INNOVATION',
    },
    {
      id: 'b20-31',
      type: 'heading',
      level: 2,
      text: '9. Applying The Lean Startup to Digital Transformation',
    },
    {
      id: 'b20-32',
      type: 'flow',
      title: 'Build–Measure–Learn Feedback Loop',
      steps: [
        {
          label: 'Build',
          detail:
            'Create a small version (MVP) of a proposed digital solution to test a specific assumption.',
        },
        {
          label: 'Measure',
          detail:
            'Collect meaningful information about how customers or employees use it.',
        },
        {
          label: 'Learn',
          detail:
            'Understand what the evidence tells you, then Persevere or Pivot.',
        },
      ],
    },
    {
      id: 'b20-33',
      type: 'compare',
      leftTitle: 'Vanity Metrics (Avoid Relying On)',
      leftTone: 'rose',
      leftItems: [
        'Total downloads',
        'Total website visitors',
        'Number of social media followers',
      ],
      rightTitle: 'Innovation Accounting (Actionable)',
      rightTone: 'green',
      rightItems: [
        '% of users completing onboarding & 7-day return rate',
        'Customers completing a transaction & willingness to pay',
        'Customer acquisition cost, retention and repeat usage',
      ],
    },

    {
      id: 'b20-34',
      type: 'heading',
      level: 2,
      text: 'PART 6 — REDESIGNING BUSINESS PROCESSES',
    },
    {
      id: 'b20-35',
      type: 'heading',
      level: 2,
      text: '11. Process Automation & 12. Business Process Reengineering (BPR)',
    },
    {
      id: 'b20-36',
      type: 'paragraph',
      text: 'Automation uses technology to perform tasks with less manual intervention (invoices, confirmations, inventory updates, reminders, ticket routing, routine reports). **Important warning:** Automating a bad process can make a bad process happen faster — understand, remove unnecessary steps, standardise, identify exceptions, automate, and monitor. **BPR** (Hammer & Champy) goes further by fundamentally rethinking and redesigning end-to-end processes rather than merely converting paper forms into digital documents.',
    },
    {
      id: 'b20-37',
      type: 'note',
      label: 'PROCESS INSIGHT',
      text: '**Founder insight:** Sometimes the best transformation is not automating the old process. **It is questioning why the old process exists in the first place.**',
    },

    {
      id: 'b20-38',
      type: 'heading',
      level: 2,
      text: 'PART 7 & 8 — CUSTOMER EXPERIENCE & DIGITAL BUSINESS MODELS',
    },
    {
      id: 'b20-39',
      type: 'paragraph',
      text: 'Digital transformation connects the entire customer journey into an **omnichannel experience** (online discovery, physical store, mobile stock check, website purchase, message updates) and transparent, privacy-respecting **personalisation**.',
    },
    {
      id: 'b20-40',
      type: 'table',
      headers: ['Business model', 'How it works', 'Example'],
      rows: [
        [
          'SaaS subscription',
          'Customers pay recurring fees for software',
          'Zoho',
        ],
        ['Marketplace', 'Connects buyers and sellers', 'Airbnb'],
        [
          'Freemium',
          'Basic service is free; advanced features are paid',
          'Spotify',
        ],
        [
          'On-demand platform',
          'Connects users with services when needed',
          'Urban Company',
        ],
        [
          'Digital content',
          'Monetises digital media or learning',
          'Online education platforms',
        ],
        [
          'Transaction fee',
          'Charges for facilitating transactions',
          'Payment platforms',
        ],
      ],
    },
    {
      id: 'b20-41',
      type: 'paragraph',
      text: 'From Product to Service: Industrial equipment companies can add equipment monitoring, predictive maintenance, usage reports, remote diagnostics, and performance subscriptions. Platform models must solve the early challenge of attracting participants on each side while creating genuine value, trust and reliable interactions.',
    },

    {
      id: 'b20-42',
      type: 'heading',
      level: 2,
      text: 'PART 9 — DIGITAL OPERATING MODELS & MATURITY',
    },
    {
      id: 'b20-43',
      type: 'table',
      headers: ['Traditional approach', 'Digitally enabled approach'],
      rows: [
        ['Department-specific records', 'Shared, governed information'],
        ['Manual approvals', 'Suitable automated workflows'],
        ['Delayed reports', 'More timely performance visibility'],
        ['Separate customer channels', 'Connected customer experience'],
        ['Large, infrequent projects', 'Smaller, iterative improvements'],
        [
          'Decisions based mainly on hierarchy',
          'Evidence-informed decisions with clear accountability',
        ],
      ],
    },
    {
      id: 'b20-44',
      type: 'table',
      headers: ['Maturity Stage (EPEEX 5-Stage Model)', 'Description'],
      rows: [
        ['1. Traditional', 'Mostly manual and disconnected processes'],
        ['2. Digitised', 'Basic digital tools and records'],
        ['3. Integrated', 'Connected systems and coordinated workflows'],
        ['4. Data-driven', 'Regular use of information for decisions'],
        [
          '5. Transformative',
          'Digital capabilities shape products, operations and business models',
        ],
      ],
    },

    {
      id: 'b20-45',
      type: 'heading',
      level: 2,
      text: 'PART 10 — TECHNOLOGY INVESTMENT AND BUSINESS VALUE',
    },
    {
      id: 'b20-46',
      type: 'paragraph',
      text: '**Total Cost of Ownership (TCO)** covers initial setup, subscription/licence, implementation, integration, training, maintenance, security, upgrades, and exit/migration costs. A tool with a low subscription price can have a high TCO if implementation and maintenance are expensive.',
    },
    {
      id: 'b20-47',
      type: 'formula',
      label: 'RETURN ON INVESTMENT (ROI)',
      lines: [
        {
          label: 'Formula',
          expression: 'ROI = (Net Benefit ÷ Investment Cost) × 100',
          tone: 'blue',
        },
        {
          label: 'Example (₹3L benefit − ₹2L cost = ₹1L net)',
          expression: 'ROI = (₹1,00,000 ÷ ₹2,00,000) × 100 = 50%',
          tone: 'green',
        },
      ],
    },

    {
      id: 'b20-48',
      type: 'heading',
      level: 2,
      text: 'PART 11 & 12 — CYBERSECURITY, PRIVACY & AI CAPABILITIES',
    },
    {
      id: 'b20-49',
      type: 'chips',
      label: 'Essential Cybersecurity Practices:',
      items: [
        'Access control',
        'Multi-factor authentication (MFA)',
        'Tested backups',
        'Software updates',
        'Employee awareness',
        'Vendor management',
        'Incident response plan',
      ],
    },
    {
      id: 'b20-50',
      type: 'paragraph',
      text: "Under India's Digital Personal Data Protection Act, 2023, assess implementation against commencement notifications and rules — never assume using a cloud provider automatically makes your business compliant. **AI Adoption:** Before implementing AI in Marketing, Sales, Operations, Finance, HR or Customer Service, ask if the task is repetitive/information-intensive, if reliable data exists, the cost of errors, whether human judgement is needed, if outputs can be reviewed, what personal data is involved, and how improvement will be measured. **Founder lesson:** Do not ask only, \"Can AI do this?\" Ask, \"Should AI do this, and what controls are needed?\"",
    },

    {
      id: 'b20-51',
      type: 'heading',
      level: 2,
      text: 'PART 13 — MANAGING DIGITAL TRANSFORMATION & CHANGE',
    },
    {
      id: 'b20-52',
      type: 'paragraph',
      text: 'Why digital transformations fail: no clear business objective, poor leadership commitment, employee resistance, poor data quality, weak integration, excessive complexity, weak training, no performance measurement, ignoring cybersecurity, and no long-term ownership. Transformation is an organisational change programme, not an IT installation.',
    },
    {
      id: 'b20-53',
      type: 'flow',
      title: 'Seven-Step Technology Adoption Process (Kotter Change Principles)',
      steps: [
        { label: 'Step 1 — Explain the reason' },
        { label: 'Step 2 — Involve users' },
        { label: 'Step 3 — Train people' },
        { label: 'Step 4 — Start with a pilot' },
        { label: 'Step 5 — Collect feedback' },
        { label: 'Step 6 — Expand adoption' },
        { label: 'Step 7 — Measure usage and results' },
      ],
    },

    {
      id: 'b20-54',
      type: 'heading',
      level: 2,
      text: 'PART 14 — BUSINESS CASE STUDIES',
    },
    {
      id: 'b20-55',
      type: 'example',
      company: 'Netflix',
      title: 'Case 1 — Netflix: Transforming the Customer Experience',
      text: 'Moved from DVD rental to internet streaming and a large-scale content platform. Founder takeaway: Do not become so attached to your original delivery method that you miss a better way to serve customers.',
    },
    {
      id: 'b20-56',
      type: 'example',
      company: "Domino's",
      title: "Case 2 — Domino's: Technology and Customer Convenience",
      text: 'Invested in digital ordering, customer interfaces and delivery technology. Founder takeaway: Look for opportunities to remove friction from the customer journey.',
    },
    {
      id: 'b20-57',
      type: 'example',
      company: 'Asian Paints',
      title: 'Case 3 — Asian Paints: Digital Capabilities in a Traditional Industry',
      text: 'Invested in digital capabilities across manufacturing and customer-facing activities. Founder takeaway: Your industry does not need to be digital for digital transformation to matter.',
    },
    {
      id: 'b20-58',
      type: 'example',
      company: 'UPI',
      title: 'Case 4 — UPI: Transforming Payment Infrastructure in India',
      text: 'Unified Payments Interface (NPCI) enables interoperable bank-account-based payments across applications and institutions. Founder takeaway: Digital infrastructure can create opportunities for entire ecosystems, not just individual companies.',
    },
    {
      id: 'b20-59',
      type: 'example',
      company: 'Indian Distributor',
      title: 'Case 5 — A Small Indian Distributor',
      text: 'Supplying 200 retail shops: replaces call/message orders and manual spreadsheets with a digital order-management system, shared inventory, CRM, automated payment reminders, and a dashboard — evaluated by order time, accuracy, stock availability, collection time and satisfaction.',
    },

    {
      id: 'b20-60',
      type: 'heading',
      level: 2,
      text: 'PART 15 — LEADING DIGITAL TRANSFORMATION BOOKS',
    },
    {
      id: 'b20-61',
      type: 'table',
      headers: ['Book', 'Author(s)', 'Core learning'],
      rows: [
        ['The Lean Startup', 'Eric Ries', 'Build, measure and learn'],
        [
          'Leading Digital',
          'Westerman, Bonnet & McAfee',
          'Digital capabilities and leadership must develop together',
        ],
        [
          'Competing in the Age of AI',
          'Marco Iansiti & Karim R. Lakhani',
          'AI can change the operating model of organisations',
        ],
        [
          'The Digital Transformation Playbook',
          'David L. Rogers',
          'Rethinking strategy across customers, competition, data, innovation & value',
        ],
        [
          'Platform Revolution',
          'Parker, Van Alstyne & Choudary',
          'Platforms create value by enabling interactions',
        ],
        [
          'Business Model Generation',
          'Osterwalder & Pigneur',
          'How an organisation creates, delivers and captures value',
        ],
        [
          "The Innovator's Dilemma",
          'Clayton M. Christensen',
          'Why established businesses struggle with disruptive innovation',
        ],
        [
          'Reengineering the Corporation',
          'Michael Hammer & James Champy',
          'Rethink and redesign core business processes',
        ],
        [
          'Measure What Matters',
          'John Doerr',
          'Connect OKRs with measurable outcomes',
        ],
        [
          'The Second Machine Age',
          'Brynjolfsson & McAfee',
          'Digital technologies reshape productivity, work and economics',
        ],
      ],
    },

    {
      id: 'b20-62',
      type: 'heading',
      level: 2,
      text: 'PART 16 & 17 — THE EPEEX D.I.G.I.T.A.L. FRAMEWORK & 90-DAY ROADMAP',
    },
    {
      id: 'b20-63',
      type: 'cards',
      items: [
        {
          title: 'D — Define the Business Problem',
          description:
            'Identify the real business challenge before selecting a tool.',
        },
        {
          title: 'I — Identify the Opportunity',
          description:
            'Understand where technology can improve customer experience, operations or revenue.',
        },
        {
          title: 'G — Gather and Govern Data',
          description:
            'Establish reliable data, access controls and responsible information practices.',
        },
        {
          title: 'I — Integrate Systems',
          description:
            'Connect the tools and processes required for the business outcome.',
        },
        {
          title: 'T — Test Through Experiments',
          description:
            'Use pilots and Lean Startup principles to validate assumptions.',
        },
        {
          title: 'A — Adopt Through People',
          description:
            'Train employees, manage change and establish ownership.',
        },
        {
          title: 'L — Learn and Improve',
          description:
            'Measure results, review risks and continuously improve the solution.',
        },
      ],
    },
    {
      id: 'b20-64',
      type: 'table',
      headers: ['Period (90-Day Plan)', 'Focus', 'Key activities'],
      rows: [
        [
          'Days 1–15',
          'Business assessment',
          'Map processes, identify problems and define goals',
        ],
        [
          'Days 16–30',
          'Solution design',
          'Select suitable tools, define requirements and costs',
        ],
        ['Days 31–45', 'Pilot', 'Test the solution with a small team'],
        [
          'Days 46–60',
          'Integration',
          'Connect important systems and improve workflows',
        ],
        ['Days 61–75', 'Adoption', 'Train employees and expand usage'],
        [
          'Days 76–90',
          'Evaluation',
          'Measure outcomes, address risks and prepare the next phase',
        ],
      ],
    },

    {
      id: 'b20-65',
      type: 'heading',
      level: 2,
      text: 'PART 18 — FOUNDER CHALLENGE: Design a Digital Transformation Strategy',
    },
    {
      id: 'b20-66',
      type: 'callout',
      variant: 'application',
      title: 'Founder Challenge — FreshMart India Digital Transformation Strategy',
      text: 'Imagine you are the founder of FreshMart India (3 physical stores, 1 warehouse, 35 employees, ~2,000 active customers, growing online orders) facing inaccurate inventory, siloed spreadsheets, poor order tracking, delayed sales reports, repetitive admin work, and plans to expand to 5 more locations.\n\n• Task 1 — Digital Maturity Assessment: Evaluate FreshMart on the 5-stage EPEEX maturity model.\n• Task 2 — Identify Five Business Problems: What is happening, root cause, who is affected, business impact.\n• Task 3 — Select the Technology: Recommend ERP/inventory, CRM, cloud, payments, order management, BI, automation, and AI (where justified).\n• Task 4 — Apply The Lean Startup: Design a pilot (assumption, MVP, target users, experiment, metrics, learning, pivot/persevere).\n• Task 5 — Prepare a Technology Budget: Software/subscriptions, implementation, training, integration, security/backups, contingency.\n• Task 6 — Cybersecurity and Data Protection: Identify five risks and how FreshMart should manage them.\n• Task 7 — 90-Day Transformation Roadmap: Timeline, owners, resources, success metrics.\n• Task 8 — Founder Presentation: "FreshMart India — Digital Transformation Strategy".',
    },

    {
      id: 'b20-67',
      type: 'heading',
      level: 2,
      text: 'One final thought from me:',
    },
    {
      id: 'b20-68',
      type: 'paragraph',
      text: 'Founder, technology is changing the way businesses compete. Cloud infrastructure, digital payments, AI, analytics and online distribution give small companies tools once available only to large organisations. But technology cannot replace a clear business vision, AI cannot automatically create customer trust, and software cannot fix a badly designed business process without thoughtful redesign.',
    },
    {
      id: 'b20-69',
      type: 'note',
      label: 'TRANSFORMATION FORMULA',
      text: 'Your advantage will come from combining three things: **Business Understanding + Technology Capabilities + Execution.**',
    },
    {
      id: 'b20-70',
      type: 'paragraph',
      text: "Learn how technology works, understand why the business needs it and develop the ability to turn it into measurable value. That is how you move from simply using digital tools to building a digitally capable business. **I'll see you in the next module, Founder!**",
    },
  ],
  summary: [
    'Digitisation, digitalisation and digital transformation are different.',
    'Begin with business problems, not technology.',
    'Understand cloud, SaaS, ERP, CRM, APIs, IoT and AI.',
    'Treat data as a valuable but sensitive business asset.',
    "Apply The Lean Startup's Build–Measure–Learn approach to digital experiments.",
    'Redesign processes before automating them.',
    'Improve the complete customer journey.',
    'Explore digital business models and platform opportunities.',
    'Build employee capabilities alongside technology.',
    'Evaluate technology using business value and total cost.',
    'Make cybersecurity and privacy part of the design.',
    'Measure adoption and outcomes rather than counting software installations.',
  ],
  references: [],
};
