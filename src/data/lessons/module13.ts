import type { Lesson } from '@/types';

export const MODULE_13_LESSON_01: Partial<Lesson> = {
  title: 'The Art & Science of Selling: Turning Opportunities into Customers',
  description:
    'Master consultative selling, the EPEEX L.L.L.P.C. 5-Stage Sales Conversation, BANT & SPIN Selling discovery, Sales Pipelines, and core Sales Metrics (Conversion Rate, Deal Size, CAC, Sales Velocity).',
  readingTime: 21,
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
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Imagine two business owners. The first approaches a customer and immediately says: *\"Our product is the best—excellent quality, affordable pricing, amazing features. Buy it today.\"* The second asks: *\"What are you currently struggling with? How are you managing it? What happens when this problem occurs? What would a better solution look like?\"* You trust the second owner because they are trying to **understand a person**, not just push a product.",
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
      text: 'Sales is the structured process of understanding a potential customer’s needs, demonstrating relevant value, reducing uncertainty and helping the customer make a buying decision. Attention, interest and *"This looks interesting"* are not revenue—a sale happens when a customer makes a genuine buying commitment.',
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
      text: 'Handing a customer a requested medicine at a pharmacy is a straightforward transaction. Selling inventory management software to that pharmacy owner—answering whether it reduces stock issues, fits the budget and is easy for staff—is **consultative selling**.',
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
      text: 'Customers do not buy products for features alone—they buy **outcomes** (communication, financial visibility, fewer errors, saved time). Every buying decision rests on four factors:',
    },
    {
      id: 'm13-l1-s3-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Need:** Does the customer have a problem or reason to purchase?',
        '**Trust:** Does the customer believe your business can deliver what it promises?',
        '**Value:** Does the expected benefit justify the price, time and effort?',
        '**Risk:** What could go wrong if the customer makes this decision?',
      ],
    },
    {
      id: 'm13-l1-s3-p2',
      type: 'paragraph',
      text: '**The Hidden Competitor — Doing Nothing:** Often your biggest competitor is the customer’s existing method (e.g., a pharmacy owner’s familiar, inexpensive notebook). A good sales conversation discusses the cost of staying with the current situation as well as the value of changing it.',
    },

    // 04. The EPEEX 5-Stage Sales Conversation (L.L.L.P.C.)
    {
      id: 'm13-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. The EPEEX 5-Stage Sales Conversation (L.L.L.P.C.)',
    },
    {
      id: 'm13-l1-s4-flow',
      type: 'flow',
      title: 'LISTEN → LOCATE → LINK → PROVE → COMMIT',
      steps: [
        {
          label: '1. LISTEN',
          detail: 'Understand goals, current process and what is/isn’t working before pitching.',
        },
        {
          label: '2. LOCATE',
          detail: 'Dig past symptoms ("inventory is hard") to find the root issue (expiries, blocked cash, slow counts).',
        },
        {
          label: '3. LINK',
          detail: 'Connect the specific capability directly to the located problem—not a random feature dump.',
        },
        {
          label: '4. PROVE',
          detail: 'Back claims with a live demo, prototype, transparent pricing, trial or honest case study (never fabricate proof).',
        },
        {
          label: '5. COMMIT',
          detail: 'Agree on a clear next step—demo, proposal, trial, project scope or signed agreement—without pressure.',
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
        '**Stage 1 — Prospecting:** Find relevant prospects via directories, referrals, LinkedIn, events or website enquiries (e.g., MERO targeting local businesses with outdated or missing websites).',
        '**Stage 2 — Lead Qualification (BANT + Fit):** Check **Need**, **Budget**, **Authority**, **Timing** and **Fit** so you focus effort on real opportunities.',
        "**Stage 3 — Discovery (Neil Rackham's SPIN Selling):** Explore **Situation** (current setup), **Problem** (difficulties), **Implication** (operational/financial consequences) and **Need-Payoff** (value of solving it) naturally.",
        '**Stage 4 — Solution Presentation:** Present only the capabilities relevant to this customer, plus pricing, implementation, support and limitations.',
        '**Stage 5 — Proposal and Follow-Up:** Send a clear written proposal (scope, deliverables, pricing, payment terms, timeline, support, validity) and follow up with helpful clarity—not pressure.',
        '**Stage 6 — Conversion and Handover:** Confirm commercial terms, complete documentation and hand over requirements cleanly to delivery/operations.',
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
      text: 'A pipeline shows where prospects drop out: if 100 enquire and only 10 qualify, lead quality is the issue; if 50 qualify and only 8 buy, investigate pricing, trust, product fit, presentation or follow-up.',
    },

    // 07. Important Sales Metrics Every Founder Should Understand
    {
      id: 'm13-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Important Sales Metrics Every Founder Should Understand',
    },
    {
      id: 'm13-l1-s7-f1',
      type: 'formula',
      label: 'Core Sales Metrics & Formulas',
      lines: [
        {
          label: '1. Lead-to-Customer Conversion Rate (8 / 100 = 8%)',
          expression: 'Conversion Rate = (Customers Converted ÷ Total Leads) × 100',
          tone: 'blue',
        },
        {
          label: '2. Average Deal Size',
          expression: 'Average Deal Size = Total Revenue from Closed Deals ÷ Number of Closed Deals',
          tone: 'green',
        },
        {
          label: '4. Customer Acquisition Cost (CAC) — plus 3. Sales Cycle Length (avg time to close)',
          expression: 'CAC = Total Sales & Marketing Acquisition Costs ÷ New Customers Acquired',
          tone: 'white',
        },
        {
          label: '5. Sales Velocity (how fast pipeline generates revenue)',
          expression: 'Sales Velocity = (Opportunities × Avg Deal Value × Win Rate) ÷ Avg Sales Cycle Length',
          tone: 'blue',
        },
      ],
    },

    // 08. Real-World Business Lessons
    {
      id: 'm13-l1-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Real-World Business Lessons',
    },
    {
      id: 'm13-l1-s8-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Salesforce — Selling a Business Outcome:** Popularised cloud subscription CRM—customers buy convenience, accessibility and capability, not just software infrastructure.',
        '**HubSpot — Educating Before Selling:** Inbound education attracts buyers and helps them understand their problem before a direct sales call.',
        '**Tesla — Demonstrating the Product Experience:** Direct-to-consumer control turns information, purchase and ownership into one cohesive experience.',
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
        '**Mistake 1 — Talking more than listening:** Long pitches cannot replace understanding customer needs.',
        '**Mistake 2 — Selling features instead of outcomes:** Explain how specs improve the customer’s situation.',
        '**Mistake 3 — Contacting everyone:** Unsuitable leads waste time vs focused prospects.',
        '**Mistake 4 — Making promises you cannot fulfil:** Never promise unrealistic timelines or missing capabilities.',
        '**Mistake 5 — Giving discounts too early:** Cutting price before understanding concerns weakens perceived value.',
        '**Mistake 6 — Ignoring existing customers:** Great delivery and support drive repeat purchases and referrals.',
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
      text: 'Imagine you started a local business website development agency aiming for your first 3 paying customers. Create a one-page document titled **MY FIRST SALES SYSTEM**:',
    },
    {
      id: 'm13-l1-s10-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Part A — Identify Prospects:** Find 10 real businesses needing a better website (name, industry, current presence, problem, relevance).',
        '**Part B — Qualify Opportunities:** Evaluate 5 businesses on Need, Budget possibility, Decision-maker, Timeline and Fit (mark unknowns clearly).',
        '**Part C — Prepare a Sales Conversation:** Write 5 discovery questions using the EPEEX L.L.L.P.C. framework.',
        '**Part D — Create a Solution:** Write a short proposal for 1 business (problem, solution, deliverables, price, timeline, support).',
        '**Part E — Practise:** Speak with 1 real business owner (with permission, no pressure) and record what you learned, misunderstood and would improve.',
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
      text: 'Eventually you must sit across from a real customer and answer: **"Why should I choose your business?"** Give a clear explanation of the problem you solve, the value you create and why they can trust you. **Your next step is not to become a persuasive speaker—it is to understand customers well enough to offer the right solution.**',
    },
  ],
  references: [],
};

