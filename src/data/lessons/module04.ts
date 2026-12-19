import type { Lesson } from '@/types';

export const MODULE_04_CONTENT: Partial<Lesson> = {
  title: 'Creative Innovation',
  description:
    'Creativity vs. innovation, the four dimensions of innovation, questioning assumptions, first-principles thinking, divergent/convergent thinking, SCAMPER, case studies, and the C.R.E.A.T.E. framework.',
  readingTime: 22,
  contentBlocks: [
    {
      id: 'm4-obj',
      type: 'objectives',
      items: [
        'Explain the difference between creativity, innovation, execution and adoption.',
        'Apply the four dimensions of innovation: Product, Process, Business Model and Service & Experience.',
        'Question existing assumptions and use First-Principles Thinking to rebuild solutions from facts.',
        'Separate Divergent Thinking (exploring options) from Convergent Thinking (selecting solutions).',
        'Use SCAMPER and the 6-step creative process to improve existing businesses even under tight constraints.',
        'Apply the EPEEX C.R.E.A.T.E. Framework to design and prototype better solutions.',
      ],
    },
    // 01. Welcome Back, Founder!
    {
      id: 'm4-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Welcome Back, Founder!',
    },
    {
      id: 'm4-s1-p1',
      type: 'paragraph',
      text: "I hope you have completed all the tasks from our previous module. More importantly, I hope you did not simply finish them for the sake of completion. I want you to develop a habit of observing businesses, questioning existing solutions and thinking independently. Hello Founder! I'm Satyajit Das, and welcome back to EPEEX.",
    },
    {
      id: 'm4-s1-q',
      type: 'note',
      variant: 'blue',
      label: 'KEY QUESTION',
      text: 'Have you ever looked at a successful company and wondered, "Why didn\'t I think of that?" Why did nobody think of putting a camera, music player, internet browser and communication device into one smartphone before it became mainstream? Why did Dell explore a direct-to-customer computer sales model when traditional retail channels were common? Why did someone imagine that people could communicate with an AI system through natural conversation?',
    },
    {
      id: 'm4-s1-p5',
      type: 'paragraph',
      text: 'These are not simply stories of intelligence. They are stories of creative thinking, experimentation, engineering, timing and execution. In our previous module, we learned how to recognise business opportunities. But identifying an opportunity is only the beginning. **The next question is: Can you think of a better way to solve it?** That is where creative innovation begins. In this module, I want you to move beyond copying existing businesses. I want you to develop the ability to question assumptions, combine unrelated ideas, explore different possibilities and create solutions that deliver meaningful value.',
    },

    // 02. Creativity and Innovation: Understand the Difference
    {
      id: 'm4-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Creativity and Innovation: Understand the Difference',
    },
    {
      id: 'm4-s2-p1',
      type: 'paragraph',
      text: 'People often use creativity and innovation as if they mean the same thing. They are connected, but they are not identical.',
    },
    {
      id: 'm4-s2-compare',
      type: 'compare',
      leftTitle: 'Creativity',
      leftTone: 'blue',
      leftItems: [
        'The ability to generate original and useful ideas.',
        'Example: Noticing customers wait for food and thinking of a system to place orders before reaching the restaurant.',
        'Generates possibilities.',
      ],
      rightTitle: 'Innovation',
      rightTone: 'green',
      rightItems: [
        'The process of turning ideas into practical solutions that create value.',
        'Example: Developing the ordering system, testing it, improving the process and introducing it so customers save time.',
        'Converts selected possibilities into value.',
      ],
    },
    {
      id: 'm4-s2-flow',
      type: 'flow',
      title: 'Remember this distinction',
      steps: [
        { label: 'Creativity', detail: 'Generates possibilities' },
        { label: 'Innovation', detail: 'Converts possibilities into value' },
        { label: 'Execution', detail: 'Makes innovation real' },
        { label: 'Adoption', detail: 'Determines whether people actually use it' },
      ],
    },
    {
      id: 'm4-s2-p8',
      type: 'paragraph',
      text: 'An idea can be creative but commercially useless. An innovation must work in the real world.',
    },

    // 03. The Myth: You Must Be Born Creative
    {
      id: 'm4-s3-h',
      type: 'heading',
      level: 2,
      text: '03. The Myth: You Must Be Born Creative',
    },
    {
      id: 'm4-s3-p1',
      type: 'paragraph',
      text: 'Let me challenge a common belief. Many people say, "I\'m not creative. I cannot generate new ideas." I disagree. Creativity is not limited to artists, designers, inventors or technology founders. It is a thinking ability that can be developed through curiosity, observation, experimentation and practice. Think about a local shop owner: noticing customers ask for unavailable products, the owner accepts orders via WhatsApp and delivers to nearby customers — no complicated technology, yet clear creative thinking. A student organising notes, a pharmacist improving inventory, a manufacturer reducing waste and a software developer simplifying a process are all using creativity.',
    },
    {
      id: 'm4-s3-note',
      type: 'note',
      variant: 'blue',
      label: 'KEY INSIGHT',
      text: '**Creativity begins when you stop accepting every existing method as the only possible method.** You do not need to invent something that has never existed. Sometimes, improving an existing solution can create enormous value.',
    },

    // 04. The Four Dimensions of Innovation
    {
      id: 'm4-s4-h',
      type: 'heading',
      level: 2,
      text: '04. The Four Dimensions of Innovation',
    },
    {
      id: 'm4-s4-p1',
      type: 'paragraph',
      text: 'Innovation does not always mean launching a completely new product. Businesses innovate in different ways.',
    },
    {
      id: 'm4-s4-cards',
      type: 'cards',
      items: [
        {
          title: '1. Product Innovation',
          description:
            'Creating a new product or significantly improving an existing one (smartphone imaging, nutritional food profiles, effective software). Company perspective — vivo: developed its own V1 imaging chip, showing product innovation can invest in underlying technology to improve customer experience.',
        },
        {
          title: '2. Process Innovation',
          description:
            'Finding a better way to produce, deliver or operate (redesigning workflow, reducing waste, improving speed, quality, delivery time, resource utilisation and operational cost).',
        },
        {
          title: '3. Business Model Innovation',
          description:
            'Changing how a business creates, delivers or captures value. Company perspective — Dell: direct business model selling customised build-to-order systems directly to customers, challenging conventional retail distribution.',
        },
        {
          title: '4. Service and Experience Innovation',
          description:
            'Improving the complete experience while using a product or service (e.g., online hospital appointments, digital reports, reminders and organised communication) through convenience, accessibility, personalisation, reliability and support.',
        },
      ],
    },
    {
      id: 'm4-s4-note',
      type: 'note',
      variant: 'amber',
      label: 'FOUNDER LESSON',
      text: 'Before asking, "What new product can I create?", also ask, **"What can I improve about the way this product is delivered, purchased, used or supported?"**',
    },

    // 05. Learn to Think Differently: Question Existing Assumptions
    {
      id: 'm4-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Learn to Think Differently: Question Existing Assumptions',
    },
    {
      id: 'm4-s5-p1',
      type: 'paragraph',
      text: 'One of the most important creative abilities is learning to question assumptions. An assumption is something you accept as true without properly examining it — for example: a restaurant must have a physical menu, a customer must visit a shop to order, a business must hire more people to increase output, learning must happen only in traditional classrooms, or a company must sell through distributors. Are these always true? No. A restaurant can use a digital menu, orders can happen via an app, repetitive work can be automated, learning can happen digitally, and companies can explore direct sales. Traditional methods are not wrong, but they are not the only possible methods.',
    },
    {
      id: 'm4-s5-sub1-h',
      type: 'heading',
      level: 3,
      text: 'The "Why Must It Be This Way?" Exercise',
    },
    {
      id: 'm4-s5-list',
      type: 'list',
      style: 'numbered',
      items: [
        'Why is it currently done this way?',
        'What happens if we remove one step?',
        'Can technology make it simpler?',
        'Can two separate activities be combined?',
        'Can the same result be achieved with fewer resources?',
        'What would happen if we redesigned the entire experience?',
      ],
    },
    {
      id: 'm4-s5-p8',
      type: 'paragraph',
      text: 'This habit helps you move from ordinary thinking towards creative problem-solving.',
    },

    // 06. First-Principles Thinking: Build Your Thinking from the Basics
    {
      id: 'm4-s6-h',
      type: 'heading',
      level: 2,
      text: '06. First-Principles Thinking: Build Your Thinking from the Basics',
    },
    {
      id: 'm4-s6-p1',
      type: 'paragraph',
      text: 'First-principles thinking means breaking a complicated problem into its fundamental facts instead of simply copying what others are doing.',
    },
    {
      id: 'm4-s6-compare',
      type: 'compare',
      leftTitle: 'Traditional Thinker',
      leftTone: 'rose',
      leftItems: [
        '"Delivery companies need a large fleet, warehouses, employees and expensive technology."',
      ],
      rightTitle: 'First-Principles Thinker',
      rightTone: 'green',
      rightItems: [
        'Asks: What does the customer actually need? What is the essential job of a delivery service? Which resources are absolutely necessary? Which activities can partners handle? Can we start in one locality and test before investing heavily?',
      ],
    },
    {
      id: 'm4-s6-p5',
      type: 'paragraph',
      text: 'You have not removed the real requirements of the business. You have separated essential requirements from assumptions about how the business must operate.',
    },
    {
      id: 'm4-s6-flow',
      type: 'flow',
      title: 'How to Apply First-Principles Thinking',
      steps: [
        { label: 'Step 1: Define', detail: 'What exactly are you trying to solve?' },
        { label: 'Step 2: Assumptions', detail: 'What are you accepting without evidence?' },
        { label: 'Step 3: Facts vs Beliefs', detail: 'What do you actually know?' },
        { label: 'Step 4: Break Down', detail: 'Identify essential components.' },
        { label: 'Step 5: Reconstruct', detail: 'Explore different ways to achieve the result.' },
      ],
    },
    {
      id: 'm4-s6-p7',
      type: 'paragraph',
      text: 'Remember, first-principles thinking is not about rejecting every existing method. It is about understanding why a method exists before deciding whether to follow it.',
    },

    // 07. Divergent and Convergent Thinking
    {
      id: 'm4-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Divergent and Convergent Thinking',
    },
    {
      id: 'm4-s7-p1',
      type: 'paragraph',
      text: 'Creative problem-solving requires two different modes of thinking.',
    },
    {
      id: 'm4-s7-compare',
      type: 'compare',
      leftTitle: 'Divergent Thinking: Generate Possibilities',
      leftTone: 'blue',
      leftItems: [
        'Exploring multiple possible solutions without immediately judging them.',
        'Example (organising study materials): digital notes organiser, subject-wise storage, shared notes platform, daily study planner, AI revision assistant, handwritten-to-searchable text, physical + digital tracker.',
        'Expands your options — do not reject an idea just because it seems difficult.',
      ],
      rightTitle: 'Convergent Thinking: Select the Best Possibilities',
      rightTone: 'green',
      rightItems: [
        'Evaluate ideas by asking: Does it solve a real problem? Can we build it? Will people use it? What resources will it require? Is there a simpler solution? Can we test on a small scale?',
        'Helps you make decisions.',
      ],
    },
    {
      id: 'm4-s7-note',
      type: 'note',
      variant: 'amber',
      label: 'A COMMON MISTAKE',
      text: '**People judge ideas too early.** They generate two or three possibilities and immediately select the first one. Give your thinking enough room to explore before you decide.',
    },

    // 08. SCAMPER: A Practical Tool for Generating Ideas
    {
      id: 'm4-s8-h',
      type: 'heading',
      level: 2,
      text: '08. SCAMPER: A Practical Tool for Generating Ideas',
    },
    {
      id: 'm4-s8-p1',
      type: 'paragraph',
      text: 'SCAMPER is a structured creative-thinking technique that helps you improve an existing product, service or process through seven different questions (applied below to a traditional local grocery shop):',
    },
    {
      id: 'm4-s8-cards',
      type: 'cards',
      items: [
        {
          title: 'S — Substitute',
          description:
            'Can you replace one element with another? Example: Replace paper-based order recording with a simple digital order system.',
        },
        {
          title: 'C — Combine',
          description:
            'Can you combine two or more things? Example: Combine grocery ordering with scheduled home delivery.',
        },
        {
          title: 'A — Adapt',
          description:
            'Can you borrow an approach from another industry? Example: Adapt the appointment-booking model used by clinics so customers can reserve delivery slots.',
        },
        {
          title: 'M — Modify',
          description:
            'Can you change the size, design, features or experience? Example: Create customised monthly grocery packages for different household sizes.',
        },
        {
          title: 'P — Put to Another Use',
          description:
            "Can an existing resource be used differently? Example: Use an existing shop's customer communication channel to share product availability and receive advance orders.",
        },
        {
          title: 'E — Eliminate',
          description:
            'Can you remove an unnecessary step? Example: Remove repeated manual order entry by using a standard digital order format.',
        },
        {
          title: 'R — Reverse or Rearrange',
          description:
            'Can you change the sequence or structure of the process? Example: Instead of customers placing orders whenever they visit, allow them to schedule their weekly grocery requirements in advance.',
        },
      ],
    },
    {
      id: 'm4-s8-p3',
      type: 'paragraph',
      text: 'Notice something? We did not invent an entirely new industry. We explored multiple ways to improve an existing business. That is the practical power of structured creativity.',
    },

    // 09. Learn from Companies That Think Differently
    {
      id: 'm4-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Learn from Companies That Think Differently',
    },
    {
      id: 'm4-s9-p1',
      type: 'paragraph',
      text: "Now let's move beyond definitions. I want you to understand how innovation appears in different industries and why no single innovation formula works for every company.",
    },
    {
      id: 'm4-s9-ex1',
      type: 'example',
      company: 'PepsiCo',
      title: 'Case Study 1: PepsiCo — Innovation Beyond the Product',
      text: 'Innovation in a large food and beverage company involves R&D, ingredient science, consumer understanding, product design and operational transformation using technology and data.\n\nWhat should you learn? A product customers enjoy today may not satisfy their expectations tomorrow. A company must keep learning, researching and adapting. Innovation is not a one-time event — it is an ongoing business capability.',
    },
    {
      id: 'm4-s9-ex2',
      type: 'example',
      company: 'OpenAI',
      title: 'Case Study 2: OpenAI — Research, Experimentation and Deployment',
      text: 'AI products involve research, model development, experimentation and deployment — making complex technology understandable and useful to ordinary users.\n\nWhat should you learn? A technological breakthrough and a successful product are not automatically the same thing. Ask: What can it do? Who benefits? How can people use it easily? What limitations must be addressed? How can it be deployed responsibly? Innovation becomes meaningful when technology connects with real human needs.',
    },
    {
      id: 'm4-s9-ex3',
      type: 'example',
      company: 'vivo',
      title: 'Case Study 3: vivo — Innovation Behind the Camera',
      text: "Creating a better imaging experience requires work across hardware, software, image processing and computational technology. vivo's V1 imaging chip involved a 24-month effort and ~300 R&D members and imaging experts.\n\nWhat should you learn? Do not focus only on what the customer can see. Sometimes, the most valuable innovation happens behind the product — in engineering, software, processes or underlying technology.",
    },
    {
      id: 'm4-s9-ex4',
      type: 'example',
      company: 'Dell',
      title: 'Case Study 4: Dell — Rethinking How Products Reach Customers',
      text: "Dell's direct business model challenged traditional retail distribution, building direct customer relationships connected to information systems and production.\n\nWhat should you learn? Sometimes the biggest opportunity is not changing what you sell. It is changing how you sell it, customise it or deliver it.",
    },
    {
      id: 'm4-s9-ex5',
      type: 'example',
      company: 'Samsung',
      title: 'Case Study 5: Samsung — Design with Human Purpose',
      text: "Samsung's design philosophy places importance on understanding people and creating meaningful, understandable, functional experiences — not just attractive looks.\n\nWhat should you learn? Innovation should not be measured only by how advanced a product looks. It should also be measured by how naturally it fits into people's lives.",
    },
    {
      id: 'm4-s9-ex6',
      type: 'example',
      company: 'SAP',
      title: 'Case Study 6: SAP — Innovation Through Connected Systems',
      text: "SAP focuses on connecting applications, data and business processes across finance, operations, supply chains and people so information isn't siloed across departments.\n\nWhat should you learn? Innovation does not always mean creating another independent application. Sometimes the real value comes from connecting existing systems so they work better together. Look at the complete system, not just one feature.",
    },

    // 10. Innovation Requires Constraints, Not Unlimited Resources
    {
      id: 'm4-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Innovation Requires Constraints, Not Unlimited Resources',
    },
    {
      id: 'm4-s10-p1',
      type: 'paragraph',
      text: 'Many beginners believe that innovation requires a large budget, a big team or advanced technology. That is not always true. Constraints are limitations such as limited money, time, people, equipment or technical knowledge. When used intelligently, constraints can encourage focused thinking. Imagine you have ₹5,000 to test a business idea — you cannot afford a large office, full-time team or custom app, but you can:',
    },
    {
      id: 'm4-s10-list',
      type: 'list',
      style: 'bullet',
      items: [
        'Create a basic landing page.',
        'Interview potential customers.',
        'Demonstrate the service manually.',
        'Use existing software tools.',
        'Deliver the first few orders yourself.',
        'Collect feedback before investing further.',
      ],
    },
    {
      id: 'm4-s10-note',
      type: 'note',
      variant: 'amber',
      label: 'REMEMBER',
      text: 'This does not mean every business should remain small or avoid investment. It means you should learn what is necessary before spending heavily. **A founder should not confuse expensive execution with intelligent innovation.**',
    },

    // 11. The Creative Process: From Thinking to Testing
    {
      id: 'm4-s11-h',
      type: 'heading',
      level: 2,
      text: '11. The Creative Process: From Thinking to Testing',
    },
    {
      id: 'm4-s11-p1',
      type: 'paragraph',
      text: 'Creativity becomes more useful when you give it a practical process. Here is a simple process you can use when working on a business challenge:',
    },
    {
      id: 'm4-s11-flow',
      type: 'flow',
      title: '6-Step Creative Process',
      steps: [
        {
          label: 'Step 1: Define',
          detail: 'Specific challenge (e.g., reduce order & confirmation time)',
        },
        {
          label: 'Step 2: Explore',
          detail: 'Brainstorming, first-principles or SCAMPER',
        },
        {
          label: 'Step 3: Combine',
          detail: 'Merge ideas into a stronger solution',
        },
        {
          label: 'Step 4: Evaluate',
          detail: 'Value, feasibility, cost, time, complexity & risks',
        },
        {
          label: 'Step 5: Prototype',
          detail: 'Sketch, diagram, clickable screen or manual demo',
        },
        {
          label: 'Step 6: Test & Improve',
          detail: 'Show to users, spot friction & iterate',
        },
      ],
    },
    {
      id: 'm4-s11-p5',
      type: 'paragraph',
      text: 'A prototype is an early representation of a solution used to explore and communicate how it might work. Testing and revising is an iterative process (a process of repeating and improving through multiple cycles). Stanford d.school describes design thinking through five modes: **Empathize, Define, Ideate, Prototype and Test.** These modes can be revisited as your understanding develops. Remember: you do not have to follow a rigid sequence every time. The purpose is to learn, explore and improve.',
    },

    // 12. Why Creative Ideas Fail
    {
      id: 'm4-s12-h',
      type: 'heading',
      level: 2,
      text: '12. Why Creative Ideas Fail',
    },
    {
      id: 'm4-s12-p1',
      type: 'paragraph',
      text: 'Not every creative idea becomes a successful innovation. Here are some common reasons:',
    },
    {
      id: 'm4-s12-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Creativity without usefulness:** An idea may look exciting but solve no meaningful problem.',
        '**Copying without understanding:** Copying a product from another country without considering local customers, infrastructure, pricing or behaviour.',
        '**Falling in love with your own idea:** Becoming emotionally attached and ignoring evidence that it needs improvement.',
        '**Ignoring execution:** Having a good idea but never developing a practical way to implement it.',
        '**Overcomplicating the solution:** Adding unnecessary features, steps and technology, making the product harder to use.',
        '**Confusing novelty with value:** Something being new does not automatically make it useful.',
      ],
    },
    {
      id: 'm4-s12-p3',
      type: 'paragraph',
      text: 'A founder must remember that the goal is not to impress people with complicated ideas. The goal is to create something that genuinely improves a situation.',
    },

    // 13. Suno, Ek Important Baat!
    {
      id: 'm4-s13-h',
      type: 'heading',
      level: 2,
      text: '13. Suno, Ek Important Baat!',
    },
    {
      id: 'm4-s13-compare',
      type: 'compare',
      leftTitle: 'Person A (Tech-First)',
      leftTone: 'rose',
      leftItems: [
        '"I want to build an application with AI, advanced features, a modern interface and many different tools."',
      ],
      rightTitle: 'Person B (Problem-Solver)',
      rightTone: 'green',
      rightItems: [
        '"I want to understand why small shop owners struggle to manage their daily orders. Then I will explore the simplest way to help them."',
      ],
    },
    {
      id: 'm4-s13-p5',
      type: 'paragraph',
      text: 'Who is thinking more like a problem-solver? Person B. Technology can be a powerful tool, but technology should not become the starting point of every business idea. Start with the value you want to create. Then decide whether technology, a physical product, a service, a process improvement or a combination of these is the right solution.',
    },
    {
      id: 'm4-s13-note',
      type: 'note',
      variant: 'blue',
      label: 'AND ONE MORE THING',
      text: '**Never assume that a complicated solution is automatically a better solution.** Sometimes, the most innovative idea is the one that removes complexity.',
    },

    // 14. The EPEEX C.R.E.A.T.E. Framework
    {
      id: 'm4-s14-h',
      type: 'heading',
      level: 2,
      text: '14. The EPEEX C.R.E.A.T.E. Framework',
    },
    {
      id: 'm4-s14-p1',
      type: 'paragraph',
      text: 'To bring the ideas in this module together, I want to introduce a practical framework for EPEEX learners. This is an EPEEX learning framework, not a claim of an established external academic model.',
    },
    {
      id: 'm4-s14-cards',
      type: 'cards',
      items: [
        {
          title: 'C — Challenge the Assumption',
          description:
            'Question why the current method exists. Identify what people take for granted.',
        },
        {
          title: 'R — Research Different Possibilities',
          description: 'Explore different approaches, industries, technologies and examples.',
        },
        {
          title: 'E — Expand Your Ideas',
          description: 'Generate multiple possibilities before selecting one.',
        },
        {
          title: 'A — Assemble and Adapt',
          description: 'Combine, modify or adapt ideas to create a stronger solution.',
        },
        {
          title: 'T — Test the Concept',
          description:
            'Create a simple representation and examine whether the proposed solution works.',
        },
        {
          title: 'E — Evolve Through Learning',
          highlight: 'Iterate',
          description: 'Use feedback and evidence to improve the idea.',
        },
      ],
    },
    {
      id: 'm4-s14-p3',
      type: 'paragraph',
      text: 'Use this framework whenever you face a business challenge that requires a new approach.',
    },

    // 15. FOUNDER CHALLENGE: Create Something Better
    {
      id: 'm4-s15-h',
      type: 'heading',
      level: 2,
      text: '15. FOUNDER CHALLENGE: Create Something Better',
    },
    {
      id: 'm4-s15-p1',
      type: 'paragraph',
      text: 'This is your practical assignment for Module 4. I do not want you to simply write definitions of creativity and innovation. I want you to use the techniques you have learned. Choose one existing product, service or business process that you believe can be improved (a local grocery shop, restaurant, pharmacy, coaching centre, delivery service, college-related service, digital application, or any business you understand).',
    },
    {
      id: 'm4-s15-task',
      type: 'callout',
      variant: 'application',
      title: '5-Part Innovation Challenge (Parts A–E)',
      text: '• Part A: Understand the Existing Solution — (1) What did you select? (2) How does it currently work? (3) What is inconvenient, slow, expensive or complicated? (4) Who experiences this difficulty?\n• Part B: Generate New Ideas — Use SCAMPER to generate at least 5 improvement ideas (focus on useful possibilities, not forcing every letter).\n• Part C: Think Differently — Apply first-principles thinking: What is the actual purpose? Which steps are essential? Which can be removed? Can the same result be achieved differently?\n• Part D: Design Your Solution — Select your strongest idea and explain what you propose, how it works, resources needed, why it is better, and what could go wrong.\n• Part E: Create a Simple Prototype — Make a basic representation (paper sketch, simple digital design, process diagram or manual demonstration).',
    },
    {
      id: 'm4-s15-sub6-h',
      type: 'heading',
      level: 3,
      text: 'Final Founder Question',
    },
    {
      id: 'm4-s15-sub6-p1',
      type: 'paragraph',
      text: 'Imagine that someone tells you: "This idea already exists. Someone has already built something similar." What would you do? Would you abandon the idea immediately, copy the existing solution or investigate how you could make it more useful, accessible, affordable or convenient for a particular group of customers? Write your answer with a practical explanation.',
    },
    {
      id: 'm4-s15-note',
      type: 'note',
      variant: 'blue',
      label: 'REMEMBER',
      text: 'Your objective is not to invent something just to call yourself an innovator. **Your objective is to learn how to think, improve and create value.**',
    },

    // 16. Founder's Final Thought
    {
      id: 'm4-s16-h',
      type: 'heading',
      level: 2,
      text: "16. Founder's Final Thought",
    },
    {
      id: 'm4-s16-p1',
      type: 'paragraph',
      text: 'In this module, you learned that creativity and innovation are connected but different. Creativity generates ideas, while innovation turns selected ideas into practical value. You explored four dimensions of innovation: product, process, business model and service experience. You also learned how to question assumptions, apply first-principles thinking, generate ideas through divergent thinking and select stronger ideas through convergent thinking. You studied SCAMPER as a practical idea-generation technique and examined how different companies approach innovation in their own industries. Most importantly, you learned that innovation is not always about creating something completely new — it can also mean improving an existing product, redesigning a process, connecting systems or making an experience simpler.',
    },
    {
      id: 'm4-s16-note',
      type: 'note',
      variant: 'blue',
      label: 'CREATIVE HABIT',
      text: "**Founder, creativity is not a special gift reserved for a few people. It is a habit of observing, questioning, imagining and improving.** Build that habit. I'll see you in the next module, Founder!",
    },
  ],
  summary: [
    'Creativity generates original and useful ideas; Innovation turns selected ideas into practical solutions that create real-world value.',
    'Creativity is not an inborn gift — it is a habit developed through curiosity, observation, experimentation and practice.',
    'Innovate across four dimensions: Product, Process, Business Model and Service & Experience.',
    'Question existing assumptions ("Why must it be this way?") and apply First-Principles Thinking to separate essential facts from conventions.',
    'Separate Divergent Thinking (generate possibilities) from Convergent Thinking (select the best options).',
    'Use SCAMPER (Substitute, Combine, Adapt, Modify, Put to another use, Eliminate, Reverse) to improve existing businesses systematically.',
    'Constraints like limited money or time can sharpen focus and help you test ideas before heavy investment.',
    'Remember These Five Principles: (1) Do not accept existing methods without understanding why they exist. (2) Generate multiple possibilities before selecting a solution. (3) New does not automatically mean valuable. (4) Test ideas before making large investments. (5) Keep improving through experimentation and learning.',
  ],
  references: [],
};
