import type { Lesson } from '@/types';

export const MODULE_03_CONTENT: Partial<Lesson> = {
  title: 'Opportunity Discovery',
  description:
    'How entrepreneurs observe problems, uncover root causes, evaluate opportunities, apply The Mom Test, size markets (TAM/SAM/SOM), and use the O.P.P.O.R.T.U.N.I.T.Y. framework.',
  readingTime: 24,
  contentBlocks: [
    {
      id: 'm3-obj',
      type: 'objectives',
      items: [
        'Distinguish between a problem, an idea, an entrepreneurial opportunity and a business.',
        'Uncover root causes using the Three Layers of a Problem and the Five Whys technique.',
        'Recognise opportunities from everyday frustrations, inefficiencies, tech shifts, behaviour changes and industry gaps.',
        'Assess pain points by frequency, severity, urgency, alternatives, willingness to pay and customer reach.',
        'Apply The Mom Test, Desirability/Feasibility/Viability, TAM/SAM/SOM and Founder-Market Fit.',
        'Use the 8-stage discovery process and the EPEEX O.P.P.O.R.T.U.N.I.T.Y. Framework.',
      ],
    },
    // 01. Welcome to the Art of Finding Business Opportunities
    {
      id: 'm3-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Welcome to the Art of Finding Business Opportunities',
    },
    {
      id: 'm3-s1-p1',
      type: 'paragraph',
      text: 'Finally, your learning continues!',
    },
    {
      id: 'm3-s1-p2',
      type: 'paragraph',
      text: "Hello Founder! I'm Satyajit Das, and welcome back to EPEEX.",
    },
    {
      id: 'm3-s1-p3',
      type: 'paragraph',
      text: 'In our previous module, we understood how businesses work, how they create value, how they generate revenue and why customers choose one business over another. Now I want to ask you a different question.',
    },
    {
      id: 'm3-s1-q',
      type: 'note',
      variant: 'blue',
      label: 'KEY QUESTION',
      text: '**Where do successful business ideas actually come from?** Do entrepreneurs simply wake up one morning with a billion-dollar idea? Does someone suddenly think of building a company like SpaceX, Amazon, Zerodha or Airbnb? Not exactly.',
    },
    {
      id: 'm3-s1-p9',
      type: 'paragraph',
      text: 'Behind many successful businesses, there is something much more interesting. Someone noticed a problem, an unmet need, an inefficient process or a customer frustration that other people had either ignored or accepted as normal. They started asking questions: Why does this problem exist? Who experiences it? How serious is it? What are people currently doing to solve it? Could there be a better way? And most importantly, would someone actually value that better solution? That is where opportunity discovery begins.',
    },
    {
      id: 'm3-s1-p19',
      type: 'paragraph',
      text: "I want you to change one habit from today. When you see something inconvenient, expensive, slow, confusing or unnecessarily complicated, don't immediately complain about it. Observe it. Question it. Understand it. Because sometimes, what people call a problem is exactly where an entrepreneur may discover an opportunity. Let's begin.",
    },

    // 02. What Is an Entrepreneurial Opportunity?
    {
      id: 'm3-s2-h',
      type: 'heading',
      level: 2,
      text: '02. What Is an Entrepreneurial Opportunity?',
    },
    {
      id: 'm3-s2-p1',
      type: 'paragraph',
      text: 'First, understand the difference between a problem, an idea and an opportunity. These three concepts are connected, but they are not interchangeable.',
    },
    {
      id: 'm3-s2-cards',
      type: 'cards',
      items: [
        {
          title: 'A Problem',
          description:
            'A difficulty, frustration, unmet need or challenge experienced by a person, organisation or group (e.g., students struggling to find affordable resources, small retailers finding inventory difficult, businesses managing disconnected software, delays in services). A problem can exist without anyone having a business opportunity to solve it.',
        },
        {
          title: 'An Idea',
          description:
            'A possible solution or approach to a problem (e.g., thinking "What if I create an online platform that teaches entrepreneurship through structured, practical content?"). An idea alone does not prove that a business can be built around it.',
        },
        {
          title: 'An Opportunity',
          highlight: 'Evidence-Backed',
          description:
            'Exists when a problem or unmet need can be addressed through a solution that creates meaningful value and has a realistic path towards a sustainable business — after investigating alternatives, willingness to pay and sustainable delivery costs.',
        },
      ],
    },
    {
      id: 'm3-s2-flow',
      type: 'flow',
      title: 'Remember this distinction',
      steps: [
        { label: 'Problem', detail: 'Something worth investigating' },
        { label: 'Idea', detail: 'Proposes a possible solution' },
        { label: 'Opportunity', detail: 'Evidence of real-world value' },
        { label: 'Business', detail: 'Organised system to pursue it' },
      ],
    },
    {
      id: 'm3-s2-note',
      type: 'note',
      variant: 'amber',
      label: 'REMEMBER',
      text: 'Founder, never confuse excitement about an idea with evidence of an opportunity. You may love your idea. Your friends may love your idea. Even your family may tell you that it is brilliant. **But the market does not pay for your excitement. It pays for value.**',
    },

    // 03. The Most Important Skill: Learning to Observe Problems
    {
      id: 'm3-s3-h',
      type: 'heading',
      level: 2,
      text: '03. The Most Important Skill: Learning to Observe Problems',
    },
    {
      id: 'm3-s3-p1',
      type: 'paragraph',
      text: "Let's understand how entrepreneurs discover problems. Many beginners believe that finding an opportunity means sitting in a room and thinking of creative ideas. Thinking is useful, but opportunity discovery requires much more than imagination. You need to observe the world around you — visiting a pharmacy where a medicine is unavailable, noticing students struggling for practical learning resources, speaking to a small business owner using handwritten inventory registers, or noticing a complicated website checkout process.",
    },
    {
      id: 'm3-s3-p15',
      type: 'paragraph',
      text: 'But there is a difference between noticing something and understanding it. Suppose you observe that a pharmacy frequently runs out of medicines and immediately think: "I should build an inventory management application." Wait. Before developing anything, ask:',
    },
    {
      id: 'm3-s3-list',
      type: 'list',
      style: 'bullet',
      items: [
        'Why does the pharmacy run out of medicines?',
        'Is demand difficult to predict?',
        'Are suppliers unreliable?',
        'Is the owner unable to track stock?',
        'Is the problem limited to certain medicines?',
        'How often does it happen?',
        'What financial impact does it create?',
        'What system does the pharmacy currently use?',
      ],
    },
    {
      id: 'm3-s3-p21',
      type: 'paragraph',
      text: 'Perhaps the actual problem is not the absence of software. Perhaps the owner already has software but does not use it properly. Perhaps the supplier is responsible for the delays. Perhaps the pharmacy cannot afford to maintain sufficient inventory. The solution changes depending on the actual cause.',
    },
    {
      id: 'm3-s3-note',
      type: 'note',
      variant: 'blue',
      label: 'KEY INSIGHT',
      text: 'An entrepreneur does not simply observe what is happening. **An entrepreneur investigates why it is happening.**',
    },

    // 04. Understand the Three Layers of a Problem
    {
      id: 'm3-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Understand the Three Layers of a Problem',
    },
    {
      id: 'm3-s4-p1',
      type: 'paragraph',
      text: "One of the biggest mistakes entrepreneurs make is solving visible symptoms instead of understanding the underlying problem. Let's use a simple example: imagine a restaurant receives several negative customer reviews because food deliveries are consistently late.",
    },
    {
      id: 'm3-s4-cards',
      type: 'cards',
      items: [
        {
          title: 'Layer 1: The Symptom',
          description: 'Customers receive their food late. This is what everyone can see.',
        },
        {
          title: 'Layer 2: The Immediate Cause',
          description:
            'The restaurant may be accepting more orders than its kitchen can prepare. This explains part of the problem.',
        },
        {
          title: 'Layer 3: The Root Cause',
          highlight: 'Real System Issue',
          description:
            'No proper order management system; kitchen receives orders through multiple channels; unclear preparation priorities; delivery partners arrive before orders are ready; nobody monitors preparation time. It may need better order coordination and kitchen workflow management rather than another delivery partner.',
        },
      ],
    },
    {
      id: 'm3-s4-sub4-h',
      type: 'heading',
      level: 3,
      text: 'Use the Five Whys Technique',
    },
    {
      id: 'm3-s4-sub4-p1',
      type: 'paragraph',
      text: 'The Five Whys technique helps investigate the underlying causes of a problem by repeatedly asking why. Example — **Problem:** Customers are receiving late deliveries.',
    },
    {
      id: 'm3-s4-flow',
      type: 'flow',
      title: 'Five Whys Investigation',
      steps: [
        { label: 'Why 1', detail: 'Orders are not prepared on time.' },
        { label: 'Why 2', detail: 'Kitchen receives too many orders simultaneously.' },
        { label: 'Why 3', detail: 'Orders are not scheduled or prioritised properly.' },
        { label: 'Why 4', detail: 'Separate systems for online & walk-in orders.' },
        { label: 'Why 5', detail: 'No integrated order management process.' },
      ],
    },
    {
      id: 'm3-s4-sub4-p9',
      type: 'paragraph',
      text: 'The fifth answer may reveal a deeper cause worth investigating. But remember, five is not a magical number. Some problems require fewer questions, while complex problems may require much deeper investigation. The objective is to understand the cause, not mechanically ask why five times.',
    },
    {
      id: 'm3-s4-note',
      type: 'note',
      variant: 'amber',
      label: 'FOUNDER PRINCIPLE',
      text: '**Do not build a solution around the first explanation you hear.** Investigate until you understand the problem sufficiently.',
    },

    // 05. Where Do Business Opportunities Come From?
    {
      id: 'm3-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Where Do Business Opportunities Come From?',
    },
    {
      id: 'm3-s5-p1',
      type: 'paragraph',
      text: "Now let's explore the major sources from which entrepreneurs can discover opportunities. There is no single method for finding a business idea. Different opportunities emerge from different environments.",
    },
    {
      id: 'm3-s5-cards',
      type: 'cards',
      items: [
        {
          title: 'A. Everyday Frustrations',
          description:
            'Long waiting times, complicated booking processes, difficult payment experiences, poor customer support, unnecessary paperwork, limited product availability. A small inconvenience may represent a meaningful opportunity when it affects enough customers.',
        },
        {
          title: 'B. Inefficient Existing Businesses',
          description:
            'Outdated, expensive or complicated processes — e.g., handwritten stock records, manual appointment scheduling, manual order coordination. Improving an existing process can create significant value.',
        },
        {
          title: 'C. Changes in Technology',
          description:
            'AI, cloud computing, digital payments, automation, mobile apps, internet connectivity, data analytics. Remember: Technology is not automatically a business opportunity — it must solve a meaningful problem better, more affordably or more efficiently.',
        },
        {
          title: 'D. Changes in Customer Behaviour',
          description:
            'Shifts in how people shop, learn, travel, communicate or pay (e.g., digital payments, online shopping expectations) reveal new needs before they become obvious to everyone.',
        },
        {
          title: 'E. Demographic and Social Changes',
          description:
            'Population structure, urbanisation, education, income and lifestyle shifts driving demand for professional upskilling, healthcare access, convenient services, ageing population needs and small-enterprise services.',
        },
        {
          title: 'F. Industry Gaps',
          description:
            'Groups poorly served because existing solutions are too expensive, complicated, or only available in metropolitan cities — creating room for simpler, affordable or accessible alternatives.',
        },
        {
          title: 'G. Personal Experience & Knowledge',
          description:
            'Domain experience (e.g., working in a pharmacy and understanding inventory, expiry, distributors, prescriptions and customer buying behaviour) helps you spot problems others overlook.',
        },
      ],
    },

    // 06. The Difference Between a Pain Point and a Real Opportunity
    {
      id: 'm3-s6-h',
      type: 'heading',
      level: 2,
      text: '06. The Difference Between a Pain Point and a Real Opportunity',
    },
    {
      id: 'm3-s6-p1',
      type: 'paragraph',
      text: "Now we are entering a very important part of opportunity discovery. Not every problem is worth building a business around. A customer may complain about something, but that does not automatically mean they will pay for a solution. Let's understand how to assess the seriousness of a problem.",
    },
    {
      id: 'm3-s6-cards',
      type: 'cards',
      items: [
        {
          title: '1. Frequency',
          description:
            'How often does the problem occur? A problem occurring every day (e.g., daily inventory records) deserves more attention than something happening once in several years.',
        },
        {
          title: '2. Severity',
          description:
            'How serious are the consequences — financial loss, wasted time, customer dissatisfaction or operational risk?',
        },
        {
          title: '3. Urgency',
          description:
            'How quickly does the customer need a solution? Repeated stockouts losing sales create immediate urgency.',
        },
        {
          title: '4. Existing Alternatives',
          description:
            'What are they using today — spreadsheet, notebook, employee, existing software, external provider or manual workaround? Spending time/money already signals the problem matters.',
        },
        {
          title: '5. Willingness to Pay',
          description:
            'Look beyond "Yes, great idea" for stronger evidence: already paying for an alternative, allocated budget, actively searching, agreeing to a paid pilot, or willing to change their process.',
        },
        {
          title: '6. Number of Affected Customers',
          description:
            'How many people or organisations experience it? Both a serious niche problem and a broad market problem can work depending on the economics of serving customers.',
        },
      ],
    },
    {
      id: 'm3-s6-note',
      type: 'note',
      variant: 'amber',
      label: 'REMEMBER',
      text: '**Interest is not the same as demand, and demand is not automatically a profitable business.**',
    },

    // 07. How to Recognise an Opportunity Before Everyone Else
    {
      id: 'm3-s7-h',
      type: 'heading',
      level: 2,
      text: '07. How to Recognise an Opportunity Before Everyone Else',
    },
    {
      id: 'm3-s7-p1',
      type: 'paragraph',
      text: "Let's discuss something that separates passive observers from active entrepreneurs: Opportunity recognition. An entrepreneur develops the habit of noticing patterns. Imagine you speak to ten small business owners and six independently mention struggling to manage customer enquiries across messaging apps, notebooks and spreadsheets — that repeated pattern is far more valuable than one isolated complaint. Look for these signals:",
    },
    {
      id: 'm3-s7-chips',
      type: 'chips',
      label: 'OPPORTUNITY SIGNALS',
      items: [
        'Repeated Complaints',
        'Workarounds',
        'Unusual Spending',
        'Time Waste',
        'Process Breakdowns',
        'Changing Expectations',
        'Unserved Customer Groups',
      ],
    },
    {
      id: 'm3-s7-journal',
      type: 'callout',
      variant: 'application',
      title: 'The Opportunity Journal',
      text: 'Maintain an Opportunity Journal. Whenever you observe something interesting, write down:\n• What happened?\n• Who experienced the problem?\n• What exactly was difficult?\n• How often does it happen?\n• What does the person currently do?\n• What could be improved?\n• What evidence do I have?\n\nDo not immediately write a business solution. First collect observations. Over time, your journal may reveal patterns that you would otherwise overlook.',
    },

    // 08. Let's Study How Great Companies Discovered Opportunities
    {
      id: 'm3-s8-h',
      type: 'heading',
      level: 2,
      text: "08. Let's Study How Great Companies Discovered Opportunities",
    },
    {
      id: 'm3-s8-p1',
      type: 'paragraph',
      text: "Now let's move from concepts to real businesses. Successful companies did not all follow the same path — some identified an existing customer frustration, some challenged industry economics, and some discovered opportunities through technological changes.",
    },
    {
      id: 'm3-s8-ex1',
      type: 'example',
      company: 'Zerodha',
      title: 'Case Study 1: Zerodha — Challenging the Existing Brokerage Experience',
      text: 'Founded by Nithin Kamath and Nikhil Kamath in 2010 to break barriers traders and investors faced in cost, support and technology. Existing situation: traditional brokerage created cost and experience barriers. Opportunity: develop an accessible, technology-led discount brokerage platform.\n\nWhat should you learn? Understand customer frustrations within existing industries; challenge unnecessary costs and complexity; technology can improve existing services; a new business does not always need a completely new category.',
    },
    {
      id: 'm3-s8-ex2',
      type: 'example',
      company: 'Airbnb',
      title: 'Case Study 2: Airbnb — Rethinking the Accommodation Experience',
      text: 'Brian Chesky and Joe Gebbia explored offering temporary accommodation in their San Francisco apartment during a major design conference when hotels were full, later evolving into a global marketplace.\n\nWhat can we learn? Opportunities can emerge from unexpected situations; existing resources may have unused value; a marketplace can connect two groups; the first version of a business may evolve significantly (requiring trust, experience, supply and safety systems).',
    },
    {
      id: 'm3-s8-ex3',
      type: 'example',
      company: 'SpaceX',
      title: "Case Study 3: SpaceX — Challenging an Industry's Economics",
      text: 'Founded by Elon Musk in 2002 to reduce the cost of space transportation and make rockets reusable instead of accepting expendable vehicles.\n\nWhat can we learn? Some opportunities come from challenging accepted industry assumptions; large problems may require deep technical knowledge; bold vision must be supported by execution; changing industry economics can create major opportunities. (Your opportunity must still match your capabilities, resources and ability to execute.)',
    },
    {
      id: 'm3-s8-ex4',
      type: 'example',
      company: 'Darwinbox',
      title: 'Case Study 4: Darwinbox — Understanding an Organisational Problem',
      text: 'Developed an enterprise HR technology platform to connect employee records, attendance, recruitment, payroll-related workflows and performance.\n\nWhat can we learn? Business opportunities also exist inside organisations; B2B problems can be complex and valuable; software can improve coordination across departments; understanding how organisations actually work is essential.',
    },
    {
      id: 'm3-s8-ex5',
      type: 'example',
      company: 'Odoo',
      title: 'Case Study 5: Odoo — Finding Value in Connected Business Problems',
      text: 'Growing businesses often suffer when sales, accounting, inventory, CRM and operations sit in disconnected tools. Odoo offers integrated business applications in a connected software ecosystem.\n\nWhat can we learn? One problem can be connected to several others; integration itself can create customer value; understand the complete workflow, not just one isolated task; opportunities can emerge from simplifying complicated systems.',
    },
    {
      id: 'm3-s8-sub6-p1',
      type: 'paragraph',
      text: 'Zerodha, Airbnb, SpaceX, Darwinbox and Odoo operate in very different industries. But they all questioned how existing systems worked and explored ways to create value differently. That is the mindset I want you to develop.',
    },

    // 09. A Powerful Book Concept: The Mom Test
    {
      id: 'm3-s9-h',
      type: 'heading',
      level: 2,
      text: '09. A Powerful Book Concept: The Mom Test',
    },
    {
      id: 'm3-s9-p1',
      type: 'paragraph',
      text: 'Founder, now I want to introduce you to one of the most practical books for early-stage entrepreneurs: **The Mom Test by Rob Fitzpatrick.** When you ask people about your business idea, family and friends may give positive feedback to encourage you — but that does not mean customers will purchase it. The book teaches entrepreneurs to ask better questions and learn from real customer behaviour rather than collecting compliments.',
    },
    {
      id: 'm3-s9-compare',
      type: 'compare',
      leftTitle: 'A Bad Customer Question',
      leftTone: 'rose',
      leftItems: [
        '"Would you use an application that helps manage your inventory?"',
        'Owner replies: "Yes, definitely. It sounds useful."',
        'What have you learned? Very little — you invited the person to agree with your idea.',
      ],
      rightTitle: 'A Better Customer Question',
      rightTone: 'green',
      rightItems: [
        '"How do you currently manage your medicine inventory?"',
        '"Can you tell me about the last time you experienced a stock shortage? What happened? How did you manage it?"',
        '"How much time or money did the situation cost you? Have you tried any software or other method? Why did you continue using your current approach?"',
      ],
    },
    {
      id: 'm3-s9-cards',
      type: 'cards',
      items: [
        {
          title: 'Rule 1: Talk about their life, not your idea',
          description: 'Understand their current experience before presenting your solution.',
        },
        {
          title: 'Rule 2: Ask about specific past behaviour',
          description:
            '"What happened last time?" is usually more useful than "Would you do this in the future?"',
        },
        {
          title: 'Rule 3: Look for evidence, not compliments',
          description:
            'Real actions, spending decisions and existing workarounds are stronger signals than enthusiastic opinions.',
        },
      ],
    },
    {
      id: 'm3-s9-sub3-p4',
      type: 'paragraph',
      text: 'This is one of the most valuable habits you can develop as a founder. Do not turn every conversation into a sales pitch. Your first responsibility is to learn.',
    },

    // 10. How to Evaluate Whether an Opportunity Is Worth Pursuing
    {
      id: 'm3-s10-h',
      type: 'heading',
      level: 2,
      text: '10. How to Evaluate Whether an Opportunity Is Worth Pursuing',
    },
    {
      id: 'm3-s10-p1',
      type: 'paragraph',
      text: 'Now imagine you have discovered five possible business opportunities. Which one should you choose? You cannot pursue everything simultaneously. A useful approach comes from the three lenses of innovation popularised by IDEO (plus Timing):',
    },
    {
      id: 'm3-s10-cards',
      type: 'cards',
      items: [
        {
          title: 'A. Desirability',
          description:
            'Do people actually want or need the solution? Does the problem matter? Who experiences it? How frequently? Are customers seeking alternatives or willing to change behaviour?',
        },
        {
          title: 'B. Feasibility',
          description:
            'Can you realistically build and deliver it? Do you have the required knowledge, technology, people, quality capability and awareness of technical/operational barriers?',
        },
        {
          title: 'C. Viability',
          description:
            'Can it become a sustainable business? Will customers pay, can revenue cover costs, is there a route to profitability, can you acquire/retain customers, and is there room to grow?',
        },
        {
          title: 'Additional Lens: Timing',
          description:
            'Is technology mature enough, are customers ready, has regulation or behaviour shifted, and is required infrastructure available? Timing strongly influences practicality.',
        },
      ],
    },
    {
      id: 'm3-s10-sub5-h',
      type: 'heading',
      level: 3,
      text: 'The Opportunity Evaluation Matrix',
    },
    {
      id: 'm3-s10-table',
      type: 'table',
      headers: ['Evaluation Area', 'Key Question'],
      rows: [
        ['Problem Importance', 'Is the problem meaningful?'],
        ['Frequency', 'How often does it occur?'],
        ['Customer Demand', 'Are people actively looking for solutions?'],
        ['Willingness to Pay', 'Will customers pay for improvement?'],
        ['Market Potential', 'Is there a reachable customer group?'],
        ['Feasibility', 'Can we build and deliver it?'],
        ['Viability', 'Can it generate sustainable economics?'],
        ['Timing', 'Is the market ready?'],
        ['Founder Fit', 'Do we have the knowledge and motivation to pursue it?'],
        ['Competition', 'Can we offer a meaningful reason to be chosen?'],
      ],
    },
    {
      id: 'm3-s10-sub5-p2',
      type: 'paragraph',
      text: 'Do not treat this as a formula that guarantees success. It is a decision-making tool that helps you identify assumptions and compare opportunities more carefully.',
    },

    // 11. Understanding Market Potential: Is There a Big Enough Opportunity?
    {
      id: 'm3-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Understanding Market Potential: Is There a Big Enough Opportunity?',
    },
    {
      id: 'm3-s11-p1',
      type: 'paragraph',
      text: 'Suppose you discover a problem and find a possible solution. How many customers could realistically benefit from it? You do not need to calculate a complicated market size early on, but you should understand the difference between three useful concepts:',
    },
    {
      id: 'm3-s11-cards',
      type: 'cards',
      items: [
        {
          title: 'TAM — Total Addressable Market',
          description:
            'The total potential demand if the business could serve the entire relevant market (e.g., all relevant pharmacies that could theoretically buy pharmacy software).',
        },
        {
          title: 'SAM — Serviceable Available Market',
          description:
            'The portion of the total market your business can serve based on product, geography, segment and model (e.g., independent pharmacies in selected Indian states).',
        },
        {
          title: 'SOM — Serviceable Obtainable Market',
          highlight: 'First Target',
          description:
            'The realistic portion you could capture within a defined period (e.g., your first target of 100 paying pharmacies in a particular region).',
        },
      ],
    },
    {
      id: 'm3-s11-note',
      type: 'note',
      variant: 'amber',
      label: 'REMEMBER',
      text: '**A large TAM does not automatically mean a good business opportunity.** Your actual customer access, competition, pricing, costs and ability to execute matter. A smaller market with urgent demand and reachable customers may be a better starting point than a massive market you cannot realistically enter.',
    },

    // 12. Founder-Market Fit: Why You May Be the Right Person to Solve a Problem
    {
      id: 'm3-s12-h',
      type: 'heading',
      level: 2,
      text: '12. Founder-Market Fit: Why You May Be the Right Person to Solve a Problem',
    },
    {
      id: 'm3-s12-p1',
      type: 'paragraph',
      text: "Founder-market fit describes the relationship between a founder's knowledge, experience, skills, interests and the market they choose to serve. For example, someone who worked in pharmaceutical distribution understands stock challenges faster; a developer who worked with small businesses spots workflow gaps; an educator understands why learners struggle.",
    },
    {
      id: 'm3-s12-note',
      type: 'note',
      variant: 'blue',
      label: 'FOUNDER-MARKET FIT',
      text: '**Personal experience gives you a starting advantage. It does not automatically prove that a business opportunity exists.** You must still validate the customer problem and business potential.',
    },
    {
      id: 'm3-s12-sub1-h',
      type: 'heading',
      level: 3,
      text: 'Ask Yourself',
    },
    {
      id: 'm3-s12-sub1-list',
      type: 'list',
      style: 'bullet',
      items: [
        'What industries do I understand?',
        'What problems have I personally experienced?',
        'Which customer groups can I access?',
        'What skills can I bring?',
        'What would I be willing to learn?',
        'Can I remain committed when the work becomes difficult?',
      ],
    },
    {
      id: 'm3-s12-sub1-p1',
      type: 'paragraph',
      text: 'A good opportunity should not only look attractive on paper. It should also be something you are capable of understanding and pursuing.',
    },

    // 13. Why Some Business Ideas Fail Before They Even Begin
    {
      id: 'm3-s13-h',
      type: 'heading',
      level: 2,
      text: '13. Why Some Business Ideas Fail Before They Even Begin',
    },
    {
      id: 'm3-s13-p1',
      type: 'paragraph',
      text: "Founder, this section is important. Many entrepreneurs spend months developing ideas without properly examining the underlying opportunity. Let's understand common mistakes:",
    },
    {
      id: 'm3-s13-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Mistake 1: Starting with a Solution Instead of a Problem:** Building an application just because apps are popular, without identifying a meaningful customer problem.',
        '**Mistake 2: Assuming Everyone Is a Customer:** If your target customer is everybody, you struggle to know whom to serve first. Start with a clearly defined customer group.',
        '**Mistake 3: Trusting Compliments:** People may appreciate your idea without ever intending to purchase it. Look for evidence of real behaviour.',
        '**Mistake 4: Ignoring Existing Alternatives:** Customers already solve problems somehow; without understanding their current alternatives, you may offer little improvement.',
        '**Mistake 5: Falling in Love with Your Idea:** Your idea is not your identity. If evidence shows customers do not need it, improve it, change it or abandon it.',
        '**Mistake 6: Copying Successful Companies Without Understanding Their Context:** You cannot simply copy Amazon, Odoo or Zerodha and expect similar results. Learn the principles; do not blindly copy the outcome.',
        '**Mistake 7: Confusing a Large Market with Easy Success:** A large market attracts competition. You still need a clear customer, meaningful problem and reason to be chosen.',
        '**Mistake 8: Building Too Much Before Learning:** The Lean Startup approach encourages testing important assumptions through conversations, simple demos or small experiments before making large commitments.',
      ],
    },

    // 14. A Practical Opportunity Discovery Process
    {
      id: 'm3-s14-h',
      type: 'heading',
      level: 2,
      text: '14. A Practical Opportunity Discovery Process',
    },
    {
      id: 'm3-s14-p1',
      type: 'paragraph',
      text: "Let's combine what we have learned into a process you can actually use. Follow these stages whenever you explore a new business opportunity:",
    },
    {
      id: 'm3-s14-flow',
      type: 'flow',
      title: '8-Stage Opportunity Discovery Process',
      steps: [
        { label: '1. Observe', detail: 'Spot repeated problems & frustrations' },
        { label: '2. Identify', detail: 'Pinpoint specific customer group' },
        { label: '3. Investigate', detail: 'Speak with customers & check alternatives' },
        { label: '4. Define', detail: 'Write a clear problem statement' },
        { label: '5. Explore', detail: 'Generate multiple solutions' },
        { label: '6. Evaluate', detail: 'Check desirability, feasibility, viability & fit' },
        { label: '7. Validate', detail: 'Test assumptions with real behaviour' },
        { label: '8. Decide', detail: 'Pursue, modify, study or reject' },
      ],
    },
    {
      id: 'm3-s14-p11',
      type: 'paragraph',
      text: 'This is a continuous learning process. You may return to earlier stages when new evidence changes your understanding.',
    },

    // 15. THE EPEEX O.P.P.O.R.T.U.N.I.T.Y. FRAMEWORK
    {
      id: 'm3-s15-h',
      type: 'heading',
      level: 2,
      text: '15. THE EPEEX O.P.P.O.R.T.U.N.I.T.Y. FRAMEWORK',
    },
    {
      id: 'm3-s15-p1',
      type: 'paragraph',
      text: 'Use this framework whenever you are exploring a potential business opportunity:',
    },
    {
      id: 'm3-s15-cards',
      type: 'cards',
      items: [
        { title: 'O — Observe', description: 'Identify repeated problems and unusual patterns.' },
        { title: 'P — People', description: 'Determine who experiences the problem.' },
        {
          title: 'P — Problem Depth',
          description: 'Understand the frequency, severity, urgency and consequences.',
        },
        {
          title: 'O — Existing Alternatives',
          description: 'Discover how customers currently solve the problem.',
        },
        {
          title: 'R — Research',
          description: 'Collect evidence through interviews, observation and market information.',
        },
        {
          title: 'T — Test',
          description: 'Examine your assumptions using practical experiments.',
        },
        {
          title: 'U — Understand Economics',
          description: 'Investigate customer willingness to pay, costs and market potential.',
        },
        {
          title: 'N — Need and Fit',
          description: 'Evaluate desirability, feasibility, viability and founder-market fit.',
        },
        {
          title: 'I — Improve',
          description: 'Refine your understanding and potential solution.',
        },
        {
          title: 'T — Timing',
          description: 'Assess whether the market and environment are ready.',
        },
        {
          title: 'Y — Your Decision',
          highlight: 'Commit or Pivot',
          description: 'Decide whether to pursue, modify or reject the opportunity.',
        },
      ],
    },
    {
      id: 'm3-s15-p3',
      type: 'paragraph',
      text: 'This is the EPEEX opportunity discovery framework. It is designed to help you think systematically rather than jump from a random idea directly into building a business.',
    },

    // 16. YOUR FOUNDER CHALLENGE: FIND AN OPPORTUNITY IN THE REAL WORLD
    {
      id: 'm3-s16-h',
      type: 'heading',
      level: 2,
      text: '16. YOUR FOUNDER CHALLENGE: FIND AN OPPORTUNITY IN THE REAL WORLD',
    },
    {
      id: 'm3-s16-p1',
      type: 'paragraph',
      text: 'Now, Founder, I want you to do something different. For this task, I do not want you to start by thinking about a billion-dollar company. I want you to become an observer. Your challenge is to discover one real business opportunity around you (college, local market, pharmacy, restaurant, small manufacturing business, distributor, service provider, digital platform, or an industry you understand).',
    },
    {
      id: 'm3-s16-task',
      type: 'callout',
      variant: 'application',
      title: '6-Part Opportunity Discovery Challenge (Parts A–F)',
      text: '• PART A — FIND THE PROBLEM: Identify one genuine problem — who experiences it, what happens, how frequently, and why it matters.\n• PART B — INVESTIGATE THE CUSTOMER: Speak with at least 5 relevant people without pitching. Ask about the last time it occurred, how they handle it, hardest part, consequences, alternatives tried, and money/time cost.\n• PART C — UNDERSTAND THE EXISTING MARKET: Identify existing solutions, direct competitors, alternative methods, gaps, and why customers might switch.\n• PART D — DEVELOP POSSIBLE SOLUTIONS: Generate at least 3 different ways to address the problem and explain how each creates value.\n• PART E — EVALUATE THE OPPORTUNITY: Answer: (1) Is it important? (2) Are customers actively trying to solve it? (3) Would they pay? (4) Can I deliver it? (5) Can it be sustainable?\n• PART F — WRITE YOUR OPPORTUNITY REPORT: Opportunity Name, Target Customer, Problem Description, Evidence Collected, Existing Alternatives, Three Possible Solutions, Chosen Direction, Business Potential, Major Risks and Unknowns, Next Experiment.',
    },
    {
      id: 'm3-s16-sub7-h',
      type: 'heading',
      level: 3,
      text: 'Your Final Founder Question',
    },
    {
      id: 'm3-s16-sub7-p1',
      type: 'paragraph',
      text: 'Imagine you spend six months developing your solution, but after launch, customers show very little interest. Would you continue because you have already invested so much time, or would you reconsider your assumptions and make changes? Explain your decision. Remember, the objective is not to prove that your original idea is perfect. The objective is to discover what the market actually needs.',
    },

    // 17. BOOKS AND RESEARCH THAT WILL MAKE YOU A BETTER OPPORTUNITY DISCOVERER
    {
      id: 'm3-s17-h',
      type: 'heading',
      level: 2,
      text: '17. BOOKS AND RESEARCH THAT WILL MAKE YOU A BETTER OPPORTUNITY DISCOVERER',
    },
    {
      id: 'm3-s17-p1',
      type: 'paragraph',
      text: 'Founder, if you want to go deeper into this subject, I recommend studying the following books. These are not books you should simply memorise. Study their thinking and apply their ideas.',
    },
    {
      id: 'm3-s17-list1',
      type: 'list',
      style: 'numbered',
      items: [
        '**The Mom Test — Rob Fitzpatrick:** Learn how to speak with customers, ask useful questions and avoid misleading feedback.',
        '**The Lean Startup — Eric Ries:** Understand validated learning, experimentation, customer feedback and the Build-Measure-Learn cycle.',
        '**Zero to One — Peter Thiel with Blake Masters:** Explore how businesses discover differentiated opportunities, challenge assumptions and create new value instead of simply copying competitors.',
        '**Disciplined Entrepreneurship — Bill Aulet:** Study a structured approach to identifying customers, selecting markets and developing a venture.',
        "**The Startup Owner's Manual — Steve Blank and Bob Dorf:** Understand customer development and why founders must learn directly from the market.",
        '**Competing Against Luck — Clayton M. Christensen and co-authors:** Explore Jobs to Be Done thinking and understand why customers choose products and services to make progress in particular situations.',
        "**The Innovator's Dilemma — Clayton M. Christensen:** Understand how established companies can miss important market changes and disruptive opportunities.",
      ],
    },
    {
      id: 'm3-s17-sub8-h',
      type: 'heading',
      level: 3,
      text: 'Research and Learning Resources',
    },
    {
      id: 'm3-s17-sub8-list',
      type: 'list',
      style: 'bullet',
      items: [
        'Y Combinator Startup School: How to Get and Evaluate Startup Ideas.',
        'Y Combinator: How to Get and Test Ideas by Michael Seibel.',
        'Stanford d.school: Design Thinking Bootleg.',
        'IDEO: Design Thinking and the three lenses of desirability, feasibility and viability.',
        'The Lean Startup methodology by Eric Ries.',
      ],
    },
    {
      id: 'm3-s17-sub8-p2',
      type: 'paragraph',
      text: 'The aim is to combine practical entrepreneurial experience with structured research and customer evidence.',
    },

    // 18. Founder's Final Thought
    {
      id: 'm3-s18-h',
      type: 'heading',
      level: 2,
      text: "18. Founder's Final Thought",
    },
    {
      id: 'm3-s18-p1',
      type: 'paragraph',
      text: 'Founder, I want to leave you with one thought. The world is full of problems. Some are small. Some are complicated. Some have existed for decades. Some are emerging because technology, society and customer behaviour are changing. But not every problem needs a new company. Your job is to recognise which problems matter, understand the people experiencing them and investigate whether you can create a better solution. Do not become an entrepreneur who only collects business ideas. Become someone who understands people, notices patterns and asks better questions. You do not need to discover the next SpaceX tomorrow. You can begin by identifying one genuine problem in your college, your town or an industry you understand. Then investigate it properly. That is how entrepreneurial judgement develops.',
    },
    {
      id: 'm3-s18-note',
      type: 'note',
      variant: 'blue',
      label: 'EVIDENCE OVER EXCITEMENT',
      text: "**Great opportunities are not created by excitement alone. They are discovered through observation, understanding, evidence and action.** Complete your Founder Challenge. Speak to real people. Write down what you learn. Let evidence challenge your assumptions. We are not here to collect ideas. We are here to learn how to recognise opportunities worth building. I'll see you in the next module, Founder! — Satyajit Das, Founder, EPEEX",
    },
  ],
  summary: [
    'Problem → Idea → Opportunity → Business: An opportunity exists only when evidence shows a solution creates real-world value sustainably.',
    'Investigate why a problem happens, not just what is happening — use the Three Layers (Symptom, Immediate Cause, Root Cause) and Five Whys.',
    'Opportunities come from everyday frustrations, inefficient businesses, tech shifts, customer behaviour, demographic changes, industry gaps and domain experience.',
    'Assess pain points by Frequency, Severity, Urgency, Existing Alternatives, Willingness to Pay and Number of Affected Customers.',
    'Keep an Opportunity Journal to spot repeated complaints, workarounds, unusual spending, time waste and process breakdowns.',
    'Apply The Mom Test: talk about their life, ask about specific past behaviour, and look for evidence rather than compliments.',
    'Evaluate opportunities across Desirability, Feasibility, Viability, Timing and Founder-Market Fit.',
    'Size markets realistically using TAM (Total Addressable), SAM (Serviceable Available) and SOM (Serviceable Obtainable).',
    'Avoid common traps: starting with a solution, assuming everyone is a customer, trusting compliments, ignoring alternatives and overbuilding before learning.',
    'Use the 8-Stage Process and the EPEEX O.P.P.O.R.T.U.N.I.T.Y. Framework to decide systematically.',
  ],
  references: [],
};