export const MODULE_13_LESSON_02: Partial<Lesson> = {
  title: 'Negotiation, Persuasion & Closing the Deal',
  description:
    'Apply Harvard principled negotiation, BATNA & ZOPA, Cialdini’s 7 principles of influence, Chris Voss’s tactical empathy, discount economics, Give-to-Get, closing techniques, and the EPEEX D.E.A.L. Framework.',
  readingTime: 24,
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
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Suppose your software package is ₹30,000 and a prospect says: *\"Your competitor offers something similar for ₹18,000. If you do it for ₹15,000, we can finalise today.\"* Reducing your price immediately destroys margin; arguing aggressively destroys trust. The objective is not to defeat the other person.",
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
      text: 'Negotiation is a structured discussion between two or more parties with different interests, priorities or expectations trying to reach an acceptable agreement—covering customer pricing, supplier payment terms, investor terms, employee salaries and distribution partnerships.',
    },
    {
      id: 'm13-l2-s1-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Negotiation:** Both parties discuss conditions and attempt to reach an agreement.',
        '**Persuasion:** Communicating genuine reasons, evidence and value (e.g., sharing a real case study).',
        '**Manipulation:** Using deception, hidden pressure or fake testimonials—never acceptable.',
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
      text: 'From Roger Fisher, William Ury and Bruce Patton (*Getting to Yes*), principled negotiation turns an argument over positions ("I won’t pay over ₹20,000" vs "I need ₹28,000") into solving underlying interests—for example, offering a smaller scoped website package at ₹20,000 while keeping the full ₹30,000 package intact.',
    },
    {
      id: 'm13-l2-s2-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Separate the People from the Problem:** Keep disagreements respectful and commercial, not personal.',
        '**2. Focus on Interests, Not Positions:** Ask why a price, deadline or condition matters before responding.',
        '**3. Create Options for Mutual Gain:** Explore smaller packages, phased delivery, payment schedules or added support instead of raw price cuts.',
        '**4. Use Objective Criteria:** Ground proposals in market prices, development hours, material costs and industry benchmarks.',
      ],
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
        '**BATNA (Best Alternative to a Negotiated Agreement):** Your best realistic fallback if no deal is reached (e.g., other qualified prospects or smaller packages).',
        '**Reservation Point:** The least favourable deal you will accept before choosing your BATNA (e.g., ₹23,000 minimum—never share this upfront).',
        '**Aspiration Point:** Your ambitious, realistic target (e.g., ₹30,000).',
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
      text: 'If the customer’s maximum is ₹18,000 and your minimum is ₹23,000, there is no ZOPA unless you adjust scope or terms. If no acceptable agreement exists, walking away is right: **A signed contract is not automatically a good deal.**',
    },

    // 04. Cialdini's Seven Principles of Influence
    {
      id: 'm13-l2-s4-h',
      type: 'heading',
      level: 2,
      text: '04. The Psychology of Persuasion: Cialdini’s 7 Principles',
    },
    {
      id: 'm13-l2-s4-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Reciprocity:** Offer genuine upfront value (e.g., a free workflow assessment) without pressuring.',
        '**2. Scarcity:** Communicate genuine capacity limits honestly—never invent fake deadlines.',
        '**3. Authority:** Demonstrate credible certifications, technical expertise and verifiable experience.',
        '**4. Social Proof:** Share verified reviews, genuine testimonials and case studies—never fabricate them.',
        '**5. Commitment & Consistency:** Small genuine steps (demo → paid pilot) build natural momentum.',
        '**6. Liking:** Respectful, approachable and reliable communication builds rapport.',
        '**7. Unity:** Shared purpose and deep understanding of the customer’s industry.',
      ],
    },

    // 05. Tactical Empathy (Chris Voss)
    {
      id: 'm13-l2-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Tactical Empathy (Chris Voss, Never Split the Difference)',
    },
    {
      id: 'm13-l2-s5-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Mirroring:** Repeat key words ("Too expensive?") to invite deeper explanation.',
        '**Labelling:** Name the underlying concern ("It sounds like delivery reliability is a major concern for you.").',
        '**Calibrated Questions:** Ask open-ended questions ("How can we meet your requirements within this budget?" / "What concerns need resolving before moving forward?").',
        '**Summarising:** Recap their budget, timeline and support needs to confirm shared understanding before proposing.',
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
        '**"Your price is too high."** Ask what they are comparing against so deliverables, support and scope are compared fairly.',
        '**"Your competitor is cheaper."** Never insult competitors—compare scope, delivery, support and features objectively.',
        '**"Give me a discount."** Offer a smaller package or adjusted scope rather than agreeing to an unprofitable project.',
        '**"I need time to think."** Ask which part of the proposal needs more clarity.',
        '**"I need to discuss with my partner."** Offer a concise one-page summary of solution, pricing, timeline and deliverables.',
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
        ['Contribution', '₹12,000', '₹6,000 (50% drop!)'],
      ],
    },
    {
      id: 'm13-l2-s7-note',
      type: 'note',
      label: 'EPEEX Give-to-Get Principle',
      text: '**If you give something, understand what your business receives in return:** discount for a larger order, reduced price for smaller scope, advance payment, longer-term contract or a genuine agreed case study. Document every exchange clearly.',
    },

    // 08. Closing the Deal
    {
      id: 'm13-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Closing the Deal: 5 Practical Closing Approaches',
    },
    {
      id: 'm13-l2-s8-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Direct Close:** *"Would you like us to proceed with the project?"*',
        '**Summary Close:** Recap deliverables + support + price and ask to move forward.',
        '**Alternative Close:** Offer two genuine options (Standard vs Advanced package) without artificial pressure.',
        '**Trial Close:** *"Does this solution address the main concerns we discussed?"*',
        '**Next-Step Close:** *"What would be the most useful next step to help you make a decision?"*',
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
        { label: 'D — DISCOVER', detail: 'Understand the other party’s interests, concerns and priorities before making offers.' },
        { label: 'E — EVALUATE', detail: 'Know your target, reservation point, BATNA, costs, margins and delivery capacity.' },
        { label: 'A — ALIGN', detail: 'Find mutual value across price, scope, payment terms, timeline and support.' },
        { label: 'L — LOCK THE AGREEMENT', detail: 'Document final scope, price, schedule, revision limits, support and cancellation terms.' },
      ],
    },

    // 10. Beyond Closing: Retention & Adobe Example
    {
      id: 'm13-l2-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Beyond Closing: Retention, CLV & Churn',
    },
    {
      id: 'm13-l2-s10-f1',
      type: 'formula',
      label: 'Customer Retention Rate Formula',
      lines: [
        {
          label: 'Tracks existing customers retained (excluding new acquisitions)',
          expression: 'Retention Rate = ((Ending Customers − New Customers) ÷ Starting Customers) × 100',
          tone: 'blue',
        },
      ],
    },
    {
      id: 'm13-l2-s10-p1',
      type: 'paragraph',
      text: 'Combine Retention Rate with **CLV** (total relationship value) and **Churn Rate** (% stopping in a period). As **Adobe** showed when moving to Creative Cloud subscriptions, recurring models depend on delivering ongoing updates and value—subscriptions alone never create loyalty.',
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
      text: 'Do not accept unrealistic timelines, tiny budgets for huge scope or unclear payment terms just for revenue. Evaluate **Commercial Fit**, **Operational Fit**, **Strategic Fit**, and **Relationship Fit**—sometimes politely declining protects your business.',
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
      text: 'Your agency quotes ₹30,000 for a website; the prospect offers ₹20,000, cites a cheaper competitor, and asks for unlimited revisions plus 1 year of free maintenance:',
    },
    {
      id: 'm13-l2-s12-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Part A — Understand the Customer:** Identify real needs, reason for ₹20,000 budget, what "unlimited revisions" means, main concern and decision-maker (separate facts from assumptions).',
        '**Part B — Protect Your Business:** Define target price, minimum terms, delivery costs, BATNA and 3 unacceptable conditions.',
        '**Part C — Create Three Offers:** Offer A (Standard ₹30,000), Offer B (Reduced-Scope Budget), Offer C (Flexible payment/delivery scope) with clear inclusions/exclusions.',
        '**Part D — Prepare Responses:** Write principled, empathetic responses to all 5 customer statements using D.E.A.L.',
        '**Part E — Finalise the Deal:** Write a 1-page commercial agreement summary (scope, price, schedule, revisions, support, next steps).',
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
      text: 'Understand before responding, prepare before negotiating, use evidence over ego, protect your work’s value, keep promises realistic and put agreements in writing. **Never become so desperate to close a deal that you forget why you started the business in the first place.**',
    },
  ],
  references: [],
};

