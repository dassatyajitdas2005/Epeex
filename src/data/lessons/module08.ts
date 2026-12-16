import type { Lesson } from '@/types';

export const MODULE_08_LESSON_01: Partial<Lesson> = {
  title: 'Business Model Canvas: Designing Your Business',
  description:
    'Map an entire business on one page using all 9 building blocks of the Business Model Canvas, test Desirability, Feasibility & Viability, and avoid common design mistakes.',
  readingTime: 16,
  contentBlocks: [
    {
      id: 'm8-l1-obj',
      type: 'objectives',
      items: [
        'Explain the purpose and structure of the Business Model Canvas.',
        'Identify and describe all nine building blocks of the BMC.',
        'Connect customer segments with value propositions and delivery channels.',
        'Identify the resources, activities and partnerships required to operate a business.',
        'Understand how the nine blocks influence one another.',
        'Create a basic Business Model Canvas for a business idea.',
        'Identify gaps and inconsistencies in a proposed business model.',
      ],
    },

    // Introduction
    {
      id: 'm8-l1-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm8-l1-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome back to EPEEX. You understand the problem, have spoken to real customers, and know what solution you want to build. Now ask: **Can you explain your entire business on a single page—customers, value, channels, resources and operations?** That is what the Business Model Canvas helps you do.",
    },

    // 01. What Is the Business Model Canvas?
    {
      id: 'm8-l1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is the Business Model Canvas?',
    },
    {
      id: 'm8-l1-s1-p1',
      type: 'paragraph',
      text: 'Developed by Alexander Osterwalder and Yves Pigneur (*Business Model Generation*), the **Business Model Canvas (BMC)** turns a business idea into a one-page visual structure across nine connected blocks covering four areas: **Customers** (who you serve), **Value** (what you provide), **Infrastructure** (how you operate), and **Financial Structure** (costs and income).',
    },

    // 02. The Nine Building Blocks
    {
      id: 'm8-l1-s2-h',
      type: 'heading',
      level: 2,
      text: '02. The Nine Building Blocks of the Business Model Canvas',
    },
    {
      id: 'm8-l1-s2-p1',
      type: 'paragraph',
      text: "Let's walk through all nine blocks using **PharmaTrack**, a software solution helping independent pharmacies manage their inventory.",
    },
    {
      id: 'm8-l1-s2-cards1',
      type: 'cards',
      items: [
        {
          title: 'Block 01 – Customer Segments',
          description:
            'Who are you creating value for? Do not target everyone—pick a clear Target Segment (e.g., independent pharmacy owners struggling with manual stock tracking).',
        },
        {
          title: 'Block 02 – Value Propositions',
          description:
            'Why should customers choose you? Translate features into value (Feature: automatic expiry alerts → Value: spot near-expiry stock early and take action).',
        },
        {
          title: 'Block 03 – Channels',
          description:
            'How you communicate and deliver across 5 stages: Awareness, Evaluation, Purchase, Delivery, After-Sales (website, live demos, WhatsApp, online onboarding).',
        },
        {
          title: 'Block 04 – Customer Relationships',
          description:
            'How you attract, support and retain buyers (personal assistance, self-service, automation, communities, co-creation)—e.g., guided onboarding, WhatsApp/email support, help docs.',
        },
        {
          title: 'Block 05 – Revenue Streams',
          description:
            'Where income comes from, tied clearly to value delivered—e.g., software subscriptions, premium features, extra user seats, optional onboarding services.',
        },
      ],
    },
    {
      id: 'm8-l1-s2-cards2',
      type: 'cards',
      items: [
        {
          title: 'Block 06 – Key Resources',
          description:
            'Essential Physical, Human, Intellectual and Financial assets—e.g., developers, cloud infrastructure, inventory tech, support team, IP and working capital.',
        },
        {
          title: 'Block 07 – Key Activities',
          description:
            'Must-do work (production, problem-solving, platform, marketing/sales, operations)—e.g., software development, testing, maintenance, onboarding, support and updates.',
        },
        {
          title: 'Block 08 – Key Partnerships',
          description:
            'External support (cloud & payment providers, security specialists, consultants). Distinguish suppliers (inputs) from strategic partners (shared capabilities).',
        },
        {
          title: 'Block 09 – Cost Structure',
          description:
            'Major fixed costs (salaries, rent) and variable costs (transaction/packaging fees)—e.g., developer pay, cloud hosting, tools, marketing, support and security.',
        },
      ],
    },

    // 03. How the Nine Blocks Connect
    {
      id: 'm8-l1-s3-h',
      type: 'heading',
      level: 2,
      text: '03. How the Nine Blocks Connect',
    },
    {
      id: 'm8-l1-s3-p1',
      type: 'paragraph',
      text: 'Every block influences the others. Switching PharmaTrack from independent pharmacies to large hospital chains immediately reshapes product capabilities, sales processes, support, tech infrastructure, partnerships, and operating costs. **A business model must be designed as one connected system.**',
    },

    // 04. Three Tests of a Business Model
    {
      id: 'm8-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Understand the Three Important Tests of a Business Model',
    },
    {
      id: 'm8-l1-s4-cards',
      type: 'cards',
      items: [
        {
          title: '1. Desirability – Do Customers Want It?',
          description: 'Does the target customer actually face this problem, value the solution, and consider adopting it?',
        },
        {
          title: '2. Feasibility – Can We Build & Deliver It?',
          description: 'Do we have the resources, activities, technology, people and partners to deliver reliably?',
        },
        {
          title: '3. Viability – Can It Be Sustainable?',
          description: 'Are revenue sources realistic, can costs be managed, and does the model hold up over time?',
        },
      ],
    },
    {
      id: 'm8-l1-s4-n1',
      type: 'note',
      label: 'Remember',
      variant: 'amber',
      text: 'A canvas represents your current understanding and assumptions—not guaranteed market success.',
    },

    // 05. Real-World Applications
    {
      id: 'm8-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Real-World Application – How Companies Think in Business Models',
    },
    {
      id: 'm8-l1-s5-ex1',
      type: 'example',
      company: 'Airbnb',
      title: 'Two-Sided Marketplace Canvas',
      text: 'Segments: Hosts & travellers · Value: Discover & book stays · Channels: Web & app · Relationships: Reviews & support · Resources: Tech, brand & network · Activities: Platform, trust & marketplace ops · Partners: Payment services. Both sides must see value.',
    },
    {
      id: 'm8-l1-s5-ex2',
      type: 'example',
      company: 'Spotify',
      title: 'Tech + Content Relationships',
      text: 'Connects listeners and artists/rights holders via streaming & discovery tech, personalised playlists, and licensing partnerships—relying on both technology and external content relationships.',
    },
    {
      id: 'm8-l1-s5-ex3',
      type: 'example',
      company: 'Zara',
      title: 'Operations as Competitive Advantage',
      text: 'Connects fashion design, fast supply chain coordination, inventory control, and retail/digital stores—turning operational speed into a core business model advantage.',
    },

    // 06. Common Mistakes
    {
      id: 'm8-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Common Mistakes When Creating a Business Model Canvas',
    },
    {
      id: 'm8-l1-s6-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Targeting Everyone:** Fix by starting with one clearly defined customer segment.',
        '**Confusing Features with Value:** Connect every major feature to a real customer pain or outcome.',
        '**Ignoring Customer Relationships:** Plan support and retention, not just acquisition.',
        '**Assuming All Resources Must Be Owned:** Access capabilities via suppliers, partners or external tools.',
        '**Making Unrealistic Assumptions:** Flag guesses clearly and gather evidence before heavy commitment.',
        '**Treating the Canvas as Permanent:** Update the canvas continuously as you learn.',
      ],
    },

    // 07. Practical Design Exercise
    {
      id: 'm8-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Your Business Model Canvas – A Practical Design Exercise',
    },
    {
      id: 'm8-l1-s7-tbl',
      type: 'table',
      headers: ['Building Block', 'Your Business'],
      rows: [
        ['Customer Segments', 'Who will you serve?'],
        ['Value Propositions', 'What value will you provide?'],
        ['Channels', 'How will you reach and deliver to customers?'],
        ['Customer Relationships', 'How will you attract and retain customers?'],
        ['Revenue Streams', 'Where will income come from?'],
        ['Key Resources', 'What essential resources do you need?'],
        ['Key Activities', 'What important work must be performed?'],
        ['Key Partnerships', 'Who will support your business?'],
        ['Cost Structure', 'What major costs will you face?'],
      ],
    },
    {
      id: 'm8-l1-s7-l1',
      type: 'list',
      style: 'numbered',
      items: [
        'Start with one clear business idea and write short, meaningful points in every block.',
        'Do not invent customer demand or financial results—mark uncertain items as assumptions.',
        'Keep version 1 simple, and be ready to change it when better evidence arrives.',
      ],
    },

    // KEY TAKEAWAYS
    {
      id: 'm8-l1-takeaway',
      type: 'takeaway',
      title: 'Key Takeaways',
      points: [
        'The Business Model Canvas is a visual tool for designing and analysing a business model.',
        'It contains nine connected building blocks.',
        'Customer Segments identify whom the business serves.',
        'Value Propositions explain why customers should choose the offering.',
        'Channels and Customer Relationships explain how the business reaches and supports customers.',
        'Revenue Streams and Cost Structure describe the financial side of the model.',
        'Key Resources, Activities and Partnerships explain how the business operates.',
        'Desirability, Feasibility and Viability help evaluate whether the model makes sense.',
        'A canvas is a working model based on current knowledge and assumptions, not a guarantee of success.',
      ],
    },

    // FOUNDER'S FINAL THOUGHT
    {
      id: 'm8-l1-final-h',
      type: 'heading',
      level: 2,
      text: "Founder's Final Thought",
    },
    {
      id: 'm8-l1-final-p1',
      type: 'paragraph',
      text: 'Behind every successful business is a structure of decisions, people, resources, relationships and activities. Do not try to make your first canvas look impressive—make it realistic.',
    },
    {
      id: 'm8-l1-final-n1',
      type: 'note',
      label: 'Next Up',
      variant: 'blue',
      text: "**Your next step is not to make the biggest business model—it is to create a clear one you can examine, question and improve.** In Lesson 02, we'll explore the Lean Startup approach to test assumptions through experiments and feedback. I'll see you in Lesson 02.",
    },
  ],
};

