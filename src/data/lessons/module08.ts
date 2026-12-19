import type { Lesson } from '@/types';

export const MODULE_08_CONTENT: Partial<Lesson> = {
  title: 'Lean Business Design',
  description:
    'From madness to method: Build-Measure-Learn, MVPs, experiment design, vanity vs. actionable metrics, pivot or persevere, Disciplined Entrepreneurship, Rework, Design Thinking, and the M.A.D.N.E.S.S. framework.',
  readingTime: 30,
  contentBlocks: [
    {
      id: 'm8-obj',
      type: 'objectives',
      items: [
        'Distinguish between having an unusual idea and testing it like a disciplined founder.',
        'Apply the Build–Measure–Learn feedback loop and design focused MVPs (Concierge, Wizard of Oz, Prototype).',
        'Design structured experiments and separate vanity metrics from actionable behaviour metrics.',
        'Decide when to persevere, pivot, pause or stop based on real customer evidence.',
        'Prioritise critical assumptions using Disciplined Entrepreneurship, Rework and Design Thinking.',
        'Execute a 7-day Idea-to-Evidence Sprint using the EPEEX M.A.D.N.E.S.S. Framework.',
      ],
    },

    // Welcome Back, Founder!
    {
      id: 'm8-s0-h',
      type: 'heading',
      level: 2,
      text: 'Welcome Back, Founder!',
    },
    {
      id: 'm8-s0-p1',
      type: 'paragraph',
      text: "Let me start with a question. Have you ever had an idea that sounded so unusual that you wondered whether anyone would take it seriously? Perhaps you wanted to build an app that solves a problem nobody around you has noticed, imagined a completely different way of running a traditional business, or thought of something people might call unrealistic. Good. There is a journey between imagination and execution — requiring creativity, experimentation, discipline, patience and the ability to accept that your first version may be wrong. I'm Satyajit Das, and welcome to EPEEX. In Module 7, we explored how a business creates, delivers and captures value. Now we move from paper to the real world using ideas from *The Lean Startup* by Eric Ries, *Disciplined Entrepreneurship* by Bill Aulet, *Rework* by Jason Fried and David Heinemeier Hansson, and design thinking — thinking like a founder with limited money, limited resources, an ambitious idea and a responsibility to make something useful.",
    },
    {
      id: 'm8-s0-note',
      type: 'note',
      variant: 'blue',
      label: 'CORE REALITY',
      text: '**An unusual idea is not automatically a great business idea. And a great business idea is not automatically a successful business.**',
    },

    // 1. The Difference Between Being Crazy and Thinking Like a Founder
    {
      id: 'm8-s1-h',
      type: 'heading',
      level: 2,
      text: '1. The Difference Between Being Crazy and Thinking Like a Founder',
    },
    {
      id: 'm8-s1-cards',
      type: 'cards',
      items: [
        {
          title: 'Person A',
          description: 'Has 50 business ideas but never tests any of them.',
        },
        {
          title: 'Person B',
          description:
            "Has one idea, spends six months building a complete product, launches it and discovers that customers don't want it.",
        },
        {
          title: 'Person C',
          highlight: 'Entrepreneur',
          description:
            'Has one idea, identifies its biggest uncertainty, creates a small experiment, learns from customers and improves the idea before investing heavily.',
        },
      ],
    },
    {
      id: 'm8-s1-flow',
      type: 'flow',
      title: 'The Three Stages of a Business Idea',
      steps: [
        {
          label: 'Stage 1 — Imagination',
          detail: 'You see a possibility not yet in your market',
        },
        {
          label: 'Stage 2 — Experimentation',
          detail: 'Investigate if people need it, if you can build it & if it works',
        },
        {
          label: 'Stage 3 — Execution',
          detail: 'Develop a repeatable delivery system improved by feedback',
        },
      ],
    },
    {
      id: 'm8-s1-p1',
      type: 'paragraph',
      text: 'The mistake many beginners make is jumping directly from imagination to full execution — skipping experimentation and spending months building something nobody wants.',
    },
    {
      id: 'm8-s1-note',
      type: 'note',
      variant: 'amber',
      label: 'FOUNDER LESSON',
      text: "**Don't kill your ambition. Give your ambition a testing process.**",
    },

    // 2. Start Small, Think Big: The Philosophy of Lean Entrepreneurship
    {
      id: 'm8-s2-h',
      type: 'heading',
      level: 2,
      text: '2. Start Small, Think Big: The Philosophy of Lean Entrepreneurship',
    },
    {
      id: 'm8-s2-p1',
      type: 'paragraph',
      text: 'The word "lean" does not mean building a cheap or low-quality business — it means avoiding unnecessary waste while learning what is important. Waste includes developing unused features, hiring too early, buying expensive equipment before demand is proven, overspending on marketing without knowing conversion, building complicated systems early, and deciding on assumptions instead of evidence.',
    },
    {
      id: 'm8-s2-compare',
      type: 'compare',
      leftTitle: 'Traditional Food Delivery Launch',
      leftTone: 'rose',
      leftItems: [
        '1. Rent an office & hire a development team.',
        '2. Build a complete mobile application & sign multiple restaurants.',
        '3. Spend heavily on marketing and launch — risking major spend before knowing if customers will order.',
      ],
      rightTitle: 'Lean Experiment Approach',
      rightTone: 'green',
      rightItems: [
        '1. Identify a specific customer group & speak to potential customers.',
        '2. Partner with 1–2 restaurants, accept limited orders via a simple channel & coordinate delivery manually.',
        '3. Observe whether customers order and return, then improve based on evidence.',
      ],
    },
    {
      id: 'm8-s2-note',
      type: 'note',
      variant: 'blue',
      label: 'A RULE WORTH REMEMBERING',
      text: '**Build only what you need to learn the next important thing.** Not everything you imagine needs to be built immediately.',
    },

    // 3. The Lean Startup: Build, Measure, Learn
    {
      id: 'm8-s3-h',
      type: 'heading',
      level: 2,
      text: '3. The Lean Startup: Build, Measure, Learn',
    },
    {
      id: 'm8-s3-p1',
      type: 'paragraph',
      text: 'Eric Ries introduced the Build–Measure–Learn feedback loop in *The Lean Startup* to reduce uncertainty through structured experiments (not random launches):',
    },
    {
      id: 'm8-s3-flow',
      type: 'flow',
      title: 'Build → Measure → Learn → Build Again',
      steps: [
        {
          label: 'A. Build',
          detail:
            'Smallest useful version (prototype, simple site, demo video, manual service, sample, landing page, pilot)',
        },
        {
          label: 'B. Measure',
          detail:
            'Observe real behaviour: signups, first action, payments, returns, referrals & drop-offs',
        },
        {
          label: 'C. Learn',
          detail:
            'Continue, improve a feature, change segment/pricing/delivery, or abandon failed assumptions',
        },
      ],
    },
    {
      id: 'm8-s3-p2',
      type: 'paragraph',
      text: 'Example (Online Learning Platform): Instead of immediately building 100 modules to test if students will pay for practical business education, **Build** 3 high-quality modules + a simple landing page, **Measure** registrations, completion, enquiries and actual payments, and **Learn** which topics attract interest, where students struggle and whether a paid plan is justified.',
    },

    // 4. MVP: Build the Smallest Version That Can Teach You Something
    {
      id: 'm8-s4-h',
      type: 'heading',
      level: 2,
      text: '4. MVP: Build the Smallest Version That Can Teach You Something',
    },
    {
      id: 'm8-s4-def',
      type: 'note',
      variant: 'blue',
      label: 'DEFINITION — MVP',
      text: '**MVP stands for Minimum Viable Product.** It is a basic version of a product designed to test an important business assumption and generate useful learning. **It is not an excuse to deliver a careless, broken or unsafe product.**',
    },
    {
      id: 'm8-s4-cards',
      type: 'cards',
      items: [
        {
          title: 'Example 1 — Healthy Lunch Service',
          description:
            'Instead of building an app, subscriptions, multiple kitchens, tracking and loyalty upfront, test a limited weekly lunch service with a small menu and fixed group to check taste, meal preference, reorders, price and delivery reliability.',
        },
        {
          title: 'Example 2 — Retail Inventory Software',
          description:
            'Instead of a full enterprise suite, start with product entry, stock updates, basic sales recording and low-stock alerts to test if retailers actually use core functions.',
        },
        {
          title: 'Example 3 — Digital Marketing Agency',
          description:
            'Instead of a big team, office and multiple departments, deliver one clearly defined service to a small number of paying clients to learn delivery time, value and willingness to pay.',
        },
      ],
    },
    {
      id: 'm8-s4-cards2',
      type: 'cards',
      items: [
        {
          title: '1. Concierge MVP',
          description:
            'Provide the service manually to a small group of customers before automating it.',
        },
        {
          title: '2. Wizard of Oz MVP',
          description:
            'Customers experience what appears to be a functioning product while behind-the-scenes processes run manually (never mislead customers on safety, privacy, payment or capabilities).',
        },
        {
          title: '3. Prototype MVP',
          description:
            'Create a simplified model or interactive demo to test whether customers understand and value the proposed solution.',
        },
      ],
    },
    {
      id: 'm8-s4-note',
      type: 'note',
      variant: 'amber',
      label: 'IMPORTANT DISTINCTION',
      text: 'A prototype tests aspects of an idea or experience. **An MVP tests a real value proposition with a sufficiently useful offering.** Not every prototype is an MVP.',
    },

    // 5. The Art of Experimentation: Stop Guessing, Start Testing
    {
      id: 'm8-s5-h',
      type: 'heading',
      level: 2,
      text: '5. The Art of Experimentation: Stop Guessing, Start Testing',
    },
    {
      id: 'm8-s5-p1',
      type: 'paragraph',
      text: "A founder's biggest enemy is often not competition — it is an untested assumption that feels like a fact (e.g., \"Customers will pay ₹500/month\", \"Free trials increase paid conversions\"). For every major assumption, define five things:",
    },
    {
      id: 'm8-s5-flow',
      type: 'flow',
      title: '5-Part Experiment Design',
      steps: [
        {
          label: '1. Hypothesis',
          detail: 'What do you believe? (e.g., Small retailers will pay for simple inventory)',
        },
        {
          label: '2. Target Group',
          detail: 'Whose behaviour are you testing? (e.g., Independent local retailers)',
        },
        {
          label: '3. Experiment',
          detail: 'What will you do? (e.g., Demo basic solution to 15 retailers & offer paid pilot)',
        },
        {
          label: '4. Success Metric',
          detail: 'Measurable behaviour (e.g., Defined number agree to pay for pilot)',
        },
        {
          label: '5. Decision Rule',
          detail: 'Next move if positive, negative or unclear (continue, modify or switch)',
        },
      ],
    },
    {
      id: 'm8-s5-table',
      type: 'table',
      headers: ['Vanity metric', 'More useful evidence'],
      rows: [
        ['Total website visits', 'Visitors who complete a meaningful action'],
        ['Social media followers', 'Qualified enquiries or paying customers'],
        ['App downloads', 'Active and returning users'],
        ['Video views', 'Relevant audience engagement and conversions'],
        ['Compliments', 'Actual usage or payment'],
        ['Number of features', 'Customer outcomes and retention'],
      ],
    },
    {
      id: 'm8-s5-note',
      type: 'note',
      variant: 'blue',
      label: 'FOUNDER INSIGHT',
      text: 'A million views may feel exciting, but if you cannot convert attention into meaningful value, those views will not build a sustainable company. **Measure behaviour that helps you make decisions.**',
    },

    // 6. Pivot or Persevere: The Courage to Change Direction
    {
      id: 'm8-s6-h',
      type: 'heading',
      level: 2,
      text: '6. Pivot or Persevere: The Courage to Change Direction',
    },
    {
      id: 'm8-s6-compare',
      type: 'compare',
      leftTitle: 'Persevere',
      leftTone: 'green',
      leftItems: [
        'Continue with the current direction when evidence supports the main assumptions.',
        'You may still need to improve the product, pricing or delivery.',
      ],
      rightTitle: 'Pivot',
      rightTone: 'blue',
      rightItems: [
        'Make a significant strategic change when evidence suggests your current approach is not working.',
        'Can change customer segment (e.g., individual shops → small retail chains needing centralised inventory), product, channel, pricing, revenue model or core problem.',
      ],
    },
    {
      id: 'm8-s6-note',
      type: 'note',
      variant: 'amber',
      label: 'PERSISTENCE VS STUBBORNNESS',
      text: '**Persistence means continuing to work towards a meaningful objective. Stubbornness means refusing to accept evidence because you are emotionally attached to your original idea.** Also verify whether an unsuccessful experiment reached the right customers and measured the right behaviour before pivoting.',
    },

    // 7. The Disciplined Founder: Learn from MIT's Disciplined Entrepreneurship
    {
      id: 'm8-s7-h',
      type: 'heading',
      level: 2,
      text: "7. The Disciplined Founder: Learn from MIT's Disciplined Entrepreneurship",
    },
    {
      id: 'm8-s7-p1',
      type: 'paragraph',
      text: "Bill Aulet's *Disciplined Entrepreneurship* presents entrepreneurship as a craft learned through structured steps. **Don't try to solve every business problem at the same time. Identify the next critical uncertainty and address it.** If you don't know whether customers will pay, building more features is the wrong priority; if customers are paying but service is unreliable, focus on delivery quality.",
    },
    {
      id: 'm8-s7-table',
      type: 'table',
      headers: ['Assumption', 'Potential impact'],
      rows: [
        ['Customers have the problem', 'Very high'],
        ['Customers will pay', 'Very high'],
        ['We can deliver the solution', 'Very high'],
        ['The logo colour is attractive', 'Low'],
        ['The dashboard animation is smooth', 'Usually low at the early stage'],
      ],
    },

    // 8. Rework: Why You May Need Much Less Than You Think
    {
      id: 'm8-s8-h',
      type: 'heading',
      level: 2,
      text: '8. Rework: Why You May Need Much Less Than You Think',
    },
    {
      id: 'm8-s8-p1',
      type: 'paragraph',
      text: '*Rework* by Jason Fried and David Heinemeier Hansson challenges the idea that every business needs a large team, substantial funding, an office and a complicated plan before starting. Your first customer may only need one working solution — start small and invest in resources as demand becomes clearer.',
    },
    {
      id: 'm8-s8-list',
      type: 'list',
      style: 'numbered',
      items: [
        'Is this resource essential right now?',
        'Can I test the idea without purchasing it?',
        'Can an existing tool solve the problem?',
        'Can I perform the task manually at the beginning?',
        'Will this investment create measurable value?',
      ],
    },
    {
      id: 'm8-s8-note',
      type: 'note',
      variant: 'blue',
      label: 'THE FOUNDER RESOURCE RULE',
      text: '**A business should not look bigger than its actual capability. It should become stronger as its capability grows.**',
    },

    // 9. Design Thinking: Build Around Human Needs
    {
      id: 'm8-s9-h',
      type: 'heading',
      level: 2,
      text: '9. Design Thinking: Build Around Human Needs',
    },
    {
      id: 'm8-s9-p1',
      type: 'paragraph',
      text: 'IDEO describes design thinking through three considerations: **Desirability** (do people want/need it?), **Feasibility** (can we create and deliver it?), and **Viability** (can it work as a business?).',
    },
    {
      id: 'm8-s9-flow',
      type: 'flow',
      title: 'Example — Digital Appointment System for Small Clinics',
      steps: [
        { label: 'Step 1 — Observe', detail: 'Understand how patients currently book appointments' },
        { label: 'Step 2 — Define', detail: 'Pinpoint specific confusion about available slots' },
        { label: 'Step 3 — Generate Ideas', detail: 'Consider multiple possible solutions' },
        { label: 'Step 4 — Prototype', detail: 'Create a simple booking interface' },
        { label: 'Step 5 — Test', detail: 'Ask real users and clinic staff to try it' },
        { label: 'Step 6 — Improve', detail: 'Refine where users get confused or stuck' },
      ],
    },
    {
      id: 'm8-s9-p2',
      type: 'paragraph',
      text: 'The best solution is not necessarily the most technologically advanced one — it is the solution that creates the right outcome for the people using it while remaining feasible and viable.',
    },

    // 10. The Power of Constraints: Build with What You Have
    {
      id: 'm8-s10-h',
      type: 'heading',
      level: 2,
      text: '10. The Power of Constraints: Build with What You Have',
    },
    {
      id: 'm8-s10-p1',
      type: 'paragraph',
      text: 'Constraints can encourage simpler methods — e.g., instead of building an AI-powered career guidance app with a huge library upfront, begin by selecting one student group, running a small guidance programme, conducting a few sessions, collecting feedback and checking what students will pay for.',
    },
    {
      id: 'm8-s10-note',
      type: 'note',
      variant: 'amber',
      label: 'THE IMPORTANT BALANCE',
      text: 'Never compromise on: **Customer safety, Legal requirements, Data privacy, Product quality where failure can cause harm, Honest communication, and Basic service reliability.** A lean business should remove waste, not responsibility.',
    },

    // 11. Real-World Learning: Three Different Approaches to Starting Small
    {
      id: 'm8-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Real-World Learning: Three Different Approaches to Starting Small',
    },
    {
      id: 'm8-s11-ex1',
      type: 'example',
      company: 'Dropbox',
      title: 'Case Study 1 — Dropbox: Demonstrating Value Before Building Everything',
      text: 'Dropbox demonstrated its file-synchronisation concept via a demonstration video to communicate the experience and measure interest before committing to a complete launch.\n\nWhat founders can learn: A demonstration tests whether people understand an idea and measures interest before building every feature (though video interest alone does not prove long-term retention or willingness to pay).',
    },
    {
      id: 'm8-s11-ex2',
      type: 'example',
      company: 'Zappos',
      title: 'Case Study 2 — Zappos: Test the Business Assumption Before Building Infrastructure',
      text: 'Displayed shoes online and fulfilled early orders by buying from local stores rather than building a massive inventory warehouse first — testing whether customers would buy shoes online.\n\nWhat founders can learn: Test the most important customer behaviour first, avoid heavy infrastructure before understanding demand, and learn manually before scaling.',
    },
    {
      id: 'm8-s11-ex3',
      type: 'example',
      company: 'Buffer',
      title: 'Case Study 3 — Buffer: Validate Interest Before Building a Complete Product',
      text: 'Used a simple web presence/landing page to test whether people wanted the proposed social media management product and explore pricing before full development.\n\nWhat founders can learn: A landing page tests a value proposition and pricing expectations early through meaningful actions (though it alone does not prove product-market fit).',
    },
    {
      id: 'm8-s11-table',
      type: 'table',
      headers: ['Company', 'Early learning approach', 'Main lesson'],
      rows: [
        ['Dropbox', 'Demonstration', 'Explain and test the concept'],
        ['Zappos', 'Manual fulfilment', 'Test demand before heavy infrastructure'],
        ['Buffer', 'Landing-page validation', 'Test interest before full development'],
      ],
    },

    // 12. The Founder Decision Lab: What Should You Build First?
    {
      id: 'm8-s12-h',
      type: 'heading',
      level: 2,
      text: '12. The Founder Decision Lab: What Should You Build First?',
    },
    {
      id: 'm8-s12-formula',
      type: 'formula',
      label: '₹50,000 BUDGET — WHAT SHOULD YOU BUILD FIRST?',
      lines: [
        {
          label: 'Option A (High Commitment)',
          expression: 'Spend ₹40,000 building a complete mobile application',
          tone: 'white',
        },
        {
          label: 'Option B (Tech Prototype)',
          expression: 'Spend ₹10,000 creating a prototype and testing with potential customers',
          tone: 'blue',
        },
        {
          label: 'Option C (Manual Paid Pilot)',
          expression: 'Spend ₹5,000 conducting a small paid pilot using a manual process',
          tone: 'green',
        },
      ],
    },
    {
      id: 'm8-s12-note',
      type: 'note',
      variant: 'blue',
      label: 'A BETTER WAY TO THINK',
      text: 'Base the decision on what you need to learn, not which option looks most impressive. Before spending money, complete this sentence: **"I am investing in this activity because I need to discover whether ______."** If you cannot explain what you are trying to learn, reconsider the investment.',
    },

    // 13. The EPEEX Original Framework — M.A.D.N.E.S.S.
    {
      id: 'm8-s13-h',
      type: 'heading',
      level: 2,
      text: '13. The EPEEX Original Framework — M.A.D.N.E.S.S.',
    },
    {
      id: 'm8-s13-cards',
      type: 'cards',
      items: [
        {
          title: 'M — Make the Idea Clear',
          description: 'Describe the problem and the proposed solution in simple language.',
        },
        {
          title: 'A — Ask What Is Unknown',
          description: 'Identify the assumptions that could make the idea fail.',
        },
        {
          title: 'D — Discover Real Evidence',
          description: 'Talk to relevant people and investigate existing behaviour.',
        },
        {
          title: 'N — Narrow the First Version',
          description: 'Choose the smallest useful experiment that can test the biggest uncertainty.',
        },
        {
          title: 'E — Execute the Experiment',
          description: 'Put the prototype, pilot or initial service in front of real users.',
        },
        {
          title: 'S — Study the Results',
          description: 'Measure actual behaviour, feedback, cost and performance.',
        },
        {
          title: 'S — Shift or Strengthen',
          highlight: 'The Principle',
          description:
            'Improve the approach, change direction or continue based on evidence. Think boldly. Test intelligently. Build responsibly.',
        },
      ],
    },

    // 14. Founder Challenge — The 7-Day Idea-to-Evidence Sprint
    {
      id: 'm8-s14-h',
      type: 'heading',
      level: 2,
      text: '14. Founder Challenge — The 7-Day Idea-to-Evidence Sprint',
    },
    {
      id: 'm8-s14-task',
      type: 'callout',
      variant: 'application',
      title: 'The 7-Day Idea-to-Evidence Sprint (Days 1–7)',
      text: '• Day 1 — The Crazy Idea: Write what you want to build, the problem, who needs it, and why it could work (5 sentences or fewer).\n• Day 2 — The Biggest Assumption: List 5 assumptions and pick the one that causes the greatest damage if wrong (e.g., "Small retailers will pay ₹499/mo").\n• Day 3 — Reality Check: Speak to at least 5 relevant people without pitching aggressively — learn current behaviour, alternatives, frustrations and actual spending.\n• Day 4 — Build the Smallest Experiment: Create a prototype, landing page, product sample, service demo, manual pilot or simple sales offer.\n• Day 5 — Put It in Front of People: Show potential customers and observe if they understand, try, ask for, or pay/commit to it.\n• Day 6 — Measure and Learn: Record approached, meaningful interest, tried, paid/committed, main objections and unexpected observations (never massage results).\n• Day 7 — Make a Founder Decision: Choose PERSEVERE, PIVOT, PAUSE or STOP and write a short report explaining why.\n\nFinal Challenge Question: If you had to build this business using only your existing resources for the first 30 days, what would you do?',
    },

    // 15. Founder's Final Thought
    {
      id: 'm8-s15-h',
      type: 'heading',
      level: 2,
      text: "15. Founder's Final Thought",
    },
    {
      id: 'm8-s15-note',
      type: 'note',
      variant: 'blue',
      label: 'EXECUTION OVER ILLUSION',
      text: "You do not need to look like a big company on your first day — you don't need a massive office, 100 employees or an expensive app. You need to understand a real problem, develop a useful solution, test assumptions and learn faster than you make expensive mistakes. Think big, think differently, be ambitious — just don't let imagination become an excuse to avoid execution. **A crazy idea becomes a business only when someone is willing to test it, improve it and take responsibility for making it work.** I'll see you in the next module, Founder!",
    },
  ],
  summary: [
    'An unusual idea needs disciplined execution to become a business.',
    'Lean entrepreneurship focuses on reducing waste and learning quickly.',
    'Build-Measure-Learn turns assumptions into experiments and evidence.',
    'An MVP is a useful minimum version for testing important assumptions, not a low-quality final product.',
    'Measure customer behaviour rather than depending only on compliments and vanity metrics.',
    'Pivot when meaningful evidence shows that your current direction needs to change.',
    'Prioritise the assumptions that could cause the greatest damage.',
    'Use design thinking to balance human desirability, technical feasibility and business viability.',
    'Start with available resources when practical, but never compromise on essential responsibilities.',
    'Your first experiment does not need to create a successful company. It needs to teach you something valuable about building one.',
  ],
  references: [],
};
