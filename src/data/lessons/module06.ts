import type { Lesson } from '@/types';

export const MODULE_06_LESSON_01: Partial<Lesson> = {
  title: 'Design Thinking & Human-Centered Innovation',
  description:
    'Apply human-centered Design Thinking (Empathize, Define, Ideate, Prototype, Test), reframe problems, iterate with Buildâ€“Measureâ€“Learn, and balance bold ambition with calculated risk.',
  readingTime: 15,
  contentBlocks: [
    {
      id: 'm6-l1-obj',
      type: 'objectives',
      items: [
        'Explain design thinking and its role in entrepreneurial innovation.',
        'Apply a human-centered approach to understanding problems.',
        'Use the five stages of design thinking: Empathize, Define, Ideate, Prototype and Test.',
        'Reframe ordinary problems into meaningful innovation opportunities.',
        'Understand how experimentation and iteration improve ideas.',
        'Distinguish between ambitious risk-taking and irresponsible decisions.',
        'Develop an initial solution concept for a real-world problem.',
      ],
    },

    // Introduction
    {
      id: 'm6-l1-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm6-l1-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome back to EPEEX. During the three-year research journey behind EPEEX, one idea has become increasingly important: **business is not simply about having a brilliant idea; it is about understanding people deeply enough to create something that genuinely improves their lives.**",
    },
    {
      id: 'm6-l1-intro-p2',
      type: 'paragraph',
      text: "Successful innovation rarely comes from sitting in a room waiting for inspiration. It comes from observing, questioning, experimenting, learning and having the courage to challenge what already exists. Today, think beyond starting smallâ€”think about how to think like an innovator.",
    },

    // 01. What Is Design Thinking?
    {
      id: 'm6-l1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is Design Thinking?',
    },
    {
      id: 'm6-l1-s1-p1',
      type: 'paragraph',
      text: '**Design Thinking** is a human-centered approach to solving problems through understanding people, exploring possibilities, building solutions and testing them in the real world. Instead of *"I want to build an appâ€”what features should it have?"*, it asks: **"What do people actually need, and how can we create a better way to meet that need?"** A beautiful product can still fail if it solves the wrong problem.',
    },
    {
      id: 'm6-l1-s1-cards',
      type: 'cards',
      items: [
        {
          title: '1. Desirability',
          description:
            'Do people actually need or want this solution? (e.g., Do pharmacy owners struggle with inventory management?)',
        },
        {
          title: '2. Feasibility',
          description:
            'Can we technically and practically build it with available technology?',
        },
        {
          title: '3. Viability',
          description:
            'Can it operate as a sustainable business? (e.g., Will pharmacies pay enough to support it?)',
        },
      ],
    },

    // 02. Think Like a Problem Solver
    {
      id: 'm6-l1-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Think Like a Problem Solver, Not Just an Idea Generator',
    },
    {
      id: 'm6-l1-s2-cmp',
      type: 'compare',
      leftTitle: 'Idea-First Thinking',
      leftTone: 'rose',
      leftItems: [
        '"I want to create an app for local shops."',
        'Starts with a broad direction ("AI startup", "e-commerce") without clarifying the real pain.',
      ],
      rightTitle: 'Problem-First Thinking',
      rightTone: 'green',
      rightItems: [
        '"Many small shops struggle to track inventory, spot low-stock items and see slow sellers. Could a simple digital system reduce this difficulty?"',
        'Clarifies who faces the issue, the difficulty, the improvement, and why it matters.',
      ],
    },
    {
      id: 'm6-l1-s2-n1',
      type: 'note',
      label: 'Founder Principle',
      variant: 'blue',
      text: '**Do not start by asking what you want to build. Start by asking what deserves to be built.**',
    },

    // 03. The Five Stages of Design Thinking
    {
      id: 'm6-l1-s3-h',
      type: 'heading',
      level: 2,
      text: '03. The Five Stages of Design Thinking',
    },
    {
      id: 'm6-l1-s3-flow',
      type: 'flow',
      title: 'Stanford d.school Design Thinking Stages',
      steps: [
        {
          label: '1. Empathize',
          detail:
            'Observe real behaviour and listen without judgingâ€”understand customer & staff struggles at a local pharmacy.',
        },
        {
          label: '2. Define',
          detail:
            'Turn observations into a sharp problem statement; use the Five Whys to dig past symptoms to workflow root causes.',
        },
        {
          label: '3. Ideate',
          detail:
            'Use Divergent Thinking (explore widely: mobile app, alerts, barcode, WhatsApp summary) then Convergent Thinking (select thoughtfully).',
        },
        {
          label: '4. Prototype',
          detail:
            'Make the idea tangibleâ€”sketches, clickable screens (dashboard, stock list, alerts), or a simple process demo.',
        },
        {
          label: '5. Test',
          detail:
            'Observe real users trying the prototypeâ€”spot confusion, missing steps and blockers rather than seeking compliments.',
        },
      ],
    },
    {
      id: 'm6-l1-s3-n1',
      type: 'note',
      label: 'Remember',
      variant: 'amber',
      text: 'These stages are not rigidâ€”you can loop back whenever new insights emerge. **A prototype is not proof that a business will succeed; it is a tool for learning before making larger commitments.**',
    },

    // 04. Innovation Is Not Always About Inventing Something New
    {
      id: 'm6-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Innovation Is Not Always About Inventing Something New',
    },
    {
      id: 'm6-l1-s4-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Product Innovation:** Creating or significantly improving a product.',
        '**Service Innovation:** Making a service more useful or convenient.',
        '**Process Innovation:** Improving how something is produced or delivered.',
        '**Business Model Innovation:** Changing how a business creates, delivers or earns value.',
        "**Experience Innovation:** Making the customer's overall experience easier or better (like digital payments or cloud software).",
      ],
    },
    {
      id: 'm6-l1-s4-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'blue',
      text: 'You do not always need to invent a new category. **Sometimes, you need to make an existing experience dramatically better.**',
    },

    // 05. Think Big: SpaceX
    {
      id: 'm6-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Think Big: What Can We Learn From SpaceX?',
    },
    {
      id: 'm6-l1-s5-ex',
      type: 'example',
      company: 'SpaceX',
      title: 'Challenging Single-Use Rocket Assumptions',
      text: 'Elon Musk founded SpaceX to make space access more affordable. Problem: single-use orbital rockets drove launch costs sky-high. Question: could orbital boosters return, land and fly again? Falcon 9 demonstrated reusable boostersâ€”progress built through deep technical expertise, testing, and disciplined engineering, not ignoring safety or evidence.',
    },

    // 06. Start Young: Mark Zuckerberg / Facebook
    {
      id: 'm6-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Start Young: What Can We Learn From Mark Zuckerberg?',
    },
    {
      id: 'm6-l1-s6-ex',
      type: 'example',
      company: 'Facebook (2004)',
      title: 'Start Focused, Then Expand',
      text: 'Mark Zuckerberg and his co-founders launched Facebook at around 19 at Harvard Universityâ€”focusing on connecting one defined university community around a familiar social need before expanding globally. Serving 100 real users teaches far more than designing a massive platform without talking to a single user.',
    },

    // 07. Sam Altman: Loopt
    {
      id: 'm6-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Sam Altman: Starting Early and Learning Through Action',
    },
    {
      id: 'm6-l1-s7-ex',
      type: 'example',
      company: 'Loopt',
      title: 'Learning Through Action & Timing',
      text: 'Sam Altman founded location-sharing startup Loopt at 19. Though ambitious, technology and market conditions were not ready for mass adoption, and it was sold to Green Dot in 2012. Key takeaway: starting early builds real-world experience faster than books alone, timing matters, and risk must be calibrated rather than blindly celebrated.',
    },

    // 08. Bold Ambition vs Reckless Risk
    {
      id: 'm6-l1-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Is a Little Bit of Madness Necessary in Business?',
    },
    {
      id: 'm6-l1-s8-tbl',
      type: 'table',
      headers: ['Bold Ambition', 'Reckless Behaviour'],
      rows: [
        ['Challenging an assumption', 'Ignoring evidence'],
        ['Taking calculated risks', 'Risking everything without analysis'],
        ['Experimenting with new ideas', 'Spending heavily without testing'],
        ['Learning from failure', 'Repeating the same mistake'],
        ['Building long-term capability', 'Expecting instant success'],
        ['Questioning conventional thinking', 'Rejecting all advice'],
      ],
    },
    {
      id: 'm6-l1-s8-cards',
      type: 'cards',
      items: [
        {
          title: '1. Calculated Risk',
          description: 'Understand outcomes and decide on evidenceâ€”e.g., limited spend on a prototype to test interest.',
        },
        {
          title: '2. Experimental Risk',
          description: 'Run a small test to learnâ€”e.g., serving 10 customers manually before building a full platform.',
        },
        {
          title: '3. Uncontrolled Risk',
          description: 'Major commitments without testingâ€”e.g., borrowing heavily for an untested product.',
        },
      ],
    },
    {
      id: 'm6-l1-s8-n1',
      type: 'note',
      label: 'Founder Message',
      variant: 'blue',
      text: '**Be bold enough to imagine something extraordinary, but disciplined enough to question your own idea.**',
    },

    // 09. The Power of Iteration
    {
      id: 'm6-l1-s9-h',
      type: 'heading',
      level: 2,
      text: '09. The Power of Iteration',
    },
    {
      id: 'm6-l1-s9-p1',
      type: 'paragraph',
      text: '**Iteration** improves a solution through repeated cycles of building, testing, learning and adjustingâ€”like evolving a local business site from basic pages (V1) â†’ clearer contact section (V2) â†’ mobile optimisation (V3) â†’ simple booking (V4).',
    },
    {
      id: 'm6-l1-s9-flow',
      type: 'flow',
      title: 'The Buildâ€“Measureâ€“Learn Cycle (Eric Ries)',
      steps: [
        { label: 'BUILD', detail: 'Create a simple version of the solution.' },
        { label: 'MEASURE', detail: 'Observe what happens when real people use it.' },
        { label: 'LEARN', detail: 'Understand the results, decide what to improve, and repeat.' },
      ],
    },

    // 10. Design Thinking in the Real World
    {
      id: 'm6-l1-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Design Thinking in the Real World',
    },
    {
      id: 'm6-l1-s10-cards',
      type: 'cards',
      items: [
        {
          title: 'Example A: Local Pharmacy',
          description:
            'Empathize with stockout frustration â†’ Define availability-check problem â†’ Ideate alerts/visibility â†’ Prototype simple stock screen â†’ Test with customers & staff.',
        },
        {
          title: 'Example B: Education Platform',
          description:
            'Test one small structured learning module with real students firstâ€”observe completion, clarity and usefulness before building the full platform.',
        },
        {
          title: 'Example C: Space Technology',
          description:
            'Understand launch cost problem â†’ Question single-use assumptions â†’ Prototype & test reusable boosters. Same discipline at massive scale.',
        },
      ],
    },

    // 11. The Founder's Design Thinking Framework
    {
      id: 'm6-l1-s11-h',
      type: 'heading',
      level: 2,
      text: "11. The Founder's Design Thinking Framework",
    },
    {
      id: 'm6-l1-s11-flow',
      type: 'flow',
      title: 'PEOPLE â†’ PROBLEM â†’ POSSIBILITY â†’ PROTOTYPE â†’ PROOF',
      steps: [
        { label: '1. People', detail: 'Who experiences the problem?' },
        { label: '2. Problem', detail: 'What exactly makes their lives difficult?' },
        { label: '3. Possibility', detail: 'What different solutions could improve it?' },
        { label: '4. Prototype', detail: 'What is the simplest way to demonstrate the solution?' },
        { label: '5. Proof', detail: 'What real-world evidence shows it is useful?' },
      ],
    },

    // FOUNDER APPLICATION TASK
    {
      id: 'm6-l1-task-h',
      type: 'heading',
      level: 2,
      text: 'Founder Application Task â€” Your First Design Thinking Challenge',
    },
    {
      id: 'm6-l1-task-flow',
      type: 'flow',
      title: '5-Step Design Challenge (Zero Budget Required)',
      steps: [
        {
          label: 'Step 01 â€” Find a Problem',
          detail: 'Pick an area (education, healthcare, tech, mobility, local retail, agriculture, home) and spot a real issue.',
        },
        {
          label: 'Step 02 â€” Understand It',
          detail: 'Record who faces it, when, why it matters, current workarounds and pain points.',
        },
        {
          label: 'Step 03 â€” Generate Solutions',
          detail: 'Write at least 5 different solutions instead of stopping at the first idea.',
        },
        {
          label: 'Step 04 â€” Create a Simple Prototype',
          detail: 'Build a paper sketch, simple UI screen, process diagram or physical mockup.',
        },
        {
          label: 'Step 05 â€” Get Initial Feedback',
          detail: 'Show it to at least 3 relevant people and submit an 8-point Founder Design Brief.',
        },
      ],
    },

    // KEY TAKEAWAYS
    {
      id: 'm6-l1-takeaway',
      type: 'takeaway',
      title: 'Key Takeaways',
      points: [
        'Design thinking is a human-centered approach to innovation.',
        'Strong ideas begin with understanding real problems.',
        'The five stages are Empathize, Define, Ideate, Prototype and Test.',
        'Innovation can improve products, services, processes, business models and experiences.',
        'SpaceX demonstrates ambitious problem-solving through reusable rocket technology.',
        "Facebook's early journey demonstrates the value of starting with a focused user community.",
        "Sam Altman's early startup experience illustrates the importance of taking action while learning from outcomes.",
        'Ambition is valuable, but uncontrolled risk is not a strategy.',
        'Prototypes and iteration help entrepreneurs learn before making major commitments.',
        'The best solutions are built around genuine human needs.',
      ],
    },

    // YOUR FOUNDER MINDSET
    {
      id: 'm6-l1-final-h',
      type: 'heading',
      level: 2,
      text: 'Your Founder Mindset',
    },
    {
      id: 'm6-l1-final-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**First:** Do not limit your thinking to what already existsâ€”some great businesses began by questioning what seemed normal.',
        '**Second:** Do not confuse a big idea with a good businessâ€”it must solve a meaningful problem and create real value.',
        '**Third:** Do not wait until you feel completely readyâ€”start learning through small, thoughtful experiments.',
      ],
    },
    {
      id: 'm6-l1-final-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: "**Think big. Start intelligently. Learn continuously. Build with purpose.** I'm Satyajit Das, and I'll see you in the next lesson at EPEEX.",
    },
  ],
};

