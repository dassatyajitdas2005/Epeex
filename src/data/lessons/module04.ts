import type { Lesson } from '@/types';

export const MODULE_04_LESSON_01: Partial<Lesson> = {
  title: 'Creative Thinking & Idea Generation',
  description:
    'Develop creative thinking, apply divergent and convergent thinking, and use Brainstorming, Mind Mapping, SCAMPER, and analogy to generate business ideas.',
  readingTime: 13,
  contentBlocks: [
    {
      id: 'm4-l1-obj',
      type: 'objectives',
      items: [
        'Explain creative thinking and its importance in entrepreneurship.',
        'Understand how creativity differs from imagination and innovation.',
        'Identify common mental barriers that restrict creative thinking.',
        'Apply divergent and convergent thinking to generate and organise ideas.',
        'Use brainstorming, mind mapping and SCAMPER to develop different solutions.',
        'Connect existing concepts and technologies to create new possibilities.',
        'Build a repeatable process for generating useful business ideas.',
      ],
    },

    // Introduction
    {
      id: 'm4-l1-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm4-l1-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome back to EPEEX. In Module 03, we learned how to identify problems and discover potential business opportunities. Now imagine you have identified a problem. What happens next? You begin thinking about possible ways to solve it.",
    },
    {
      id: 'm4-l1-intro-p2',
      type: 'paragraph',
      text: 'But here is something important: the first idea that comes to your mind is not necessarily the best one. Creative entrepreneurs explore different possibilities, connect unrelated concepts and look at familiar situations from new perspectives. This ability is called **creative thinking**.',
    },
    {
      id: 'm4-l1-intro-p3',
      type: 'paragraph',
      text: 'In this lesson, we will learn how to develop creative thinking, generate multiple business ideas and use practical techniques to turn observations into possible solutions.',
    },

    // 01. What Is Creative Thinking?
    {
      id: 'm4-l1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is Creative Thinking?',
    },
    {
      id: 'm4-l1-s1-p1',
      type: 'paragraph',
      text: 'Creative thinking is the ability to explore different perspectives, connect ideas and develop new or improved ways of approaching a problem. It does not always mean inventing something that has never existed—sometimes creativity means:',
    },
    {
      id: 'm4-l1-s1-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Improving an existing product.',
        'Combining two existing services.',
        'Making a complicated process simpler.',
        'Finding a new use for an existing resource.',
        'Adapting an idea from one industry to another.',
      ],
    },
    {
      id: 'm4-l1-s1-ex',
      type: 'example',
      company: 'Local Grocery Store',
      title: 'Looking Beyond the First Obvious Solution',
      text: 'Imagine a local grocery store struggles to manage customer orders during busy hours. You could explore several different solutions: a WhatsApp ordering system, a simple online product catalogue, a scheduled pickup service, a digital token system, or a subscription-based delivery service. Same problem—different creative approaches.',
    },
    {
      id: 'm4-l1-s1-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: 'Creativity is not limited to artists, designers or inventors. **Entrepreneurs use creativity to solve business problems.**',
    },

    // 02. Creativity, Imagination and Innovation
    {
      id: 'm4-l1-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Creativity, Imagination and Innovation: Understand the Difference',
    },
    {
      id: 'm4-l1-s2-cards',
      type: 'cards',
      items: [
        {
          title: 'Imagination',
          description:
            'The ability to picture possibilities that may not currently exist—e.g., imagining a grocery store where customers never wait in a queue.',
        },
        {
          title: 'Creativity',
          description:
            'Developing original or useful ideas from imagination, knowledge and experience—e.g., thinking of advance ordering with scheduled pickup slots.',
        },
        {
          title: 'Innovation',
          description:
            'Developing and applying a new or improved solution that creates practical value—e.g., launching and refining the scheduled pickup service from feedback.',
        },
      ],
    },
    {
      id: 'm4-l1-s2-flow',
      type: 'flow',
      title: 'From Idea to Impact',
      steps: [
        { label: 'Imagination', detail: 'Picture new possibilities.' },
        { label: 'Creativity', detail: 'Develop original, useful ideas.' },
        { label: 'Innovation', detail: 'Apply solutions that create real value.' },
      ],
    },
    {
      id: 'm4-l1-s2-p1',
      type: 'paragraph',
      text: 'However, innovation does not always require a completely new invention. Improving an existing product, service or process can also be innovative.',
    },

    // 03. Why Do Entrepreneurs Need Creative Thinking?
    {
      id: 'm4-l1-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Why Do Entrepreneurs Need Creative Thinking?',
    },
    {
      id: 'm4-l1-s3-p1',
      type: 'paragraph',
      text: 'Businesses operate in changing environments where customer expectations, technology, competition and markets evolve continuously:',
    },
    {
      id: 'm4-l1-s3-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Finding Different Solutions:** Prevents founders from depending on only one approach.',
        '**Improving Existing Products:** Enhances products, services and customer experiences by fixing what is inconvenient.',
        '**Using Limited Resources:** Helps achieve objectives creatively even without a large budget or team.',
        '**Differentiating from Competitors:** Builds a distinct customer experience through how value is delivered.',
        '**Adapting to Change:** Helps founders pivot and explore alternatives when an approach stops working.',
      ],
    },
    {
      id: 'm4-l1-s3-ex',
      type: 'example',
      company: 'Small Restaurant',
      title: 'Marketing on a Tight Budget',
      text: 'A small restaurant has limited marketing funds. Instead of spending heavily on ads right away, the owner can create a referral programme, collaborate with local creators, or introduce a customer loyalty system—exploring creative options before choosing.',
    },

    // 04. The Two Modes of Creative Thinking
    {
      id: 'm4-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. The Two Modes of Creative Thinking',
    },
    {
      id: 'm4-l1-s4-p1',
      type: 'paragraph',
      text: 'Both divergent and convergent thinking are essential, and each serves a different purpose:',
    },
    {
      id: 'm4-l1-s4-cmp',
      type: 'compare',
      leftTitle: 'Divergent Thinking — Generate',
      leftTone: 'blue',
      leftItems: [
        'Explore many different ideas without judging them early.',
        'Example (Student Internships): central listing platform, college alerts, verified directory, personalised recommendations, referral network, weekly newsletter.',
      ],
      rightTitle: 'Convergent Thinking — Select & Refine',
      rightTone: 'green',
      rightItems: [
        'Analyse, narrow down, combine, or reject ideas based on effectiveness, practicality, testability with limited resources, and customer value.',
      ],
    },
    {
      id: 'm4-l1-s4-flow',
      type: 'flow',
      title: 'The Creative Thinking Cycle',
      steps: [
        { label: 'Explore' },
        { label: 'Generate' },
        { label: 'Evaluate' },
        { label: 'Refine' },
      ],
    },
    {
      id: 'm4-l1-s4-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'amber',
      text: 'A common mistake is judging every idea while generating it, which stops useful ideas from developing. **Generate broadly before selecting carefully.**',
    },

    // 05. Practical Technique 01 — Brainstorming
    {
      id: 'm4-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Practical Technique 01 — Brainstorming',
    },
    {
      id: 'm4-l1-s5-p1',
      type: 'paragraph',
      text: 'Brainstorming helps you generate multiple ideas around a specific problem rather than settling on one early solution:',
    },
    {
      id: 'm4-l1-s5-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Define the Problem:** Write one clear problem statement (e.g., small retailers struggling with stock records).',
        '**Set a Time Limit:** Give yourself 5–10 minutes to generate ideas.',
        '**Generate Multiple Ideas:** Write down possible solutions without rejecting them immediately.',
        '**Explore Different Directions:** Think across technology, services, partnerships, pricing, and process improvements.',
        '**Review the Ideas:** Spot similarities, combine strong elements, and pick a few for deeper investigation.',
      ],
    },
    {
      id: 'm4-l1-s5-l2',
      type: 'list',
      style: 'bullet',
      items: [
        'Do not judge ideas too early.',
        'Encourage unusual possibilities.',
        'Focus on the problem rather than your favourite solution.',
        'Build on existing ideas.',
        'Aim for variety, not just quantity.',
      ],
    },
    {
      id: 'm4-l1-s5-p2',
      type: 'paragraph',
      text: 'For example, inventory ideas might include a mobile app, barcode scanning, low-stock alerts, or a simple spreadsheet service—not every idea needs to become a product.',
    },

    // 06. Practical Technique 02 — Mind Mapping
    {
      id: 'm4-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Practical Technique 02 — Mind Mapping',
    },
    {
      id: 'm4-l1-s6-p1',
      type: 'paragraph',
      text: 'Mind mapping is a visual technique for organising thoughts and spotting connections from one central topic:',
    },
    {
      id: 'm4-l1-s6-cards',
      type: 'cards',
      items: [
        {
          title: 'Education (Student Needs)',
          description: 'Learning resources · Practical training · Career guidance',
        },
        {
          title: 'Technology',
          description: 'Study tools · Productivity applications · Digital platforms',
        },
        {
          title: 'Career',
          description:
            'Internship discovery (listings, tracking, verified alerts) · Skill development · Job preparation',
        },
        {
          title: 'Daily Life',
          description: 'Affordable supplies · Transport · Accommodation',
        },
      ],
    },
    {
      id: 'm4-l1-s6-n1',
      type: 'note',
      label: 'When to Use It',
      variant: 'blue',
      text: 'Use mind mapping when exploring a broad topic, organising research, or connecting different business possibilities that may not look obvious in a plain list.',
    },

    // 07. Practical Technique 03 — SCAMPER
    {
      id: 'm4-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Practical Technique 03 — SCAMPER',
    },
    {
      id: 'm4-l1-s7-p1',
      type: 'paragraph',
      text: 'SCAMPER is a structured creative-thinking technique that helps you improve or rethink an existing product, service or process:',
    },
    {
      id: 'm4-l1-s7-tbl',
      type: 'table',
      headers: ['Letter', 'Meaning', 'Question'],
      rows: [
        ['S', 'Substitute', 'What can be replaced?'],
        ['C', 'Combine', 'What can be joined together?'],
        ['A', 'Adapt', 'What can be adapted from somewhere else?'],
        ['M', 'Modify', 'What can be changed or improved?'],
        ['P', 'Put to another use', 'Can it serve another purpose?'],
        ['E', 'Eliminate', 'What can be removed?'],
        ['R', 'Reverse or Rearrange', 'What can be changed in order or direction?'],
      ],
    },
    {
      id: 'm4-l1-s7-ex',
      type: 'example',
      company: 'Traditional Grocery Store',
      title: 'Applying SCAMPER in Practice',
      text: 'Substitute paper order records with digital ones · Combine grocery ordering with scheduled delivery · Adapt appointment booking for pickup slots · Modify with smaller customised bundles · Put return-trip delivery vans to use collecting recyclable packaging · Eliminate unnecessary ordering steps · Reverse by letting customers order before arriving instead of picking every item inside.',
    },

    // 08. Practical Technique 04 — Analogy and Cross-Industry Thinking
    {
      id: 'm4-l1-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Practical Technique 04 — Analogy and Cross-Industry Thinking',
    },
    {
      id: 'm4-l1-s8-p1',
      type: 'paragraph',
      text: 'Analogy-based thinking adapts a useful concept from one industry to solve a similar problem in another:',
    },
    {
      id: 'm4-l1-s8-ex1',
      type: 'example',
      company: 'Subscription Model',
      title: 'Adapting Recurring Access Across Industries',
      text: 'Streaming platforms normalised recurring subscriptions in entertainment. Similar recurring models can apply to monthly office supplies, regular maintenance services, or continuous learning platforms—wherever recurring access fits customer needs and economics.',
    },
    {
      id: 'm4-l1-s8-ex2',
      type: 'example',
      company: 'Queue Management',
      title: 'From Hospitals to Restaurants',
      text: 'Hospitals and service centres use appointment and queue systems. Restaurants can adapt these into digital waiting lists, estimated wait times, advance table reservations, and customer notifications.',
    },
    {
      id: 'm4-l1-s8-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'You do not always need to start from zero. **Sometimes the best idea comes from adapting an existing concept to a new context.**',
    },

    // 09. What Blocks Creative Thinking?
    {
      id: 'm4-l1-s9-h',
      type: 'heading',
      level: 2,
      text: '09. What Blocks Creative Thinking?',
    },
    {
      id: 'm4-l1-s9-cards',
      type: 'cards',
      items: [
        {
          title: 'A. Fear of Failure',
          description:
            'Avoiding ideas out of fear of being wrong. Fix: Treat early ideas as possibilities to explore, not final decisions.',
        },
        {
          title: 'B. First-Idea Thinking',
          description:
            'Accepting the very first solution without exploring alternatives. Fix: Generate at least five different approaches first.',
        },
        {
          title: 'C. Fixed Assumptions',
          description:
            'Assuming things must always work one way. Fix: Ask, "What if we did this differently?"',
        },
        {
          title: 'D. Excessive Dependence on Existing Methods',
          description:
            'Blindly copying competitors restricts original thinking. Fix: Study existing solutions to spot what they miss.',
        },
        {
          title: 'E. Fear of Judgement',
          description:
            'Holding back unusual ideas due to expected criticism. Fix: Separate idea generation from evaluation.',
        },
        {
          title: 'F. Limited Exposure',
          description:
            'Thinking inside a single industry limits connections. Fix: Explore varied industries, models and experiences.',
        },
      ],
    },
    {
      id: 'm4-l1-s9-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: 'Creative thinking is a skill that improves through practice, curiosity and exposure to different perspectives.',
    },

    // 10. Real-World Example — Dyson
    {
      id: 'm4-l1-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Real-World Example — Dyson and Rethinking an Existing Product',
    },
    {
      id: 'm4-l1-s10-ex',
      type: 'example',
      company: 'Dyson',
      title: 'Questioning Accepted Limitations',
      text: 'James Dyson observed that conventional vacuum cleaners lost suction as dust bags filled. Instead of accepting this limit, he explored industrial cyclone separation technology and, after extensive experimentation, introduced a bagless vacuum cleaner based on cyclonic separation.',
    },
    {
      id: 'm4-l1-s10-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Existing products can contain opportunities for improvement.',
        'Questioning accepted limitations can lead to new approaches.',
        'Ideas often emerge by connecting knowledge from different fields.',
        'Creative thinking requires experimentation, not just imagination.',
      ],
    },

    // 11. Build Your Personal Idea Generation Process
    {
      id: 'm4-l1-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Build Your Personal Idea Generation Process',
    },
    {
      id: 'm4-l1-s11-flow',
      type: 'flow',
      title: '6-Step Repeatable Idea Process',
      steps: [
        { label: 'Step 01 — Define', detail: 'Write the problem in one clear sentence.' },
        { label: 'Step 02 — Explore', detail: 'Understand people, situation and existing methods.' },
        {
          label: 'Step 03 — Generate',
          detail: 'Use brainstorming, mind mapping or SCAMPER for multiple possibilities.',
        },
        {
          label: 'Step 04 — Connect',
          detail: 'Adapt ideas from other industries, technologies or business models.',
        },
        { label: 'Step 05 — Refine', detail: 'Combine similar ideas and strengthen the best ones.' },
        {
          label: 'Step 06 — Record',
          detail: 'Save useful concepts in an idea journal for evaluation and validation.',
        },
      ],
    },

    // FOUNDER TASKS
    {
      id: 'm4-l1-tasks-h',
      type: 'heading',
      level: 2,
      text: 'Founder Tasks — Practise Creative Thinking',
    },
    {
      id: 'm4-l1-tasks-cards',
      type: 'cards',
      items: [
        {
          title: 'Task 01 — The 10-Idea Challenge',
          description:
            'Pick one problem from Module 03 and generate at least 10 different solutions—including unusual ones—without judging cost early (divergent thinking).',
        },
        {
          title: 'Task 02 — SCAMPER at Home',
          description:
            'Choose an everyday home item (water bottle, bag, container, study table) and apply at least 4 SCAMPER questions to design an improved concept.',
        },
        {
          title: 'Task 03 — Cross-Industry Inspiration',
          description:
            'Pick two industries (e.g., healthcare & tech, retail & logistics) and explain how one method from the first could solve a problem in the second.',
        },
        {
          title: 'Task 04 — Founder Idea Journal',
          description:
            'Start a "My Business Ideas" section recording Problem, Target Customer, Possible Solution, Differentiation, and Open Questions.',
        },
      ],
    },

    // KEY TAKEAWAYS
    {
      id: 'm4-l1-takeaway',
      type: 'takeaway',
      title: 'Key Takeaways',
      points: [
        'Creative thinking means exploring new and useful approaches to problems.',
        'Imagination creates possibilities, creativity develops ideas and innovation applies them to create value.',
        'Divergent thinking generates possibilities; convergent thinking evaluates and refines them.',
        'Brainstorming helps generate multiple solutions.',
        'Mind mapping helps organise ideas and discover connections.',
        'SCAMPER provides structured questions for improving existing products and processes.',
        'Analogy-based thinking helps transfer useful concepts between industries.',
        'Fear of failure, fixed assumptions and first-idea thinking can restrict creativity.',
        'Creative thinking improves through regular practice and exposure to different perspectives.',
      ],
    },

    // FOUNDER'S FINAL THOUGHT
    {
      id: 'm4-l1-final-h',
      type: 'heading',
      level: 2,
      text: "Founder's Final Thought",
    },
    {
      id: 'm4-l1-final-p1',
      type: 'paragraph',
      text: 'Founder, never believe that creativity belongs only to people who can draw, design or invent something extraordinary. Creativity is also about asking better questions, connecting different ideas and finding a new way to solve an existing problem.',
    },
    {
      id: 'm4-l1-final-p2',
      type: 'paragraph',
      text: 'The next time you use a product, visit a business or observe a process, ask: *"Could this work better? Could two things be combined? Could this process become simpler?"*',
    },
    {
      id: 'm4-l1-final-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: "**Do not limit your thinking to what already exists. Explore what could exist.** I'm Satyajit Das, and I'll see you in the next lesson of EPEEX.",
    },
  ],
};