export const MODULE_08_LESSON_02: Partial<Lesson> = {
  title: 'Lean Startup: Testing, Learning & Improving',
  description:
    'Test your riskiest assumptions with Minimum Viable Products (MVPs), run Build–Measure–Learn experiments, track actionable metrics, and decide when to persevere, pivot, or stop.',
  readingTime: 16,
  contentBlocks: [
    {
      id: 'm8-l2-obj',
      type: 'objectives',
      items: [
        'Explain the Lean Startup methodology and its importance in entrepreneurship.',
        'Identify and prioritise risky assumptions within a business idea.',
        'Understand the purpose and characteristics of a Minimum Viable Product (MVP).',
        'Apply the Build–Measure–Learn feedback loop to business experiments.',
        'Select meaningful metrics to evaluate customer behaviour and product performance.',
        'Understand when to persevere, pivot or stop a business approach.',
        'Design a simple experiment to test a business assumption with real customers.',
      ],
    },

    // Introduction
    {
      id: 'm8-l2-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm8-l2-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome back to EPEEX. Imagine spending six months building an online learning platform—only to launch and watch visitors leave without returning or paying. The biggest mistake wasn't poor technology or marketing; **it was investing heavily before testing the assumptions behind the idea.**",
    },

    // 01. What Is the Lean Startup?
    {
      id: 'm8-l2-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is the Lean Startup?',
    },
    {
      id: 'm8-l2-s1-p1',
      type: 'paragraph',
      text: 'Popularised by **Eric Ries** (*The Lean Startup*), the Lean Startup builds businesses through small experiments, real customer feedback, and continuous learning to reduce uncertainty before major investments.',
    },
    {
      id: 'm8-l2-s1-cmp',
      type: 'compare',
      leftTitle: 'Traditional Approach',
      leftTone: 'rose',
      leftItems: [
        '1. Develop a detailed plan.',
        '2. Build the complete product.',
        '3. Launch it.',
        '4. Discover whether customers actually want it.',
      ],
      rightTitle: 'Lean Startup Approach',
      rightTone: 'green',
      rightItems: [
        '1. Identify an important customer problem.',
        '2. Form a testable assumption & small experiment.',
        '3. Measure real customer behaviour.',
        '4. Learn and improve or change direction.',
      ],
    },
    {
      id: 'm8-l2-s1-n1',
      type: 'note',
      label: 'Founder Learning',
      variant: 'blue',
      text: 'Your first idea is a **hypothesis** (an assumption that needs to be tested), not a proven business opportunity.',
    },

    // 02. Understand the Power of Assumptions
    {
      id: 'm8-l2-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Understand the Power of Assumptions',
    },
    {
      id: 'm8-l2-s2-cards',
      type: 'cards',
      items: [
        {
          title: '1. Customer Assumptions',
          description: 'Who has the problem, how often does it occur, and is it urgent enough to solve?',
        },
        {
          title: '2. Solution Assumptions',
          description: 'Will your proposed product or service actually solve the problem?',
        },
        {
          title: '3. Operational Assumptions',
          description: 'Can you build, deliver and maintain the solution with available resources?',
        },
        {
          title: '4. Financial Assumptions',
          description: 'Can the business generate enough income to cover its operating costs?',
        },
      ],
    },
    {
      id: 'm8-l2-s2-n1',
      type: 'note',
      label: 'Prioritise Riskiest Assumptions',
      variant: 'amber',
      text: 'Whether pharmacy owners will pay matters far more than whether they like your logo. **Test assumptions that are highly important to survival and currently have little supporting evidence.**',
    },

    // 03. What Is an MVP?
    {
      id: 'm8-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. What Is a Minimum Viable Product (MVP)?',
    },
    {
      id: 'm8-l2-s3-p1',
      type: 'paragraph',
      text: 'A **Minimum Viable Product (MVP)** is an early version containing only enough functionality to test a key hypothesis and learn from real users—like launching pharmacy software with product entry, stock tracking, expiry recording and basic alerts before building full analytics or multi-store tools.',
    },
    {
      id: 'm8-l2-s3-cards',
      type: 'cards',
      items: [
        {
          title: '1. Landing Page MVP',
          description: 'Simple webpage explaining the offer to measure sign-ups and genuine interest.',
        },
        {
          title: '2. Prototype MVP',
          description: 'Clickable design letting users experience the workflow before full coding.',
        },
        {
          title: '3. Concierge MVP',
          description: 'Deliver the service manually to a few customers before automating it.',
        },
        {
          title: '4. Wizard of Oz MVP',
          description: 'Customers see a working product while some back-end steps run manually.',
        },
        {
          title: '5. Functional MVP',
          description: 'Basic working software with only the essential features needed to test value.',
        },
      ],
    },
    {
      id: 'm8-l2-s3-n1',
      type: 'note',
      label: 'Founder Learning',
      variant: 'blue',
      text: 'An MVP should be small in scope, not careless in quality—never ignore essential privacy or security. **Build only what you need to learn something important.**',
    },

    // 04. Build-Measure-Learn
    {
      id: 'm8-l2-s4-h',
      type: 'heading',
      level: 2,
      text: '04. The Build–Measure–Learn Feedback Loop',
    },
    {
      id: 'm8-l2-s4-flow',
      type: 'flow',
      title: 'BUILD → MEASURE → LEARN → BUILD AGAIN',
      steps: [
        {
          label: 'Stage 01 — BUILD',
          detail: 'Create an experiment or basic prototype testing one key assumption (e.g., pharmacy stock workflow).',
        },
        {
          label: 'Stage 02 — MEASURE',
          detail: 'Track real behaviour: trials started, products entered, repeat usage, friction points.',
        },
        {
          label: 'Stage 03 — LEARN',
          detail: 'Spot why friction happens (e.g., slow data entry) and use insights to guide the next version.',
        },
      ],
    },

    // 05. How to Design a Business Experiment
    {
      id: 'm8-l2-s5-h',
      type: 'heading',
      level: 2,
      text: '05. How to Design a Business Experiment',
    },
    {
      id: 'm8-l2-s5-flow',
      type: 'flow',
      title: '5-Step Experiment Design',
      steps: [
        {
          label: 'Step 01 — Write a Hypothesis',
          detail: '"We believe college students interested in entrepreneurship will sign up for a structured online programme."',
        },
        {
          label: 'Step 02 — Choose Evidence',
          detail: 'Track real actions: page visits, registrations, sample lesson completions, and return visits.',
        },
        {
          label: 'Step 03 — Run the Experiment',
          detail: 'Share a simple landing page with programme details, sample lesson and registration.',
        },
        {
          label: 'Step 04 — Set Success Criteria First',
          detail: 'Define targets upfront (e.g., 100 visitors → 20 sign-ups → 10 sample completions).',
        },
        {
          label: 'Step 05 — Collect & Analyse',
          detail: '25 sign-ups and 12 completions show initial interest—then design follow-up tests for payment & retention.',
        },
      ],
    },

    // 06. Vanity vs Actionable Metrics
    {
      id: 'm8-l2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Vanity Metrics vs Actionable Metrics',
    },
    {
      id: 'm8-l2-s6-cmp',
      type: 'compare',
      leftTitle: 'Vanity Metrics',
      leftTone: 'rose',
      leftItems: [
        'Social media followers, raw page visits, total app downloads, ad impressions.',
        'Look impressive on paper but hide whether users actually get value.',
      ],
      rightTitle: 'Actionable Metrics',
      rightTone: 'green',
      rightItems: [
        'Activation Rate, Retention Rate, Conversion Rate, CAC, Churn Rate.',
        'Example: 1,000 downloads → 300 sign-ups → 100 complete lesson 1 → 20 return next week.',
      ],
    },

    // 07. Persevere, Pivot or Stop
    {
      id: 'm8-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Persevere, Pivot or Stop',
    },
    {
      id: 'm8-l2-s7-cards',
      type: 'cards',
      items: [
        {
          title: '1. Persevere',
          description:
            'Evidence supports core assumptions and users show meaningful engagement—continue improving the product.',
        },
        {
          title: '2. Pivot',
          description:
            'Make a strategic shift based on learning—e.g., shifting from single pharmacies to small pharmacy chains needing centralised tracking.',
        },
        {
          title: '3. Stop',
          description:
            'Evidence shows the problem is too rare or unviable across segments—stop spending on that approach.',
        },
      ],
    },

    // 08. Real-World Case Studies
    {
      id: 'm8-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Real-World Case Studies – Learning Through Experimentation',
    },
    {
      id: 'm8-l2-s8-ex1',
      type: 'example',
      company: 'Dropbox',
      title: 'Case Study 01 – Demo Video Validation',
      text: 'Drew Houston and Arash Ferdowsi used a simple demo video to explain file syncing and gauge early user interest before building the full cross-platform product.',
    },
    {
      id: 'm8-l2-s8-ex2',
      type: 'example',
      company: 'Airbnb',
      title: 'Case Study 02 – Learning Directly From Users',
      text: 'Brian Chesky, Joe Gebbia and Nathan Blecharczyk worked directly with early hosts and guests to uncover real trust, listing-quality and booking friction.',
    },
    {
      id: 'm8-l2-s8-ex3',
      type: 'example',
      company: 'Zappos',
      title: 'Case Study 03 – Manual Demand Test',
      text: 'Nick Swinmurn tested online shoe demand by listing photos from local stores and fulfilling orders manually before investing in warehouses and inventory.',
    },

    // 09. Common Mistakes
    {
      id: 'm8-l2-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Common Mistakes in the Lean Startup Process',
    },
    {
      id: 'm8-l2-s9-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Building Too Much Too Early:** Start with the smallest useful experiment.',
        '**Asking Leading Questions:** Ask about actual past behaviour, not "Would you use my app?"',
        '**Treating Compliments as Validation:** Look for sign-ups, repeat usage, or payments.',
        '**Ignoring Negative Feedback:** Investigate why users drop off or behave unexpectedly.',
        '**Measuring the Wrong Things:** Focus on activation, retention and conversion, not vanity counts.',
        '**Never Changing Direction:** Be ready to persevere, pivot or stop based on evidence.',
      ],
    },

    // 10. 7-Step Experimentation Framework
    {
      id: 'm8-l2-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Your Founder Experimentation Framework',
    },
    {
      id: 'm8-l2-s10-flow',
      type: 'flow',
      title: '7-Step Lean Experiment Cycle',
      steps: [
        { label: '1. Identify', detail: 'Select an important business assumption.' },
        { label: '2. Prioritise', detail: 'Pick the riskiest assumption with the least evidence.' },
        { label: '3. Hypothesise', detail: 'Write a clear, testable statement.' },
        { label: '4. Experiment', detail: 'Run the smallest practical test.' },
        { label: '5. Measure', detail: 'Collect behavioural evidence.' },
        { label: '6. Learn', detail: 'Analyse what the evidence actually shows.' },
        { label: '7. Decide', detail: 'Persevere, pivot or stop—and repeat.' },
      ],
    },

    // FOUNDER APPLICATION
    {
      id: 'm8-l2-task-h',
      type: 'heading',
      level: 2,
      text: 'Founder Application – Your First Lean Experiment',
    },
    {
      id: 'm8-l2-task-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Task 01:** Select one business idea you genuinely want to build.',
        '**Task 02:** List three assumptions about your customers, solution or business.',
        '**Task 03:** Pick the single riskiest assumption.',
        '**Task 04:** Design one small test (interviews, landing page, demo, clickable prototype, manual service, or small trial).',
        '**Task 05:** Define measurable success criteria upfront.',
        '**Task 06:** Record expected vs actual outcome, surprises, learnings and next change (never invent results).',
      ],
    },

    // KEY TAKEAWAYS
    {
      id: 'm8-l2-takeaway',
      type: 'takeaway',
      title: 'Key Takeaways',
      points: [
        'Lean Startup is an approach based on experimentation, customer feedback and continuous learning.',
        'Every early-stage business contains assumptions that need testing.',
        'Riskiest assumptions should be tested before making major commitments.',
        'A Minimum Viable Product is designed to test an important hypothesis with real users.',
        'Build–Measure–Learn creates a continuous feedback loop.',
        'Experiments should have clear hypotheses and measurable success criteria.',
        'Actionable metrics reveal customer behaviour more effectively than vanity metrics.',
        'Founders should know when to persevere, pivot or stop.',
        'Customer evidence should influence business decisions.',
      ],
    },

    // FOUNDER'S FINAL THOUGHT
    {
      id: 'm8-l2-final-h',
      type: 'heading',
      level: 2,
      text: "Founder's Final Thought",
    },
    {
      id: 'm8-l2-final-p1',
      type: 'paragraph',
      text: 'You do not need to predict the future perfectly—you must become good at learning from reality. A failed experiment that teaches you something important can save you from a much bigger mistake later.',
    },
    {
      id: 'm8-l2-final-n1',
      type: 'note',
      label: 'Module 08 Lessons Complete',
      variant: 'blue',
      text: '**Build to learn. Measure to understand. Learn to improve.** Your responsibility is not to prove your first idea right—it is to discover what actually works. I’ll see you in the Smart Revision!',
    },
  ],
};