export const MODULE_06_LESSON_02: Partial<Lesson> = {
  title: 'Customer Interviews & Problem Validation',
  description:
    'Define your Ideal Customer Profile, run non-leading interviews using The Mom Test, evaluate problem severity and willingness to pay, and run small validation experiments.',
  readingTime: 16,
  contentBlocks: [
    {
      id: 'm6-l2-obj',
      type: 'objectives',
      items: [
        'Explain customer discovery and its importance in building a business.',
        'Identify an Ideal Customer Profile (ICP) and an early adopter.',
        'Conduct customer interviews using non-leading questions.',
        'Apply the principles of *The Mom Test* to discover genuine customer problems.',
        'Evaluate problem frequency, severity, existing alternatives and willingness to pay.',
        'Distinguish between customer opinions, behavioural evidence and actual buying signals.',
        'Design a simple experiment to validate a business problem.',
      ],
    },

    // Introduction
    {
      id: 'm6-l2-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm6-l2-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome back to EPEEX. One lesson stands out repeatedly in business building: founders can spend months developing something they believe people need, only to discover customers are not interestedâ€”because they fell in love with their solution before understanding the people they want to serve.",
    },
    {
      id: 'm6-l2-intro-p2',
      type: 'paragraph',
      text: "Before building, ask: Have you spoken to real customers? Do they actually experience this problem? How often? What do they currently do, have they paid for alternatives, and is switching worth the effort? In this lesson, we'll learn how to discover customers, investigate problems, and gather real evidence.",
    },

    // 01. What Is Customer Discovery?
    {
      id: 'm6-l2-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is Customer Discovery?',
    },
    {
      id: 'm6-l2-s1-p1',
      type: 'paragraph',
      text: '**Customer Discovery** investigates potential customers to understand their real problems, existing behaviours, needs and expectations before deciding what to build. Steve Blank introduced Customer Development around one core rule: **get out of the building and learn directly from potential customers.**',
    },
    {
      id: 'm6-l2-s1-cards',
      type: 'cards',
      items: [
        {
          title: 'Market Research',
          description: 'Understands the broader market, industry, competitors and segments.',
        },
        {
          title: 'Design Thinking',
          description: 'Understands human experiences and explores possible solutions.',
        },
        {
          title: 'Customer Discovery',
          description:
            'Tests whether a specific customer group actually faces the problem and whether assumptions hold up against evidence.',
        },
      ],
    },

    // 02. Identify Your Ideal Customer Profile (ICP)
    {
      id: 'm6-l2-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Identify Your Ideal Customer Profile (ICP)',
    },
    {
      id: 'm6-l2-s2-p1',
      type: 'paragraph',
      text: 'Trying to build for "all businesses" fails because pharmacies, restaurants and manufacturers have very different needs. Define an **Ideal Customer Profile (ICP)**â€”e.g., independent small/medium retail pharmacies in urban and semi-urban areas where the owner/manager struggles with manual stock & expiry tracking.',
    },
    {
      id: 'm6-l2-s2-cards',
      type: 'cards',
      items: [
        {
          title: 'Target Market',
          description: 'The wider group of people or organisations your business wants to serve.',
        },
        {
          title: 'Customer Segment',
          description: 'A smaller group within that market sharing relevant characteristics or needs.',
        },
        {
          title: 'Ideal Customer Profile (ICP)',
          description: 'The exact type of customer particularly suited for your offering.',
        },
        {
          title: 'Early Adopter',
          description:
            'A customer willing to try a new solution early because the pain is urgentâ€”great for feedback, though not identical to every future buyer.',
        },
      ],
    },
    {
      id: 'm6-l2-s2-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'blue',
      text: 'You do not need everyone interested in your first idea. **Find the people who experience the problem most clearly.**',
    },

    // 03. The Art of Asking the Right Questions
    {
      id: 'm6-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. The Art of Asking the Right Questions',
    },
    {
      id: 'm6-l2-s3-p1',
      type: 'paragraph',
      text: 'Asking *"Would you use my app?"* invites polite compliments, not truth. Rob Fitzpatrickâ€™s *The Mom Test* gives three golden rules:',
    },
    {
      id: 'm6-l2-s3-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Rule 1: Talk About Their Life, Not Your Idea.** Ask about their current experience and difficulties first.',
        '**Rule 2: Ask About Specific Past Behaviour, Not Hypothetical Futures.** Ask what they actually did the last time it happened.',
        '**Rule 3: Listen More Than You Talk.** Your role is to understand, not convince.',
      ],
    },
    {
      id: 'm6-l2-s3-tbl',
      type: 'table',
      headers: ['Weak Question', 'Strong Question'],
      rows: [
        ['Do you like my idea?', 'How do you currently handle this task?'],
        ['Would you use my app?', 'What did you do the last time this problem occurred?'],
        ['Would you pay â‚¹500?', 'Have you paid for any solution to this problem before?'],
        ['Do you think this is useful?', 'What makes your current process difficult?'],
        ['Would this save time?', 'How much time does this task currently take?'],
      ],
    },
    {
      id: 'm6-l2-s3-l2',
      type: 'list',
      style: 'numbered',
      items: [
        'What is the most difficult part of doing this task?',
        'When was the last time you experienced this problem?',
        'Why was that experience difficult?',
        'What have you already tried to solve it?',
        'What do you dislike about the solutions you currently use?',
      ],
    },

    // 04. How to Conduct a Professional Customer Interview
    {
      id: 'm6-l2-s4-h',
      type: 'heading',
      level: 2,
      text: '04. How to Conduct a Professional Customer Interview',
    },
    {
      id: 'm6-l2-s4-flow',
      type: 'flow',
      title: '6-Step Interview Structure',
      steps: [
        {
          label: 'Step 1: Select the Right Person',
          detail: 'Speak to people who actually live the problem (e.g., pharmacy owners/staff).',
        },
        {
          label: 'Step 2: Explain Purpose',
          detail: '"Iâ€™m studying daily operationsâ€”not selling anythingâ€”to learn about your current process."',
        },
        {
          label: 'Step 3: Explore Current Behaviour',
          detail: 'Ask how they record incoming stock, monitor levels, spot expiry, and handle stockouts.',
        },
        {
          label: 'Step 4: Investigate Difficulties',
          detail: 'Ask for the last real incident, time/effort spent, and financial or operational impact.',
        },
        {
          label: 'Step 5: Spot Existing Solutions & Workarounds',
          detail: 'Check manual registers, spreadsheets, software, or informal workarounds.',
        },
        {
          label: 'Step 6: Record Exact Evidence',
          detail: 'Separate what the customer actually said from your own interpretation.',
        },
      ],
    },

    // 05. Measure the Importance of a Problem
    {
      id: 'm6-l2-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Measure the Importance of a Problem',
    },
    {
      id: 'm6-l2-s5-tbl',
      type: 'table',
      headers: ['Dimension', 'What You Investigate'],
      rows: [
        ['Frequency', 'How often does it happen (daily, weekly, monthly, rarely)?'],
        ['Severity', 'Does it cause financial losses, wasted time, delays or lost opportunities?'],
        ['Existing spending', 'What does the customer already pay to solve or cope with it?'],
        ['Alternatives', 'How well do todayâ€™s tools or habits already work?'],
        ['Urgency', 'Do they want this solved immediately or are they comfortable ignoring it?'],
      ],
    },

    // 06. Evidence: Say vs Do
    {
      id: 'm6-l2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Evidence: What Customers Say vs What Customers Do',
    },
    {
      id: 'm6-l2-s6-flow',
      type: 'flow',
      title: '5 Levels of Evidence Strength',
      steps: [
        { label: 'Level 1: Opinions', detail: '"I think this is a great idea." (Weakestâ€”often politeness)' },
        { label: 'Level 2: Problem Stories', detail: '"I faced this problem three times last week."' },
        { label: 'Level 3: Existing Behaviour', detail: '"I currently spend two hours every day managing this."' },
        { label: 'Level 4: Existing Commitment', detail: '"I already pay for another service for this."' },
        { label: 'Level 5: Actual Adoption', detail: 'Testing, repeat usage, recommending, or paying (Strongest).' },
      ],
    },

    // 07. Will Customers Actually Pay?
    {
      id: 'm6-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Will Customers Actually Pay?',
    },
    {
      id: 'm6-l2-s7-p1',
      type: 'paragraph',
      text: '**Willingness to Pay (WTP)** is the maximum a customer is prepared to pay given their needs, circumstances and perceived value. Before asking *"Will you pay â‚¹500/month?"*, investigate existing spending on alternatives, the cost of the problem, who holds purchasing authority, budget, and switching barriers.',
    },
    {
      id: 'm6-l2-s7-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'blue',
      text: 'Customers do not pay simply because your product is technologically impressive. **They pay when its value justifies the cost.**',
    },

    // 08. Real Startup Journeys
    {
      id: 'm6-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Learn From Real Startup Journeys',
    },
    {
      id: 'm6-l2-s8-ex1',
      type: 'example',
      company: 'Airbnb',
      title: 'Case Study 01: Understanding Real Experience',
      text: "Airbnb's early founders Brian Chesky and Joe Gebbia visited hosts in New York and improved listing photographsâ€”engaging directly with customers to spot and remove friction in the real experience.",
    },
    {
      id: 'm6-l2-s8-ex2',
      type: 'example',
      company: 'Dropbox',
      title: 'Case Study 02: Testing Interest Before Building Everything',
      text: 'Drew Houston and the early Dropbox team used a simple demonstration video to communicate file syncing and gauge sign-up interest before building the full product (noting interest is useful, though not identical to sustained payment).',
    },
    {
      id: 'm6-l2-s8-ex3',
      type: 'example',
      company: 'Zappos',
      title: 'Case Study 03: Testing the Core Business Assumption',
      text: 'Nick Swinmurn tested whether people would buy shoes online by photographing shoes at local stores and buying them only when orders arrivedâ€”validating real purchasing behaviour before building warehouses.',
    },

    // 09. Customer Discovery Experiments
    {
      id: 'm6-l2-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Customer Discovery Experiments',
    },
    {
      id: 'm6-l2-s9-cards',
      type: 'cards',
      items: [
        {
          title: 'A. Landing Page Test',
          description: 'Simple webpage measuring relevant visitors, sign-up attempts, enquiries and demo requests.',
        },
        {
          title: 'B. Manual Service Test',
          description: 'Deliver the service manually to a few customers before writing software to see if they value the outcome.',
        },
        {
          title: 'C. Pre-Order or Paid Pilot',
          description:
            'Offer a transparent paid trial (honestly stating what is built)â€”real payment is stronger than a verbal promise.',
        },
        {
          title: 'D. Prototype Test',
          description: 'Let users click/try a basic prototype and watch where they succeed or get stuck.',
        },
      ],
    },

    // 10. Build-Measure-Learn & Pivot
    {
      id: 'm6-l2-s10-h',
      type: 'heading',
      level: 2,
      text: '10. The Buildâ€“Measureâ€“Learn Connection',
    },
    {
      id: 'm6-l2-s10-p1',
      type: 'paragraph',
      text: 'Eric Riesâ€™s **Build â†’ Measure â†’ Learn** loop turns small experiments into rapid customer learning. If evidence shows expiry tracking hurts pharmacies far more than general stock alerts, you make a **Pivot**â€”a strategic, evidence-driven shift rather than random guessing.',
    },

    // 11. 8-Step Customer Discovery Framework
    {
      id: 'm6-l2-s11-h',
      type: 'heading',
      level: 2,
      text: "11. The Founder's Customer Discovery Framework",
    },
    {
      id: 'm6-l2-s11-flow',
      type: 'flow',
      title: 'SELECT â†’ APPROACH â†’ INTERVIEW â†’ OBSERVE â†’ ANALYSE â†’ EXPERIMENT â†’ EVALUATE â†’ DECIDE',
      steps: [
        { label: '1. Select', detail: 'Identify a specific customer segment.' },
        { label: '2. Approach', detail: 'Find people who actually experience the problem.' },
        { label: '3. Interview', detail: 'Ask open-ended questions about real past experiences.' },
        { label: '4. Observe', detail: 'Understand current behaviour and workarounds.' },
        { label: '5. Analyse', detail: 'Evaluate frequency, severity and urgency.' },
        { label: '6. Experiment', detail: 'Test your riskiest assumptions.' },
        { label: '7. Evaluate', detail: 'Check evidence of interest, adoption and payment.' },
        { label: '8. Decide', detail: 'Continue, improve, pivot or stop.' },
      ],
    },

    // FOUNDER APPLICATION â€” PHARMACY CHALLENGE
    {
      id: 'm6-l2-task-h',
      type: 'heading',
      level: 2,
      text: 'Founder Application â€” The Pharmacy Inventory Challenge',
    },
    {
      id: 'm6-l2-task-flow',
      type: 'flow',
      title: '5-Step Real-World Validation Mission',
      steps: [
        {
          label: 'Step 01 â€” Choose 5 Pharmacies',
          detail: 'Interview 5 independent pharmacy owners or inventory staff from different shops.',
        },
        {
          label: 'Step 02 â€” Conduct Problem Interviews',
          detail: 'Ask about current inventory management, last stockout, expiry tracking, tools, dislikes, and past spendâ€”before pitching any app.',
        },
        {
          label: 'Step 03 â€” Record Evidence',
          detail: 'Log role, current process, real example, workaround, time/cost, and importance (no confidential data).',
        },
        {
          label: 'Step 04 â€” Spot the Strongest Problem',
          detail: 'Find which pain repeated most and where owners already spend time or money.',
        },
        {
          label: 'Step 05 â€” Discovery Report',
          detail: 'Document segment, interviews, common pains, strongest evidence, existing tools, top problem, next experiment, and surprises.',
        },
      ],
    },

    // KEY TAKEAWAYS
    {
      id: 'm6-l2-takeaway',
      type: 'takeaway',
      title: 'Key Takeaways',
      points: [
        'Customer discovery investigates real customer problems and behaviour.',
        'An Ideal Customer Profile helps focus research on the right people.',
        'Customer interviews should investigate past experiences, not collect compliments.',
        '*The Mom Test* teaches founders to ask better questions and listen carefully.',
        'Problem frequency, severity, urgency and existing alternatives help evaluate importance.',
        'Existing spending and actual usage can provide stronger evidence than opinions.',
        'Customer willingness to pay must be investigated rather than assumed.',
        'Small experiments help founders test important business assumptions.',
        'A pivot is a strategic change based on learning and evidence.',
        "The founder's responsibility is to discover what customers genuinely need before committing heavily to a solution.",
      ],
    },

    // YOUR FOUNDER MINDSET
    {
      id: 'm6-l2-final-h',
      type: 'heading',
      level: 2,
      text: 'Your Founder Mindset',
    },
    {
      id: 'm6-l2-final-p1',
      type: 'paragraph',
      text: '**Your belief in an idea is not evidence that the market wants it.** A founder must be confident enough to pursue a difficult opportunity and humble enough to accept when customers prove an assumption wrong. Do not interview people to convince themâ€”interview them to discover what you do not know.',
    },
    {
      id: 'm6-l2-final-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: "**Think like a founder. Listen like a researcher. Decide like a business leader.** I'm Satyajit Das, and I'll see you in the next lesson at EPEEX.",
    },
  ],
};

