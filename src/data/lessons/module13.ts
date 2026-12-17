import type { Lesson } from '@/types';

export const MODULE_13_LESSON_01: Partial<Lesson> = {
  title: 'The Art & Science of Selling: Turning Opportunities into Customers',
  description:
    'Master consultative selling, the EPEEX L.L.L.P.C. 5-Stage Sales Conversation, BANT & SPIN Selling discovery, Sales Pipelines, and core Sales Metrics (Conversion Rate, Deal Size, CAC, Sales Velocity).',
  readingTime: 24,
  contentBlocks: [
    // Introduction
    {
      id: 'm13-l1-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm13-l1-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Before we begin, I want you to change the way you think about sales. Imagine two business owners: the first immediately says, *\"Our product is the best. We have excellent quality, affordable pricing and amazing features. You should buy it today.\"* The second asks, *\"What are you currently struggling with? How are you managing it? What happens when this problem occurs? And what would a better solution look like for you?\"* You trust the second owner because the first is trying to sell a product while the second is trying to **understand a person**. That difference is the beginning of professional selling.",
    },

    // 01. What Is Sales, Really?
    {
      id: 'm13-l1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is Sales, Really?',
    },
    {
      id: 'm13-l1-s1-p1',
      type: 'paragraph',
      text: 'Sales is the structured process of understanding a potential customer’s needs, demonstrating relevant value, reducing uncertainty and helping the customer make a buying decision. A business can have an excellent product, a beautiful website, strong marketing campaigns, and thousands of followers—but if nobody purchases, it still has a serious problem. Attention, interest, and even *"This looks interesting"* are not revenue. A sale happens when a customer makes a genuine buying commitment.',
    },
    {
      id: 'm13-l1-s1-note',
      type: 'note',
      label: 'Core Principle',
      text: '**Sales is not about making someone buy something.** It is about helping the right customer recognise why a particular solution is worth buying.',
    },
    {
      id: 'm13-l1-s1-p2',
      type: 'paragraph',
      text: 'A customer walking into a pharmacy asking for a medicine is a straightforward transaction. Selling inventory management software to that pharmacy owner—helping them evaluate whether it reduces stock-related problems, fits their budget, and works for staff—is **consultative selling**.',
    },

    // 02. Sales vs Marketing
    {
      id: 'm13-l1-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Sales vs Marketing: Understand the Difference',
    },
    {
      id: 'm13-l1-s2-table',
      type: 'table',
      headers: ['Marketing', 'Sales'],
      rows: [
        ['Creates awareness', 'Builds a buying conversation'],
        ['Attracts potential customers', 'Identifies suitable prospects'],
        ['Communicates brand value', 'Demonstrates relevant value'],
        ['Generates leads', 'Converts qualified opportunities'],
        ['Builds market interest', 'Secures customer commitment'],
      ],
    },
    {
      id: 'm13-l1-s2-p1',
      type: 'paragraph',
      text: "For example, a website development business publishes its site, runs ads, and shares projects (Marketing). When a prospect submits an enquiry, the sales process begins—understanding requirements, discussing the solution, presenting a proposal, and agreeing.",
    },
    {
      id: 'm13-l1-s2-note',
      type: 'note',
      variant: 'amber',
      label: 'Remember',
      text: '**Marketing opens the door. Sales helps the right customer walk through it.**',
    },

    // 03. The Psychology of Buying
    {
      id: 'm13-l1-s3-h',
      type: 'heading',
      level: 2,
      text: '03. The Psychology of Buying: Why Do People Actually Purchase?',
    },
    {
      id: 'm13-l1-s3-p1',
      type: 'paragraph',
      text: 'Customers do not buy products only for features—they buy **outcomes**: communication/productivity (smartphone), financial visibility (accounting software), expertise (consultant), or fewer stock errors and delays (pharmacy inventory software). Four important buying factors:',
    },
    {
      id: 'm13-l1-s3-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Need:** Does the customer have a problem or a reason to purchase?',
        '**2. Trust:** Does the customer believe your business can deliver what it promises?',
        '**3. Value:** Does the expected benefit justify the price, time and effort?',
        '**4. Risk:** What could go wrong if the customer makes this decision?',
      ],
    },
    {
      id: 'm13-l1-s3-p2',
      type: 'paragraph',
      text: '**The Hidden Competitor — Doing Nothing:** Your competitor is not always another company—sometimes it is the customer’s existing method (e.g., a pharmacy owner’s notebook). It isn’t perfect, but it is familiar, inexpensive, and part of the daily routine. A good sales conversation discusses both the cost of staying with the current situation and the value of changing it.',
    },

    // 04. The EPEEX 5-Stage Sales Conversation (L.L.L.P.C.)
    {
      id: 'm13-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. The EPEEX 5-Stage Sales Conversation (L.L.L.P.C.)',
    },
    {
      id: 'm13-l1-s4-p1',
      type: 'paragraph',
      text: 'An original EPEEX teaching framework to structure customer conversations (not an inflexible sequence):',
    },
    {
      id: 'm13-l1-s4-flow',
      type: 'flow',
      title: 'LISTEN → LOCATE → LINK → PROVE → COMMIT',
      steps: [
        {
          label: 'Stage 1 — LISTEN',
          detail: 'Understand what the customer wants to achieve, current process, and what works/doesn’t work before presenting.',
        },
        {
          label: 'Stage 2 — LOCATE',
          detail: 'Dig past symptoms ("inventory is difficult") to locate the real root issue (expiries, blocked cash, inaccurate records, slow counts).',
        },
        {
          label: 'Stage 3 — LINK',
          detail: 'Connect a relevant capability directly to the located problem—never list random features.',
        },
        {
          label: 'Stage 4 — PROVE',
          detail: 'Provide evidence: live demo, working prototype, pilot, case study, honest testimonials or transparent pricing (never invent reviews or stats).',
        },
        {
          label: 'Stage 5 — COMMIT',
          detail: 'Agree on a clear next step—demo, proposal, trial, project scope, or signed contract—without pressuring.',
        },
      ],
    },

    // 05. The Professional Sales Process
    {
      id: 'm13-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. The Professional Sales Process (6 Pipeline Stages)',
    },
    {
      id: 'm13-l1-s5-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Stage 1 — Prospecting:** Identify people or organisations who genuinely need your offering (directories, referrals, LinkedIn, events, website enquiries—e.g., MERO targeting businesses with no or outdated websites).',
        '**Stage 2 — Lead Qualification (BANT + Fit):** Check **Need**, **Budget**, **Authority**, **Timing**, and **Fit** so you focus on real opportunities without rejecting leads prematurely.',
        "**Stage 3 — Discovery (Neil Rackham's SPIN Selling):** Ask natural questions covering **Situation** (current inventory tracking), **Problem** (stock mismatches/expiries), **Implication** (impact on purchasing and operations), and **Need-Payoff** (value of systematic monitoring).",
        '**Stage 4 — Solution Presentation:** Present the problem, proposed solution, how it works, expected benefits, pricing, implementation/support, and limitations—focusing on features that matter to this customer.',
        '**Stage 5 — Proposal and Follow-Up:** Written B2B proposal stating scope, deliverables, pricing, payment terms, timeline, responsibilities, support/maintenance, and validity—followed up with clarity, not pressure.',
        '**Stage 6 — Conversion and Handover:** Confirm commercial terms, complete documentation, and hand over requirements cleanly to delivery/operations so the customer receives what was promised.',
      ],
    },

    // 06. Understanding the Sales Pipeline
    {
      id: 'm13-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Understanding the Sales Pipeline',
    },
    {
      id: 'm13-l1-s6-table',
      type: 'table',
      headers: ['Pipeline Stage (Illustrative)', 'Potential Customers'],
      rows: [
        ['New leads', '100'],
        ['Qualified leads', '50'],
        ['Discovery completed', '30'],
        ['Proposals sent', '20'],
        ['Customers converted', '8'],
      ],
    },
    {
      id: 'm13-l1-s6-p1',
      type: 'paragraph',
      text: 'Here, 8 of 100 leads converted (**8% conversion rate**). Don’t judge the entire sales system by one number: if 100 enquire and only 10 qualify, lead quality is weak; if 50 qualify and only 8 buy, investigate pricing, trust, product fit, presentation, or follow-up.',
    },

    // 07. Important Sales Metrics
    {
      id: 'm13-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Important Sales Metrics Every Founder Should Understand',
    },
    {
      id: 'm13-l1-s7-f1',
      type: 'formula',
      label: 'Five Core Sales Metrics',
      lines: [
        {
          label: '1. Lead-to-Customer Conversion Rate (8 ÷ 100 = 8%)',
          expression: 'Conversion Rate = (Customers Converted ÷ Total Leads) × 100',
          tone: 'blue',
        },
        {
          label: '2. Average Deal Size',
          expression: 'Average Deal Size = Total Revenue from Closed Deals ÷ Number of Closed Deals',
          tone: 'green',
        },
        {
          label: '4. Customer Acquisition Cost (CAC) — alongside 3. Sales Cycle Length (avg time to convert)',
          expression: 'CAC = Total Sales & Marketing Acquisition Costs ÷ Number of New Customers Acquired',
          tone: 'white',
        },
        {
          label: '5. Sales Velocity (how quickly pipeline generates revenue)',
          expression: 'Sales Velocity = (Opportunities × Average Deal Value × Win Rate) ÷ Average Sales Cycle Length',
          tone: 'blue',
        },
      ],
    },

    // 08. Real-World Business Lessons
    {
      id: 'm13-l1-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Real-World Business Lessons: How Different Companies Approach Sales',
    },
    {
      id: 'm13-l1-s8-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Salesforce — Selling a Business Outcome:** Popularised cloud subscription CRM—customers buy convenience, accessibility, and business capability, not merely software infrastructure.',
        '**HubSpot — Educating Before Selling:** Inbound educational content and useful resources attract buyers and help them understand their problem before a direct sales conversation.',
        '**Tesla — Demonstrating the Product Experience:** Direct-to-consumer control integrates product information, purchase, and ownership into one cohesive experience.',
      ],
    },

    // 09. Common Sales Mistakes
    {
      id: 'm13-l1-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Common Sales Mistakes That Destroy Opportunities',
    },
    {
      id: 'm13-l1-s9-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Mistake 1 — Talking more than listening:** A long presentation cannot replace understanding customer needs.',
        '**Mistake 2 — Selling features instead of outcomes:** Explain how specs improve the customer’s situation.',
        '**Mistake 3 — Contacting everyone:** Unsuitable leads waste more time than a smaller list of relevant prospects.',
        '**Mistake 4 — Making promises you cannot fulfil:** Never promise unrealistic delivery times, guaranteed results, or missing capabilities.',
        '**Mistake 5 — Giving discounts too early:** Cutting price before understanding concerns weakens your value proposition unnecessarily.',
        '**Mistake 6 — Ignoring existing customers:** Good delivery, support, and relationships drive repeat purchases and referrals.',
      ],
    },

    // 10. The EPEEX Founder Challenge
    {
      id: 'm13-l1-s10-h',
      type: 'heading',
      level: 2,
      text: '10. The EPEEX Founder Challenge — Build Your First Sales System',
    },
    {
      id: 'm13-l1-s10-p1',
      type: 'paragraph',
      text: 'Imagine you run a small website development service (business websites, landing pages, enquiry forms, showcases, maintenance) aiming for your first 3 paying customers. Create a one-page document titled **MY FIRST SALES SYSTEM**:',
    },
    {
      id: 'm13-l1-s10-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Part A — Identify Prospects:** Find 10 real businesses needing a better website (name, industry, online presence, one business problem, relevance).',
        '**Part B — Qualify Opportunities:** Evaluate 5 businesses on Need, Budget possibility, Decision-maker, Buying timeline, and Service fit (mark unknowns clearly).',
        '**Part C — Prepare a Sales Conversation:** Write 5 questions to ask before presenting your service using the EPEEX L.L.L.P.C. framework.',
        '**Part D — Create a Solution:** Prepare a short proposal for 1 business (problem, recommended solution, deliverables, price, delivery timeline, support terms).',
        '**Part E — Practise:** Speak with 1 real business owner (with permission, no pressure) and record what you learned, misunderstood, customer concerns, and what to improve.',
      ],
    },

    // Closing Thought
    {
      id: 'm13-l1-final-h',
      type: 'heading',
      level: 2,
      text: 'A Different Way to Think About Sales',
    },
    {
      id: 'm13-l1-final-note',
      type: 'note',
      variant: 'amber',
      label: 'Founder Takeaway',
      text: 'Eventually you must sit across from a real customer and answer: **"Why should I choose your business?"** Give a clear explanation of the problem you solve, the value you create, and why they can trust you. **Your next step is not to become a persuasive speaker—it is to become someone who understands customers well enough to offer the right solution.**',
    },
  ],
  summary: [
    'Sales is helping the right customer recognise why a solution is worth buying—attention and followers are not revenue until a commitment is made.',
    'Marketing opens the door by generating awareness and leads; Sales converts qualified opportunities through consultative conversations.',
    'Customers buy outcomes, driven by Need, Trust, Value, and Risk—and your hidden competitor is often the customer’s habit of doing nothing.',
    'The EPEEX L.L.L.P.C. Framework (Listen → Locate → Link → Prove → Commit) structures customer-first sales conversations.',
    'A repeatable sales pipeline—using BANT qualification and SPIN Selling discovery—helps diagnose exactly where and why prospects drop out.',
    'Track Lead-to-Customer Conversion Rate, Average Deal Size, Sales Cycle Length, CAC, and Sales Velocity to improve sales performance.',
  ],
  references: [],
};

