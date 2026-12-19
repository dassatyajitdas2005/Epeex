import type { Lesson } from '@/types';

export const MODULE_01_CONTENT: Partial<Lesson> = {
  title: 'Entrepreneurial Mindset',
  description:
    'Entrepreneurship begins with how you think: problem observation, growth mindset, calculated risk, ownership, self-discovery, discipline, and the F.O.U.N.D.E.R. framework.',
  readingTime: 18,
  contentBlocks: [
    {
      id: 'm1-obj',
      type: 'objectives',
      items: [
        'Understand what an entrepreneurial mindset means and why entrepreneurship begins with how you think.',
        'Distinguish between observing, thinking and acting — and develop a growth mindset.',
        'Spot real problems instead of chasing ideas blindly, and evaluate calculated risks.',
        'Treat failure as feedback through the EPEEX Learning Cycle and build an owner’s mindset.',
        'Assess your own strengths, weaknesses, motivation, values, resources and personal readiness.',
        'Apply discipline, long-term thinking and the EPEEX F.O.U.N.D.E.R. Framework.',
      ],
    },
    // 01. Welcome to Your Entrepreneurial Journey
    {
      id: 'm1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Welcome to Your Entrepreneurial Journey',
    },
    {
      id: 'm1-s1-p1',
      type: 'paragraph',
      text: 'Finally, your learning starts here!',
    },
    {
      id: 'm1-s1-p2',
      type: 'paragraph',
      text: "Hello Founder! I'm Satyajit Das, and welcome to EPEEX.",
    },
    {
      id: 'm1-s1-p3',
      type: 'paragraph',
      text: 'Before we talk about building a business, becoming a founder or starting a company, I want you to understand something important.',
    },
    {
      id: 'm1-s1-p4',
      type: 'paragraph',
      text: 'Entrepreneurship does not begin with money, an office, a product or even a business idea.',
    },
    {
      id: 'm1-s1-p5',
      type: 'note',
      label: 'KEY INSIGHT',
      variant: 'blue',
      text: '**It begins with the way you think.**',
    },
    {
      id: 'm1-s1-p6',
      type: 'paragraph',
      text: 'Think about this.',
    },
    {
      id: 'm1-s1-p7',
      type: 'paragraph',
      text: 'Two people notice the same problem. One person ignores it and continues with their day. The other starts asking questions.',
    },
    {
      id: 'm1-s1-p8',
      type: 'paragraph',
      text: "Why does this problem exist? Who is facing it? Why hasn't anyone solved it properly? Could there be a better way?",
    },
    {
      id: 'm1-s1-p9',
      type: 'paragraph',
      text: 'That difference in thinking can become the beginning of an entrepreneurial journey.',
    },
    {
      id: 'm1-s1-p10',
      type: 'paragraph',
      text: 'But let me make one thing clear. Thinking like an entrepreneur does not mean you must start a company tomorrow. It means learning to observe the world differently, understand problems, take responsibility and turn opportunities into meaningful action.',
    },
    {
      id: 'm1-s1-p11',
      type: 'paragraph',
      text: 'Throughout EPEEX, I want you to develop this ability.',
    },
    {
      id: 'm1-s1-p12',
      type: 'paragraph',
      text: "So, let's begin.",
    },

    // THE FIRST TRUTH: ENTREPRENEURSHIP IS A WAY OF THINKING
    {
      id: 'm1-s2-h',
      type: 'heading',
      level: 2,
      text: 'THE FIRST TRUTH: ENTREPRENEURSHIP IS A WAY OF THINKING',
    },
    {
      id: 'm1-s2-p1',
      type: 'paragraph',
      text: 'What comes to your mind when you hear the word entrepreneur?',
    },
    {
      id: 'm1-s2-p2',
      type: 'paragraph',
      text: 'Perhaps Elon Musk, Steve Jobs, Ratan Tata, Nithin Kamath or someone who owns a successful company.',
    },
    {
      id: 'm1-s2-p3',
      type: 'paragraph',
      text: 'You might imagine a person who takes risks, makes money, leads a team and builds something extraordinary.',
    },
    {
      id: 'm1-s2-p4',
      type: 'paragraph',
      text: 'But we usually see only the result. We rarely understand the thinking, decisions, failures and years of work behind it.',
    },
    {
      id: 'm1-s2-p5',
      type: 'paragraph',
      text: 'An entrepreneur is someone who identifies an opportunity, organises resources and takes responsibility for creating value through a business or venture.',
    },
    {
      id: 'm1-s2-p6',
      type: 'paragraph',
      text: 'Notice the important word here: **VALUE.**',
    },
    {
      id: 'm1-s2-p7',
      type: 'paragraph',
      text: "A business does not become meaningful simply because someone starts selling something. It becomes meaningful when it solves a problem, fulfils a need or improves someone's life in a way people are willing to support.",
    },
    {
      id: 'm1-s2-p8',
      type: 'paragraph',
      text: 'Consider a simple example.',
    },
    {
      id: 'm1-s2-p9',
      type: 'paragraph',
      text: 'Imagine you live in a town where small shopkeepers struggle to maintain inventory records. They often forget which products are running out, which items are expiring and how much money is stuck in unsold stock.',
    },
    {
      id: 'm1-s2-p10',
      type: 'paragraph',
      text: 'Most people may consider this an ordinary shopkeeping problem.',
    },
    {
      id: 'm1-s2-p11',
      type: 'paragraph',
      text: 'An entrepreneur sees a possibility.',
    },
    {
      id: 'm1-s2-p12',
      type: 'paragraph',
      text: 'Could a simple mobile application help these shopkeepers manage inventory? Could it send expiry alerts? Could it show daily sales and stock reports?',
    },
    {
      id: 'm1-s2-p13',
      type: 'paragraph',
      text: 'That is entrepreneurial thinking.',
    },
    {
      id: 'm1-s2-p14',
      type: 'paragraph',
      text: 'You are not just noticing a problem. You are beginning to explore a possible solution.',
    },
    {
      id: 'm1-s2-core',
      type: 'note',
      variant: 'blue',
      label: 'CORE TRUTH',
      text: 'An entrepreneur does not simply ask, "What business can I start?" An entrepreneur also asks, **"What problem is worth solving, and for whom?"**',
    },

    // 02. THE DIFFERENCE BETWEEN THINKING AND ACTING
    {
      id: 'm1-s3-h',
      type: 'heading',
      level: 2,
      text: '02. THE DIFFERENCE BETWEEN THINKING AND ACTING',
    },
    {
      id: 'm1-s3-p1',
      type: 'paragraph',
      text: 'Founder, there is something I want you to understand early.',
    },
    {
      id: 'm1-s3-p2',
      type: 'paragraph',
      text: 'Having an entrepreneurial mindset does not automatically make someone an entrepreneur.',
    },
    {
      id: 'm1-s3-p3',
      type: 'paragraph',
      text: 'You can watch hundreds of business videos, read dozens of books, discuss startup ideas with friends and still never build anything.',
    },
    {
      id: 'm1-s3-p4',
      type: 'paragraph',
      text: 'Why? Because knowledge without action remains unused potential.',
    },
    {
      id: 'm1-s3-p6',
      type: 'paragraph',
      text: "Let's understand three types of people.",
    },
    {
      id: 'm1-s3-cards',
      type: 'cards',
      items: [
        {
          title: 'The Observer',
          description: 'This person notices problems but rarely investigates them.',
        },
        {
          title: 'The Thinker',
          description: 'This person identifies problems, studies possible solutions and develops ideas.',
        },
        {
          title: 'The Builder',
          highlight: 'Action',
          description:
            'This person takes the next step. They test an idea, speak with potential customers, learn from feedback and improve the solution.',
        },
      ],
    },
    {
      id: 'm1-s3-p10',
      type: 'paragraph',
      text: 'A strong entrepreneur needs all three abilities: observation, thinking and execution.',
    },
    {
      id: 'm1-s3-p11',
      type: 'paragraph',
      text: 'But the difference is action.',
    },
    {
      id: 'm1-s3-p12',
      type: 'paragraph',
      text: 'For example, imagine three students notice that their college students struggle to find reliable internship information.',
    },
    {
      id: 'm1-s3-list',
      type: 'list',
      style: 'numbered',
      items: [
        'One simply complains about it.',
        'Another discusses building an internship platform.',
        'The third interviews students, contacts companies, creates a simple listing page and tests whether students actually use it.',
      ],
    },
    {
      id: 'm1-s3-p16',
      type: 'paragraph',
      text: 'The third student has moved from discussion to experimentation. That is where entrepreneurship begins to become real.',
    },

    // 03. DEVELOP A GROWTH MINDSET
    {
      id: 'm1-s4-h',
      type: 'heading',
      level: 2,
      text: '03. DEVELOP A GROWTH MINDSET',
    },
    {
      id: 'm1-s4-p1',
      type: 'paragraph',
      text: "Let's talk about something that influences how you learn, work and respond to challenges. Your mindset.",
    },
    {
      id: 'm1-s4-p3',
      type: 'paragraph',
      text: 'Psychologist Carol S. Dweck introduced the distinction between fixed and growth mindsets in her research.',
    },
    {
      id: 'm1-s4-p4',
      type: 'paragraph',
      text: 'A fixed mindset assumes that abilities are largely fixed. A growth mindset recognises that abilities can be developed through learning, effort, useful strategies and feedback.',
    },
    {
      id: 'm1-s4-p5',
      type: 'paragraph',
      text: "Let's understand this through business situations.",
    },
    {
      id: 'm1-s4-compare',
      type: 'compare',
      leftTitle: 'Fixed Mindset',
      leftTone: 'rose',
      leftItems: [
        '"I am not good at communication. I can never become a good salesperson."',
        '"I tried starting a business once and failed. Maybe business is not for me."',
      ],
      rightTitle: 'Growth Mindset',
      rightTone: 'green',
      rightItems: [
        '"I am not confident in communication yet. I can practise, learn from conversations and improve."',
        '"My first attempt did not work. I need to understand what went wrong, what I misunderstood and what I can improve."',
      ],
    },
    {
      id: 'm1-s4-p11',
      type: 'paragraph',
      text: 'Do you see the difference? The second person does not assume that failure proves a permanent lack of ability. They treat learning as an ongoing process.',
    },
    {
      id: 'm1-s4-note',
      type: 'note',
      variant: 'amber',
      label: 'REMEMBER',
      text: 'A growth mindset does not mean believing that you can achieve absolutely anything just by trying harder. **Effort alone is not enough.** You also need the right strategy, feedback, knowledge, resources and willingness to change your approach.',
    },
    {
      id: 'm1-s4-sub1-h',
      type: 'heading',
      level: 3,
      text: 'Apply This to Your Own Life',
    },
    {
      id: 'm1-s4-sub1-p1',
      type: 'paragraph',
      text: 'Suppose you want to learn sales. You approach your first customer and cannot explain your product properly. Instead of saying, "I am bad at sales," ask:',
    },
    {
      id: 'm1-s4-sub1-list',
      type: 'list',
      style: 'bullet',
      items: [
        "Was I clear about the customer's problem?",
        'Did I listen carefully?',
        'Did I explain the value?',
        "Did I understand the customer's objection?",
        'What should I practise before my next conversation?',
      ],
    },
    {
      id: 'm1-s4-sub1-p4',
      type: 'paragraph',
      text: 'This is how an entrepreneur turns an uncomfortable experience into a learning opportunity.',
    },

    // 04. THINK IN PROBLEMS, NOT JUST IDEAS
    {
      id: 'm1-s5-h',
      type: 'heading',
      level: 2,
      text: '04. THINK IN PROBLEMS, NOT JUST IDEAS',
    },
    {
      id: 'm1-s5-p1',
      type: 'paragraph',
      text: 'I want to share one of the most useful habits you can develop as a future founder.',
    },
    {
      id: 'm1-s5-p2',
      type: 'paragraph',
      text: 'Stop searching only for business ideas. Start observing real problems.',
    },
    {
      id: 'm1-s5-p4',
      type: 'paragraph',
      text: 'Many beginners make the same mistake. They ask: "What business should I start?" They immediately start thinking about opening a restaurant, launching an e-commerce store, creating an app or starting a clothing brand. But they have not yet understood whether customers actually need those solutions.',
    },
    {
      id: 'm1-s5-p8',
      type: 'paragraph',
      text: "A better approach is to observe people's difficulties. Think about these situations:",
    },
    {
      id: 'm1-s5-situations',
      type: 'list',
      style: 'bullet',
      items: [
        'A local retailer spends hours preparing daily sales reports.',
        'A small manufacturer cannot easily track raw material usage.',
        'A student struggles to find practical career guidance.',
        'A pharmacy owner has difficulty managing stock expiry.',
        'A small business receives customer enquiries but fails to follow up.',
      ],
    },
    {
      id: 'm1-s5-p15',
      type: 'paragraph',
      text: 'Each situation represents a problem worth investigating. However, not every problem is a business opportunity. You must understand:',
    },
    {
      id: 'm1-s5-list',
      type: 'list',
      style: 'numbered',
      items: [
        'Who is experiencing the problem?',
        'How frequently does it occur?',
        'How serious is it?',
        'How are people solving it today?',
        'Are they willing to pay for a better solution?',
        'Can you realistically deliver that solution?',
      ],
    },
    {
      id: 'm1-s5-p18',
      type: 'paragraph',
      text: 'We will study opportunity discovery, customer research and business models in greater detail in later modules. For now, develop the habit of noticing.',
    },
    {
      id: 'm1-s5-ex',
      type: 'callout',
      variant: 'application',
      title: 'Founder Exercise',
      text: "Whenever you visit a shop, restaurant, pharmacy, college or office, observe how people work.\n\nDon't immediately judge their process.\n\nAsk yourself what creates unnecessary effort, delays, confusion or expense.\n\nYou may discover that an ordinary daily inconvenience is worth investigating.",
    },

    // 05. THE ENTREPRENEUR'S RELATIONSHIP WITH RISK
    {
      id: 'm1-s6-h',
      type: 'heading',
      level: 2,
      text: "05. THE ENTREPRENEUR'S RELATIONSHIP WITH RISK",
    },
    {
      id: 'm1-s6-p1',
      type: 'paragraph',
      text: "Now let's discuss one of the most misunderstood parts of entrepreneurship. Risk. People often say: \"Entrepreneurs take big risks.\" But I want you to understand the difference between taking a risk and managing a risk.",
    },
    {
      id: 'm1-s6-compare',
      type: 'compare',
      leftTitle: 'Person A (Unplanned Risk)',
      leftTone: 'rose',
      leftItems: [
        'Invests all their savings into a business without understanding the market, customers, expenses or competition.',
      ],
      rightTitle: 'Person B (Disciplined Entrepreneurship)',
      rightTone: 'green',
      rightItems: [
        'Starts with a small experiment, speaks with customers, tests demand and invests more only after collecting useful evidence.',
        'Both are taking risks. But Person B is trying to understand and manage uncertainty before making a larger commitment.',
      ],
    },
    {
      id: 'm1-s6-sub1-h',
      type: 'heading',
      level: 3,
      text: 'What Is Calculated Risk?',
    },
    {
      id: 'm1-s6-sub1-p1',
      type: 'paragraph',
      text: 'Calculated risk means making a decision after evaluating the possible outcomes, available information, resources and consequences. It does not mean eliminating every uncertainty. Entrepreneurs rarely have complete information. They must make decisions even when the future is unclear.',
    },
    {
      id: 'm1-s6-ex',
      type: 'example',
      company: 'SpaceX',
      title: 'Consider SpaceX',
      text: "Elon Musk entered an extremely difficult industry where engineering complexity, capital requirements, technical uncertainty and execution risks were enormous.\n\nSpaceX's development journey involved ambitious goals, engineering experimentation, failures and improvements.\n\nThe lesson is not that you should risk everything because Elon Musk did something difficult. The lesson is to combine ambition with technical learning, experimentation, resource allocation and persistence.",
    },
    {
      id: 'm1-s6-sub1-p9',
      type: 'paragraph',
      text: 'A small business founder can apply the same underlying thinking at a much smaller scale.',
    },
    {
      id: 'm1-s6-sub1-list',
      type: 'list',
      style: 'bullet',
      items: [
        'Before investing ₹1 lakh into a new product, perhaps you can test demand with a smaller pilot.',
        'Before hiring five employees, perhaps you can validate the workload.',
        'Before opening a second shop, perhaps you can study the profitability and demand of the first one.',
      ],
    },
    {
      id: 'm1-s6-note',
      type: 'note',
      variant: 'amber',
      label: 'REMEMBER',
      text: 'Courage without judgment can become recklessness. **Courage combined with preparation can become a competitive strength.**',
    },

    // 06. FAILURE IS FEEDBACK, NOT YOUR IDENTITY
    {
      id: 'm1-s7-h',
      type: 'heading',
      level: 2,
      text: '06. FAILURE IS FEEDBACK, NOT YOUR IDENTITY',
    },
    {
      id: 'm1-s7-p1',
      type: 'paragraph',
      text: "Let's discuss another important part of the entrepreneurial journey. Failure. Almost every founder will experience situations where an idea does not work as expected. A product may not attract customers. A marketing campaign may produce no meaningful sales. A partnership may fail. A business may lose money. But what matters is how you respond.",
    },
    {
      id: 'm1-s7-ex',
      type: 'example',
      company: 'Airbnb',
      title: 'Consider Airbnb',
      text: 'The founders initially struggled to attract customers and make their concept work. Their journey involved experimenting with the experience, understanding hosts and improving how people discovered and trusted accommodation.\n\nThe business did not become successful simply because someone had an idea about renting rooms. The founders had to understand the market, solve practical problems and improve the experience.',
    },
    {
      id: 'm1-s7-p10',
      type: 'paragraph',
      text: 'Now think about your own future business. Suppose you launch a product and only five people purchase it. There are two possible reactions:',
    },
    {
      id: 'm1-s7-compare',
      type: 'compare',
      leftTitle: 'Reaction One',
      leftTone: 'rose',
      leftItems: ['"Nobody wants my product. This business is finished."'],
      rightTitle: 'Reaction Two (Creates Opportunities to Learn)',
      rightTone: 'green',
      rightItems: [
        '"Why did only five people purchase it? Was the price too high? Did the wrong customers see it? Was the product unclear? Did people trust it? Did we solve an important enough problem?"',
      ],
    },
    {
      id: 'm1-s7-p16',
      type: 'paragraph',
      text: "However, don't confuse learning from failure with repeating the same mistake. If the evidence shows that customers do not need your product, you may need to change the product, target customer or even the business idea. A good founder knows when to continue, when to improve and when to stop.",
    },
    {
      id: 'm1-s7-flow',
      type: 'flow',
      title: 'The EPEEX Learning Cycle',
      steps: [
        { label: 'OBSERVE', detail: 'Notice what actually happens.' },
        { label: 'ACT', detail: 'Run a focused experiment.' },
        { label: 'MEASURE', detail: 'Track real responses.' },
        { label: 'LEARN', detail: 'Understand why it happened.' },
        { label: 'IMPROVE', detail: 'Refine your approach.' },
      ],
    },
    {
      id: 'm1-s7-sub1-p2',
      type: 'paragraph',
      text: 'This is a practical learning cycle you can apply to business decisions. Every experiment should teach you something.',
    },

    // 07. DEVELOP AN OWNER'S MINDSET
    {
      id: 'm1-s8-h',
      type: 'heading',
      level: 2,
      text: "07. DEVELOP AN OWNER'S MINDSET",
    },
    {
      id: 'm1-s8-p1',
      type: 'paragraph',
      text: 'One of the biggest differences between someone who only completes assigned work and someone who takes entrepreneurial responsibility is ownership. Ownership means accepting responsibility for outcomes instead of constantly searching for someone else to blame.',
    },
    {
      id: 'm1-s8-p3',
      type: 'paragraph',
      text: 'Imagine you are managing a small online store. Orders are getting delayed. A person with a blame-focused mindset might say: "The delivery company is responsible." A person with an ownership mindset investigates further:',
    },
    {
      id: 'm1-s8-list1',
      type: 'list',
      style: 'bullet',
      items: [
        'Were orders packed on time?',
        'Was the shipping information correct?',
        'Was the courier selected properly?',
        'Were customers informed about delays?',
        'Is there another delivery option?',
      ],
    },
    {
      id: 'm1-s8-p8',
      type: 'paragraph',
      text: 'Notice something? Taking ownership does not mean accepting responsibility for every problem caused by someone else. It means understanding what is within your control and taking appropriate action.',
    },
    {
      id: 'm1-s8-sub1-h',
      type: 'heading',
      level: 3,
      text: 'Think Like an Owner',
    },
    {
      id: 'm1-s8-sub1-list',
      type: 'list',
      style: 'bullet',
      items: [
        'What is the actual problem?',
        'What can I control?',
        'What information am I missing?',
        'Who can help solve this?',
        'What action should happen next?',
        'How will I know whether the situation improved?',
      ],
    },
    {
      id: 'm1-s8-sub1-p2',
      type: 'paragraph',
      text: 'This approach is useful whether you are starting a business, managing a team or working in an organisation.',
    },

    // 08. UNDERSTAND YOURSELF BEFORE BUILDING A BUSINESS
    {
      id: 'm1-s9-h',
      type: 'heading',
      level: 2,
      text: '08. UNDERSTAND YOURSELF BEFORE BUILDING A BUSINESS',
    },
    {
      id: 'm1-s9-p1',
      type: 'paragraph',
      text: "Now I want you to shift your attention from business to yourself. Before building a business, understand the person who will be building it. You may have a great idea, but do you understand your strengths, weaknesses, motivations and limitations? Let's explore this.",
    },
    {
      id: 'm1-s9-sub1-h',
      type: 'heading',
      level: 3,
      text: 'A. Your Strengths',
    },
    {
      id: 'm1-s9-sub1-p1',
      type: 'paragraph',
      text: 'Strengths are abilities or qualities that can help you perform effectively. Examples:',
    },
    {
      id: 'm1-s9-sub1-chips',
      type: 'chips',
      label: 'EXAMPLES OF STRENGTHS',
      items: [
        'Communication',
        'Problem-solving',
        'Creativity',
        'Technical knowledge',
        'Leadership',
        'Sales',
        'Financial understanding',
        'Relationship building',
      ],
    },
    {
      id: 'm1-s9-sub1-p3',
      type: 'paragraph',
      text: 'You do not need to be excellent at everything. A founder who understands technology may work with someone who understands marketing. A founder who understands sales may hire or partner with someone who understands operations. The ability to recognise your strengths is important, but recognising what you cannot do well is equally valuable.',
    },
    {
      id: 'm1-s9-sub2-h',
      type: 'heading',
      level: 3,
      text: 'B. Your Weaknesses',
    },
    {
      id: 'm1-s9-sub2-p1',
      type: 'paragraph',
      text: 'Weaknesses are areas where you currently lack the knowledge, skills or habits required to perform effectively. For example:',
    },
    {
      id: 'm1-s9-sub2-list',
      type: 'list',
      style: 'bullet',
      items: [
        'You may be good at developing websites but struggle to find clients.',
        'You may understand marketing but lack financial discipline.',
        'You may have strong ideas but struggle to complete projects.',
      ],
    },
    {
      id: 'm1-s9-sub2-p6',
      type: 'paragraph',
      text: "Don't hide these gaps from yourself. Identify them and build a learning plan.",
    },
    {
      id: 'm1-s9-sub3-h',
      type: 'heading',
      level: 3,
      text: 'C. Your Motivation',
    },
    {
      id: 'm1-s9-sub3-p1',
      type: 'paragraph',
      text: 'Why do you want to become an entrepreneur?',
    },
    {
      id: 'm1-s9-sub3-list',
      type: 'list',
      style: 'bullet',
      items: [
        'Is it financial independence?',
        'Do you want to solve a problem?',
        'Do you want to build something meaningful?',
        'Do you want to create employment?',
        'Do you want more control over your professional life?',
      ],
    },
    {
      id: 'm1-s9-sub3-p7',
      type: 'paragraph',
      text: 'There is no single correct answer. But you should understand your motivation because entrepreneurship can become difficult, and your reasons will influence the decisions you make.',
    },
    {
      id: 'm1-s9-sub4-h',
      type: 'heading',
      level: 3,
      text: 'D. Your Values',
    },
    {
      id: 'm1-s9-sub4-p1',
      type: 'paragraph',
      text: 'Values are the principles that influence your behaviour and decisions.',
    },
    {
      id: 'm1-s9-sub4-chips',
      type: 'chips',
      label: 'CORE VALUES',
      items: [
        'Honesty',
        'Responsibility',
        'Customer respect',
        'Discipline',
        'Innovation',
        'Fairness',
        'Long-term thinking',
      ],
    },
    {
      id: 'm1-s9-sub4-p3',
      type: 'paragraph',
      text: 'Imagine your business can make more money by misleading customers. Would you accept that approach? Your values help define what kind of business you want to build. A business may generate short-term revenue through dishonest practices, but trust is difficult to rebuild once it is lost.',
    },

    // 09. UNDERSTAND YOUR RESOURCES AND PERSONAL READINESS
    {
      id: 'm1-s10-h',
      type: 'heading',
      level: 2,
      text: '09. UNDERSTAND YOUR RESOURCES AND PERSONAL READINESS',
    },
    {
      id: 'm1-s10-p1',
      type: 'paragraph',
      text: "A common misconception is that entrepreneurs only need money. Money is important, but it is not the only resource required to build a business. Let's understand five important resources.",
    },
    {
      id: 'm1-s10-cards',
      type: 'cards',
      items: [
        {
          title: '1. Financial Resources',
          description:
            'Your savings, available capital, credit facilities and ability to fund business activities.',
        },
        {
          title: '2. Human Resources',
          description: 'Your skills, team members, employees, mentors and business partners.',
        },
        {
          title: '3. Knowledge Resources',
          description:
            'Your education, industry understanding, technical knowledge and practical experience.',
        },
        {
          title: '4. Time Resources',
          description:
            'The amount of time you can realistically dedicate to building and managing a business.',
        },
        {
          title: '5. Network Resources',
          description:
            'Your relationships with potential customers, suppliers, professionals, investors and other entrepreneurs.',
        },
      ],
    },
    {
      id: 'm1-s10-p9',
      type: 'paragraph',
      text: 'Now consider this example. Two people want to start a digital marketing agency. The first person has ₹2 lakh but does not understand marketing or customer acquisition. The second person has limited money but understands video editing, social media marketing and customer communication. Who has a stronger starting position? There is no automatic answer. The first person has more financial resources. The second person may have more relevant practical capabilities. The right decision depends on the business model, customer demand, costs and execution plan.',
    },
    {
      id: 'm1-s10-sub1-h',
      type: 'heading',
      level: 3,
      text: 'Three Dimensions of Entrepreneurial Readiness',
    },
    {
      id: 'm1-s10-sub1-cards',
      type: 'cards',
      items: [
        {
          title: 'Psychological Readiness',
          description:
            'Are you prepared to handle uncertainty, rejection, responsibility and continuous learning?',
        },
        {
          title: 'Social Readiness',
          description:
            'Do you have support, useful relationships and the ability to work with other people?',
        },
        {
          title: 'Economic Readiness',
          description:
            'Can you understand your financial responsibilities and manage the economic consequences of starting a business?',
        },
      ],
    },
    {
      id: 'm1-s10-sub1-note',
      type: 'note',
      variant: 'amber',
      label: 'PERSONAL RESPONSIBILITY',
      text: 'Do not ignore your personal responsibilities. Starting a business using money that you cannot afford to lose can create serious financial pressure. **A responsible entrepreneur understands personal risk capacity before making major commitments.**',
    },

    // 10. DISCIPLINE, CONSISTENCY AND LONG-TERM THINKING
    {
      id: 'm1-s11-h',
      type: 'heading',
      level: 2,
      text: '10. DISCIPLINE, CONSISTENCY AND LONG-TERM THINKING',
    },
    {
      id: 'm1-s11-p1',
      type: 'paragraph',
      text: "Let's talk about something that receives less attention than motivation. Discipline. Motivation can make you excited about starting something. Discipline helps you continue when the excitement disappears.",
    },
    {
      id: 'm1-s11-p5',
      type: 'paragraph',
      text: 'Imagine you decide to build a business. During the first week, you watch business videos, make plans and feel extremely motivated. After a few weeks, the work becomes repetitive. You need to contact customers, manage expenses, solve problems, improve your product and complete tasks even when nobody is encouraging you. This is where discipline matters.',
    },
    {
      id: 'm1-s11-sub1-h',
      type: 'heading',
      level: 3,
      text: 'Small Actions Create Long-Term Progress',
    },
    {
      id: 'm1-s11-sub1-p1',
      type: 'paragraph',
      text: 'You do not need to work eighteen hours every day to prove that you are serious. You need a sustainable routine. For example:',
    },
    {
      id: 'm1-s11-sub1-list',
      type: 'list',
      style: 'bullet',
      items: [
        'Spend 30 minutes learning a relevant skill.',
        'Observe one real business problem.',
        'Practise communication.',
        'Review your progress.',
        'Complete one meaningful task.',
        'Record what you learned.',
      ],
    },
    {
      id: 'm1-s11-sub1-p4',
      type: 'paragraph',
      text: 'Consistency is not about doing the maximum amount of work every day. It is about continuing to make meaningful progress over time.',
    },
    {
      id: 'm1-s11-sub2-h',
      type: 'heading',
      level: 3,
      text: 'Think Long Term',
    },
    {
      id: 'm1-s11-sub2-p1',
      type: 'paragraph',
      text: 'Many people focus only on immediate results. They want customers immediately, profits immediately and recognition immediately. But building a sustainable business often requires patience.',
    },
    {
      id: 'm1-s11-sub2-ex',
      type: 'example',
      company: 'Zerodha',
      title: 'Consider Zerodha',
      text: 'Its growth was not based only on launching a trading platform. The company developed a low-cost brokerage proposition, invested in technology and education, and built a business around customer experience and operational efficiency.\n\nThe lesson is that long-term business strength comes from more than a good launch. It comes from consistently delivering value and improving the business.',
    },

    // 11. LEARN FROM ENTREPRENEURS, BUT DON'T BLINDLY COPY THEM
    {
      id: 'm1-s12-h',
      type: 'heading',
      level: 2,
      text: "11. LEARN FROM ENTREPRENEURS, BUT DON'T BLINDLY COPY THEM",
    },
    {
      id: 'm1-s12-p1',
      type: 'paragraph',
      text: 'Founder, you will encounter many successful entrepreneurs throughout your learning journey. You may watch interviews with Elon Musk, Ratan Tata, Nithin Kamath, Falguni Nayar, Sridhar Vembu, Deepinder Goyal and many others. You may also learn from business educators, founders and creators such as CA Rahul Malodia and Raj Shamani. Their interviews, business case studies and discussions can provide useful perspectives.',
    },
    {
      id: 'm1-s12-rule',
      type: 'note',
      variant: 'blue',
      label: 'ONE IMPORTANT RULE',
      text: '**Learn the principle. Understand the context. Build your own approach.**',
    },
    {
      id: 'm1-s12-p7',
      type: 'paragraph',
      text: "For example: You may learn about customer service from one company, financial discipline from another and product innovation from a third. But copying a company's strategy without understanding its customers, resources, competition and market conditions can be dangerous. Let's examine a few examples.",
    },
    {
      id: 'm1-s12-ex1',
      type: 'example',
      company: 'SpaceX',
      title: 'SpaceX: Ambition Combined With Engineering Discipline',
      text: 'SpaceX demonstrates how ambitious goals can be supported by technical experimentation, engineering capability and continuous improvement.\n\nLearning: Think beyond conventional limits, but develop the capabilities needed to achieve your goals.',
    },
    {
      id: 'm1-s12-ex2',
      type: 'example',
      company: 'Apple',
      title: 'Apple: Product Experience and Attention to Detail',
      text: 'Apple is known for its focus on product design, integration and customer experience.\n\nLearning: A product is not only its technical features. The overall experience matters.',
    },
    {
      id: 'm1-s12-ex3',
      type: 'example',
      company: 'Zerodha',
      title: 'Zerodha: Focused Business Model',
      text: 'Zerodha built its brokerage business around a differentiated pricing proposition, technology and a strong focus on operating efficiently.\n\nLearning: A business does not always need to compete by offering everything. Focus and a clear value proposition can be powerful.',
    },
    {
      id: 'm1-s12-ex4',
      type: 'example',
      company: 'Darwinbox',
      title: 'Darwinbox: Solving Enterprise Problems',
      text: 'Darwinbox built enterprise HR technology for organisations dealing with complex workforce management requirements.\n\nLearning: Businesses can create significant value by solving specific problems for other businesses.',
    },
    {
      id: 'm1-s12-ex5',
      type: 'example',
      company: 'Odoo',
      title: 'Odoo: Building an Integrated Business Software Ecosystem',
      text: 'Odoo offers a connected suite of business applications covering areas such as CRM, accounting, inventory and operations.\n\nLearning: Understanding how different business functions connect can create opportunities for integrated solutions.',
    },
    {
      id: 'm1-s12-p11',
      type: 'paragraph',
      text: 'Notice how different these businesses are. There is no single entrepreneurial formula that works for everyone. Your job is to understand the principles and apply them intelligently.',
    },

    // 12. THE EPEEX ENTREPRENEURIAL MINDSET FRAMEWORK
    {
      id: 'm1-s13-h',
      type: 'heading',
      level: 2,
      text: '12. THE EPEEX ENTREPRENEURIAL MINDSET FRAMEWORK',
    },
    {
      id: 'm1-s13-p1',
      type: 'paragraph',
      text: 'I want you to remember five habits as you begin your journey.',
    },
    {
      id: 'm1-s13-sub1-h',
      type: 'heading',
      level: 3,
      text: 'THE F.O.U.N.D.E.R. FRAMEWORK',
    },
    {
      id: 'm1-s13-cards',
      type: 'cards',
      items: [
        {
          title: 'F — Find Problems',
          description: 'Develop the habit of observing real problems around you.',
        },
        {
          title: 'O — Own Your Decisions',
          description: 'Accept responsibility for your choices and actions.',
        },
        {
          title: 'U — Understand Yourself',
          description: 'Recognise your strengths, weaknesses, motivations and resources.',
        },
        {
          title: 'N — Never Stop Learning',
          description: 'Treat feedback, experience and new information as opportunities to improve.',
        },
        {
          title: 'D — Develop Discipline',
          description: 'Build consistent habits instead of depending only on motivation.',
        },
        {
          title: 'E — Evaluate Risk',
          description: 'Understand the possible consequences before making important decisions.',
        },
        {
          title: 'R — Respond With Action',
          highlight: 'Execution',
          description: 'Turn your learning into practical experiments and meaningful progress.',
        },
      ],
    },
    {
      id: 'm1-s13-p2',
      type: 'paragraph',
      text: 'This framework is designed to help you remember the behaviours we have discussed. It is not a shortcut to success. It is a foundation for developing better entrepreneurial habits.',
    },

    // 13. YOUR FOUNDER TASK: THE 7-DAY ENTREPRENEURIAL OBSERVATION CHALLENGE
    {
      id: 'm1-s14-h',
      type: 'heading',
      level: 2,
      text: '13. YOUR FOUNDER TASK: THE 7-DAY ENTREPRENEURIAL OBSERVATION CHALLENGE',
    },
    {
      id: 'm1-s14-p1',
      type: 'paragraph',
      text: "Now, Founder, let's move from learning to action. I don't want you to finish this module and simply remember a few definitions. I want you to start behaving differently. For the next seven days, observe the world around you. Your task is to identify three real problems that people or businesses experience. You can observe:",
    },
    {
      id: 'm1-s14-chips',
      type: 'chips',
      label: 'PLACES TO OBSERVE',
      items: [
        'A local shop',
        'A restaurant',
        'A pharmacy',
        'Your college',
        'A small manufacturing business',
        'An online service',
        'A neighbourhood business',
      ],
    },
    {
      id: 'm1-s14-task',
      type: 'callout',
      variant: 'application',
      title: 'Problem 1 (Repeat the same process for the other two problems)',
      text: 'For each problem, write down the following:\n• What is happening?\n• Who experiences this problem?\n• Why is it inconvenient or costly?\n• How are people currently solving it?\n• Could a better solution create value?',
    },
    {
      id: 'm1-s14-sub1-h',
      type: 'heading',
      level: 3,
      text: 'Final Challenge',
    },
    {
      id: 'm1-s14-sub1-p1',
      type: 'paragraph',
      text: 'Choose the one problem that you find most interesting. Write a short explanation covering:',
    },
    {
      id: 'm1-s14-sub1-list',
      type: 'list',
      style: 'numbered',
      items: [
        'What is the problem?',
        'Who experiences it?',
        'Why do you think it matters?',
        'What possible solution are you considering?',
        'What would you need to learn before building that solution?',
      ],
    },
    {
      id: 'm1-s14-sub1-note',
      type: 'note',
      variant: 'blue',
      label: 'IMPORTANT',
      text: "You do not need to start a company or spend money to complete this task. Your first responsibility is to understand the problem. **A founder's journey begins with observation, not investment.**",
    },

    // 14. RECOMMENDED BOOKS AND LEARNING RESOURCES
    {
      id: 'm1-s15-h',
      type: 'heading',
      level: 2,
      text: '14. RECOMMENDED BOOKS AND LEARNING RESOURCES',
    },
    {
      id: 'm1-s15-p1',
      type: 'paragraph',
      text: 'The concepts in this module are informed by established research and business literature. These are useful resources for developing your understanding further.',
    },
    {
      id: 'm1-s15-p2',
      type: 'paragraph',
      text: '**Books to Explore**',
    },
    {
      id: 'm1-s15-list1',
      type: 'list',
      style: 'numbered',
      items: [
        '*Mindset* by Carol S. Dweck. Learn about fixed and growth mindsets, learning and personal development.',
        '*The Lean Startup* by Eric Ries. Understand experimentation, validated learning and adapting business ideas.',
        '*The Entrepreneurial Mindset* by Rita Gunther McGrath and Ian C. MacMillan. Explore opportunity-oriented thinking and entrepreneurial action.',
        '*Effectuation* by Saras D. Sarasvathy. Understand how entrepreneurs make decisions under uncertainty.',
        '*The E-Myth Revisited* by Michael E. Gerber. Understand the difference between working in a business and building systems for a business.',
      ],
    },
    {
      id: 'm1-s15-p3',
      type: 'paragraph',
      text: '**Business Learning and Video Resources**',
    },
    {
      id: 'm1-s15-p4',
      type: 'paragraph',
      text: 'Explore business case studies, founder interviews and practical discussions from:',
    },
    {
      id: 'm1-s15-list2',
      type: 'list',
      style: 'bullet',
      items: [
        'CA Rahul Malodia: Business case studies, business strategy, management and Indian business perspectives.',
        "Raj Shamani's Figuring Out: Founder journeys, entrepreneurship, leadership, marketing and business conversations.",
        'Y Combinator: Startup fundamentals, customer problems, product development and founder learning.',
        'Stanford eCorner: Entrepreneurship, innovation and founder experiences.',
      ],
    },
    {
      id: 'm1-s15-p5',
      type: 'paragraph',
      text: 'Do not watch these resources simply for motivation. Watch with questions. What problem did the founder identify? What decision did they make? What did they get wrong? What made their business model work? What can you apply to your own situation? The objective is not to become a copy of another entrepreneur. It is to develop your own ability to think and make decisions.',
    },

    // 15. Founder's Final Thought
    {
      id: 'm1-s16-h',
      type: 'heading',
      level: 2,
      text: "15. Founder's Final Thought",
    },
    {
      id: 'm1-s16-p1',
      type: 'paragraph',
      text: 'Entrepreneurship is not about pretending to be successful before you have built anything. It is about developing the ability to recognise problems, make decisions, learn continuously and create something valuable. You do not need to have everything figured out today. You need to start thinking clearly, observing carefully and taking your first meaningful steps.',
    },
    {
      id: 'm1-s16-note',
      type: 'note',
      variant: 'blue',
      label: 'MINDSET SHIFT',
      text: "Remember this, Founder: **You don't become an entrepreneur merely by starting a company. You begin developing an entrepreneurial mindset when you start taking responsibility for creating value.**",
    },
    {
      id: 'm1-s16-p6',
      type: 'paragraph',
      text: 'Congratulations on completing your first EPEEX module. Complete your seven-day observation challenge, reflect on what you discovered and carry that curiosity into the next stage of your journey.',
    },
    {
      id: 'm1-s16-p8',
      type: 'paragraph',
      text: '**I will see you in the next module, Founder!**',
    },
  ],
  summary: [
    'Entrepreneurship begins with thinking. A founder learns to identify problems, understand opportunities and create value.',
    'Ideas need action. Thinking about a business is different from testing and building one.',
    'Develop a growth mindset. Your abilities can improve through learning, practice, feedback and better strategies.',
    "Become a problem observer. Don't search only for business ideas. Understand real customer and business problems.",
    'Learn to manage risk. Take informed decisions, evaluate consequences and test assumptions before making large commitments.',
    'Treat failure as feedback. Understand what went wrong and decide whether to improve, change direction or stop.',
    'Develop ownership. Focus on what you can control and take responsibility for meaningful action.',
    'Understand yourself. Know your strengths, weaknesses, motivation, values and available resources.',
    'Build discipline. Consistency and long-term thinking are more useful than temporary excitement.',
    'Learn from successful businesses. Study their decisions and principles, but adapt them to your own market and circumstances.',
  ],
  references: [],
};