export const MODULE_06_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision â€“ Customer Discovery',
  description:
    'Revise all key concepts from Module 06: Design Thinking, calculated risk, iteration, ICP, The Mom Test interviews, problem scoring, evidence, WTP, and validation experiments.',
  readingTime: 6,
  contentBlocks: [
    // Welcome
    {
      id: 'm6-sr-intro-h',
      type: 'heading',
      level: 2,
      text: 'Welcome to Smart Revision',
    },
    {
      id: 'm6-sr-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome to your Module 06 Smart Revision. In this module, you learned an important principle: **Don't build something simply because you believe it is a great idea. Discover whether people genuinely need it.** Let's connect everything you have learned.",
    },

    // 01
    {
      id: 'm6-sr-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Understand Design Thinking',
    },
    {
      id: 'm6-sr-s1-p1',
      type: 'paragraph',
      text: 'Design Thinking is a human-centred approach to solving problemsâ€”understanding people before developing solutions across five stages (which repeat as you learn more):',
    },
    {
      id: 'm6-sr-s1-l1',
      type: 'list',
      style: 'numbered',
      items: [
        "**Empathize:** Understand people's experiences and difficulties.",
        '**Define:** Identify the actual problem.',
        '**Ideate:** Generate different possible solutions.',
        '**Prototype:** Create a simplified version of a solution.',
        '**Test:** Collect feedback and identify improvements.',
      ],
    },

    // 02
    {
      id: 'm6-sr-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Think Beyond Existing Solutions',
    },
    {
      id: 'm6-sr-s2-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Product Innovation',
        'Service Innovation',
        'Process Innovation',
        'Business Model Innovation',
        'Experience Innovation',
      ],
    },
    {
      id: 'm6-sr-s2-p1',
      type: 'paragraph',
      text: "SpaceX demonstrated ambitious thinking through reusable rocket technology, while Facebook's early journey showed the value of starting with a focused community.",
    },
    {
      id: 'm6-sr-s2-n1',
      type: 'note',
      label: 'Key Lesson',
      variant: 'blue',
      text: 'Think big, but develop your ideas through practical experiments.',
    },

    // 03
    {
      id: 'm6-sr-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Understand Ambition & Calculated Risk',
    },
    {
      id: 'm6-sr-s3-cards',
      type: 'cards',
      items: [
        {
          title: 'Bold Ambition',
          description: 'Challenging existing limitations and pursuing meaningful opportunities.',
        },
        {
          title: 'Calculated Risk',
          description: 'Understanding possible outcomes before making a decision.',
        },
        {
          title: 'Reckless Risk',
          description: 'Making major commitments without sufficient evidence or preparation.',
        },
      ],
    },
    {
      id: 'm6-sr-s3-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: "Sam Altman's early startup journey shows that starting young helps you learn faster, not guarantee success. **Courage helps you begin. Discipline helps you continue.**",
    },

    // 04
    {
      id: 'm6-sr-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Learn the Power of Prototyping & Iteration',
    },
    {
      id: 'm6-sr-s4-p1',
      type: 'paragraph',
      text: 'A prototype is an early representation of a possible solutionâ€”you do not need a complete product to test an idea. **Iteration** improves a solution through the Buildâ€“Measureâ€“Learn cycle:',
    },
    {
      id: 'm6-sr-s4-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Build:** Create a small experiment.',
        '**Measure:** Observe what happens.',
        '**Learn:** Use the results to improve your approach.',
      ],
    },

    // 05
    {
      id: 'm6-sr-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Understand Customer Discovery',
    },
    {
      id: 'm6-sr-s5-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Who experiences the problem, and what exactly happens?',
        'How frequently does it occur, and what solutions are already used?',
        'How important is solving it?',
        '**Ideal Customer Profile (ICP):** Identifies the customer type most likely to benefit.',
        '**Early Adopter:** Someone willing to try a new solution earlier than the wider market.',
      ],
    },

    // 06
    {
      id: 'm6-sr-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Learn to Ask Better Questions',
    },
    {
      id: 'm6-sr-s6-l1',
      type: 'list',
      style: 'numbered',
      items: [
        "Talk about the customer's life, not your idea.",
        'Ask about actual past behaviour, not hypothetical future promises.',
        'Listen more than you talk.',
      ],
    },
    {
      id: 'm6-sr-s6-p1',
      type: 'paragraph',
      text: 'Instead of *"Would you use my application?"*, ask *"How did you handle this problem the last time it occurred?"* Real experiences give more useful information than compliments.',
    },

    // 07
    {
      id: 'm6-sr-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Evaluate the Importance of a Problem',
    },
    {
      id: 'm6-sr-s7-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Frequency:** How often does the problem happen?',
        '**Severity:** How seriously does it affect the customer?',
        '**Existing Spending:** Is the customer already spending money to solve it?',
        '**Alternatives:** What solutions are currently available?',
        '**Urgency:** How important is solving it now?',
      ],
    },

    // 08
    {
      id: 'm6-sr-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Understand Evidence & Willingness to Pay',
    },
    {
      id: 'm6-sr-s8-p1',
      type: 'paragraph',
      text: 'A customer saying *"I like your idea"* is weak evidence. Stronger signals include repeated real problems, using existing solutions, spending money today, testing prototypes, returning, and actually paying. **Willingness to Pay (WTP)** measures the maximum a customer is prepared to payâ€”never assume interest automatically means demand.',
    },

    // 09
    {
      id: 'm6-sr-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Learn From Real Business Experiments',
    },
    {
      id: 'm6-sr-s9-cards',
      type: 'cards',
      items: [
        {
          title: 'Airbnb',
          description: 'Direct engagement with hosts revealed practical improvements to the listing experience.',
        },
        {
          title: 'Dropbox',
          description: 'A demonstration video communicated the proposed solution and measured early interest.',
        },
        {
          title: 'Zappos',
          description: 'A small operational experiment tested whether customers would purchase shoes online before heavy investment.',
        },
      ],
    },

    // 10
    {
      id: 'm6-sr-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Your Complete Founder Framework',
    },
    {
      id: 'm6-sr-s10-flow',
      type: 'flow',
      title: 'OBSERVE â†’ UNDERSTAND â†’ DEFINE â†’ IDEATE â†’ PROTOTYPE â†’ INTERVIEW â†’ VALIDATE â†’ IMPROVE',
      steps: [
        { label: '1. Observe', detail: 'Identify real-world difficulties.' },
        { label: '2. Understand', detail: 'Study the people experiencing them.' },
        { label: '3. Define', detail: 'Describe the actual problem.' },
        { label: '4. Ideate', detail: 'Explore possible solutions.' },
        { label: '5. Prototype', detail: 'Create a simple representation.' },
        { label: '6. Interview', detail: 'Investigate real customer experiences.' },
        { label: '7. Validate', detail: 'Test important assumptions using evidence.' },
        { label: '8. Improve', detail: 'Continue, change direction or refine your solution.' },
      ],
    },

    // Founder Reflection
    {
      id: 'm6-sr-ref-h',
      type: 'heading',
      level: 2,
      text: 'Founder Reflection',
    },
    {
      id: 'm6-sr-ref-l1',
      type: 'list',
      style: 'numbered',
      items: [
        'What are the five stages of Design Thinking?',
        'Why should entrepreneurs understand a problem before developing a solution?',
        'What is the difference between bold ambition and reckless risk?',
        'What makes an Ideal Customer Profile useful?',
        'Why does *The Mom Test* recommend asking about past behaviour?',
        'How can you identify whether a problem is important?',
        'Why is actual customer behaviour stronger evidence than verbal interest?',
        'What is the purpose of a validation experiment?',
      ],
    },

    // Module 06 Complete
    {
      id: 'm6-sr-final-h',
      type: 'heading',
      level: 2,
      text: 'Module 06 Complete',
    },
    {
      id: 'm6-sr-final-p1',
      type: 'paragraph',
      text: 'You have now learned how to move from identifying human problems to investigating whether customers genuinely need a solutionâ€”observing, questioning, experimenting and deciding based on evidence.',
    },
    {
      id: 'm6-sr-final-n1',
      type: 'note',
      label: 'Remember, Founder',
      variant: 'blue',
      text: "**A creative mind can generate a thousand ideas. A disciplined founder discovers which ideas deserve to become businesses.** Think big. Understand people. Test your assumptions. Build what matters. â€” Satyajit Das, EPEEX",
    },
  ],
};