export const MODULE_08_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision – Your First Entrepreneurial Milestone',
  description:
    'Celebrate completing Modules 01–08 and revise the Business Model Canvas, Lean Startup, MVP, Build–Measure–Learn, actionable metrics, and Persevere/Pivot/Stop.',
  readingTime: 7,
  contentBlocks: [
    // Welcome Milestone
    {
      id: 'm8-sr-intro-h',
      type: 'heading',
      level: 2,
      text: 'Your First Entrepreneurial Milestone',
    },
    {
      id: 'm8-sr-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome to a very special moment in your EPEEX journey. You began by understanding entrepreneurship, explored business fundamentals, value creation, opportunity discovery, creative innovation, market intelligence, and customer discovery—and then mastered the Business Model Canvas and Lean Startup.",
    },
    {
      id: 'm8-sr-intro-n1',
      type: 'note',
      label: 'Hats Off to Your Consistency',
      variant: 'blue',
      text: '**You have completed your first eight modules.** This journey is not a race to finish fast—it is about building the knowledge, judgement, and discipline to create something meaningful.',
    },

    // 01
    {
      id: 'm8-sr-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Understand the Business Model Canvas',
    },
    {
      id: 'm8-sr-s1-l1',
      type: 'list',
      style: 'numbered',
      items: [
        'Customer Segments – Who will you serve?',
        'Value Propositions – What value will you provide?',
        'Channels – How will you reach customers?',
        'Customer Relationships – How will you attract and retain them?',
        'Revenue Streams – Where will income come from?',
        'Key Resources – What resources will you need?',
        'Key Activities – What work must be performed?',
        'Key Partnerships – Who will help your business?',
        'Cost Structure – What will it cost to operate?',
      ],
    },
    {
      id: 'm8-sr-s1-n1',
      type: 'note',
      label: 'Your Learning',
      variant: 'blue',
      text: 'A business is not just a product—it is a connected system of customers, value, operations and financial decisions.',
    },

    // 02
    {
      id: 'm8-sr-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Learn to Design a Complete Business',
    },
    {
      id: 'm8-sr-s2-p1',
      type: 'paragraph',
      text: 'All nine blocks must support one another—changing your target customer can reshape product, channels, resources, partnerships, and costs. Test every model across three lenses:',
    },
    {
      id: 'm8-sr-s2-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Desirability:** Do customers actually want it?',
        '**Feasibility:** Can you build and deliver it?',
        '**Viability:** Can the business operate sustainably?',
      ],
    },

    // 03
    {
      id: 'm8-sr-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Understand the Lean Startup Approach',
    },
    {
      id: 'm8-sr-s3-p1',
      type: 'paragraph',
      text: 'Every early-stage business contains assumptions. Instead of investing heavily on guesses, founders test their riskiest assumptions through small experiments—avoiding months spent building something customers may not want.',
    },

    // 04
    {
      id: 'm8-sr-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Understand the Minimum Viable Product (MVP)',
    },
    {
      id: 'm8-sr-s4-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Landing Page MVP',
        'Prototype MVP',
        'Concierge MVP',
        'Wizard of Oz MVP',
        'Functional MVP',
      ],
    },
    {
      id: 'm8-sr-s4-n1',
      type: 'note',
      label: 'Your Learning',
      variant: 'blue',
      text: 'Start with the smallest practical experiment that answers an important business question—small does not mean careless or poor quality.',
    },

    // 05
    {
      id: 'm8-sr-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Master the Build–Measure–Learn Loop',
    },
    {
      id: 'm8-sr-s5-flow',
      type: 'flow',
      title: 'BUILD → MEASURE → LEARN',
      steps: [
        { label: 'Build', detail: 'Create a small experiment.' },
        { label: 'Measure', detail: 'Observe actual customer behaviour.' },
        { label: 'Learn', detail: 'Learn from the evidence, improve, and repeat.' },
      ],
    },

    // 06
    {
      id: 'm8-sr-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Understand Business Metrics',
    },
    {
      id: 'm8-sr-s6-cmp',
      type: 'compare',
      leftTitle: 'Vanity Metrics',
      leftTone: 'rose',
      leftItems: ['Downloads, followers and raw website visits without meaningful context.'],
      rightTitle: 'Actionable Metrics',
      rightTone: 'green',
      rightItems: ['Activation, retention, conversion, customer acquisition cost (CAC) and churn.'],
    },

    // 07
    {
      id: 'm8-sr-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Learn When to Persevere, Pivot or Stop',
    },
    {
      id: 'm8-sr-s7-cards',
      type: 'cards',
      items: [
        {
          title: 'Persevere',
          description: 'Continue when the current approach shows meaningful supporting evidence.',
        },
        {
          title: 'Pivot',
          description: 'Change an important part of your approach based on what you learn.',
        },
        {
          title: 'Stop',
          description: 'Discontinue an approach when evidence suggests it is not worth pursuing.',
        },
      ],
    },
    {
      id: 'm8-sr-s7-n1',
      type: 'note',
      label: 'Your Learning',
      variant: 'blue',
      text: 'Dropbox, Airbnb and Zappos proved you can test demand before heavy investment. **Be committed to solving the problem, not blindly attached to your first idea.**',
    },

    // 08
    {
      id: 'm8-sr-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Your Complete Founder Framework',
    },
    {
      id: 'm8-sr-s8-flow',
      type: 'flow',
      title: 'DESIGN → TEST → MEASURE → LEARN → IMPROVE',
      steps: [
        { label: '1. Design', detail: 'Map your business through the Business Model Canvas.' },
        { label: '2. Test', detail: 'Identify and test your riskiest assumptions.' },
        { label: '3. Measure', detail: 'Measure real customer behaviour.' },
        { label: '4. Learn', detail: 'Extract insights from evidence.' },
        { label: '5. Improve', detail: 'Refine your business model.' },
      ],
    },

    // Look How Far You Have Come
    {
      id: 'm8-sr-prog-h',
      type: 'heading',
      level: 2,
      text: 'Look How Far You Have Come',
    },
    {
      id: 'm8-sr-prog-cards',
      type: 'cards',
      items: [
        { title: '08 Modules', description: 'Weeks 1–4 foundation completed.' },
        { title: '16 Lessons', description: 'Structured entrepreneurship frameworks mastered.' },
        { title: '08 Smart Revisions', description: 'Connected mental models built.' },
      ],
    },

    // Founder Reflection
    {
      id: 'm8-sr-ref-h',
      type: 'heading',
      level: 2,
      text: 'Founder Reflection',
    },
    {
      id: 'm8-sr-ref-l1',
      type: 'list',
      style: 'numbered',
      items: [
        'Can you design a basic Business Model Canvas for your own business idea?',
        'Can you identify the riskiest assumptions behind that idea?',
        'Can you design a simple experiment to test customer demand?',
        'Can you explain why an MVP is important?',
        'Can you decide whether to persevere, pivot or stop based on evidence?',
      ],
    },

    // Personal Message + Next Chapter
    {
      id: 'm8-sr-msg-h',
      type: 'heading',
      level: 2,
      text: 'A Personal Message From Satyajit',
    },
    {
      id: 'm8-sr-msg-p1',
      type: 'paragraph',
      text: 'You may be learning from your room, college or workplace without a company, team or funding yet—but every lesson completed, business analysed, and assumption challenged is building your entrepreneurial mind. Do not compare your beginning with someone else’s success. **Your consistency today is building the foundation for the decisions you will make tomorrow.**',
    },
    {
      id: 'm8-sr-msg-n1',
      type: 'note',
      label: 'Your Next Chapter · 08 / 24 Modules Completed',
      variant: 'blue',
      text: 'Congratulations on completing your first eight modules! Next, we move into **Module 09 – Product Development**, turning validated ideas into real products people can use. — **Satyajit Das, Founder, EPEEX**',
    },
  ],
};