export const MODULE_13_LESSON_02: Partial<Lesson> = {
  title: 'Negotiation, Persuasion & Closing the Deal',
  description:
    'Apply Harvard principled negotiation, BATNA & ZOPA, Cialdini’s 7 principles of influence, Chris Voss’s tactical empathy, discount economics, Give-to-Get, closing techniques, and the EPEEX D.E.A.L. Framework.',
  readingTime: 26,
  contentBlocks: [
    {
      id: 'm13-l2-obj',
      type: 'objectives',
      items: [
        'Explain negotiation and distinguish it from persuasion and manipulation.',
        'Apply the Harvard principled negotiation approach to business situations.',
        'Understand BATNA, ZOPA, reservation price and negotiation leverage.',
        'Use ethical persuasion and tactical empathy in customer conversations.',
        'Handle price objections, discount requests and difficult customer responses.',
        'Apply practical closing techniques and secure clear commercial commitments.',
        'Develop a negotiation strategy that protects profitability and customer relationships.',
      ],
    },

    // Introduction
    {
      id: 'm13-l2-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm13-l2-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Suppose your software product is priced at ₹30,000, and a business owner says: *\"Your competitor is offering something similar for ₹18,000. If you can do it for ₹15,000, we can finalise today.\"* Reducing your price immediately loses margin; negotiating too aggressively destroys trust. The objective is not to defeat the other person.",
    },
    {
      id: 'm13-l2-intro-note',
      type: 'note',
      label: 'Core Objective',
      text: '**The objective is to reach an agreement that creates value, protects your business and makes commercial sense for both sides.**',
    },

    // 01. What Is Negotiation?
    {
      id: 'm13-l2-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is Negotiation?',
    },
    {
      id: 'm13-l2-s1-p1',
      type: 'paragraph',
      text: 'Negotiation is a structured discussion between two or more parties who have different interests, priorities or expectations and are trying to reach an acceptable agreement—happening across customer pricing, supplier payment terms, investor terms, employee salaries, and partner distribution rights.',
    },
    {
      id: 'm13-l2-s1-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Negotiation:** Both parties discuss conditions and attempt to reach an agreement.',
        '**Persuasion:** Communicating reasons, evidence and value to help another person consider your proposal (e.g., showing a genuine case study).',
        '**Manipulation:** Using deception, hidden pressure or misleading info (e.g., creating a fake testimonial).',
      ],
    },
    {
      id: 'm13-l2-s1-note',
      type: 'note',
      variant: 'amber',
      label: 'EPEEX Principle',
      text: '**Influence the decision through value and evidence, never through deception.**',
    },

    // 02. The Harvard Approach
    {
      id: 'm13-l2-s2-h',
      type: 'heading',
      level: 2,
      text: '02. The Harvard Approach: Negotiate on Interests, Not Positions',
    },
    {
      id: 'm13-l2-s2-p1',
      type: 'paragraph',
      text: 'From Roger Fisher, William Ury and Bruce Patton (*Getting to Yes*), principled negotiation moves beyond clashing positions ("I won’t pay over ₹20,000" vs "I cannot go below ₹28,000") to underlying interests (customer wants limited budget, professional website, no surprise charges, reliable timeline; you want cost coverage, fair pay, manageable scope, profitable relationship)—for example, offering a smaller website package for ₹20,000 while keeping the ₹30,000 package unchanged.',
    },
    {
      id: 'm13-l2-s2-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Separate the People from the Problem:** Do not turn a commercial disagreement into a personal conflict; remain respectful and focus on the issue.',
        '**2. Focus on Interests, Not Positions:** Ask why a particular price, deadline or condition matters before responding.',
        '**3. Create Options for Mutual Gain:** Explore different packages, reduced scope, phased delivery, payment schedules or added support instead of raw price cuts.',
        '**4. Use Objective Criteria:** Base proposals on market prices, development hours, material costs, industry benchmarks, complexity and contractual requirements.',
      ],
    },
    {
      id: 'm13-l2-s2-p2',
      type: 'paragraph',
      text: "**A founder's lesson:** The smartest negotiation is often the one that changes the structure of the deal instead of simply changing the price.",
    },

    // 03. BATNA & ZOPA
    {
      id: 'm13-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Understand BATNA & ZOPA: Your Power to Walk Away',
    },
    {
      id: 'm13-l2-s3-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**BATNA (Best Alternative to a Negotiated Agreement):** Your best realistic alternative if no agreement is reached (e.g., MERO focusing on other qualified prospects or selling a smaller package rather than accepting unlimited revisions and unrealistic deadlines).',
        '**Reservation Point:** The least favourable deal you will accept before choosing your BATNA (e.g., ₹23,000—never share your absolute minimum upfront).',
        '**Aspiration Point:** The ambitious but realistic outcome you would like to achieve (e.g., ₹30,000).',
      ],
    },
    {
      id: 'm13-l2-s3-table',
      type: 'table',
      headers: ['Your Business (Minimum)', 'ZOPA (Zone of Possible Agreement)', 'Customer (Maximum)'],
      rows: [['₹23,000 minimum', '₹23,000 – ₹27,000 overlap', '₹27,000 maximum']],
    },
    {
      id: 'm13-l2-s3-p1',
      type: 'paragraph',
      text: 'If the customer cannot pay more than ₹18,000 and your minimum is ₹23,000, there is no price overlap unless you adjust scope, payment terms or deliverables. If no acceptable solution exists, walking away may be right: **Remember: A signed contract is not automatically a good deal.**',
    },

    // 04. Cialdini's Seven Principles
    {
      id: 'm13-l2-s4-h',
      type: 'heading',
      level: 2,
      text: "04. The Psychology of Persuasion: Cialdini's 7 Principles",
    },
    {
      id: 'm13-l2-s4-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Reciprocity:** Return genuine value received (e.g., offering a useful free workflow assessment before presenting a paid solution—without pressuring).',
        '**2. Scarcity:** Genuine capacity limits increase perceived value (never invent fake deadlines or fake limited offers).',
        '**3. Authority:** Credible certifications, technical expertise and verifiable experience build confidence.',
        '**4. Social Proof:** Verified customer reviews, genuine testimonials, case studies and public ratings (never fabricate social proof).',
        '**5. Commitment and Consistency:** Small genuine steps (attending a demo → considering a paid pilot) create natural momentum.',
        '**6. Liking:** Respectful, approachable, reliable communication builds rapport.',
        '**7. Unity:** Shared identity or deep understanding of challenges in the same industry strengthens connection.',
      ],
    },
    {
      id: 'm13-l2-s4-p1',
      type: 'paragraph',
      text: "Use these principles to communicate genuine value, not to bypass a customer's judgement.",
    },

    // 05. Tactical Empathy
    {
      id: 'm13-l2-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Tactical Empathy (Chris Voss, Never Split the Difference)',
    },
    {
      id: 'm13-l2-s5-p1',
      type: 'paragraph',
      text: "Tactical empathy means understanding and acknowledging another person's perspective, emotions and concerns without necessarily agreeing with their position:",
    },
    {
      id: 'm13-l2-s5-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Technique 1 — Mirroring:** Repeat a few important words ("Too expensive?") to invite natural clarification.',
        '**Technique 2 — Labelling:** Identify the emotion or concern ("It sounds like delivery reliability is a major concern for you.").',
        '**Technique 3 — Calibrated Questions:** Ask open-ended questions ("How would you like the project structured?", "What would make this investment worthwhile?", "How can we meet your requirements within this budget?", "What concerns need resolving before moving forward?").',
        '**Technique 4 — Summarising:** Recap budget, timeline and post-launch support needs to confirm shared understanding before proposing.',
      ],
    },

    // 06. Handling Price Objections
    {
      id: 'm13-l2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Handling Price Objections Without Destroying Value',
    },
    {
      id: 'm13-l2-s6-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**"Your Price Is Too High."** Ask what they are comparing our package with so deliverables, support and overall scope are compared fairly before changing price.',
        '**"Your Competitor Is Cheaper."** Never insult competitors—offer to compare scope, delivery, support and features fairly.',
        '**"Give Me a Discount."** Explore a different package or adjusted project scope to match budget while keeping quality and timelines realistic.',
        '**"I Need Time to Think."** Ask which particular part of the proposal needs more clarity.',
        '**"I Need to Discuss This with My Partner."** Offer a concise proposal covering solution, pricing, timeline and deliverables so both decision-makers can review.',
      ],
    },

    // 07. Discount Economics & Give-to-Get
    {
      id: 'm13-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. The Art of Giving Discounts & The EPEEX Give-to-Get Principle',
    },
    {
      id: 'm13-l2-s7-table',
      type: 'table',
      headers: ['Illustrative Project Economics', 'Original', 'After 20% Discount'],
      rows: [
        ['Selling price', '₹30,000', '₹24,000'],
        ['Direct cost', '₹18,000', '₹18,000'],
        ['Contribution', '₹12,000', '₹6,000 (50% cut!)'],
      ],
    },
    {
      id: 'm13-l2-s7-note',
      type: 'note',
      label: 'EPEEX Give-to-Get Principle',
      text: '**If you give something, understand what your business receives in return:** discount for a larger order, reduced price for smaller scope, advance payment where appropriate, longer-term contract, or an agreed genuine case study/referral. Keep every exchange clear, voluntary and documented.',
    },

    // 08. Closing the Deal
    {
      id: 'm13-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Closing the Deal: Turning Agreement into Action',
    },
    {
      id: 'm13-l2-s8-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Direct Close:** *"Would you like us to proceed with the project?"*',
        '**2. Summary Close:** Recap the agreed deliverables, design, and support for the agreed price and ask to move forward.',
        '**3. Alternative Close:** Offer two genuinely suitable options (Standard vs Advanced package) without artificial pressure.',
        '**4. Trial Close:** *"Does this solution address the main concerns we discussed?"*',
        '**5. Next-Step Close:** *"What would be the most useful next step to help you make a decision?"*',
      ],
    },

    // 09. EPEEX D.E.A.L. Framework
    {
      id: 'm13-l2-s9-h',
      type: 'heading',
      level: 2,
      text: '09. The EPEEX Deal Clarity Framework (D.E.A.L.)',
    },
    {
      id: 'm13-l2-s9-flow',
      type: 'flow',
      title: 'D → E → A → L (Discover → Evaluate → Align → Lock)',
      steps: [
        { label: 'D — DISCOVER', detail: "Understand the other party's interests, concerns, priorities and expectations before making offers." },
        { label: 'E — EVALUATE', detail: 'Know your target outcome, reservation point, BATNA, costs, margins, capacity and commercial risks.' },
        { label: 'A — ALIGN', detail: 'Find mutual value across price, scope, payment terms, timelines, deliverables and support.' },
        { label: 'L — LOCK THE AGREEMENT', detail: 'Document scope, price, payment schedule, delivery date, responsibilities, revision limits, support and cancellation terms.' },
      ],
    },

    // 10. Beyond Closing
    {
      id: 'm13-l2-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Beyond Closing: Customer Retention and Long-Term Relationships',
    },
    {
      id: 'm13-l2-s10-f1',
      type: 'formula',
      label: 'Customer Retention Rate Formula',
      lines: [
        {
          label: 'Tracks existing customers retained (excluding newly acquired customers)',
          expression: 'Retention Rate = ((Ending Customers − New Customers) ÷ Starting Customers) × 100',
          tone: 'blue',
        },
      ],
    },
    {
      id: 'm13-l2-s10-p1',
      type: 'paragraph',
      text: 'Track **Retention Rate**, **Customer Lifetime Value (CLV)**, and **Churn Rate** to see whether you build lasting relationships or one-time buyers. **Adobe’s** shift to Creative Cloud subscriptions shows recurring models depend on ongoing updates and continued customer value—a subscription payment does not automatically create loyalty.',
    },

    // 11. What If the Customer Is Not a Good Fit?
    {
      id: 'm13-l2-s11-h',
      type: 'heading',
      level: 2,
      text: '11. What If the Customer Is Not a Good Fit?',
    },
    {
      id: 'm13-l2-s11-p1',
      type: 'paragraph',
      text: 'Do not accept huge scope at tiny prices, unlimited changes, unrealistic deadlines or unclear payment terms just for revenue. Evaluate **Commercial Fit**, **Operational Fit**, **Strategic Fit**, and **Relationship Fit**—sometimes politely declining protects your business from the wrong commitments.',
    },

    // 12. The EPEEX Founder Challenge
    {
      id: 'm13-l2-s12-h',
      type: 'heading',
      level: 2,
      text: '12. The EPEEX Founder Challenge — Negotiate Your First Business Deal',
    },
    {
      id: 'm13-l2-s12-p1',
      type: 'paragraph',
      text: 'Your digital agency quotes ₹30,000 for a business website. The prospect responds: *"I have a budget of ₹20,000. Another agency offered a cheaper package. I also want unlimited revisions and free maintenance for one year."*',
    },
    {
      id: 'm13-l2-s12-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Part A — Understand the Customer:** Identify real needs, reason for ₹20,000 budget, what "unlimited revisions" means, biggest concern and final decision-maker (separate confirmed facts from assumptions).',
        '**Part B — Protect Your Business:** Prepare target price, minimum terms, estimated delivery costs, BATNA and 3 unacceptable conditions.',
        '**Part C — Create Three Possible Offers:** Offer A (Standard ₹30,000), Offer B (Reduced-Scope Budget), Offer C (Flexible payment/delivery scope) with clear inclusions & exclusions.',
        '**Part D — Prepare Your Responses:** Write principled, empathetic responses to all 5 customer statements ("Your price is too high", "Competitor is cheaper", "Unlimited revisions", "Free maintenance", "Confirm next week") using D.E.A.L.',
        '**Part E — Finalise the Deal:** Prepare a 1-page commercial agreement summary (requirements, package, price, deliverables, payment schedule, timeline, revision policy, maintenance/support, next steps).',
      ],
    },

    // Final Perspective
    {
      id: 'm13-l2-final-h',
      type: 'heading',
      level: 2,
      text: 'Final Perspective: The Founder Must Learn to Negotiate',
    },
    {
      id: 'm13-l2-final-note',
      type: 'note',
      variant: 'amber',
      label: 'Final Thought',
      text: "Understand before responding, prepare before negotiating, use evidence instead of ego, protect the value of your work, keep promises realistic and put important agreements in writing. **Never become so desperate to close a deal that you forget why you started the business in the first place.**",
    },
  ],
  summary: [
    'Negotiation aims for a mutually workable, profitable agreement—persuasion uses genuine evidence, while manipulation relies on deception.',
    'Harvard principled negotiation focuses on interests over positions, separates people from the problem, creates mutual-gain options, and uses objective criteria.',
    'Knowing your BATNA, Reservation Point, Aspiration Point, and ZOPA gives you clarity on when to adjust scope and when to walk away.',
    'Use Cialdini’s 7 principles of influence and Chris Voss’s tactical empathy (Mirroring, Labelling, Calibrated Questions, Summarising) ethically.',
    'Never cut price blindly: a 20% discount can cut contribution by 50%—apply the Give-to-Get Principle and adjust scope or terms instead.',
    'Use the EPEEX D.E.A.L. Framework (Discover → Evaluate → Align → Lock) and protect your business by declining poor-fit commitments.',
  ],
  references: [],
};