export const MODULE_04_LESSON_02: Partial<Lesson> = {
  title: 'Critical Thinking & Creative Problem-Solving',
  description:
    'Separate facts from assumptions, apply First-Principles thinking, the Five Whys, Systems thinking, and Decision Matrices to solve business challenges logically.',
  readingTime: 13,
  contentBlocks: [
    {
      id: 'm4-l2-obj',
      type: 'objectives',
      items: [
        'Explain the role of critical thinking in entrepreneurial decision-making.',
        'Distinguish between facts, assumptions, opinions and evidence.',
        'Recognise common thinking errors that affect business decisions.',
        'Apply structured thinking frameworks to complex problems.',
        'Use first-principles thinking and the Five Whys to examine challenges.',
        'Generate, compare and select solutions using logical reasoning.',
        'Develop a repeatable approach to creative problem-solving.',
      ],
    },

    // Introduction
    {
      id: 'm4-l2-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm4-l2-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome back to EPEEX. In our previous lesson, we explored creativity and innovation and how new ideas can improve the way people live and businesses operate. But having creative ideas is not enough.",
    },
    {
      id: 'm4-l2-intro-p2',
      type: 'paragraph',
      text: "Imagine you have ten different ideas for improving a company's customer experience. How will you decide which idea is worth developing? How will you recognise weak assumptions, avoid poor decisions and select the most effective solution? This requires **Critical Thinking**—examining information, challenging assumptions, comparing alternatives and deciding through logical reasoning rather than guesswork.",
    },

    // 01. What Is Critical Thinking?
    {
      id: 'm4-l2-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is Critical Thinking?',
    },
    {
      id: 'm4-l2-s1-p1',
      type: 'paragraph',
      text: 'Critical thinking is the ability to examine information carefully, question ideas, evaluate evidence and reach reasoned conclusions—not accepting every statement or business idea without testing it.',
    },
    {
      id: 'm4-l2-s1-ex',
      type: 'example',
      company: 'Falling Sales Diagnosis',
      title: 'Look Beyond the First Explanation',
      text: 'A business owner says: "Our sales are falling because our product price is too high." A critical thinker asks: Have customers complained about price? Are competitors offering better value? Has quality changed? Are fewer customers visiting? Has marketing become ineffective? The real cause may be completely different.',
    },
    {
      id: 'm4-l2-s1-formula',
      type: 'formula',
      label: 'The Critical Thinking Formula',
      lines: [
        {
          label: 'Critical Thinking',
          expression: 'Questioning + Analysing + Evaluating + Reasoning',
          tone: 'blue',
        },
      ],
    },

    // 02. Separate Facts, Assumptions, Opinions and Evidence
    {
      id: 'm4-l2-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Separate Facts, Assumptions, Opinions and Evidence',
    },
    {
      id: 'm4-l2-s2-cards',
      type: 'cards',
      items: [
        {
          title: 'A. Facts',
          description:
            'Information that can be verified—e.g., a company recorded 500 orders last month.',
        },
        {
          title: 'B. Assumptions',
          description:
            'Beliefs accepted without sufficient verification—e.g., assuming customers do not buy because the website design is unattractive.',
        },
        {
          title: 'C. Opinions',
          description:
            'Personal views or judgments that differ across people—e.g., "This product is the best in the market."',
        },
        {
          title: 'D. Evidence',
          description:
            'Data collected to support or challenge a claim (interviews, transactions, experiments, surveys, analytics)—e.g., analytics showing visitors drop off at checkout.',
        },
      ],
    },
    {
      id: 'm4-l2-s2-ex',
      type: 'example',
      company: 'Mobile App vs Mobile Web',
      title: 'Validating Before Building',
      text: 'A founder believes customers want a mobile application. Instead of immediately building one, the founder studies customer behaviour, interviews potential users and tests whether a mobile website solves the same problem—making the final decision evidence-backed.',
    },
    {
      id: 'm4-l2-s2-n1',
      type: 'note',
      label: 'Remember',
      variant: 'amber',
      text: '**A confident statement is not necessarily a correct statement.**',
    },

    // 03. Understand the Different Levels of Thinking
    {
      id: 'm4-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Understand the Different Levels of Thinking',
    },
    {
      id: 'm4-l2-s3-cards',
      type: 'cards',
      items: [
        {
          title: 'Level 1 — Reactive Thinking',
          description:
            'Responding immediately without examining the situation—e.g., sales fall, so the owner immediately cuts prices.',
        },
        {
          title: 'Level 2 — Analytical Thinking',
          description:
            'Breaking the situation into smaller parts—e.g., examining pricing, traffic, quality and conversion rates.',
        },
        {
          title: 'Level 3 — Critical Thinking',
          description:
            'Questioning explanations, checking evidence and evaluating alternatives—e.g., testing whether price or shifting preferences caused the drop.',
        },
        {
          title: 'Level 4 — Strategic Thinking',
          description:
            'Considering long-term consequences across the whole business—e.g., improving the product, repositioning the brand or entering a new segment.',
        },
      ],
    },

    // 04. First-Principles Thinking
    {
      id: 'm4-l2-s4-h',
      type: 'heading',
      level: 2,
      text: '04. First-Principles Thinking: Question What Everyone Accepts',
    },
    {
      id: 'm4-l2-s4-p1',
      type: 'paragraph',
      text: 'First-principles thinking breaks a problem down into its most basic truths and rebuilds a solution from there—instead of blindly copying existing methods.',
    },
    {
      id: 'm4-l2-s4-flow',
      type: 'flow',
      title: 'First-Principles Example: Business Software',
      steps: [
        {
          label: 'Step 1 — Identify the Belief',
          detail: '"Professional business software is always expensive."',
        },
        {
          label: 'Step 2 — Question the Belief',
          detail: 'What actually makes software expensive?',
        },
        {
          label: 'Step 3 — Break Into Components',
          detail: 'Development, hosting/infrastructure, support, feature bloat, maintenance.',
        },
        {
          label: 'Step 4 — Rebuild the Solution',
          detail: 'Offer a focused, essential-features product for small businesses at lower cost.',
        },
      ],
    },
    {
      id: 'm4-l2-s4-n1',
      type: 'note',
      label: 'Key Insight',
      variant: 'blue',
      text: '**Do not assume that something must be done a certain way simply because everyone has always done it that way.**',
    },

    // 05. The Five Whys
    {
      id: 'm4-l2-s5-h',
      type: 'heading',
      level: 2,
      text: '05. The Five Whys: Go Beyond the First Explanation',
    },
    {
      id: 'm4-l2-s5-p1',
      type: 'paragraph',
      text: 'Associated with the Toyota Production System, the **Five Whys** repeatedly asks "Why?" to uncover underlying causes rather than stopping at surface symptoms:',
    },
    {
      id: 'm4-l2-s5-flow',
      type: 'flow',
      title: 'Example: Late Deliveries',
      steps: [
        { label: 'Why 1: Why are deliveries late?', detail: 'Delivery staff leave the warehouse late.' },
        { label: 'Why 2: Why do they leave late?', detail: 'Orders are not prepared on time.' },
        {
          label: 'Why 3: Why are orders not ready?',
          detail: 'The warehouse team receives order information late.',
        },
        {
          label: 'Why 4: Why is information late?',
          detail: 'Orders are processed manually in batches.',
        },
        {
          label: 'Why 5: Why processed manually?',
          detail: 'No effective order-processing workflow exists.',
        },
      ],
    },
    {
      id: 'm4-l2-s5-n1',
      type: 'note',
      label: 'Important',
      variant: 'amber',
      text: 'Five is not a compulsory number—some problems take fewer or more questions. **The goal is to uncover root causes, not count mechanically to five.**',
    },

    // 06. Systems Thinking
    {
      id: 'm4-l2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Systems Thinking: Understand How Everything Connects',
    },
    {
      id: 'm4-l2-s6-p1',
      type: 'paragraph',
      text: 'A business is not a set of isolated departments—marketing, website performance, inventory, logistics, support, and finance all influence one another.',
    },
    {
      id: 'm4-l2-s6-ex',
      type: 'example',
      company: 'E-Commerce Discount Campaign',
      title: 'How One Decision Ripples Across the System',
      text: 'A major discount campaign boosts sales initially, but order volume spikes, warehouse workload surges, deliveries slow down, customer complaints grow, and refund costs rise. One marketing decision affected operations, logistics, support and finance.',
    },
    {
      id: 'm4-l2-s6-l1',
      type: 'list',
      style: 'numbered',
      items: [
        'What other parts of the business will this decision affect?',
        'What unintended consequences could appear?',
        'Will the improvement remain sustainable over time?',
      ],
    },
    {
      id: 'm4-l2-s6-n1',
      type: 'note',
      label: 'Key Insight',
      variant: 'blue',
      text: '**A solution that improves one department but damages the overall business may not be a good solution.**',
    },

    // 07. Recognise Common Thinking Errors
    {
      id: 'm4-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Recognise Common Thinking Errors',
    },
    {
      id: 'm4-l2-s7-cards',
      type: 'cards',
      items: [
        {
          title: 'A. Confirmation Bias',
          description:
            'Only noticing evidence that confirms your belief (e.g., reading only positive reviews). Fix: Actively look for disconfirming evidence.',
        },
        {
          title: 'B. Anchoring Bias',
          description:
            'Over-relying on the first number heard (e.g., judging all quotes against an initial ₹10,000 quote). Fix: Check independent market benchmarks.',
        },
        {
          title: 'C. Sunk Cost Fallacy',
          description:
            'Continuing a failing project just because ₹5 lakh was already spent. Fix: Judge future value and costs, not past spending.',
        },
        {
          title: 'D. Overconfidence Bias',
          description:
            'Assuming predictions are guaranteed without research. Fix: List what you do not know and test core assumptions.',
        },
        {
          title: 'E. Groupthink',
          description:
            'Teams agreeing silently just to preserve harmony around a founder’s idea. Fix: Invite respectful dissent and diverse viewpoints.',
        },
      ],
    },
    {
      id: 'm4-l2-s7-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'blue',
      text: 'Good decision-making does not mean always being right. **It means creating a process that helps you recognise when you may be wrong.**',
    },

    // 08. The Art of Asking Better Questions
    {
      id: 'm4-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. The Art of Asking Better Questions',
    },
    {
      id: 'm4-l2-s8-p1',
      type: 'paragraph',
      text: 'Weak questions create limited thinking; reframing a challenge opens better possibilities:',
    },
    {
      id: 'm4-l2-s8-tbl',
      type: 'table',
      headers: ['Weak Question', 'Better Question'],
      rows: [
        ['How can we sell more?', 'Why are potential customers not purchasing?'],
        ['How can we reduce costs?', 'Which costs do not contribute enough value?'],
        ['How can we build an app?', "What is the simplest way to solve the customer's problem?"],
        ['Why are employees slow?', 'What prevents employees from completing work efficiently?'],
        ['How can we beat competitors?', 'What customer needs are competitors not serving well?'],
      ],
    },
    {
      id: 'm4-l2-s8-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: '**Before trying to solve a problem, make sure you are solving the right problem.**',
    },

    // 09. Generate and Evaluate Solutions
    {
      id: 'm4-l2-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Generate and Evaluate Solutions',
    },
    {
      id: 'm4-l2-s9-cmp',
      type: 'compare',
      leftTitle: 'Stage 1 — Divergent Thinking',
      leftTone: 'blue',
      leftItems: [
        'Explore multiple options without early rejection.',
        'Restaurant wait-time ideas: digital ordering, kitchen coordination, advance booking, simpler menu, takeaway slots.',
      ],
      rightTitle: 'Stage 2 — Convergent Thinking',
      rightTone: 'green',
      rightItems: [
        'Score options by customer benefit, cost, time, complexity, and impact.',
        'Select the strongest starting point (e.g., kitchen coordination first).',
      ],
    },
    {
      id: 'm4-l2-s9-flow',
      type: 'flow',
      title: 'From Options to Decision',
      steps: [
        { label: 'Explore Possibilities' },
        { label: 'Evaluate Alternatives' },
        { label: 'Select a Solution' },
      ],
    },

    // 10. Use a Decision Matrix to Compare Solutions
    {
      id: 'm4-l2-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Use a Decision Matrix to Compare Solutions',
    },
    {
      id: 'm4-l2-s10-p1',
      type: 'paragraph',
      text: 'A decision matrix compares options against identical criteria (1 = least favourable, 5 = most favourable). Example for a small pharmacy improving inventory:',
    },
    {
      id: 'm4-l2-s10-tbl',
      type: 'table',
      headers: ['Criteria', 'Option A: Notebook', 'Option B: Spreadsheet', 'Option C: Software'],
      rows: [
        ['Low Cost', '5', '4', '2'],
        ['Ease of Use', '5', '3', '4'],
        ['Accuracy Potential', '2', '3', '5'],
        ['Scalability', '1', '3', '5'],
        ['Automation', '1', '2', '5'],
        ['**Total**', '**14**', '**15**', '**21**'],
      ],
    },
    {
      id: 'm4-l2-s10-p2',
      type: 'paragraph',
      text: 'Software scores highest, yet the pharmacy must still consider budget, staff skills, and operational fit. A decision matrix organises comparisons—it does not replace judgment or evidence.',
    },

    // 11. Learn from Real Business Thinking
    {
      id: 'm4-l2-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Learn from Real Business Thinking',
    },
    {
      id: 'm4-l2-s11-ex1',
      type: 'example',
      company: 'Toyota',
      title: 'Continuous Improvement',
      text: 'Toyota built a philosophy around spotting problems and improving processes via practices like the Five Whys—not just fixing visible errors, but improving the underlying system.',
    },
    {
      id: 'm4-l2-s11-ex2',
      type: 'example',
      company: 'Netflix',
      title: 'Rethinking the Existing Model',
      text: 'Netflix questioned the long-term future of DVD rentals and pivoted into streaming as technology and customer habits evolved—showing willingness to rethink even successful models.',
    },
    {
      id: 'm4-l2-s11-ex3',
      type: 'example',
      company: 'Amazon',
      title: 'Working Backwards',
      text: 'Amazon starts from the desired customer experience and works backwards to decide what to build—keeping teams anchored on customer outcomes rather than technology alone.',
    },

    // 12. Your Complete Critical Thinking Framework
    {
      id: 'm4-l2-s12-h',
      type: 'heading',
      level: 2,
      text: '12. Your Complete Critical Thinking Framework',
    },
    {
      id: 'm4-l2-s12-flow',
      type: 'flow',
      title: '7-Step Critical Problem-Solving Process',
      steps: [
        { label: '1. Define', detail: 'Describe the challenge clearly.' },
        { label: '2. Question', detail: 'Identify assumptions and unknowns.' },
        { label: '3. Analyse', detail: 'Break the challenge down and examine information.' },
        { label: '4. Explore', detail: 'Generate multiple possible solutions.' },
        { label: '5. Evaluate', detail: 'Compare alternatives using evidence, cost, impact and feasibility.' },
        { label: '6. Decide', detail: 'Select the most suitable approach.' },
        { label: '7. Review', detail: 'Observe results and learn whether it worked.' },
      ],
    },

    // 13. Key Takeaways
    {
      id: 'm4-l2-takeaway',
      type: 'takeaway',
      title: '13. Key Takeaways',
      points: [
        'Critical thinking helps entrepreneurs make reasoned decisions.',
        'Facts, assumptions, opinions and evidence must be treated differently.',
        'First-principles thinking helps question conventional methods.',
        'The Five Whys helps investigate underlying causes.',
        'Systems thinking reveals how decisions affect connected business activities.',
        'Cognitive biases can distort judgment and decision-making.',
        'Better questions help founders reframe challenges.',
        'Divergent thinking generates possibilities, while convergent thinking evaluates them.',
        'Decision matrices help compare alternatives systematically.',
        'Continuous review helps businesses improve their decisions over time.',
      ],
    },

    // FOUNDER'S FINAL THOUGHT
    {
      id: 'm4-l2-final-h',
      type: 'heading',
      level: 2,
      text: "Founder's Final Thought",
    },
    {
      id: 'm4-l2-final-p1',
      type: 'paragraph',
      text: 'Founder, creativity helps you imagine what could be possible. Critical thinking helps you understand whether an idea makes sense and how to improve it. Never become so attached to your own idea that you stop questioning it.',
    },
    {
      id: 'm4-l2-final-p2',
      type: 'paragraph',
      text: 'Ask questions. Examine evidence. Listen to different perspectives. Be willing to change your mind when new information appears. A strong founder is not someone who always has the answer—a strong founder knows how to think through a difficult question.',
    },
    {
      id: 'm4-l2-final-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: "**Think creatively. Question intelligently. Decide logically. Improve continuously.** I'm Satyajit Das, and I'll see you in the Smart Revision of Module 04.",
    },
  ],
};