export const MODULE_13_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision: Sales, Negotiation & Customer Acquisition',
  description:
    'Synthesise Module 13: Consultative Selling, EPEEX L.L.L.P.C., SPIN Selling, Sales Pipeline Metrics, Harvard Principled Negotiation, BATNA & ZOPA, Cialdini, Tactical Empathy, Discount Economics, and EPEEX D.E.A.L.',
  readingTime: 9,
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
      text: 'Hi Founder! Welcome to your Module 13 Smart Revision. Over the last two lessons, we explored an important reality: having a great product is not enough—a business must find customers, understand their requirements, communicate value, negotiate fairly and convert opportunities into profitable relationships.',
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
      text: 'A customer does not simply purchase features—they purchase the value and outcomes they expect those features to deliver.',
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
      leftTitle: '6-Stage Sales Process',
      leftItems: [
        '1. Prospecting — Identify potential customers.',
        '2. Qualification — Need, budget, authority, timing & fit.',
        '3. Discovery — Understand actual requirements.',
        '4. Presentation — Demonstrate the relevant solution.',
        '5. Proposal — Communicate scope, pricing & terms.',
        '6. Conversion — Secure agreement & handover.',
      ],
      rightTitle: 'SPIN Selling Questions',
      rightItems: [
        'Situation — Current circumstances.',
        'Problem — Difficulties & dissatisfaction.',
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
      text: 'Don’t only ask *"How many customers did we get?"*—ask **"At which stage are we losing potential customers, and why?"**',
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
      rightTitle: '4 Key Negotiation Terms',
      rightItems: [
        'BATNA — Best alternative if negotiation fails.',
        'Reservation Point — Least favourable deal you will accept.',
        'Aspiration Point — Desired negotiation outcome.',
        'ZOPA — Range where both parties can agree.',
      ],
    },

    // 06. Psychology of Persuasion & Tactical Empathy
    {
      id: 'm13-sr-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Psychology of Persuasion & Tactical Empathy',
    },
    {
      id: 'm13-sr-s6-compare',
      type: 'compare',
      leftTitle: "Cialdini's 7 Principles",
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
        'Mirroring — Repeat key words for clarification.',
        'Labelling — Acknowledge a concern or emotion.',
        'Calibrated Questions — Open-ended questions.',
        'Summarising — Confirm shared understanding.',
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
      text: '**If you give something, understand what your business receives in return.** Adjust project scope, order size, payment terms or support arrangements instead of cutting price automatically.',
    },

    // 08 & 09. Closing & EPEEX D.E.A.L.
    {
      id: 'm13-sr-s8-h',
      type: 'heading',
      level: 2,
      text: '08 & 09. Closing the Deal & EPEEX D.E.A.L. Framework',
    },
    {
      id: 'm13-sr-s8-p1',
      type: 'paragraph',
      text: 'Five closing approaches: **Direct Close**, **Summary Close**, **Alternative Close**, **Trial Close**, and **Next-Step Close**. Structure negotiations with **DISCOVER → EVALUATE → ALIGN → LOCK** so scope, pricing, payment terms, timelines, responsibilities and support are documented clearly.',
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
        '**Customer Lifetime Value (CLV):** Estimated value generated over the relationship.',
        '**Churn Rate:** Percentage of customers who stop using a service.',
      ],
    },

    // Founder's Checkpoint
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
