import type { Lesson } from '@/types';

export const MODULE_06_CONTENT: Partial<Lesson> = {
  title: 'Customer Discovery',
  description:
    'Customer roles, segmentation, pain points, Jobs to Be Done (JTBD), observation vs. interviews, The Mom Test, switching behaviour, journey mapping, personas, B2B vs. B2C discovery, and the C.U.S.T.O.M.E.R. framework.',
  readingTime: 28,
  contentBlocks: [
    {
      id: 'm6-obj',
      type: 'objectives',
      items: [
        'Distinguish between the User, Buyer, Decision-Maker and Influencer roles in any purchase.',
        'Segment customers by demographics, geography, psychographics and behaviour.',
        'Evaluate customer pain points across frequency, severity, urgency, cost and existing workarounds.',
        'Apply Jobs to Be Done (Functional, Emotional and Social jobs) and observe real customer behaviour.',
        'Conduct non-leading customer interviews, analyse patterns, measure evidence strength and map the 6-stage customer journey.',
        'Understand switching forces, B2B vs. B2C discovery and the EPEEX C.U.S.T.O.M.E.R. Framework.',
      ],
    },
    // 01. Welcome Back, Founder!
    {
      id: 'm6-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Welcome Back, Founder!',
    },
    {
      id: 'm6-s1-p1',
      type: 'paragraph',
      text: "I know, you have completed the Founder Challenge from our previous module, i hope you are beginning to understand that building a business requires more than having a good idea. You must understand the people who will eventually use, purchase and benefit from what you create. Hello Founder! I'm Satyajit Das, and welcome back to EPEEX.",
    },
    {
      id: 'm6-s1-p3',
      type: 'paragraph',
      text: 'Let me start with a question. Imagine you spend six months building an application. You invest your money, develop beautiful features, create a professional website and finally launch it. But after launching, something unexpected happens. People visit your website. They appreciate the design. Some even tell you that your idea is excellent. But very few people actually purchase your product. What went wrong? Perhaps you built something people liked discussing but did not genuinely need. Perhaps you misunderstood their priorities. Perhaps the problem was not important enough for them to change their existing behaviour. This is one of the biggest mistakes founders make: they fall in love with their solutions before understanding their customers. In Module 5, we learned how to analyse markets and industries. Now, we will go deeper into the people operating inside those markets. This module is about understanding customers beyond their age, income, location or purchasing power — understanding their behaviour, frustrations, motivations, decision-making processes, habits and expectations.',
    },
    {
      id: 'm6-s1-note',
      type: 'note',
      variant: 'blue',
      label: 'KEY INSIGHT',
      text: 'A market may tell you where an opportunity exists. **Customer discovery helps you understand why someone would actually care about it.**',
    },

    // 02. What Is Customer Discovery?
    {
      id: 'm6-s2-h',
      type: 'heading',
      level: 2,
      text: '02. What Is Customer Discovery?',
    },
    {
      id: 'm6-s2-def',
      type: 'note',
      variant: 'blue',
      label: 'DEFINITION',
      text: '**Customer discovery is the process of investigating and understanding potential customers** to identify their real problems, needs, behaviours, existing solutions and purchasing decisions. It is not simply asking people whether they like your business idea — it is about learning how people currently behave and what they are trying to achieve.',
    },
    {
      id: 'm6-s2-p1',
      type: 'paragraph',
      text: 'Suppose you want to develop a digital platform for independent tutors and believe they need online attendance, student records, fee management, homework tracking, parent communication and performance reports. But have you investigated whether tutors actually struggle with these activities? Perhaps some already use spreadsheets, others use WhatsApp, some use notebooks because their student base is small, and others struggle with complicated software. Customer discovery helps you understand these differences before you spend heavily on development.',
    },
    {
      id: 'm6-s2-sub1-h',
      type: 'heading',
      level: 3,
      text: 'The Real Objective',
    },
    {
      id: 'm6-s2-p3',
      type: 'paragraph',
      text: 'Your objective is not to convince people that your product is useful. Your objective is to discover:',
    },
    {
      id: 'm6-s2-list',
      type: 'list',
      style: 'numbered',
      items: [
        'Who experiences the problem?',
        'In which situation does it occur?',
        'How frequently does it happen?',
        'How serious is the problem?',
        'What do people currently do about it?',
        'What does the existing solution cost them?',
        'What makes them dissatisfied?',
        'Who decides whether to purchase a solution?',
        'What would make them change their current behaviour?',
      ],
    },
    {
      id: 'm6-s2-p4',
      type: 'paragraph',
      text: 'The answers to these questions can influence your entire business model.',
    },

    // 03. Customers Are Not Always What You Assume
    {
      id: 'm6-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Customers Are Not Always What You Assume',
    },
    {
      id: 'm6-s3-p1',
      type: 'paragraph',
      text: "A common beginner mistake is treating every person who might use a product as the same type of customer. In reality, different people can interact with the same product in completely different ways. Let's understand the four important roles:",
    },
    {
      id: 'm6-s3-cards',
      type: 'cards',
      items: [
        {
          title: '1. User',
          description:
            'The person who actually uses the product or service. Example: An employee using project-management software.',
        },
        {
          title: '2. Buyer',
          description:
            'The person who makes or authorises the purchase. Example: A business owner purchasing software for the company.',
        },
        {
          title: '3. Decision-Maker',
          highlight: 'Final Approval',
          description:
            "The person who evaluates the options and influences or approves the final decision. Example: An IT manager evaluating whether a software system meets the organisation's requirements.",
        },
        {
          title: '4. Influencer',
          description:
            'A person who affects the purchasing decision without necessarily using or purchasing the product. Example: An employee recommending a particular software platform to management.',
        },
      ],
    },
    {
      id: 'm6-s3-p2',
      type: 'paragraph',
      text: 'In a small business, one person may perform all four roles. In a large organisation, these roles may be distributed across different departments. For example, when selling accounting software to a company: the accountant wants an easy interface, the business owner wants financial control and lower operating costs, IT wants security and compatibility, and purchasing wants favourable commercial terms. If you speak only to the accountant, you may understand product usability but completely miss the purchasing process.',
    },
    {
      id: 'm6-s3-note',
      type: 'note',
      variant: 'amber',
      label: 'FOUNDER LESSON',
      text: '**Always identify who uses the product, who pays for it, who approves it and who influences the decision.**',
    },

    // 04. Customer Segmentation: Find the Right Group of People
    {
      id: 'm6-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Customer Segmentation: Find the Right Group of People',
    },
    {
      id: 'm6-s4-p1',
      type: 'paragraph',
      text: 'You cannot build and sell everything to everyone. Customer segmentation means dividing a broader market into smaller groups of people or organisations with meaningful similarities in needs, behaviour, circumstances, purchasing patterns or business requirements.',
    },
    {
      id: 'm6-s4-cards',
      type: 'cards',
      items: [
        {
          title: '1. Demographic Segmentation',
          description:
            'Grouping customers by measurable characteristics: age, income, education, occupation, family size.',
        },
        {
          title: '2. Geographic Segmentation',
          description:
            'Grouping customers based on location: rural and urban areas, states, cities, regions, climate or local infrastructure.',
        },
        {
          title: '3. Psychographic Segmentation',
          description:
            'Grouping customers by attitudes, interests, values, lifestyles and motivations (e.g., two people with similar incomes where one prioritises convenience and the other prioritises saving money).',
        },
        {
          title: '4. Behavioural Segmentation',
          highlight: 'Strongest Signal',
          description:
            'Grouping customers based on what they actually do: purchase frequency, brand loyalty, product usage, spending behaviour, preferred sales channels and response to discounts.',
        },
      ],
    },
    {
      id: 'm6-s4-p2',
      type: 'paragraph',
      text: 'Practical Example (Fitness Business): Instead of targeting everyone interested in fitness, study groups like regular exercisers needing advanced training, beginners struggling with consistency, busy working professionals, home-workout users, or those needing personal coaching — each group needs a different product and experience.',
    },
    {
      id: 'm6-s4-compare',
      type: 'compare',
      leftTitle: 'Weak Demographic Profile',
      leftTone: 'rose',
      leftItems: [
        '"Male, 22 years old, lives in Kolkata, interested in business."',
        'Tells you very little about the person\'s actual problem.',
      ],
      rightTitle: 'Useful Behavioural Profile',
      rightTone: 'green',
      rightItems: [
        '"An early-career professional who wants to learn practical business skills but struggles to find structured, affordable learning resources that fit around a full-time schedule."',
        'Explains a situation, motivation and potential need.',
      ],
    },
    {
      id: 'm6-s4-note',
      type: 'note',
      variant: 'amber',
      label: 'REMEMBER',
      text: 'Demographics describe people. **Behaviour and circumstances help explain their decisions.**',
    },

    // 05. Understand Customer Pain Points Properly
    {
      id: 'm6-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Understand Customer Pain Points Properly',
    },
    {
      id: 'm6-s5-p1',
      type: 'paragraph',
      text: 'A pain point is a difficulty, frustration, unmet need or obstacle experienced by a customer. However, not every inconvenience is an important business problem. For example, if restaurant customers complain ordering takes too long, the real cause could be a confusing menu, overloaded staff, manual order recording, lack of order status, peak-hour kitchen bottlenecks, or payment delays. If you introduce online ordering when the real issue is kitchen capacity, you increase orders without improving the experience.',
    },
    {
      id: 'm6-s5-table',
      type: 'table',
      headers: ['Dimension', 'Questions to investigate', 'What to look for'],
      rows: [
        ['1. Frequency', 'How often does it happen?', 'Daily recurring pain vs. rare once-a-year inconvenience'],
        ['2. Severity', 'How difficult is it?', 'Minor frustration vs. lost time, financial loss or serious disruption'],
        ['3. Urgency', 'How quickly must it be solved?', 'Can wait vs. requires immediate action'],
        ['4. Cost of the Problem', 'What resources are lost?', 'Money, time, effort, lost opportunities and emotional stress'],
        [
          '5. Existing Workarounds',
          'What does the customer do today?',
          'Alternative methods used when a satisfactory solution is unavailable (e.g., maintaining stock in a notebook because software is too complicated)',
        ],
      ],
    },
    {
      id: 'm6-s5-p3',
      type: 'paragraph',
      text: 'Do not assume that every frequently mentioned complaint is a commercially attractive opportunity. You must also understand willingness to change and willingness to pay.',
    },

    // 06. Jobs to Be Done: Understand What Customers Really Want
    {
      id: 'm6-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Jobs to Be Done: Understand What Customers Really Want',
    },
    {
      id: 'm6-s6-p1',
      type: 'paragraph',
      text: 'The Jobs to Be Done (JTBD) framework, associated with Clayton Christensen and other researchers, encourages businesses to understand the progress people are trying to make in particular circumstances. Customers do not simply purchase products — they choose products and services to accomplish something. For example, someone buying morning coffee might want energy before work, a quick breakfast, a comfortable meeting place, a familiar daily routine, or a short break from stress.',
    },
    {
      id: 'm6-s6-cards',
      type: 'cards',
      items: [
        {
          title: '1. Functional Job',
          description:
            'What practical task is the customer trying to complete? Example: A business owner wants to track daily sales and expenses.',
        },
        {
          title: '2. Emotional Job',
          description:
            'How does the customer want to feel? Example: The business owner wants to feel confident that financial records are organised.',
        },
        {
          title: '3. Social Job',
          description:
            'How does the customer want to be perceived by others? Example: A company wants customers and partners to see it as professional and trustworthy.',
        },
      ],
    },
    {
      id: 'm6-s6-note',
      type: 'note',
      variant: 'blue',
      label: 'THE JOB STATEMENT',
      text: '**"When [situation], I want to [motivation], so I can [desired outcome]."** Example: "When I receive orders from multiple customers, I want to organise them in one place, so I can avoid missing orders and manage my business confidently." **The customer hires the solution to achieve progress. Your job is to understand that progress.**',
    },

    // 07. Customer Behaviour: Observe What People Do, Not Just What They Say
    {
      id: 'm6-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Customer Behaviour: Observe What People Do, Not Just What They Say',
    },
    {
      id: 'm6-s7-p1',
      type: 'paragraph',
      text: 'Founder, people are not always able to explain their behaviour accurately — they forget details, describe what they think they should do, or tell you what you want to hear. For instance, a retail shop owner may say "We maintain proper inventory records," while observation reveals stock updates happen only at day-end and some transactions are recorded much later. The interview gives you their description; observation reveals their actual workflow.',
    },
    {
      id: 'm6-s7-list',
      type: 'list',
      style: 'bullet',
      items: [
        'How do people complete a task?',
        'Which steps take the longest?',
        'Where do they make mistakes?',
        'Which tools do they use?',
        'What do they avoid doing?',
        'Where do they ask for help?',
        'Which activities are repeated?',
        'What happens when something goes wrong?',
      ],
    },
    {
      id: 'm6-s7-p2',
      type: 'paragraph',
      text: 'Context Matters: Someone buying groceries online at home may compare prices carefully, while the same person buying an essential item while travelling prioritises availability and speed. Do not study only what people purchase — study the circumstances in which they make decisions.',
    },

    // 08. The Art of Customer Interviews
    {
      id: 'm6-s8-h',
      type: 'heading',
      level: 2,
      text: '08. The Art of Customer Interviews',
    },
    {
      id: 'm6-s8-p1',
      type: 'paragraph',
      text: 'Many founders ask polite-trap questions like "Would you use an app?" or "Would you pay ₹500?" and mistake polite agreement for commitment. Rob Fitzpatrick\'s *The Mom Test* teaches founders how to avoid misleading feedback and ask about customers\' real experiences instead of seeking approval.',
    },
    {
      id: 'm6-s8-cards',
      type: 'cards',
      items: [
        {
          title: 'Principle 1 — Talk About Their Life, Not Your Idea',
          description:
            'Bad: "Do you think my software idea is good?" Better: "How do you currently manage your daily orders?"',
        },
        {
          title: 'Principle 2 — Ask About Specific Past Behaviour',
          description:
            'Bad: "Would you purchase this service in the future?" Better: "When was the last time you faced this problem? What did you do?"',
        },
        {
          title: 'Principle 3 — Listen More Than You Speak',
          description:
            'Your role is to learn, not deliver a sales pitch. Allow customers to explain, ask follow-ups, and do not interrupt.',
        },
      ],
    },
    {
      id: 'm6-s8-flow',
      type: 'flow',
      title: 'A Practical Customer Interview Structure',
      steps: [
        {
          label: 'Opening',
          detail: '"I\'m researching how people manage this activity — not selling anything."',
        },
        {
          label: 'Situation',
          detail: 'How they handle it today, how long, and who else is involved',
        },
        {
          label: 'Problem',
          detail: 'Hardest part, last time it happened, frequency & what happened next',
        },
        {
          label: 'Existing Solutions',
          detail: 'Current tools, alternatives tried, likes & ongoing difficulties',
        },
        {
          label: 'Impact',
          detail: 'Time taken, extra costs, effect on other work, cost of not solving',
        },
        {
          label: 'Decision & Closing',
          detail: 'Who decides, switching friction, past spend & "anything I missed?"',
        },
      ],
    },

    // 09. Questions You Should Avoid
    {
      id: 'm6-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Questions You Should Avoid',
    },
    {
      id: 'm6-s9-table',
      type: 'table',
      headers: ['Avoid asking', 'Ask instead'],
      rows: [
        ['Do you like my idea?', 'How do you currently solve this problem?'],
        ['Would you use my application?', 'What tools do you use today?'],
        ['Would you pay ₹500?', 'What do you currently spend to manage this activity?'],
        [
          'Do you need this feature?',
          'When did you last experience a situation where this feature might have helped?',
        ],
        ['Is this a big problem?', 'What happens when the problem occurs?'],
        [
          'Would you recommend it?',
          'Have you recommended or purchased a similar solution before?',
        ],
      ],
    },
    {
      id: 'm6-s9-p1',
      type: 'paragraph',
      text: 'Learn to Ask Follow-Up Questions: The most valuable information often appears after the first answer (e.g., "Managing orders is difficult" → "What happened last time?" → "Wrote in notebook" → "Did anything go wrong?" → "One order was missed because the page was misplaced" → "How did that affect your business?"). The skill is not asking more questions — it is asking the right next question.',
    },

    // 10. Customer Discovery Is Not the Same as Customer Validation
    {
      id: 'm6-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Customer Discovery Is Not the Same as Customer Validation',
    },
    {
      id: 'm6-s10-compare',
      type: 'compare',
      leftTitle: 'Customer Discovery',
      leftTone: 'blue',
      leftItems: [
        'Understand who has the problem, what is happening, why it happens, how it is managed today, and what outcomes matter.',
        'Example (Corporate Training): Interviewing HR & employees reveals the real issue is tracking completion & application, not lack of videos.',
      ],
      rightTitle: 'Customer Validation',
      rightTone: 'green',
      rightItems: [
        'Test whether your proposed solution attracts real commitment: will they try, pay, change behaviour, and can you deliver & acquire viably?',
        'Example: Run a small training-management pilot and measure actual usage, completion, feedback and purchasing commitment.',
      ],
    },
    {
      id: 'm6-s10-note',
      type: 'note',
      variant: 'amber',
      label: 'REMEMBER',
      text: 'The first activity helps you understand the problem. The second tests whether your proposed solution has real demand. **Do not treat a positive interview as proof that your business model is validated.**',
    },

    // 11. Understand Customer Switching Behaviour
    {
      id: 'm6-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Understand Customer Switching Behaviour',
    },
    {
      id: 'm6-s11-p1',
      type: 'paragraph',
      text: 'Even when existing solutions are imperfect, people resist change because switching involves effort, uncertainty and risk (like a shop owner using a notebook for ten years worrying about learning software, losing records, making mistakes, subscription fees, internet access and staff training).',
    },
    {
      id: 'm6-s11-cards',
      type: 'cards',
      items: [
        {
          title: '1. Push of the Current Situation',
          description:
            'What is frustrating the customer about the existing method? Example: Repeated errors in manual records.',
        },
        {
          title: '2. Pull of the New Solution',
          description:
            'What attracts the customer towards a different approach? Example: Easier reporting and automatic calculations.',
        },
        {
          title: '3. Anxiety About the New Solution',
          description:
            'What makes the customer nervous about switching? Example: Fear of losing data or difficulty learning the software.',
        },
        {
          title: '4. Habit of the Present Method',
          description:
            'What makes the customer continue using the existing approach? Example: Owner already knows the notebook system and staff are comfortable with it.',
        },
      ],
    },
    {
      id: 'm6-s11-note',
      type: 'note',
      variant: 'blue',
      label: 'FOUNDER LESSON',
      text: "A new product must offer enough meaningful improvement to overcome the customer's reasons for staying with the existing solution. **Your competitor is not always another company. Sometimes, your biggest competitor is the customer's habit.**",
    },

    // 12. Customer Journey Mapping: Understand the Complete Experience
    {
      id: 'm6-s12-h',
      type: 'heading',
      level: 2,
      text: '12. Customer Journey Mapping: Understand the Complete Experience',
    },
    {
      id: 'm6-s12-p1',
      type: 'paragraph',
      text: 'A customer does not interact with a business only at the moment of purchase — there is an entire journey before, during and after a transaction (for example, booking a diagnostic test):',
    },
    {
      id: 'm6-s12-flow',
      type: 'flow',
      title: '6-Stage Customer Journey (Diagnostic Test Example)',
      steps: [
        {
          label: '1. Awareness',
          detail: 'Realises test is needed — asks doctor, searches online, seeks referrals',
        },
        {
          label: '2. Consideration',
          detail: 'Compares prices, location, clear test info and provider trust',
        },
        {
          label: '3. Booking',
          detail: 'Schedules test — simple booking, slot availability & clear confirmation',
        },
        {
          label: '4. Service Experience',
          detail: 'Centre visit or home collection — organised, professional, low wait',
        },
        {
          label: '5. Post-Service',
          detail: 'On-time reports, understandable instructions & accessible support',
        },
        {
          label: '6. Retention & Referral',
          detail: 'Reliability, clear communication & overall value worth the price',
        },
      ],
    },
    {
      id: 'm6-s12-p2',
      type: 'paragraph',
      text: 'Journey mapping helps you identify friction (unnecessary difficulty) across the complete customer experience. Do not improve only the part you find most interesting — understand where the customer experiences the most important difficulty.',
    },

    // 13. Customer Personas: Give Your Research a Human Face
    {
      id: 'm6-s13-h',
      type: 'heading',
      level: 2,
      text: '13. Customer Personas: Give Your Research a Human Face',
    },
    {
      id: 'm6-s13-p1',
      type: 'paragraph',
      text: 'A customer persona is a research-informed representation of a meaningful customer group based on evidence, not imagination. Example B2B Software Persona — **The Independent Retail Business Owner**: operates a small retail shop with a few employees; manages purchasing, inventory, service and daily finances; uses a mixture of notebooks, spreadsheets and messaging apps; struggles with scattered info and outdated stock records; wants better visibility and simpler daily operations; worries about complicated software/long training; decides based on ease of use, reliability, affordability and support.',
    },
    {
      id: 'm6-s13-note',
      type: 'note',
      variant: 'amber',
      label: 'AVOID THE PERSONA TRAP',
      text: 'Do not create fictional personas after speaking with only one person and treat them as market truth. **Look for recurring patterns across multiple interviews.** Personas should help you make better decisions, not become decorative documents.',
    },

    // 14. B2B and B2C Customer Discovery
    {
      id: 'm6-s14-h',
      type: 'heading',
      level: 2,
      text: '14. B2B and B2C Customer Discovery',
    },
    {
      id: 'm6-s14-compare',
      type: 'compare',
      leftTitle: 'B2C: Business to Consumer',
      leftTone: 'green',
      leftItems: [
        'Sell directly to individual customers (e.g., skincare products).',
        'Understand personal preferences, purchase frequency, brand trust, price sensitivity, product experience, buying habits and emotional motivations.',
        'User and buyer are often the same person (with possible family influence).',
      ],
      rightTitle: 'B2B: Business to Business',
      rightTone: 'blue',
      rightItems: [
        'Sell products or services to other businesses (e.g., payroll software for mid-sized firms).',
        'Understand workflows, existing software, business objectives, budgets, procurement, security, implementation and approval authority.',
        'User, buyer, technical evaluator and final approver may all be different people — interview multiple stakeholders.',
      ],
    },

    // 15. How to Analyse Customer Interviews
    {
      id: 'm6-s15-h',
      type: 'heading',
      level: 2,
      text: '15. How to Analyse Customer Interviews',
    },
    {
      id: 'm6-s15-p1',
      type: 'paragraph',
      text: 'Conducting interviews is only half the work; the other half is interpreting what you learn (e.g., interviewing 10 shop owners and discovering 6 track manually, 5 struggle with low-stock visibility, 4 spend too much time updating, 3 tried software, and 2 stopped due to complexity).',
    },
    {
      id: 'm6-s15-flow',
      type: 'flow',
      title: '5-Step Interview Analysis Process',
      steps: [
        {
          label: '1. Record Observations',
          detail: 'Capture quotes & behaviours immediately (ask permission to record)',
        },
        {
          label: '2. Group Patterns',
          detail: 'Cluster recurring themes (manual records, complexity, time, cost)',
        },
        {
          label: '3. Spot Contradictions',
          detail: 'Note where some customers prefer manual systems — do not ignore differences',
        },
        {
          label: '4. Find Strong Evidence',
          detail: 'Prioritise past behaviours, existing spending & real workarounds over praise',
        },
        {
          label: '5. Write Insights',
          detail: 'Convert observations into clear findings that guide product design',
        },
      ],
    },

    // 16. Measure the Strength of Customer Evidence
    {
      id: 'm6-s16-h',
      type: 'heading',
      level: 2,
      text: '16. Measure the Strength of Customer Evidence',
    },
    {
      id: 'm6-s16-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Level 1: Compliments** — "This is a great idea." Weak evidence because it requires no commitment.',
        '**Level 2: Stated Interest** — "I would like to try it." Encouraging, but still a statement about possible future behaviour.',
        '**Level 3: Evidence of an Existing Problem** — The customer describes repeated difficulties and provides specific examples. Stronger evidence.',
        '**Level 4: Existing Investment** — The customer already spends money, time or effort to solve the problem. Shows practical importance.',
        '**Level 5: Behavioural Commitment** — The customer agrees to a real next step: scheduling a pilot, sharing workflow info, introducing the decision-maker, trialling, or making a legitimate deposit/purchase. (Even one purchase does not prove a large market — study repeatability, retention and economics.)',
      ],
    },

    // 17. Case Studies: Companies That Understand Customer Needs
    {
      id: 'm6-s17-h',
      type: 'heading',
      level: 2,
      text: '17. Case Studies: Companies That Understand Customer Needs',
    },
    {
      id: 'm6-s17-ex1',
      type: 'example',
      company: 'Airbnb',
      title: 'Case Study 1: Airbnb — Understanding Trust Between Strangers',
      text: "Booking a stranger's home involves accommodation, safety, convenience and trust across property, host, booking info, location, reviews and payment.\n\nWhat should you learn? Sometimes the main customer problem is not the product itself — it may be the uncertainty surrounding the transaction. Investigate what customers fear and what information helps them feel comfortable.",
    },
    {
      id: 'm6-s17-ex2',
      type: 'example',
      company: 'Spotify',
      title: 'Case Study 2: Spotify — Understanding Different Listening Situations',
      text: 'People listen while travelling, exercising, studying, relaxing or discovering new artists. Playlists and personalised recommendations are designed around context.\n\nWhat should you learn? Do not assume every customer uses a product for the same reason. Understand the situations in which people use it and the experience they want.',
    },
    {
      id: 'm6-s17-ex3',
      type: 'example',
      company: 'IKEA',
      title: "Case Study 3: IKEA — Understanding the Customer's Home",
      text: 'Furniture purchasing involves available space, design, budget, transportation, assembly, durability and everyday fit. IKEA combines product design, store layouts, product info, packaging and self-service.\n\nWhat should you learn? Study the complete situation — a product may look great in a showroom but become inconvenient when customers transport, assemble or use it at home.',
    },
    {
      id: 'm6-s17-ex4',
      type: 'example',
      company: 'Duolingo',
      title: 'Case Study 4: Duolingo — Understanding Learning Habits',
      text: 'Many learners start enthusiastically but struggle with consistency. Duolingo uses short lessons, progress indicators, reminders and game-like elements to sustain engagement.\n\nWhat should you learn? A customer may want a result but struggle with the behaviour required to achieve it. Sometimes the opportunity lies in helping customers maintain consistency.',
    },
    {
      id: 'm6-s17-ex5',
      type: 'example',
      company: 'Zoho',
      title: 'Case Study 5: Zoho — Understanding the Needs of Businesses',
      text: 'Zoho serves businesses across sales, finance, CRM, collaboration and operations so they can manage activities without unnecessary complexity.\n\nWhat should you learn? B2B discovery requires understanding how an organisation operates as a system — solving one department\'s problem while breaking another\'s blocks adoption.',
    },
    {
      id: 'm6-s17-ex6',
      type: 'example',
      company: 'Lenskart',
      title: 'Case Study 6: Lenskart — Understanding the Eyewear Buying Experience',
      text: 'Eyewear buyers consider vision, comfort, style, price, availability, fit, eye testing and after-sales support. Lenskart combines online convenience with physical retail.\n\nWhat should you learn? Customer discovery can reveal that people need multiple ways to evaluate and purchase — combining digital convenience with physical experience.',
    },
    {
      id: 'm6-s17-note',
      type: 'note',
      variant: 'blue',
      label: 'THE COMMON LESSON',
      text: '**Understanding the customer\'s situation can influence what a company builds, how it delivers value and how it designs the complete experience.** Do not copy their features. Understand the customer-learning principles behind their businesses.',
    },

    // 18. Common Customer Discovery Mistakes
    {
      id: 'm6-s18-h',
      type: 'heading',
      level: 2,
      text: '18. Common Customer Discovery Mistakes',
    },
    {
      id: 'm6-s18-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Asking Leading Questions:** Influencing the customer by suggesting the answer you want to hear.',
        '**Interviewing Only Friends and Family:** Close contacts may be unusually supportive and unrepresentative.',
        '**Speaking Only to People Who Agree:** Missing vital info by avoiding customers who reject your assumptions.',
        '**Confusing Compliments with Demand:** Positive comments are not proof of willingness to purchase.',
        '**Ignoring Existing Alternatives:** Customers may already have solutions that work well enough.',
        '**Interviewing the Wrong Person:** The user experiencing the pain may not control the budget or decision.',
        '**Asking Too Many Questions:** Long questionnaires prevent meaningful conversation — focus on behaviour, context and consequences.',
        '**Building the Product Too Early:** Starting development before understanding the problem.',
        '**Treating Every Customer as Identical:** Different segments have different requirements.',
        '**Ignoring Contradictory Evidence:** Selectively believing only data that supports your original idea.',
        "**Assuming One Interview Proves a Market:** One person's insight does not establish broad demand.",
        '**Collecting Information Without Acting on It:** Research is useful only when it changes what you understand or decide next.',
      ],
    },

    // 19. The EPEEX C.U.S.T.O.M.E.R. Discovery Framework
    {
      id: 'm6-s19-h',
      type: 'heading',
      level: 2,
      text: '19. The EPEEX C.U.S.T.O.M.E.R. Discovery Framework',
    },
    {
      id: 'm6-s19-cards',
      type: 'cards',
      items: [
        {
          title: 'C — Choose the Customer Segment',
          description: 'Define exactly whose behaviour you want to understand. Avoid targeting everyone.',
        },
        {
          title: 'U — Understand the Situation',
          description: "Study the customer's environment, responsibilities, routines and circumstances.",
        },
        {
          title: 'S — Study Existing Behaviour',
          description:
            'Observe what customers actually do, which tools they use and how they currently solve problems.',
        },
        {
          title: 'T — Trace the Real Problem',
          description: 'Investigate frequency, severity, urgency, cost and existing workarounds.',
        },
        {
          title: 'O — Observe the Desired Outcome',
          description:
            'Understand the functional, emotional and social progress the customer wants to achieve.',
        },
        {
          title: 'M — Map the Decision Process',
          description:
            'Identify users, buyers, decision-makers, influencers, objections and switching barriers.',
        },
        {
          title: 'E — Evaluate the Evidence',
          description:
            'Compare interviews, observations, existing spending, actual behaviour and contradictory findings.',
        },
        {
          title: 'R — Refine Your Understanding',
          highlight: 'Iterate',
          description:
            'Update your customer assumptions and decide what you need to investigate or test next.',
        },
      ],
    },

    // 20. FOUNDER CHALLENGE: Conduct Real Customer Discovery
    {
      id: 'm6-s20-h',
      type: 'heading',
      level: 2,
      text: '20. FOUNDER CHALLENGE: Conduct Real Customer Discovery',
    },
    {
      id: 'm6-s20-p1',
      type: 'paragraph',
      text: 'Founder, this is one of the most important assignments in EPEEX so far. Do not write imaginary customer answers — speak with real people.',
    },
    {
      id: 'm6-s20-task',
      type: 'callout',
      variant: 'application',
      title: '7-Part Customer Discovery Challenge (Parts A–G)',
      text: '• Part A: Select a Customer Group — Choose one specific segment you can realistically reach (retail shop owners, restaurant owners, college students, private tutors, small manufacturers, freelancers, working professionals, local service providers).\n• Part B: Prepare Your Research — Write who you are studying, the activity/situation, why it is relevant, and separate your assumptions from verified facts.\n• Part C: Conduct Customer Interviews — Speak with at least 8 people with varied experiences without pitching. Ask about current process, recent experiences, biggest difficulties, existing alternatives, time/money, decision-making, and reasons for staying with current methods (ask permission before recording).\n• Part D: Identify Customer Patterns — Complete the Interview Pattern Table below without inventing statistics.\n• Part E: Create One Customer Persona — Include context, responsibilities, current behaviour, main problem, desired outcome, alternatives and adoption barriers (label observed findings vs. assumptions).\n• Part F: Write a Jobs to Be Done Statement — "When [specific situation], I want to [desired progress], so I can [expected outcome]."\n• Part G: Your Founder Decision — Answer: (1) Did assumptions match? (2) Most important problem? (3) Existing spend/effort? (4) Unexpected discovery? (5) Most promising segment? (6) Missing info? (7) Next investigation?',
    },
    {
      id: 'm6-s20-table',
      type: 'table',
      headers: ['Research question', 'Your findings'],
      rows: [
        ['Most repeated problem', ''],
        ['Most serious problem', ''],
        ['Existing solutions', ''],
        ['Common workarounds', ''],
        ['Time or money involved', ''],
        ['Main customer concerns', ''],
        ['Differences between customers', ''],
        ['Important unexpected discovery', ''],
      ],
    },
    {
      id: 'm6-s20-q',
      type: 'note',
      variant: 'blue',
      label: 'FINAL FOUNDER QUESTION',
      text: 'Imagine you interview eight people and discover that only two experience the problem you originally wanted to solve. Would you ignore the other six and build your original product, or investigate why those two experience it, whether they form a distinct segment, and whether it is important enough? **Your assignment is complete only when you can explain your customer\'s problem using evidence from real customer behaviour, not simply your own assumptions.**',
    },

    // 21. Founder's Final Thought
    {
      id: 'm6-s21-h',
      type: 'heading',
      level: 2,
      text: "21. Founder's Final Thought",
    },
    {
      id: 'm6-s21-p1',
      type: 'paragraph',
      text: 'Founder, customer discovery is the process of understanding the people behind a market. Most importantly, you learned that customers do not always need the product you initially imagine — their actual circumstances may reveal a better problem to solve and a completely different solution.',
    },
    {
      id: 'm6-s21-note',
      type: 'note',
      variant: 'blue',
      label: 'CUSTOMER TRUTH',
      text: "A founder who listens only to their own ideas may build something they personally love. **A founder who understands customers has a much stronger foundation for building something people genuinely value.** Learn to listen before you build. I'll see you in the next module, Founder!",
    },
  ],
  summary: [
    'Understand the customer before designing the solution.',
    'Ask about real experiences, not imaginary future behaviour.',
    'Observe what people do, not just what they say.',
    "Understand the customer's actual job (JTBD), not only the product they purchase.",
    'Identify who uses, buys, approves and influences the decision.',
    'Treat customer feedback as evidence to investigate, not instructions to follow blindly.',
    'Be willing to change your assumptions when reality disagrees with you.',
  ],
  references: [],
};