export const MODULE_04_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision – Creative Innovation',
  description:
    'Revise all key concepts from Module 04: creativity vs innovation, critical thinking, First-Principles, Five Whys, Systems Thinking, cognitive biases, and solution evaluation.',
  readingTime: 6,
  contentBlocks: [
    // Welcome
    {
      id: 'm4-sr-intro-h',
      type: 'heading',
      level: 2,
      text: 'Welcome to Smart Revision',
    },
    {
      id: 'm4-sr-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome back to EPEEX. In Module 04, you learned that innovation is not simply about having new ideas—it is about thinking differently, questioning existing methods and developing solutions that create meaningful value. Let's connect everything you have learned.",
    },

    // 01
    {
      id: 'm4-sr-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Understand Creativity and Innovation',
    },
    {
      id: 'm4-sr-s1-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Creativity:** The ability to generate new and useful ideas.',
        '**Innovation:** Turning useful ideas into practical solutions that create value.',
      ],
    },
    {
      id: 'm4-sr-s1-p1',
      type: 'paragraph',
      text: 'Creativity helps you imagine possibilities. Innovation helps you put those possibilities into action.',
    },
    {
      id: 'm4-sr-s1-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'An idea becomes meaningful when it can improve a real situation.',
    },

    // 02
    {
      id: 'm4-sr-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Develop Your Creative Thinking',
    },
    {
      id: 'm4-sr-s2-p1',
      type: 'paragraph',
      text: 'Creative thinking requires you to explore possibilities beyond conventional approaches:',
    },
    {
      id: 'm4-sr-s2-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Challenge existing methods.',
        'Explore different perspectives.',
        'Connect unrelated ideas.',
        'Question limitations.',
        'Consider alternative ways of solving problems.',
      ],
    },
    {
      id: 'm4-sr-s2-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'Do not limit your thinking to how things are currently done.',
    },

    // 03
    {
      id: 'm4-sr-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Understand Critical Thinking',
    },
    {
      id: 'm4-sr-s3-p1',
      type: 'paragraph',
      text: 'Critical thinking helps you examine information, evaluate ideas and reach logical conclusions by distinguishing:',
    },
    {
      id: 'm4-sr-s3-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Facts:** Information that can be verified.',
        '**Assumptions:** Beliefs without sufficient verification.',
        '**Opinions:** Personal judgments.',
        '**Evidence:** Information supporting or challenging a claim.',
      ],
    },
    {
      id: 'm4-sr-s3-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'Do not make business decisions based only on personal beliefs. Look for evidence.',
    },

    // 04
    {
      id: 'm4-sr-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Apply Structured Problem-Solving',
    },
    {
      id: 'm4-sr-s4-cards',
      type: 'cards',
      items: [
        {
          title: 'First-Principles Thinking',
          description:
            'Break a problem into its basic truths and rebuild a solution without blindly following existing methods.',
        },
        {
          title: 'The Five Whys',
          description:
            'Repeatedly ask why a problem occurs to investigate its underlying cause.',
        },
        {
          title: 'Systems Thinking',
          description:
            'Understand how different business activities connect and influence one another.',
        },
      ],
    },
    {
      id: 'm4-sr-s4-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'Understand the real cause of a problem before selecting a solution.',
    },

    // 05
    {
      id: 'm4-sr-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Recognise Thinking Errors',
    },
    {
      id: 'm4-sr-s5-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Confirmation Bias** — Looking mainly for information that supports existing beliefs.',
        '**Anchoring Bias** — Depending too heavily on the first information received.',
        '**Sunk Cost Fallacy** — Continuing something unsuccessful because of past investment.',
        '**Overconfidence Bias** — Overestimating your knowledge or ability.',
        '**Groupthink** — Avoiding disagreement to maintain group harmony.',
      ],
    },
    {
      id: 'm4-sr-s5-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'A good founder must be willing to question personal decisions and accept different perspectives.',
    },

    // 06
    {
      id: 'm4-sr-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Generate and Evaluate Better Solutions',
    },
    {
      id: 'm4-sr-s6-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Divergent Thinking:** Generate multiple possible solutions.',
        '**Convergent Thinking:** Compare the alternatives and select suitable solutions.',
      ],
    },
    {
      id: 'm4-sr-s6-p1',
      type: 'paragraph',
      text: 'A **Decision Matrix** helps compare options using criteria such as cost, customer benefit, feasibility and expected impact.',
    },
    {
      id: 'm4-sr-s6-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'Generate possibilities first, then evaluate them logically.',
    },

    // 07
    {
      id: 'm4-sr-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Learn from Real Businesses',
    },
    {
      id: 'm4-sr-s7-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Toyota:** Continuous improvement and investigating root causes of problems.',
        '**Netflix:** Adapting its business model as technology and customer behaviour changed.',
        '**Amazon:** Working Backwards by starting with the desired customer experience.',
      ],
    },
    {
      id: 'm4-sr-s7-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'Innovation requires continuous questioning, customer understanding and willingness to improve existing methods.',
    },

    // 08
    {
      id: 'm4-sr-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Your Complete Creative Problem-Solving Framework',
    },
    {
      id: 'm4-sr-s8-flow',
      type: 'flow',
      title: 'IMAGINE → QUESTION → ANALYSE → EXPLORE → EVALUATE → IMPROVE',
      steps: [
        { label: '1. Imagine', detail: 'Generate new possibilities.' },
        { label: '2. Question', detail: 'Challenge assumptions and conventional thinking.' },
        { label: '3. Analyse', detail: 'Understand the problem and available evidence.' },
        { label: '4. Explore', detail: 'Develop multiple possible solutions.' },
        { label: '5. Evaluate', detail: 'Compare alternatives using logical reasoning.' },
        { label: '6. Improve', detail: 'Test the selected approach and learn from the results.' },
      ],
    },

    // Founder Reflection
    {
      id: 'm4-sr-ref-h',
      type: 'heading',
      level: 2,
      text: 'Founder Reflection',
    },
    {
      id: 'm4-sr-ref-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Can you explain the difference between creativity and innovation?',
        'Can you distinguish facts from assumptions?',
        'Can you use First-Principles Thinking to question an existing method?',
        'Can you investigate a problem using the Five Whys?',
        'Can you recognise cognitive biases in your own decisions?',
        'Can you generate and evaluate multiple solutions?',
        'Can you explain why a business solution should be reviewed and improved?',
      ],
    },

    // Your Final Takeaway
    {
      id: 'm4-sr-final-h',
      type: 'heading',
      level: 2,
      text: 'Your Final Takeaway',
    },
    {
      id: 'm4-sr-final-p1',
      type: 'paragraph',
      text: 'Founder, remember that creativity without practical thinking can remain only an idea, and critical thinking without creativity can limit new possibilities. You need both: creativity helps you see what could be possible, and critical thinking helps you decide what is worth pursuing.',
    },
    {
      id: 'm4-sr-final-n1',
      type: 'note',
      label: 'Module 04 Complete',
      variant: 'blue',
      text: '**Think differently. Question deeply. Create intelligently. Innovate continuously.** — Satyajit Das, EPEEX',
    },
  ],
};