export const MODULE_13_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision: Sales, Negotiation & Customer Acquisition',
  description:
    'Synthesise Module 13: Consultative Selling, EPEEX L.L.L.P.C., SPIN Selling, Sales Pipeline Metrics, Harvard Principled Negotiation, BATNA & ZOPA, Cialdini, Tactical Empathy, Discount Economics, and EPEEX D.E.A.L.',
  readingTime: 10,
  contentBlocks: [
    // Welcome
    {
      id: 'm13-sr-intro-h',
      type: 'heading',
      level: 2,
      text: 'Welcome to Module 13 Smart Revision',
    },
    {
      id: 'm13-sr-intro-p1',
      type: 'paragraph',
      text: 'Hi Founder! Welcome to your Module 13 Smart Revision. Over the last two lessons, we explored an important reality of business: having a great product is not enough. A business must know how to find customers, understand their requirements, communicate value, negotiate fairly and convert opportunities into profitable relationships. Let’s bring everything together.',
    },

    // 01. Understanding Sales
    {
      id: 'm13-sr-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Understanding Sales',
    },
    {
      id: 'm13-sr-s1-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Marketing:** Creates awareness and demand.',
        '**Sales:** Converts suitable opportunities into customers.',
        '**Customer Experience:** Builds satisfaction, retention and future relationships.',
      ],
    },
    {
      id: 'm13-sr-s1-p1',
      type: 'paragraph',
      text: 'A customer does not simply purchase features. They purchase the value and outcomes they expect those features to deliver.',
    },

    // 02. The EPEEX 5-Stage Sales Conversation
    {
      id: 'm13-sr-s2-h',
      type: 'heading',
      level: 2,
      text: '02. The EPEEX 5-Stage Sales Conversation (L.L.L.P.C.)',
    },
    {
      id: 'm13-sr-s2-flow',
      type: 'flow',
      title: 'LISTEN → LOCATE → LINK → PROVE → COMMIT',
      steps: [
        { label: 'Listen', detail: "Understand the customer's situation." },
        { label: 'Locate', detail: 'Identify the actual problem.' },
        { label: 'Link', detail: 'Connect your solution to that problem.' },
        { label: 'Prove', detail: 'Demonstrate credibility through evidence.' },
        { label: 'Commit', detail: 'Agree on a clear next step.' },
      ],
    },

    // 03. The Professional Sales Process
    {
      id: 'm13-sr-s3-h',
      type: 'heading',
      level: 2,
      text: '03. The Professional Sales Process & SPIN Selling',
    },
    {
      id: 'm13-sr-s3-compare',
      type: 'compare',
      leftTitle: '6-Stage Repeatable Sales Process',
      leftItems: [
        '1. Prospecting — Identify potential customers.',
        '2. Qualification — Evaluate need, budget, authority, timing and fit.',
        "3. Discovery — Understand the customer's actual requirements.",
        '4. Presentation — Demonstrate the relevant solution.',
        '5. Proposal — Communicate scope, pricing and terms.',
        '6. Conversion — Secure the agreement and complete handover.',
      ],
      rightTitle: 'SPIN Selling',
      rightItems: [
        'Situation — Current circumstances.',
        'Problem — Difficulties and dissatisfaction.',
        'Implication — Consequences of the problem.',
        'Need-Payoff — Value of solving it.',
      ],
    },

    // 04. Sales Pipeline & Performance
    {
      id: 'm13-sr-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Sales Pipeline & Performance',
    },
    {
      id: 'm13-sr-s4-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Conversion Rate:** Percentage of leads that become customers.',
        '**Average Deal Size:** Average revenue per closed deal.',
        '**Sales Cycle:** Time required to close a deal.',
        '**CAC:** Average cost of acquiring a customer.',
        '**Sales Velocity:** How quickly opportunities generate revenue.',
      ],
    },
    {
      id: 'm13-sr-s4-p1',
      type: 'paragraph',
      text: 'A founder should not only ask, "How many customers did we get?" Ask, **"At which stage are we losing potential customers, and why?"**',
    },

    // 05. Negotiation Fundamentals
    {
      id: 'm13-sr-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Negotiation Fundamentals',
    },
    {
      id: 'm13-sr-s5-compare',
      type: 'compare',
      leftTitle: 'Getting to Yes (4 Principles)',
      leftItems: [
        '1. Separate people from the problem.',
        '2. Focus on interests, not positions.',
        '3. Create options for mutual gain.',
        '4. Use objective criteria.',
      ],
      rightTitle: '4 Important Negotiation Terms',
      rightItems: [
        'BATNA — Best alternative if negotiation fails.',
        'Reservation Point — Least favourable deal you are willing to accept.',
        'Aspiration Point — Your desired negotiation outcome.',
        'ZOPA — The range where both parties may reach an agreement.',
      ],
    },

    // 06. The Psychology of Persuasion
    {
      id: 'm13-sr-s6-h',
      type: 'heading',
      level: 2,
      text: '06. The Psychology of Persuasion & Tactical Empathy',
    },
    {
      id: 'm13-sr-s6-compare',
      type: 'compare',
      leftTitle: "Robert Cialdini's 7 Principles",
      leftItems: [
        '1. Reciprocity',
        '2. Scarcity',
        '3. Authority',
        '4. Social Proof',
        '5. Commitment and Consistency',
        '6. Liking',
        '7. Unity',
      ],
      rightTitle: "Chris Voss's Tactical Empathy",
      rightItems: [
        'Mirroring — Repeat important words to encourage clarification.',
        'Labelling — Acknowledge a possible concern or emotion.',
        'Calibrated Questions — Ask open-ended questions.',
        'Summarising — Confirm understanding of the other party.',
      ],
    },

    // 07. Price Negotiation & Commercial Thinking
    {
      id: 'm13-sr-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Price Negotiation & Commercial Thinking',
    },
    {
      id: 'm13-sr-s7-table',
      type: 'table',
      headers: ['Particulars', 'Original', 'Discounted (20% Off)'],
      rows: [
        ['Selling price', '₹30,000', '₹24,000'],
        ['Direct cost', '₹18,000', '₹18,000'],
        ['Contribution', '₹12,000', '₹6,000 (50% drop!)'],
      ],
    },
    {
      id: 'm13-sr-s7-note',
      type: 'note',
      label: 'EPEEX Give-to-Get Principle',
      text: '**If you give something, understand what your business receives in return.** Consider adjusting project scope, order size, payment terms or support arrangements instead of reducing price automatically.',
    },

    // 08 & 09. Closing & EPEEX D.E.A.L.
    {
      id: 'm13-sr-s8-h',
      type: 'heading',
      level: 2,
      text: '08 & 09. Closing the Deal & The EPEEX D.E.A.L. Framework',
    },
    {
      id: 'm13-sr-s8-p1',
      type: 'paragraph',
      text: 'Closing approaches: **Direct Close**, **Summary Close**, **Alternative Close**, **Trial Close**, and **Next-Step Close**. Structure negotiations using **DISCOVER → EVALUATE → ALIGN → LOCK** so scope, pricing, payment terms, timelines, responsibilities and support are documented clearly.',
    },

    // 10. Beyond the First Sale
    {
      id: 'm13-sr-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Beyond the First Sale',
    },
    {
      id: 'm13-sr-s10-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Retention Rate:** How many existing customers remain.',
        '**Customer Lifetime Value:** The estimated value generated over a customer relationship.',
        '**Churn Rate:** The percentage of customers who stop using a service.',
      ],
    },

    // Your Founder's Checkpoint
    {
      id: 'm13-sr-chk-h',
      type: 'heading',
      level: 2,
      text: "Your Founder's Checkpoint",
    },
    {
      id: 'm13-sr-chk-list',
      type: 'list',
      style: 'numbered',
      items: [
        'Why is sales different from marketing?',
        'How does the EPEEX 5-Stage Sales Conversation work?',
        'What is the difference between a lead and a qualified opportunity?',
        'What are BATNA and ZOPA?',
        'Why should a founder avoid reducing prices too quickly?',
        'How can tactical empathy improve a negotiation?',
        'What should a professional sales agreement include?',
        'Why is customer retention important for long-term growth?',
      ],
    },
    {
      id: 'm13-sr-chk-p1',
      type: 'paragraph',
      text: 'Complete the **MY FIRST SALES SYSTEM** assignment from Lesson 01 and the **Negotiate Your First Business Deal** assignment from Lesson 02.',
    },

    // Note Before Next Module
    {
      id: 'm13-sr-next-h',
      type: 'heading',
      level: 2,
      text: 'A Note Before the Next Module',
    },
    {
      id: 'm13-sr-next-note',
      type: 'note',
      label: 'Milestone · 13 of 24 Modules Completed',
      text: 'Founder, you have now completed 13 of the 24 modules! Knowing how to sell a product is only one part of running a company—you must also understand the money entering and leaving your business. **Next: Module 14 — Financial Literacy & Accounting**—learning how to read the language of business: finance.',
    },
  ],
  references: [],
};
