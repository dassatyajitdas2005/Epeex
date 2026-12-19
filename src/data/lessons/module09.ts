import { Lesson } from '../../types';

export const MODULE_09_CONTENT: Partial<Lesson> = {
  title: 'Product Development: From a Small Idea to a Product People Love',
  contentBlocks: [
    {
      id: 'b9-1',
      type: 'objectives',
      items: [
        'Adopt product thinking by focusing on customer outcomes rather than just selling features.',
        'Understand the four layers of a complete product and write a clear Problem Statement.',
        'Apply product discovery (Value, Usability, Feasibility, Viability) and basic product architecture.',
        'Distinguish UI from UX and apply the five principles of good product design.',
        'Prioritise features using the MoSCoW method and follow the 7-stage Product Development Lifecycle.',
        'Evaluate product quality, product-market fit (Sean Ellis test), and meaningful product metrics.',
        'Learn from real startup-to-unicorn product journeys and apply the EPEEX P.R.O.D.U.C.T. framework.',
      ],
    },
    {
      id: 'b9-2',
      type: 'heading',
      level: 2,
      text: 'Welcome Back, Founder!',
    },
    {
      id: 'b9-3',
      type: 'paragraph',
      text: 'Let me ask you something.',
    },
    {
      id: 'b9-4',
      type: 'paragraph',
      text: 'What do you think is more difficult?',
    },
    {
      id: 'b9-5',
      type: 'paragraph',
      text:
        'Building a product that works, or building a product that people genuinely want to use?',
    },
    {
      id: 'b9-6',
      type: 'paragraph',
      text:
        'Most beginners believe product development means writing code, designing an application, manufacturing something or creating a website.',
    },
    {
      id: 'b9-7',
      type: 'paragraph',
      text: "But that's only a part of it.",
    },
    {
      id: 'b9-8',
      type: 'paragraph',
      text:
        'A product is not successful just because it has beautiful design, advanced technology or hundreds of features.',
    },
    {
      id: 'b9-9',
      type: 'paragraph',
      text:
        'It becomes valuable when it solves a meaningful problem, delivers a satisfying experience and gives customers a reason to choose it over alternatives.',
    },
    {
      id: 'b9-10',
      type: 'paragraph',
      text: 'Think about this:',
    },
    {
      id: 'b9-11',
      type: 'list',
      style: 'bullet',
      items: [
        'A small team builds a simple payment solution.',
        'Another team builds a product that helps local sellers start selling online.',
        'Someone develops software for a problem that large companies have ignored.',
        'A founder notices that an ordinary product is inconvenient and redesigns the experience.',
      ],
    },
    {
      id: 'b9-12',
      type: 'paragraph',
      text:
        'Some of these small beginnings can eventually become very large companies.',
    },
    {
      id: 'b9-13',
      type: 'paragraph',
      text: 'But how?',
    },
    {
      id: 'b9-14',
      type: 'paragraph',
      text:
        'How does a founder move from an idea in a notebook to a product used by thousands or millions of people?',
    },
    {
      id: 'b9-15',
      type: 'paragraph',
      text: "That's what we are going to understand.",
    },
    {
      id: 'b9-16',
      type: 'paragraph',
      text: "I'm Satyajit Das, and welcome to Module 9 of EPEEX.",
    },
    {
      id: 'b9-17',
      type: 'paragraph',
      text:
        "In this module, we'll study product thinking, product architecture, design, development, testing, customer experience, product-market fit and product growth. We'll also examine real startup journeys, including companies that began with very small teams and developed products that reached unicorn-scale valuations.",
    },
    {
      id: 'b9-18',
      type: 'paragraph',
      text:
        'Our inspiration will include *Inspired* by Marty Cagan, *The Design of Everyday Things* by Don Norman, *Hooked* by Nir Eyal, *Crossing the Chasm* by Geoffrey Moore and practical product-development principles from leading technology companies.',
    },
    {
      id: 'b9-19',
      type: 'note',
      label: 'CORE PRINCIPLE',
      text:
        "One thing before we begin: **Don't build a product to impress people. Build something that makes people's lives meaningfully better.**",
    },

    {
      id: 'b9-20',
      type: 'heading',
      level: 2,
      text:
        '1. Product Thinking: Stop Thinking Like a Seller, Start Thinking Like a Product Builder',
    },
    {
      id: 'b9-21',
      type: 'example',
      title: 'Simple Example: Local Stationery Shop',
      company: 'Stationery Shop',
      text:
        'Let\'s start with a simple example.\n\nImagine you own a local stationery shop. Students visit your shop to purchase notebooks, pens, files and other educational supplies. One day, you notice that students frequently arrive just before examinations and discover that important items are unavailable.\n\nYou have two possible approaches.',
    },
    {
      id: 'b9-22',
      type: 'compare',
      leftTitle: 'Approach A — Seller Thinking',
      leftTone: 'rose',
      leftItems: [
        'You purchase more notebooks, pens and stationery products.',
      ],
      rightTitle: 'Approach B — Product Thinking',
      rightTone: 'green',
      rightItems: [
        'You investigate why students repeatedly face this problem.',
        "You discover that students don't know what materials they need until the last moment. Some want subject-wise stationery kits, while others prefer a complete examination preparation package.",
        'Now you develop a pre-packed student kit, organised by class or subject, with an easy ordering system.',
        "You haven't simply added more inventory. You have redesigned the customer experience around a real problem. That is product thinking.",
      ],
    },
    {
      id: 'b9-23',
      type: 'table',
      headers: ['Seller thinking', 'Product thinking'],
      rows: [
        ['What can I sell?', 'What problem can I solve?'],
        ['What features can I add?', 'What does the customer actually need?'],
        ['How can I get more orders?', 'How can I improve the experience?'],
        [
          'What does my competitor offer?',
          'What is missing from the current solution?',
        ],
        ['How do I launch quickly?', 'How do I build something people value?'],
      ],
    },
    {
      id: 'b9-24',
      type: 'note',
      label: 'PRODUCT MINDSET',
      text:
        "A product builder **doesn't begin with features**. A product builder **begins with an outcome**.",
    },

    {
      id: 'b9-25',
      type: 'heading',
      level: 2,
      text: '2. What Is a Product, Really?',
    },
    {
      id: 'b9-26',
      type: 'paragraph',
      text:
        'A product is something designed to deliver value to a user or customer.',
    },
    {
      id: 'b9-27',
      type: 'paragraph',
      text: 'It can be:',
    },
    {
      id: 'b9-28',
      type: 'list',
      style: 'bullet',
      items: [
        'A physical product, such as a water purifier.',
        'A digital product, such as accounting software.',
        'A service product, such as an online consultation platform.',
        'A platform, such as a marketplace.',
        'A combination of physical and digital experiences, such as a smart fitness device with a companion application.',
      ],
    },
    {
      id: 'b9-29',
      type: 'paragraph',
      text:
        'But there is a deeper way to understand a product. A product has several layers.',
    },
    {
      id: 'b9-30',
      type: 'cards',
      items: [
        {
          title: 'Layer 1 — Core Value',
          description:
            'What fundamental problem does it solve? Example: A water purifier provides access to purified drinking water.',
        },
        {
          title: 'Layer 2 — Actual Product',
          description:
            'What does the customer actually receive? Example: The purifier, filtration technology, controls and physical design.',
        },
        {
          title: 'Layer 3 — Supporting Experience',
          description:
            'What additional services make the product useful? Example: Installation, maintenance, replacement filters and customer support.',
        },
        {
          title: 'Layer 4 — Complete Customer Experience',
          description:
            'How does the customer experience the product throughout its life? Example: Discovering the product, purchasing it, installing it, using it, maintaining it and receiving support.',
        },
      ],
    },
    {
      id: 'b9-31',
      type: 'paragraph',
      text:
        'A product is not finished when it leaves the factory or when the developer deploys the code. The customer experience continues after delivery.',
    },

    {
      id: 'b9-32',
      type: 'heading',
      level: 2,
      text: '3. Find the Right Product Problem',
    },
    {
      id: 'b9-33',
      type: 'paragraph',
      text: 'Before developing anything, you need a clear problem statement.',
    },
    {
      id: 'b9-34',
      type: 'example',
      title: 'Refining a Pharmacy Application Idea',
      company: 'Pharmacy App',
      text:
        'Let\'s imagine a founder wants to create an application for small medical stores.\n\nThe initial idea is: "I want to build an app for pharmacies." That is not yet a useful product definition. What exactly will the application do?\n\nPerhaps the founder observes that some independent pharmacies struggle to monitor stock expiry dates, identify low-stock medicines and maintain accurate inventory records.\n\nNow the problem becomes more specific: "Independent pharmacies need a simple way to monitor stock, expiry dates and inventory movement without maintaining complicated manual records."\n\nThis is a much better starting point.',
    },
    {
      id: 'b9-35',
      type: 'formula',
      label: 'THE PROBLEM STATEMENT FORMULA',
      lines: [
        {
          label: 'Structure',
          expression:
            '[Target user] needs a way to [desired outcome] because [observed problem or barrier].',
          tone: 'blue',
        },
        {
          label: 'Example',
          expression:
            '"Small retail shop owners need a simple way to monitor daily stock because manual tracking creates confusion and can lead to missed sales."',
          tone: 'green',
        },
      ],
    },
    {
      id: 'b9-36',
      type: 'paragraph',
      text: 'Before Developing a Product, Answer These Questions',
    },
    {
      id: 'b9-37',
      type: 'list',
      style: 'numbered',
      items: [
        'Who experiences this problem?',
        'How frequently does it happen?',
        'What do people currently do?',
        'What makes existing solutions inconvenient?',
        'What would a better outcome look like?',
        'Is the problem important enough to justify changing behaviour?',
      ],
    },
    {
      id: 'b9-38',
      type: 'paragraph',
      text:
        "Don't assume that every inconvenience deserves a new product. A product opportunity becomes more meaningful when the problem is important, the solution is useful and customers are willing to adopt it.",
    },

    {
      id: 'b9-39',
      type: 'heading',
      level: 2,
      text: '4. Product Discovery: Understand What Should Be Built',
    },
    {
      id: 'b9-40',
      type: 'paragraph',
      text:
        'Now let\'s introduce a concept used in modern product management. **Product discovery** is the process of understanding what product should be developed before committing heavily to building it. It is different from simply collecting feature requests.',
    },
    {
      id: 'b9-41',
      type: 'paragraph',
      text: 'Imagine 20 customers request 20 different features. Should you build all 20? No. You must understand the underlying problems behind those requests. For example:',
    },
    {
      id: 'b9-42',
      type: 'list',
      style: 'bullet',
      items: [
        'One customer asks for an Excel export.',
        'Another asks for a downloadable report.',
        'Another asks for a monthly PDF.',
      ],
    },
    {
      id: 'b9-43',
      type: 'paragraph',
      text:
        'All three may be asking for the same underlying capability: sharing business data with someone outside the application. A product team should understand the actual need before choosing the solution.',
    },
    {
      id: 'b9-44',
      type: 'heading',
      level: 3,
      text: 'The Four Important Discovery Questions',
    },
    {
      id: 'b9-45',
      type: 'cards',
      items: [
        {
          title: '1. Value',
          description: 'Will customers find this product or feature useful?',
        },
        {
          title: '2. Usability',
          description: 'Can customers understand and use it?',
        },
        {
          title: '3. Feasibility',
          description:
            'Can the team build and maintain it with available technology and resources?',
        },
        {
          title: '4. Viability',
          description:
            'Can the business support the product commercially and operationally?',
        },
      ],
    },
    {
      id: 'b9-46',
      type: 'paragraph',
      text:
        "These questions are closely connected to the product discovery principles described in Marty Cagan's *Inspired*.",
    },
    {
      id: 'b9-47',
      type: 'chips',
      label: 'Product Discovery Activities',
      items: [
        'Customer interviews',
        'Direct observation',
        'Competitor product analysis',
        'Customer journey mapping',
        'Prototype testing',
        'Feature experiments',
        'Usability testing',
        'Reviewing customer complaints and support requests',
      ],
    },
    {
      id: 'b9-48',
      type: 'note',
      label: 'FOUNDER INSIGHT',
      text:
        "**Founder insight:** Don't ask customers to design your product for you. Understand their problems deeply, **then use your judgment to develop a solution**.",
    },

    {
      id: 'b9-49',
      type: 'heading',
      level: 2,
      text: '5. Product Architecture: Give Your Idea a Structure',
    },
    {
      id: 'b9-50',
      type: 'paragraph',
      text:
        'A product needs an organised structure before development becomes complicated. Let\'s use a simple example. You want to build an inventory management application for small shops. Your product may contain:',
    },
    {
      id: 'b9-51',
      type: 'cards',
      items: [
        {
          title: 'Module 1 — User Management',
          description: 'Login • Registration • User roles',
        },
        {
          title: 'Module 2 — Product Management',
          description:
            'Add products • Edit products • Product categories • Product prices',
        },
        {
          title: 'Module 3 — Inventory',
          description: 'Stock quantity • Stock updates • Low-stock alerts',
        },
        {
          title: 'Module 4 — Sales',
          description:
            'Record transactions • View sales history • Calculate sales totals',
        },
        {
          title: 'Module 5 — Reports',
          description: 'Daily sales • Monthly sales • Inventory reports',
        },
      ],
    },
    {
      id: 'b9-52',
      type: 'paragraph',
      text: 'This is a basic product structure.',
    },
    {
      id: 'b9-53',
      type: 'heading',
      level: 3,
      text: 'Frontend, Backend and Database',
    },
    {
      id: 'b9-54',
      type: 'paragraph',
      text: 'For digital products, understand these three components.',
    },
    {
      id: 'b9-55',
      type: 'cards',
      items: [
        {
          title: 'Frontend',
          description:
            'The part users interact with. Examples: Buttons, forms, navigation, dashboards and product screens.',
        },
        {
          title: 'Backend',
          description:
            'The system that processes requests and manages business logic. Examples: Authentication, permissions, calculations, payment processing and application logic.',
        },
        {
          title: 'Database',
          description:
            'The organised system where application information is stored. Examples: Customer records, products, orders, payments and inventory.',
        },
      ],
    },
    {
      id: 'b9-56',
      type: 'paragraph',
      text: 'A product may also require:',
    },
    {
      id: 'b9-57',
      type: 'list',
      style: 'bullet',
      items: [
        'APIs to connect systems.',
        'Cloud infrastructure.',
        'Security controls.',
        'Analytics.',
        'File storage.',
        'Payment integrations.',
        'Monitoring and backups.',
      ],
    },
    {
      id: 'b9-58',
      type: 'heading',
      level: 3,
      text: 'A Founder Must Understand the Architecture',
    },
    {
      id: 'b9-59',
      type: 'paragraph',
      text:
        "You don't need to become an expert in every technology. But you should understand how the major components work together. Otherwise, you may build a product that looks impressive but is expensive, difficult to maintain or insecure.",
    },
    {
      id: 'b9-60',
      type: 'note',
      label: 'ARCHITECTURE RULE',
      text:
        "**Remember:** Good architecture should support the product's actual requirements. **A small startup does not need unnecessarily complicated enterprise architecture on day one.**",
    },

    {
      id: 'b9-61',
      type: 'heading',
      level: 2,
      text: '6. Product Design: Make the Experience Easy',
    },
    {
      id: 'b9-62',
      type: 'paragraph',
      text:
        'A product can have powerful technology and still fail because people cannot use it comfortably. Let\'s consider two applications.',
    },
    {
      id: 'b9-63',
      type: 'compare',
      leftTitle: 'Application A',
      leftTone: 'rose',
      leftItems: [
        '15 menu options',
        'Complicated registration',
        'Too many settings',
        'Unclear buttons',
        'Important information hidden',
      ],
      rightTitle: 'Application B',
      rightTone: 'green',
      rightItems: [
        'Clear navigation',
        'Simple registration',
        'Important actions visible',
        'Easy-to-understand language',
        'Consistent design',
      ],
    },
    {
      id: 'b9-64',
      type: 'paragraph',
      text:
        'Which one would most beginners prefer? Usually, Application B. This is the importance of user experience.',
    },
    {
      id: 'b9-65',
      type: 'heading',
      level: 3,
      text: 'UI vs UX',
    },
    {
      id: 'b9-66',
      type: 'compare',
      leftTitle: 'UI — User Interface',
      leftTone: 'blue',
      leftItems: [
        'How the product looks and how users interact with its visual elements.',
        'Colours, Typography, Buttons, Icons, Layout, Screens.',
      ],
      rightTitle: 'UX — User Experience',
      rightTone: 'green',
      rightItems: [
        'How easy, useful and satisfying the overall product experience is.',
        'Can users complete a task easily? Do they understand what to do next? Does the product respond quickly? Can they recover from mistakes? Does the product solve their problem?',
      ],
    },
    {
      id: 'b9-67',
      type: 'paragraph',
      text: 'A beautiful interface does not automatically mean good UX.',
    },
    {
      id: 'b9-68',
      type: 'heading',
      level: 3,
      text: 'The Five Principles of Good Product Design',
    },
    {
      id: 'b9-69',
      type: 'cards',
      items: [
        {
          title: '1. Clarity',
          description: 'Users should understand what an element does.',
        },
        {
          title: '2. Consistency',
          description: 'Similar actions should behave similarly.',
        },
        {
          title: '3. Feedback',
          description: 'The product should communicate what is happening.',
        },
        {
          title: '4. Accessibility',
          description: 'Different users should be able to access and use it.',
        },
        {
          title: '5. Simplicity',
          description:
            'Remove unnecessary complexity without removing essential value.',
        },
      ],
    },
    {
      id: 'b9-70',
      type: 'example',
      title: 'Example: Online Payment',
      company: 'Online Payment',
      text:
        'Imagine a customer is paying for a product. A confusing payment screen may create hesitation.\n\nA well-designed payment experience should clearly communicate:\n• Amount payable.\n• Payment method.\n• Processing status.\n• Success or failure.\n• Next action.\n\nSmall design decisions can influence trust and completion.\n\nDon Norman\'s *The Design of Everyday Things* is particularly useful for understanding how people interact with designed products.',
    },

    {
      id: 'b9-71',
      type: 'heading',
      level: 2,
      text: "7. Feature Prioritisation: Don't Build Everything",
    },
    {
      id: 'b9-72',
      type: 'paragraph',
      text:
        'This is where many early-stage founders make expensive mistakes. They believe that more features mean a better product.',
    },
    {
      id: 'b9-73',
      type: 'paragraph',
      text: 'But every feature creates additional work:',
    },
    {
      id: 'b9-74',
      type: 'list',
      style: 'bullet',
      items: [
        'Development.',
        'Testing.',
        'Maintenance.',
        'Documentation.',
        'Customer support.',
        'Security considerations.',
      ],
    },
    {
      id: 'b9-75',
      type: 'paragraph',
      text: 'A feature should exist because it provides meaningful value.',
    },
    {
      id: 'b9-76',
      type: 'heading',
      level: 3,
      text: 'The MoSCoW Method',
    },
    {
      id: 'b9-77',
      type: 'paragraph',
      text: 'A useful prioritisation technique is MoSCoW.',
    },
    {
      id: 'b9-78',
      type: 'table',
      headers: ['Category', 'Meaning', 'Example'],
      rows: [
        [
          'Must have',
          'Essential for the product to work',
          'User login for a private dashboard',
        ],
        [
          'Should have',
          'Important but not essential immediately',
          'Downloadable report',
        ],
        ['Could have', 'Useful improvement', 'Dashboard themes'],
        [
          "Won't have now",
          'Deliberately postponed',
          'Advanced AI prediction',
        ],
      ],
    },
    {
      id: 'b9-79',
      type: 'paragraph',
      text: 'This method helps teams control scope.',
    },
    {
      id: 'b9-80',
      type: 'example',
      title: 'Example: An Online Learning Platform',
      company: 'Online Learning Platform',
      text:
        'Suppose you are developing an entrepreneurship learning platform. Your possible features: Structured learning modules, Reading interface, Progress tracking, User login, Advanced AI mentor, Community discussion, Certificates, Leaderboard, Personalised recommendations, Live classes.\n\nFor the first release, you may prioritise:\n• Must have: User registration, Learning modules, Chapter content, Progress tracking.\n• Should have: Bookmarks, Learning history.\n• Could have: Advanced recommendations, Community features.\n• Won\'t have now: Complex social networking features.\n\nYou are not saying the other features are useless. You are deciding what matters first.',
    },

    {
      id: 'b9-81',
      type: 'heading',
      level: 2,
      text: '8. The Product Development Lifecycle',
    },
    {
      id: 'b9-82',
      type: 'paragraph',
      text: "Now let's understand the complete journey of building a product.",
    },
    {
      id: 'b9-83',
      type: 'flow',
      title: 'Seven Stages of Building a Product',
      steps: [
        {
          label: 'Stage 1 — Research',
          detail:
            'Understand the user, problem, alternatives and market context.',
        },
        {
          label: 'Stage 2 — Define',
          detail:
            'Create a clear product vision, problem statement and requirements.',
        },
        {
          label: 'Stage 3 — Design',
          detail:
            'Create user flows, wireframes, prototypes and interface designs.',
        },
        {
          label: 'Stage 4 — Develop',
          detail:
            'Build the actual product using appropriate technology and engineering practices.',
        },
        {
          label: 'Stage 5 — Test',
          detail:
            'Check functionality, usability, performance, security and reliability.',
        },
        {
          label: 'Stage 6 — Launch',
          detail: 'Make the product available to its intended users.',
        },
        {
          label: 'Stage 7 — Improve',
          detail:
            'Monitor real usage, collect feedback, fix issues and develop improvements.',
        },
      ],
    },
    {
      id: 'b9-84',
      type: 'paragraph',
      text:
        'This is not always a perfectly linear process. Teams frequently move between research, design, development and testing as they discover new information.',
    },
    {
      id: 'b9-85',
      type: 'heading',
      level: 3,
      text: 'Product Requirements Document (PRD)',
    },
    {
      id: 'b9-86',
      type: 'paragraph',
      text:
        'For a serious product, teams often prepare a Product Requirements Document. A PRD explains what needs to be built and why.',
    },
    {
      id: 'b9-87',
      type: 'paragraph',
      text: 'A simple PRD may include:',
    },
    {
      id: 'b9-88',
      type: 'list',
      style: 'numbered',
      items: [
        'Product overview.',
        'Problem statement.',
        'Target users.',
        'Product goals.',
        'Key features.',
        'User stories.',
        'Functional requirements.',
        'Non-functional requirements.',
        'Success metrics.',
        'Constraints and dependencies.',
      ],
    },
    {
      id: 'b9-89',
      type: 'paragraph',
      text:
        'Example user story: "As a shop owner, I want to receive an alert when stock falls below a defined level so that I can reorder products before they run out." A good requirement is clear enough for the team to understand what needs to happen and how success will be evaluated.',
    },

    {
      id: 'b9-90',
      type: 'heading',
      level: 2,
      text: '9. Product Quality: Make It Reliable, Not Just Attractive',
    },
    {
      id: 'b9-91',
      type: 'paragraph',
      text:
        'Imagine two founders launch similar applications. The first application has a beautiful design but frequently crashes. The second has a simpler interface but works reliably. Which product would customers trust over time? A product must perform its essential functions consistently.',
    },
    {
      id: 'b9-92',
      type: 'heading',
      level: 3,
      text: 'Six Dimensions of Product Quality',
    },
    {
      id: 'b9-93',
      type: 'cards',
      items: [
        {
          title: '1. Functionality',
          description: 'Does the product perform the tasks it promises?',
        },
        {
          title: '2. Reliability',
          description: 'Does it work consistently?',
        },
        {
          title: '3. Performance',
          description: 'Does it respond within acceptable time limits?',
        },
        {
          title: '4. Security',
          description:
            'Does it protect users, information and transactions appropriately?',
        },
        {
          title: '5. Usability',
          description: 'Can customers use it without unnecessary difficulty?',
        },
        {
          title: '6. Maintainability',
          description:
            'Can the team fix problems and improve the product without creating excessive complexity?',
        },
      ],
    },
    {
      id: 'b9-94',
      type: 'heading',
      level: 3,
      text: 'Testing Is Not Optional',
    },
    {
      id: 'b9-95',
      type: 'chips',
      label: 'Common testing activities include:',
      items: [
        'Unit testing',
        'Integration testing',
        'System testing',
        'User acceptance testing',
        'Performance testing',
        'Security testing',
        'Regression testing',
      ],
    },
    {
      id: 'b9-96',
      type: 'paragraph',
      text:
        'For a digital product, testing should cover real user journeys, not just individual buttons. For a physical product, testing may include durability, materials, manufacturing quality, packaging and safety requirements.',
    },
    {
      id: 'b9-97',
      type: 'note',
      label: 'QUALITY RULE',
      text:
        '**Founder rule:** Never launch a product simply **because it works on your own device**.',
    },

    {
      id: 'b9-98',
      type: 'heading',
      level: 2,
      text: '10. Product-Market Fit: When the Product Meets a Real Market Need',
    },
    {
      id: 'b9-99',
      type: 'paragraph',
      text:
        'This is one of the most important concepts in startup building. **Product-market fit** describes a situation where a product serves a meaningful market need and customers demonstrate strong demand for it. It is not just about having downloads, followers or positive feedback.',
    },
    {
      id: 'b9-100',
      type: 'paragraph',
      text: 'Look for evidence such as:',
    },
    {
      id: 'b9-101',
      type: 'list',
      style: 'bullet',
      items: [
        'Customers repeatedly use the product.',
        'Customers are willing to pay.',
        'Users recommend it to others.',
        'Retention improves.',
        'Customers would be disappointed if the product disappeared.',
        'The product solves a problem better than available alternatives.',
      ],
    },
    {
      id: 'b9-102',
      type: 'heading',
      level: 3,
      text: 'The Sean Ellis Test',
    },
    {
      id: 'b9-103',
      type: 'paragraph',
      text:
        'A commonly used product-market-fit survey asks: "How would you feel if you could no longer use this product?"',
    },
    {
      id: 'b9-104',
      type: 'paragraph',
      text: 'Possible responses include:',
    },
    {
      id: 'b9-105',
      type: 'list',
      style: 'bullet',
      items: [
        'Very disappointed.',
        'Somewhat disappointed.',
        'Not disappointed.',
        'I no longer use the product.',
      ],
    },
    {
      id: 'b9-106',
      type: 'paragraph',
      text:
        'A response of around 40% "very disappointed" is often discussed as a useful signal in Sean Ellis\'s product-market-fit research. But it is not a universal guarantee or a substitute for analysing actual behaviour.',
    },
    {
      id: 'b9-107',
      type: 'heading',
      level: 3,
      text: 'Product-Market Fit Is Not a One-Time Achievement',
    },
    {
      id: 'b9-108',
      type: 'paragraph',
      text:
        'Customer needs change. Competitors improve. Technology evolves. A product that works today may become irrelevant tomorrow if the company stops learning. Therefore, product-market fit requires continuous attention.',
    },

    {
      id: 'b9-109',
      type: 'heading',
      level: 2,
      text: '11. Product Metrics: Know Whether Your Product Is Working',
    },
    {
      id: 'b9-110',
      type: 'paragraph',
      text:
        "A founder must understand the difference between activity and meaningful product performance. Let's explore important metrics.",
    },
    {
      id: 'b9-111',
      type: 'cards',
      items: [
        {
          title: '1. Activation Rate',
          description:
            'The percentage of new users who complete a meaningful first action. Example: 100 users register. 60 complete the main setup and use the core feature. Activation rate = 60%.',
        },
        {
          title: '2. Retention Rate',
          description:
            'The percentage of users who continue using the product after a defined period. A product with many new registrations but very low retention may have a deeper problem.',
        },
        {
          title: '3. Churn Rate',
          description:
            'The percentage of customers who stop using or paying for the product during a defined period.',
        },
        {
          title: '4. Conversion Rate',
          description:
            'The percentage of users who complete a desired action. Example: 1,000 people visit a product page. 50 purchase the product. Conversion rate = 5%.',
        },
        {
          title: '5. Daily Active Users and Monthly Active Users',
          description:
            'DAU: Daily Active Users. MAU: Monthly Active Users. These help understand engagement, although the right definition of an active user depends on the product.',
        },
        {
          title: '6. Feature Adoption',
          description:
            'How many relevant users actually use a particular feature? A feature that nobody uses may need improvement or removal.',
        },
        {
          title: '7. Time to Value',
          description:
            "How quickly does a new customer experience the product's main benefit? For many products, reducing unnecessary setup and confusion can improve the first experience.",
        },
      ],
    },
    {
      id: 'b9-112',
      type: 'note',
      label: 'METRIC RULE',
      text:
        "**Important:** Do not chase every metric. Choose the metrics that **connect directly to the product's purpose**.",
    },

    {
      id: 'b9-113',
      type: 'heading',
      level: 2,
      text: '12. Product Development Case Studies: Small Beginnings, Big Ambitions',
    },
    {
      id: 'b9-114',
      type: 'paragraph',
      text:
        "Now let's study real companies. I want you to pay attention to how these founders identified problems, developed products, changed direction and improved their offerings.",
    },
    {
      id: 'b9-115',
      type: 'example',
      title: 'Case Study 1 — Meesho: From a Small Experiment to a Major Indian E-commerce Company',
      company: 'Meesho',
      text:
        'Meesho is one of the most interesting Indian product-development stories. Vidit Aatrey and Sanjeev Barnwal started working on a problem: how could small Indian businesses sell online? Their early product was called Fashnear. The initial concept was similar to a hyperlocal fashion marketplace. Customers could discover nearby stores, order products and try them before purchasing.\n\nThe founders built an Android application and launched it in Bengaluru. But the early results revealed something important: their customers wanted more variety, not simply faster delivery. The original product was not solving the problem as effectively as expected.\n\nInstead of becoming emotionally attached to Fashnear, the founders kept experimenting. They observed how small sellers were already using WhatsApp and social networks to sell products. That observation helped shape the social-commerce direction of Meesho. The product evolved as the founders learned more about their users. Over time, the company expanded its tools, seller ecosystem, logistics capabilities and consumer-facing marketplace. Meesho reached unicorn status in 2021. It later became a publicly listed company in December 2025.\n\nWhat should you learn?\n• 1. Your first product may not be the final product.\n• 2. Customer behaviour can reveal opportunities you did not initially recognise.\n• 3. Product development is a continuous process.\n• 4. A small, overlooked customer segment can represent a significant opportunity.\n• 5. Solving difficult operational problems can become part of your competitive advantage.\n\nMeesho is a powerful example of how a product can evolve through repeated customer learning.',
    },
    {
      id: 'b9-116',
      type: 'example',
      title: "Case Study 2 — Razorpay: Solving a Developer's Payment Problem",
      company: 'Razorpay',
      text:
        'Razorpay was founded by Harshil Mathur and Shashank Kumar. The founders explored the fintech space but initially experimented with a crowdfunding-related idea. During their work, they encountered the complexity of integrating international payment systems. They observed that payment gateway integration could involve lengthy documentation and complicated processes. This inspired a simpler question: Why can\'t businesses integrate online payments more easily?\n\nThat insight helped shape Razorpay. Instead of treating payment processing as just a financial service, the founders focused on the developer and business experience around integration. The product aimed to simplify an important technical process for businesses.\n\nWhat should you learn?\n• Sometimes a product opportunity is hidden inside a frustrating workflow.\n• Technical users are customers too.\n• Reducing complexity can be a powerful product advantage.\n• A product can become valuable by making an existing system easier to use.\n\nThink about this: A payment system may be technically powerful, but if developers cannot integrate it easily, the overall experience suffers. Product quality includes the experience of implementation.',
    },
    {
      id: 'b9-117',
      type: 'example',
      title: 'Case Study 3 — Zerodha: Building a Product Around Simplicity',
      company: 'Zerodha',
      text:
        'Zerodha was founded by Nithin Kamath and Nikhil Kamath. The company entered the Indian brokerage industry with a different approach to pricing and customer experience. Its discount-brokerage model challenged the traditional perception that investing and trading services needed to be expensive or complicated. Over time, Zerodha developed its own technology products and tools, including Kite, Console and educational resources such as Varsity.\n\nIts product strategy demonstrates the importance of simplicity, technology and understanding the needs of customers who actively use financial platforms. Zerodha became a unicorn without relying on conventional external venture-capital funding.\n\nWhat should you learn?\n• Simplicity can be a competitive advantage.\n• A company can build products around a specific customer philosophy.\n• Product trust and reliability matter enormously in financial services.\n• A business does not necessarily need to follow the traditional venture-funded startup path.',
    },
    {
      id: 'b9-118',
      type: 'example',
      title: 'Case Study 4 — Dunzo: Start with the User, Not the App',
      company: 'Dunzo',
      text:
        'Dunzo is an interesting example of testing a service through a very simple interface. Its early service operated through WhatsApp. Users could send requests for things they needed, and the team would coordinate the task. The product did not begin as an elaborate application with every feature. The service first helped the founders understand how people used a convenience-based delivery service. As the company developed, it expanded its digital product and operating systems.\n\nWhat should you learn?\n• A product does not always need a sophisticated application at the beginning.\n• Manual operations can help reveal what software should eventually automate.\n• The real product may be the service experience, not just the screen.\n• Operational complexity must be understood before expansion.\n\nDunzo also reminds us that early traction does not guarantee long-term success. A company must build sustainable operations and economics.',
    },
    {
      id: 'b9-119',
      type: 'example',
      title: 'Case Study 5 — Canva: Making Design Accessible',
      company: 'Canva',
      text:
        'Canva\'s founders, Melanie Perkins, Cliff Obrecht and Cameron Adams, worked towards making graphic design easier for people who were not professional designers. Traditional design software could be difficult for beginners. Canva developed an accessible design experience built around templates, visual editing and an easy-to-use interface. Its product value was not simply offering design tools — it was making design easier for a much broader audience.\n\nWhat should you learn?\n• Reducing the learning barrier can expand a product\'s audience.\n• A good interface can become a major part of product value.\n• A product should be designed around the user\'s capabilities, not only the developer\'s technical skills.',
    },
    {
      id: 'b9-120',
      type: 'example',
      title: 'Case Study 6 — boAt: Understanding the Indian Consumer',
      company: 'boAt',
      text:
        'boAt entered the Indian consumer electronics market with audio and wearable products. The brand focused on understanding young consumers, product styling, affordability and accessible distribution. It built a product identity around lifestyle and consumer preferences rather than treating audio products as purely technical equipment.\n\nWhat should you learn?\n• Product design includes appearance, positioning and customer expectations.\n• Understanding the target audience influences product decisions.\n• Distribution and availability are part of the overall product experience.',
    },
    {
      id: 'b9-121',
      type: 'example',
      title: 'Case Study 7 — A Small, Unusual Example: A Local Tea Business',
      company: 'Local Tea Business',
      text:
        'Let\'s leave technology for a moment. Imagine a small tea seller near a college. Initially, the business sells ordinary tea.\n\nThe owner observes that students often want:\n• Affordable pricing.\n• Quick service between classes.\n• Consistent taste.\n• Clean serving arrangements.\n• A place to sit briefly.\n\nThe owner introduces: Two standard tea sizes, a quick-order counter, a small student combo, a loyalty card and consistent preparation.\n\nThis is product development too. The product is not merely tea — it is the complete experience of buying and enjoying tea conveniently. A small local business can apply the same product-thinking principles as a global technology company.',
    },
    {
      id: 'b9-122',
      type: 'heading',
      level: 3,
      text: 'What Connects These Stories?',
    },
    {
      id: 'b9-123',
      type: 'table',
      headers: ['Company', 'Product lesson'],
      rows: [
        ['Meesho', 'Evolve through customer behaviour'],
        ['Razorpay', 'Remove complexity from important workflows'],
        ['Zerodha', 'Simplicity and product trust'],
        ['Dunzo', 'Test the service before overbuilding technology'],
        ['Canva', 'Make difficult tasks accessible'],
        ['boAt', 'Understand consumer preferences'],
        ['Local tea business', 'Improve the complete customer experience'],
      ],
    },
    {
      id: 'b9-124',
      type: 'paragraph',
      text:
        'A product can begin in many different ways. The common principle is to understand the customer and improve the solution.',
    },

    {
      id: 'b9-125',
      type: 'heading',
      level: 2,
      text: '13. From Startup to Unicorn: Understand the Journey',
    },
    {
      id: 'b9-126',
      type: 'paragraph',
      text:
        "Let's discuss a term that every aspiring entrepreneur should understand. **What is a unicorn?** A unicorn is a privately held startup valued at $1 billion or more. At an illustrative exchange rate of ₹83 per US dollar, $1 billion is approximately ₹8,300 crore. This is a company valuation, not its revenue, profit, cash balance or the amount of money invested by its founders.",
    },
    {
      id: 'b9-127',
      type: 'paragraph',
      text: 'A startup does not become a unicorn simply because it has a good product. It generally needs a combination of:',
    },
    {
      id: 'b9-128',
      type: 'list',
      style: 'bullet',
      items: [
        'A large market opportunity.',
        'A product customers want.',
        'Strong distribution.',
        'A capable team.',
        'Sustainable or credible growth economics.',
        'The ability to scale.',
        'Investor confidence in its future value.',
      ],
    },
    {
      id: 'b9-129',
      type: 'heading',
      level: 3,
      text: 'Understand the Difference',
    },
    {
      id: 'b9-130',
      type: 'table',
      headers: ['Term', 'Meaning'],
      rows: [
        [
          'Startup',
          'A young company developing a business under uncertainty',
        ],
        ['MVP', 'A minimum useful product for testing assumptions'],
        [
          'Product-market fit',
          'Strong evidence that a product satisfies market demand',
        ],
        ['Scale-up', 'A company growing its operations and reach'],
        [
          'Unicorn',
          'A privately held startup valued at $1 billion or more',
        ],
      ],
    },
    {
      id: 'b9-131',
      type: 'heading',
      level: 3,
      text: 'A Simple Illustrative Growth Journey',
    },
    {
      id: 'b9-132',
      type: 'paragraph',
      text:
        'Imagine a founder starts a software company. These figures are hypothetical and are not a forecast or a standard startup growth path.',
    },
    {
      id: 'b9-133',
      type: 'table',
      headers: ['Stage', 'Example milestone'],
      rows: [
        ['Idea', 'Identifies a problem'],
        ['Prototype', 'Demonstrates the solution'],
        ['First 10 customers', 'Validates early demand'],
        ['100 customers', 'Improves the product'],
        ['1,000 customers', 'Develops repeatable delivery'],
        ['10,000 customers', 'Strengthens systems and operations'],
        ['Large-scale company', 'Expands into more markets'],
        [
          'Unicorn valuation',
          'Reaches a private valuation of at least $1 billion',
        ],
      ],
    },
    {
      id: 'b9-134',
      type: 'paragraph',
      text:
        'The important lesson is that the founder must solve a different set of problems at each stage. At 10 customers, you may be personally supporting everyone. At 10,000 customers, you need systems, processes, infrastructure, customer support and strong product management.',
    },
    {
      id: 'b9-135',
      type: 'note',
      label: 'GROWTH REALITY',
      text:
        "**Don't build for the unicorn stage** before you have **solved the first customer's problem**.",
    },

    {
      id: 'b9-136',
      type: 'heading',
      level: 2,
      text: '14. Product Roadmap: Know What to Build Next',
    },
    {
      id: 'b9-137',
      type: 'paragraph',
      text:
        'A product roadmap is a high-level plan showing the direction in which a product is expected to develop. It helps the team understand priorities and the sequence of improvements. Imagine you are building a pharmacy inventory application.',
    },
    {
      id: 'b9-138',
      type: 'cards',
      items: [
        {
          title: 'Version 1 — Essential Product',
          description:
            'User login • Product management • Stock quantity • Basic inventory records',
        },
        {
          title: 'Version 2 — Better Workflow',
          description:
            'Low-stock alerts • Expiry tracking • Sales records • Basic reports',
        },
        {
          title: 'Version 3 — Advanced Capabilities',
          description:
            'Multiple branches • Role-based permissions • Supplier management • Advanced analytics',
        },
        {
          title: 'Version 4 — Intelligent Capabilities',
          description:
            'Demand forecasting • Automated suggestions • Advanced business insights',
        },
      ],
    },
    {
      id: 'b9-139',
      type: 'paragraph',
      text:
        'The roadmap should change when new evidence emerges. A roadmap is not a promise that every feature will definitely be built. It is a tool for aligning product direction with customer needs and business priorities.',
    },
    {
      id: 'b9-140',
      type: 'paragraph',
      text: 'Three Questions Before Adding a Feature',
    },
    {
      id: 'b9-141',
      type: 'list',
      style: 'numbered',
      items: [
        'Which customer problem does it solve?',
        'How important is that problem?',
        'How will we know whether the feature has succeeded?',
      ],
    },
    {
      id: 'b9-142',
      type: 'paragraph',
      text:
        'If you cannot answer these questions, the feature may not deserve priority yet.',
    },

    {
      id: 'b9-143',
      type: 'heading',
      level: 2,
      text: '15. Product Growth: Make People Want to Return',
    },
    {
      id: 'b9-144',
      type: 'paragraph',
      text:
        "Building a product is only one part of the journey. You also need to create an experience that encourages customers to continue using it. Let's understand four growth mechanisms.",
    },
    {
      id: 'b9-145',
      type: 'cards',
      items: [
        {
          title: 'A. Word of Mouth',
          description:
            'Customers recommend a product because they find it useful. This can be powerful because recommendations come from people customers already trust.',
        },
        {
          title: 'B. Product-Led Growth',
          description:
            'The product itself helps users discover its value and encourages adoption. For example, a user tries a free software product, finds it useful and invites colleagues.',
        },
        {
          title: 'C. Network Effects',
          description:
            'A product becomes more valuable as more relevant participants join. For example, a marketplace can become more useful when it has more buyers and sellers.',
        },
        {
          title: 'D. Habit and Repeat Usage',
          description:
            "Some products become part of a customer's regular routine. A learning platform may encourage consistent learning through progress tracking and reminders. A financial application may become part of a user's regular money-management process.",
        },
      ],
    },
    {
      id: 'b9-146',
      type: 'paragraph',
      text:
        'However, do not confuse repeated notifications or addictive design with genuine product value. The goal should be to create useful habits, not manipulate users into spending unnecessary time.',
    },

    {
      id: 'b9-147',
      type: 'heading',
      level: 2,
      text: '16. The EPEEX Original Framework — P.R.O.D.U.C.T.',
    },
    {
      id: 'b9-148',
      type: 'paragraph',
      text:
        'This is an original EPEEX learning framework designed to help founders evaluate the complete product-development journey.',
    },
    {
      id: 'b9-149',
      type: 'cards',
      items: [
        {
          title: 'P — Problem',
          description:
            'Identify a meaningful problem experienced by a clearly defined user.',
        },
        {
          title: 'R — Research',
          description:
            'Understand customer behaviour, existing solutions and unmet needs.',
        },
        {
          title: 'O — Outcome',
          description: 'Define what improvement the product should deliver.',
        },
        {
          title: 'D — Design',
          description: 'Create a simple, usable and accessible experience.',
        },
        {
          title: 'U — Understand Quality',
          description:
            'Check functionality, reliability, performance, security and usability.',
        },
        {
          title: 'C — Create and Improve',
          description:
            'Develop, test, launch and continuously refine the product.',
        },
        {
          title: 'T — Track Performance',
          description:
            'Measure adoption, retention, satisfaction and meaningful customer outcomes.',
        },
      ],
    },
    {
      id: 'b9-150',
      type: 'paragraph',
      text:
        'Use this framework when you are evaluating an existing product or preparing to build a new one.',
    },

    {
      id: 'b9-151',
      type: 'heading',
      level: 2,
      text: '17. Founder Challenge — Build Your First Product Blueprint',
    },
    {
      id: 'b9-152',
      type: 'callout',
      variant: 'application',
      title: 'Founder Challenge — Build Your First Product Blueprint',
      text:
        'Now it\'s time to apply what you\'ve learned. I want you to select one product idea and develop a proper product blueprint. You do not need to build the complete product. You need to demonstrate that you understand what should be built and why.\n\n• Part A — Product Identity: Write 1. Product name, 2. Product category, 3. Target users, 4. Main problem, 5. Core value proposition.\n• Part B — Product Structure: Identify the core features, supporting features, the most important user action, the technology or resources required, and what you will deliberately exclude from the first version.\n• Part C — Product Experience: Draw or describe the customer journey — 1. How does the user discover the product? 2. How does the user register or begin? 3. What is the first important action? 4. How does the product deliver value? 5. What makes the user return?\n• Part D — Product Quality: Explain how you will test functionality, usability, performance, security and reliability.\n• Part E — Product Metrics: Choose five metrics that will help you evaluate the product (e.g., activation rate, retention rate, conversion rate, customer complaints, feature adoption) and explain why each metric matters.\n• Part F — Your First Release: Prepare a simple product roadmap — Version 1 (What is essential?), Version 2 (What should improve?), Version 3 (What advanced capability may be added later?).\n• Final Founder Question: Imagine your product has 10,000 users, but only 500 users return regularly. What would you investigate before spending money to acquire another 10,000 users? Explain your reasoning. This question tests whether you understand product quality, customer value and retention—not just growth.',
    },

    {
      id: 'b9-153',
      type: 'heading',
      level: 2,
      text: "18. Founder's Final Thought",
    },
    {
      id: 'b9-154',
      type: 'paragraph',
      text: 'Founder, look at the companies we discussed.',
    },
    {
      id: 'b9-155',
      type: 'paragraph',
      text:
        'Meesho did not begin as the exact company it eventually became. Razorpay emerged from a frustrating payment experience. Zerodha challenged an established customer experience. Canva made design accessible to people who were not professional designers.',
    },
    {
      id: 'b9-156',
      type: 'paragraph',
      text:
        'These companies did not become meaningful simply because someone had an idea. They developed products, learned from users, made difficult decisions and kept improving.',
    },
    {
      id: 'b9-157',
      type: 'note',
      label: 'PRODUCT TRUTH',
      text:
        'I want you to take one principle from this module: **Don\'t ask, "How can I build the next unicorn?" Ask, "What is one product I can build that solves one real problem exceptionally well?"**',
    },
    {
      id: 'b9-158',
      type: 'paragraph',
      text:
        'A great product can begin with one customer, one prototype and one meaningful improvement. Your job is to make that first product worth using. I\'ll see you in the next module, Founder!',
    },
  ],
  summary: [
    'Product development begins with understanding a real customer problem.',
    'Product thinking focuses on customer outcomes, not simply selling features.',
    'Product discovery helps determine what should be built.',
    'Product architecture gives the product a clear technical and functional structure.',
    'UI and UX influence how people understand and use a product.',
    'Feature prioritisation prevents unnecessary complexity.',
    'Product development includes research, design, development, testing, launch and improvement.',
    'Quality, reliability, usability and security are essential product responsibilities.',
    'Product-market fit requires evidence of meaningful customer demand.',
    'Metrics help founders understand adoption, retention and product performance.',
    'Successful companies often improve or change their products as they learn.',
    'A unicorn valuation is not a substitute for building a genuinely valuable and sustainable product.',
  ],
  references: [],
};
