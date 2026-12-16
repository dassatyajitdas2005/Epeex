import type { Lesson } from '@/types';

export const MODULE_03_LESSON_01: Partial<Lesson> = {
  title: 'Recognising Problems & Unmet Needs',
  description:
    'Learn how entrepreneurs uncover real problems, separate symptoms from root causes, spot unmet needs, and document problems clearly.',
  readingTime: 11,
  contentBlocks: [
    {
      id: 'm3-l1-obj',
      type: 'objectives',
      items: [
        'Explain why problems are the starting point of many business opportunities.',
        'Distinguish between a visible problem, its underlying cause and its consequences.',
        'Recognise unmet needs and everyday customer frustrations.',
        'Identify problems through observation, personal experience and existing workarounds.',
        'Understand the difference between a real problem and an assumed problem.',
        'Use a structured framework to document and describe a problem clearly.',
      ],
    },

    // Introduction
    {
      id: 'm3-l1-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm3-l1-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.",
    },
    {
      id: 'm3-l1-intro-p2',
      type: 'paragraph',
      text: 'Every successful business begins with an understanding of something that needs to be improved. Sometimes it is a major problem affecting millions of people. Sometimes it is a small inconvenience that people experience every day. Entrepreneurs learn to notice these situations—observing how people live, work, purchase, communicate and solve everyday problems.',
    },
    {
      id: 'm3-l1-intro-p3',
      type: 'paragraph',
      text: 'In this lesson, we will explore how to recognise meaningful problems, identify unmet needs and develop the habit of observing the world with an entrepreneurial perspective.',
    },

    // 01. Why Do Entrepreneurs Look for Problems?
    {
      id: 'm3-l1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Why Do Entrepreneurs Look for Problems?',
    },
    {
      id: 'm3-l1-s1-p1',
      type: 'paragraph',
      text: 'Most people experience problems and simply try to avoid them. Entrepreneurs look more closely and ask:',
    },
    {
      id: 'm3-l1-s1-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Why does this problem happen?',
        'Who experiences it most often?',
        'How are people currently dealing with it?',
        'What makes the existing solution inconvenient?',
        'Is there a better way to solve it?',
      ],
    },
    {
      id: 'm3-l1-s1-p2',
      type: 'paragraph',
      text: 'A problem creates an opportunity to improve an existing situation. However, not every problem automatically becomes a business opportunity—it first needs to be understood properly.',
    },
    {
      id: 'm3-l1-s1-ex',
      type: 'example',
      company: 'Student Internships',
      title: 'Investigating Before Building',
      text: 'Imagine students regularly struggle to find reliable information about internships. A normal response is checking scattered websites and social groups. An entrepreneurial response investigates why information is scattered, whether students miss deadlines, whether listings are trustworthy, and whether companies struggle to reach suitable students—understanding the problem before building an app.',
    },
    {
      id: 'm3-l1-s1-n1',
      type: 'note',
      label: 'Key Insight',
      variant: 'blue',
      text: 'Do not begin by asking, "What product should I build?" **Begin by asking, "What problem deserves to be solved?"**',
    },

    // 02. Understanding the Three Layers of a Problem
    {
      id: 'm3-l1-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Understanding the Three Layers of a Problem',
    },
    {
      id: 'm3-l1-s2-p1',
      type: 'paragraph',
      text: 'A visible problem is not always the actual problem. Entrepreneurs must look beyond what they initially see across three layers:',
    },
    {
      id: 'm3-l1-s2-cards',
      type: 'cards',
      items: [
        {
          title: '1. Problem Symptom',
          description: 'The visible sign that something is not working properly.',
        },
        {
          title: '2. Root Cause',
          description: 'The underlying reason why the problem exists.',
        },
        {
          title: '3. Consequence',
          description: 'The negative result created by the problem.',
        },
      ],
    },
    {
      id: 'm3-l1-s2-ex',
      type: 'example',
      company: 'Small Retail Pharmacy',
      title: 'Symptom vs Root Cause vs Consequence',
      text: 'Symptom: The pharmacy frequently runs out of certain medicines. Root Cause: Stock records are not updated regularly and demand is not monitored properly. Consequence: Customers cannot find needed medicines and the pharmacy loses sales. Buying more stock only treats the symptom; a simple inventory tracking system solves the root cause.',
    },
    {
      id: 'm3-l1-s2-n1',
      type: 'note',
      label: 'Remember',
      variant: 'amber',
      text: 'Solving a symptom may provide temporary relief. **Understanding the root cause can lead to a more effective solution.**',
    },

    // 03. What Are Unmet Needs?
    {
      id: 'm3-l1-s3-h',
      type: 'heading',
      level: 2,
      text: '03. What Are Unmet Needs?',
    },
    {
      id: 'm3-l1-s3-p1',
      type: 'paragraph',
      text: 'An **unmet need** is something people require or expect but cannot satisfy properly through currently available solutions. It does not always mean no solution exists—sometimes existing solutions are too expensive, difficult to access, complicated to use, too slow or inconvenient, unreliable, or unsuitable for a specific group.',
    },
    {
      id: 'm3-l1-s3-ex',
      type: 'example',
      company: 'Rural Healthcare Access',
      title: 'Identifying the Real Gap',
      text: 'A patient in a remote area may have a nearby healthcare centre but still struggle to access specialist medical advice. The unmet need is not simply the absence of a hospital—it is the difficulty of reaching qualified specialists without travelling long distances.',
    },
    {
      id: 'm3-l1-s3-cards',
      type: 'cards',
      items: [
        {
          title: 'Functional Needs',
          description:
            'People need something to work better or help complete a task—e.g., a shopkeeper needing an easier way to track daily sales and inventory.',
        },
        {
          title: 'Convenience Needs',
          description:
            'People want to save time, effort or unnecessary steps—e.g., comparing available services without visiting several locations.',
        },
        {
          title: 'Accessibility Needs',
          description:
            'People need access to hard-to-reach offerings—e.g., small businesses in remote areas needing affordable digital payment and management tools.',
        },
      ],
    },
    {
      id: 'm3-l1-s3-p2',
      type: 'paragraph',
      text: 'One problem can involve more than one type of unmet need.',
    },

    // 04. Where Can Entrepreneurs Discover Problems?
    {
      id: 'm3-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Where Can Entrepreneurs Discover Problems?',
    },
    {
      id: 'm3-l1-s4-p1',
      type: 'paragraph',
      text: 'You do not always need to invent a completely new idea. Many opportunities can be discovered by carefully observing existing situations across five sources:',
    },
    {
      id: 'm3-l1-s4-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Personal Experiences:** Daily situations where you waste time, spend extra money or struggle to complete a task (e.g., checking multiple platforms to find courses and internships).',
        '**Everyday Observation:** Repeated delays, confusion, unnecessary effort and inefficient processes—such as long queues at a local service centre signalling poor appointment management.',
        '**Workplace and Industry Problems:** Operational challenges across healthcare (appointments/records), retail (inventory visibility), education (practical resources), agriculture (connecting farmers with buyers), and logistics (delivery coordination).',
        '**Customer Complaints and Feedback:** Recurring frustrations—such as repeated delivery delays pointing to tracking, logistics or communication gaps. Look for patterns rather than a single complaint.',
        '**Existing Workarounds:** Alternative methods people invent when current tools fail—like a small business owner using multiple notebooks and spreadsheets because existing software is too complex.',
      ],
    },
    {
      id: 'm3-l1-s4-n1',
      type: 'note',
      label: 'Important',
      variant: 'amber',
      text: '**A workaround is a useful signal, not automatic proof of demand.**',
    },

    // 05. Learn to Recognise Strong Problem Signals
    {
      id: 'm3-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Learn to Recognise Strong Problem Signals',
    },
    {
      id: 'm3-l1-s5-p1',
      type: 'paragraph',
      text: 'Not every inconvenience deserves the same level of attention. Entrepreneurs look for five signals when investigating a problem:',
    },
    {
      id: 'm3-l1-s5-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Frequency:** How often does the problem occur? Daily problems often deserve closer attention than rare ones.',
        '**Severity:** How seriously does it affect people? Financial loss, major delays or operational disruption differ from minor annoyances.',
        '**Time and Effort:** How much time or repeated manual effort do people spend dealing with it?',
        '**Existing Spending:** Are people already spending money to manage the problem?',
        '**Workarounds:** Are people combining different tools, services or manual methods to cope with gaps in current solutions?',
      ],
    },
    {
      id: 'm3-l1-s5-p2',
      type: 'paragraph',
      text: 'These signals help founders investigate problems more carefully. They are not a scoring formula and should not be treated as proof that customers will pay for a new solution.',
    },

    // 06. Real-World Examples of Problem Discovery
    {
      id: 'm3-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Real-World Examples of Problem Discovery',
    },
    {
      id: 'm3-l1-s6-ex1',
      type: 'example',
      company: 'Airbnb',
      title: 'Making Better Use of Available Space',
      text: "Airbnb's founders recognised that conference attendees were struggling to find affordable accommodation in San Francisco while they had unused space in their own apartment. Testing whether people would pay to stay in residential spaces became the foundation of a global accommodation platform. **Lesson:** Opportunities can begin by connecting an unused resource with an unmet need.",
    },
    {
      id: 'm3-l1-s6-ex2',
      type: 'example',
      company: 'Zerodha',
      title: 'Improving the Trading Experience',
      text: 'The founding team of Zerodha recognised that traditional stockbroking involved high costs and a complicated trading experience, and focused on making investing more accessible through a technology-driven discount-broking model. **Lesson:** Opportunities emerge from improving cost, accessibility and experience.',
    },
    {
      id: 'm3-l1-s6-ex3',
      type: 'example',
      company: 'Darwinbox',
      title: 'Improving HR Management',
      text: 'Many organisations managed employee records, attendance and recruitment through disconnected systems or manual processes. Darwinbox built a cloud-based HR platform to unify these workflows. **Lesson:** Internal organisational problems create just as many opportunities as consumer problems.',
    },

    // 07. Problem Discovery vs. Problem Assumption
    {
      id: 'm3-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Problem Discovery vs. Problem Assumption',
    },
    {
      id: 'm3-l1-s7-p1',
      type: 'paragraph',
      text: 'One of the biggest mistakes new entrepreneurs make is assuming they already know what customers need. There is a clear difference between a founder opinion and real discovery:',
    },
    {
      id: 'm3-l1-s7-cmp',
      type: 'compare',
      leftTitle: 'Problem Assumption',
      leftTone: 'rose',
      leftItems: [
        '"I think students need another learning app."',
        'Based purely on personal opinion or preference without evidence.',
      ],
      rightTitle: 'Problem Discovery',
      rightTone: 'green',
      rightItems: [
        'After observing and speaking with students, a founder discovers they struggle to follow a structured path because resources are scattered.',
        'A specific, evidence-backed problem ready for deeper investigation.',
      ],
    },
    {
      id: 'm3-l1-s7-n1',
      type: 'note',
      label: 'Core Principle',
      variant: 'blue',
      text: '**Observe first. Ask questions. Look for evidence. Then form conclusions.** Do not treat your own preferences as proof of customer demand.',
    },

    // 08. A Simple Framework for Documenting Problems
    {
      id: 'm3-l1-s8-h',
      type: 'heading',
      level: 2,
      text: '08. A Simple Framework for Documenting Problems',
    },
    {
      id: 'm3-l1-s8-p1',
      type: 'paragraph',
      text: 'Whenever you discover a possible problem, write it down clearly using this five-part framework:',
    },
    {
      id: 'm3-l1-s8-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Who experiences the problem?** Identify the people or organisations affected.',
        '**What is the problem?** Describe the specific difficulty they face.',
        '**When does it happen?** Understand the situation or circumstances in which it occurs.',
        '**What is the current impact?** Identify the time, effort, cost or consequences.',
        '**How do people currently manage it?** Document the existing solution or workaround.',
      ],
    },
    {
      id: 'm3-l1-s8-ex',
      type: 'example',
      company: 'Small Retail Stores',
      title: 'Documenting a Problem Statement',
      text: 'Who: Owners of small retail stores · What: Difficulty tracking stock across products · When: Daily sales, restocking and inventory checks · Impact: Wasted time, inaccurate records, unexpected stockouts · Current Method: Manual notebooks or basic spreadsheets. **Problem Statement:** *"Small retail store owners struggle to maintain accurate inventory records because their current methods require frequent manual updates, creating extra work and increasing the risk of stock errors."*',
    },
    {
      id: 'm3-l1-s8-p2',
      type: 'paragraph',
      text: 'Notice that this statement describes the problem without immediately proposing a product—understand the situation before deciding what to build.',
    },

    // 09. Your Entrepreneurial Observation Habit
    {
      id: 'm3-l1-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Your Entrepreneurial Observation Habit',
    },
    {
      id: 'm3-l1-s9-p1',
      type: 'paragraph',
      text: 'Problem discovery should become a regular habit rather than a one-time brainstorming activity. Start observing your surroundings with these questions:',
    },
    {
      id: 'm3-l1-s9-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'What regularly frustrates people?',
        'Which activities involve unnecessary steps?',
        'Where do people waste time or money?',
        'What services are difficult to access?',
        'Which tasks are still handled manually?',
        'What do people repeatedly complain about?',
        'What solutions are people creating for themselves?',
      ],
    },
    {
      id: 'm3-l1-s9-p2',
      type: 'paragraph',
      text: 'Maintain a simple **Problem Journal**: record the situation, who experiences it and how they currently manage it. Over time, these observations reveal patterns worth investigating.',
    },

    // 10. Key Takeaways
    {
      id: 'm3-l1-takeaway',
      type: 'takeaway',
      title: '10. Key Takeaways',
      points: [
        'Many business opportunities begin with understanding real problems.',
        'A visible symptom may be different from the root cause.',
        'Unmet needs exist when available solutions do not adequately satisfy people.',
        'Personal experiences, observation, industry challenges and customer feedback can reveal problems.',
        'Existing workarounds can indicate gaps in current solutions.',
        'Frequency, severity, time, spending and repeated complaints are useful problem signals.',
        'A founder must investigate a problem rather than depend only on personal assumptions.',
        'A clearly documented problem provides a stronger starting point for further opportunity discovery.',
      ],
    },

    // FOUNDER'S FINAL THOUGHT
    {
      id: 'm3-l1-final-h',
      type: 'heading',
      level: 2,
      text: "Founder's Final Thought",
    },
    {
      id: 'm3-l1-final-p1',
      type: 'paragraph',
      text: 'Founder, remember one important thing: you do not need to create something extraordinary on your first day. Start by noticing things that others have accepted as normal—a long queue, a confusing process, an expensive service or a task that takes unnecessary effort.',
    },
    {
      id: 'm3-l1-final-p2',
      type: 'paragraph',
      text: 'Your job at this stage is not to build the solution. Your job is to understand the problem deeply enough to recognise whether it deserves a solution.',
    },
    {
      id: 'm3-l1-final-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: "**Great entrepreneurs do not just look for ideas. They learn to see problems that others overlook.** I'm Satyajit Das, and I'll see you in the next lesson of EPEEX.",
    },
  ],
};

export const MODULE_03_LESSON_02: Partial<Lesson> = {
  title: 'From Problems to Business Opportunities',
  description:
    'Evaluate opportunities across demand, willingness to pay, market potential, feasibility, and timing, and build a daily Founder observation system.',
  readingTime: 13,
  contentBlocks: [
    {
      id: 'm3-l2-obj',
      type: 'objectives',
      items: [
        'Differentiate between a problem, a business idea and a business opportunity.',
        'Evaluate an opportunity using customer demand, market potential and business feasibility.',
        'Identify the people who may benefit from a potential opportunity.',
        'Understand how market trends and technological changes create new opportunities.',
        'Recognise the importance of timing and existing alternatives.',
        'Apply a structured framework to compare and prioritise business opportunities.',
        'Develop a daily habit of observing, researching and recording potential opportunities.',
      ],
    },

    // Introduction
    {
      id: 'm3-l2-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm3-l2-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome back to EPEEX. In our previous lesson, we learned how to recognise problems and unmet customer needs. But identifying a problem is only the beginning.",
    },
    {
      id: 'm3-l2-intro-p2',
      type: 'paragraph',
      text: 'Imagine you notice that many people in your area struggle to find reliable home repair services. Does that automatically mean you should start a home services company? Not necessarily. You still need to understand how many people face this problem, whether existing services are inadequate, whether customers want a better solution and whether a business can realistically solve it.',
    },
    {
      id: 'm3-l2-intro-p3',
      type: 'paragraph',
      text: 'In this lesson, we will learn how to recognise promising opportunities, evaluate their potential and develop a habit of discovering opportunities through everyday observation and global business trends.',
    },

    // 01. Problem, Idea and Opportunity
    {
      id: 'm3-l2-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Problem, Idea and Opportunity: Understand the Difference',
    },
    {
      id: 'm3-l2-s1-p1',
      type: 'paragraph',
      text: 'These three terms are connected, but they do not mean the same thing:',
    },
    {
      id: 'm3-l2-s1-cards',
      type: 'cards',
      items: [
        {
          title: 'Problem',
          description:
            'A difficulty or unmet need experienced by people—e.g., small shop owners struggling to track inventory accurately.',
        },
        {
          title: 'Business Idea',
          description:
            'A possible way to solve that problem—e.g., creating a simple inventory management application.',
        },
        {
          title: 'Business Opportunity',
          description:
            'A possibility where a real need can be addressed sustainably for customers willing to use or pay for it—e.g., affordable inventory software built specifically for small retailers.',
        },
      ],
    },
    {
      id: 'm3-l2-s1-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: 'A business idea becomes a stronger opportunity only when there is evidence that customers need it and the business can realistically serve them. **A good idea sounds interesting. A good opportunity has evidence behind it.**',
    },

    // 02. The Five Dimensions of a Promising Opportunity
    {
      id: 'm3-l2-s2-h',
      type: 'heading',
      level: 2,
      text: '02. The Five Dimensions of a Promising Opportunity',
    },
    {
      id: 'm3-l2-s2-p1',
      type: 'paragraph',
      text: 'Before investing time and money in an idea, evaluate it through five important dimensions:',
    },
    {
      id: 'm3-l2-s2-a-h',
      type: 'heading',
      level: 3,
      text: 'A. Customer Demand',
    },
    {
      id: 'm3-l2-s2-a-p',
      type: 'paragraph',
      text: 'Are people genuinely experiencing the problem? Check how many people experience it, how frequently it happens, how seriously it affects them, and whether they are actively searching for a better solution.',
    },
    {
      id: 'm3-l2-s2-b-h',
      type: 'heading',
      level: 3,
      text: 'B. Willingness to Pay',
    },
    {
      id: 'm3-l2-s2-b-p',
      type: 'paragraph',
      text: 'Are customers prepared to spend money to solve the problem? Saying they want something is different from paying for it—though note that some models are paid for by organisations, advertisers or third parties rather than the end user.',
    },
    {
      id: 'm3-l2-s2-c-h',
      type: 'heading',
      level: 3,
      text: 'C. Market Potential',
    },
    {
      id: 'm3-l2-s2-c-p',
      type: 'paragraph',
      text: 'Is there a sufficient group of potential customers? Understand who needs the solution, how many exist, whether the market is growing, and how you can reach them. Even a specialised niche can become successful.',
    },
    {
      id: 'm3-l2-s2-d-h',
      type: 'heading',
      level: 3,
      text: 'D. Business Feasibility',
    },
    {
      id: 'm3-l2-s2-d-p',
      type: 'paragraph',
      text: 'Can you realistically develop and deliver the solution? Check your skills, available technology, required resources and investment, operational consistency, and legal or operational barriers.',
    },
    {
      id: 'm3-l2-s2-e-h',
      type: 'heading',
      level: 3,
      text: 'E. Timing',
    },
    {
      id: 'm3-l2-s2-e-p',
      type: 'paragraph',
      text: 'Why is this opportunity relevant now? New technology, shifting behaviour or better infrastructure—like the rise of digital payments enabling merchant tools and fintech—can make a solution viable today.',
    },
    {
      id: 'm3-l2-s2-n1',
      type: 'note',
      label: 'Key Insight',
      variant: 'blue',
      text: '**A promising opportunity needs more than customer interest. It must also be reachable, feasible and relevant at the right time.**',
    },

    // 03. Understand the Market Before Choosing an Opportunity
    {
      id: 'm3-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Understand the Market Before Choosing an Opportunity',
    },
    {
      id: 'm3-l2-s3-p1',
      type: 'paragraph',
      text: 'A founder should not assume that everyone is a potential customer. Begin with **market segmentation**—dividing a broad market into smaller, clear groups:',
    },
    {
      id: 'm3-l2-s3-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Demographic Segmentation:** Based on age, income, education or occupation (e.g., working professionals aged 25–40).',
        '**Geographic Segmentation:** Based on location (e.g., small retailers in semi-urban towns).',
        '**Behavioural Segmentation:** Based on purchasing habits and usage (e.g., customers regularly ordering groceries online).',
        '**Needs-Based Segmentation:** Based on a specific requirement (e.g., small businesses needing affordable digital accounting).',
      ],
    },
    {
      id: 'm3-l2-s3-ex',
      type: 'example',
      company: 'Beachhead Market',
      title: 'Start Narrow Before Expanding',
      text: 'A **beachhead market** is a narrowly defined initial customer group a new business serves first. Instead of targeting every retailer in India, a founder might start with independent grocery stores in one city—making it easier to understand customers, test the solution and refine operations before expanding.',
    },
    {
      id: 'm3-l2-s3-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'blue',
      text: '**Start with a specific group. Understand it deeply. Expand when you have evidence that your solution works.**',
    },

    // 04. How Market Trends Create New Opportunities
    {
      id: 'm3-l2-s4-h',
      type: 'heading',
      level: 2,
      text: '04. How Market Trends Create New Opportunities',
    },
    {
      id: 'm3-l2-s4-p1',
      type: 'paragraph',
      text: 'A market trend is a significant change in customer behaviour, technology, the economy or society. Observe five major areas:',
    },
    {
      id: 'm3-l2-s4-cards',
      type: 'cards',
      items: [
        {
          title: 'A. Technology Trends',
          description:
            'AI and automation, cloud computing, cybersecurity, robotics, and digital payments—e.g., affordable AI tools for small business admin.',
        },
        {
          title: 'B. Consumer Behaviour Trends',
          description:
            'Demand for convenience, digital adoption, personalisation, and affordability—e.g., online ordering and customer messaging tools for local shops.',
        },
        {
          title: 'C. Demographic Trends',
          description:
            'Population, age-group and urbanisation shifts—e.g., an ageing population driving demand for accessible healthcare and elderly-care support.',
        },
        {
          title: 'D. Economic Trends',
          description:
            'Changes in income, inflation and costs—e.g., rising operating expenses pushing small businesses toward productivity and waste-reduction tools.',
        },
        {
          title: 'E. Environmental Trends',
          description:
            'Climate and sustainability pressures—e.g., better solutions for packaging waste, energy efficiency and resource management.',
        },
      ],
    },
    {
      id: 'm3-l2-s4-n1',
      type: 'note',
      label: 'Important',
      variant: 'amber',
      text: '**A trend is not automatically a business opportunity.** You must identify a specific customer problem created or influenced by that trend.',
    },

    // 05. Real-World Example: Turning a Market Gap into an Opportunity
    {
      id: 'm3-l2-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Real-World Example: Turning a Market Gap into an Opportunity',
    },
    {
      id: 'm3-l2-s5-ex',
      type: 'example',
      company: 'Canva',
      title: 'Making Design More Accessible',
      text: 'Melanie Perkins and her co-founders recognised that traditional design software was too difficult for people without professional design skills. Students, entrepreneurs and small businesses needed attractive designs without hiring professionals for every task. Canva built an accessible, browser-based design platform with templates and simple editing tools.',
    },
    {
      id: 'm3-l2-s5-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Existing products may be too complicated for certain customers.',
        'A large market can contain underserved customer groups.',
        'Simplicity and accessibility can become competitive advantages.',
        'A business can create value by making an existing activity easier.',
      ],
    },

    // 06. The Opportunity Evaluation Framework
    {
      id: 'm3-l2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. The Opportunity Evaluation Framework',
    },
    {
      id: 'm3-l2-s6-p1',
      type: 'paragraph',
      text: 'Evaluate any potential opportunity using six structured questions:',
    },
    {
      id: 'm3-l2-s6-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Problem:** What specific problem needs to be solved?',
        '**Customer:** Who experiences this problem?',
        '**Demand:** How frequently and seriously do customers experience it?',
        '**Alternatives:** How are people solving it today, and what is missing?',
        '**Feasibility:** Can you realistically deliver a better solution?',
        '**Commercial Potential:** Is there a sustainable way to earn revenue while creating customer value?',
      ],
    },
    {
      id: 'm3-l2-s6-tbl',
      type: 'table',
      headers: ['Evaluation Area', 'Observation (Local Home Repair Services)'],
      rows: [
        ['Problem', 'Customers struggle to find dependable repair professionals.'],
        ['Customer', 'Households in a particular town or city.'],
        ['Demand', 'Repairs are needed repeatedly, though frequency differs by service.'],
        ['Alternatives', 'Personal contacts, local shops and online listings.'],
        ['Feasibility', 'A local directory and verification process may be possible.'],
        ['Commercial Potential', 'Service commissions or paid business listings could be explored.'],
      ],
    },
    {
      id: 'm3-l2-s6-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: '**A framework helps organise your thinking. Evidence helps you make decisions.** Always talk to customers and professionals and test assumptions before launching.',
    },

    // 07. The Opportunity Mindset: Learn to Connect Different Signals
    {
      id: 'm3-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. The Opportunity Mindset: Learn to Connect Different Signals',
    },
    {
      id: 'm3-l2-s7-p1',
      type: 'paragraph',
      text: 'Strong opportunities often emerge when two or more developments intersect—for instance, when new technology becomes affordable, customer behaviour shifts, an industry still uses outdated processes, or new rules create fresh needs.',
    },
    {
      id: 'm3-l2-s7-ex',
      type: 'example',
      company: 'India Digital Payments',
      title: 'Second-Order Opportunities from Infrastructure Shifts',
      text: 'As digital payment infrastructure grew in India, new opportunities emerged around digital billing, payment reconciliation, merchant analytics and financial management—solving the secondary problems businesses faced as payment behaviour changed.',
    },
    {
      id: 'm3-l2-s7-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'blue',
      text: 'Do not observe trends in isolation. **Ask what new problems those trends create and which customers will experience them.**',
    },

    // 08. Your Daily Founder Learning System
    {
      id: 'm3-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Your Daily Founder Learning System',
    },
    {
      id: 'm3-l2-s8-p1',
      type: 'paragraph',
      text: 'Successful entrepreneurs continuously learn about markets, technology, customers, competitors and economic changes. Build a simple **20-Minute Daily Routine**:',
    },
    {
      id: 'm3-l2-s8-flow',
      type: 'flow',
      title: 'Your 20-Minute Daily Routine',
      steps: [
        {
          label: '1. Read — 10 Minutes',
          detail:
            'Read one business, tech or economic article and ask what is changing, which industry is affected, and what new customer needs emerge.',
        },
        {
          label: '2. Observe — 5 Minutes',
          detail: 'Notice how people around you work, purchase, manage tasks and solve problems.',
        },
        {
          label: '3. Record — 5 Minutes',
          detail: 'Write down one possible problem or opportunity in your Founder Journal.',
        },
      ],
    },
    {
      id: 'm3-l2-s8-cards',
      type: 'cards',
      items: [
        {
          title: 'Global Business & Strategy',
          description: 'Forbes · Harvard Business Review · World Economic Forum',
        },
        {
          title: 'Startups & Innovation',
          description: 'YourStory · Inc42 · TechCrunch',
        },
        {
          title: 'Economy & Industry',
          description: 'RBI · NITI Aayog · McKinsey Insights',
        },
      ],
    },
    {
      id: 'm3-l2-s8-n1',
      type: 'note',
      label: 'Reading Rule',
      variant: 'amber',
      text: '**Do not measure your learning by how many articles you finish. Measure it by how many useful insights you understand.**',
    },

    // FOUNDER TASKS
    {
      id: 'm3-l2-tasks-h',
      type: 'heading',
      level: 2,
      text: 'Founder Tasks — Put Your Learning into Action',
    },
    {
      id: 'm3-l2-tasks-p1',
      type: 'paragraph',
      text: 'These four activities are designed to make you practise opportunity discovery in real life:',
    },
    {
      id: 'm3-l2-tasks-cards',
      type: 'cards',
      items: [
        {
          title: 'Task 01 — The Home Observation Challenge',
          description:
            'Walk around your home (kitchen, groceries, utilities, cleaning, deliveries, bills) and document at least 3 small problems—what it is, who faces it, frequency, current method, and inconvenience—without building a solution yet.',
        },
        {
          title: 'Task 02 — Observe Your Surroundings',
          description:
            'Tomorrow, observe a grocery shop, pharmacy, restaurant, railway station, college, or small business and record 2 problems affecting customers or employees.',
        },
        {
          title: 'Task 03 — Global Trend Discovery',
          description:
            'Read one article from Forbes, HBR or WEF and note the main development, affected industry, emerging customer need, and one potential opportunity.',
        },
        {
          title: 'Task 04 — Opportunity Evaluation',
          description:
            'Pick one problem from your tasks and evaluate it against the 6 questions: real problem, customer, importance, alternatives, feasibility, and sustainable business model.',
        },
      ],
    },

    // YOUR FOUNDER JOURNAL
    {
      id: 'm3-l2-journal-h',
      type: 'heading',
      level: 2,
      text: 'Your Founder Journal',
    },
    {
      id: 'm3-l2-journal-p1',
      type: 'paragraph',
      text: 'Maintain one document or notebook throughout your EPEEX journey using this simple format:',
    },
    {
      id: 'm3-l2-journal-tbl',
      type: 'table',
      headers: ['Date', 'Observation', 'Problem / Trend', 'Possible Opportunity'],
      rows: [
        ['Day 01', 'Home', 'Grocery tracking difficulty', 'Household inventory tool'],
        ['Day 02', 'Local market', 'Customer waiting time', 'Better queue management'],
        ['Day 03', 'Business article', 'Industry transformation', 'To be investigated'],
      ],
    },

    // KEY TAKEAWAYS
    {
      id: 'm3-l2-takeaway',
      type: 'takeaway',
      title: 'Key Takeaways',
      points: [
        'A problem, business idea and business opportunity are three different things.',
        'A promising opportunity needs customer demand, market potential and practical feasibility.',
        'Market segmentation helps founders focus on a specific customer group.',
        'Market trends can create new needs and open new markets.',
        'Existing solutions may leave certain customer groups underserved.',
        'Opportunity evaluation should be based on evidence, not excitement alone.',
        'Regular reading and observation help founders recognise patterns.',
        'A Founder Journal turns everyday experiences into structured learning.',
      ],
    },

    // FOUNDER'S FINAL THOUGHT
    {
      id: 'm3-l2-final-h',
      type: 'heading',
      level: 2,
      text: "Founder's Final Thought",
    },
    {
      id: 'm3-l2-final-p1',
      type: 'paragraph',
      text: 'Founder, from today, I want you to look at the world a little differently. When you visit a shop, observe how the business operates. When you read a business article, understand what changed in the market and why the company found an opportunity. When you are at home, ask why small inconveniences happen.',
    },
    {
      id: 'm3-l2-final-p2',
      type: 'paragraph',
      text: 'You do not need to discover a million-dollar business idea today—you need to develop the ability to recognise opportunities before others do.',
    },
    {
      id: 'm3-l2-final-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: "**Read with curiosity. Observe with attention. Think with evidence.** I'm Satyajit Das, and I'll see you in the Smart Revision of Module 03.",
    },
  ],
};

export const MODULE_03_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision – Opportunity Discovery',
  description:
    'Revise all key concepts from Module 03: problem layers, unmet needs, problem signals, opportunity evaluation, market trends, and daily Founder habits.',
  readingTime: 6,
  contentBlocks: [
    // Welcome
    {
      id: 'm3-sr-intro-h',
      type: 'heading',
      level: 2,
      text: 'Welcome to Smart Revision',
    },
    {
      id: 'm3-sr-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome back to EPEEX. In this module, you learned that entrepreneurship does not always begin with a new invention—it often begins by noticing problems, understanding people's needs and recognising opportunities to create value. Let's connect everything you have learned.",
    },

    // 01
    {
      id: 'm3-sr-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Think Like an Opportunity-Driven Entrepreneur',
    },
    {
      id: 'm3-sr-s1-p1',
      type: 'paragraph',
      text: 'An entrepreneur observes the world differently. Instead of accepting every inconvenience as normal, they ask:',
    },
    {
      id: 'm3-sr-s1-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Why does this problem exist?',
        'Who experiences it?',
        'What causes it?',
        'How is it currently being managed?',
        'Could the situation be improved?',
      ],
    },
    {
      id: 'm3-sr-s1-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'Opportunity discovery begins with curiosity, observation and problem-solving.',
    },

    // 02
    {
      id: 'm3-sr-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Understand the Three Layers of a Problem',
    },
    {
      id: 'm3-sr-s2-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Problem Symptom:** What is visibly going wrong?',
        '**Root Cause:** Why is it happening?',
        '**Consequence:** What negative result does it create?',
      ],
    },
    {
      id: 'm3-sr-s2-ex',
      type: 'example',
      company: 'Pharmacy Example',
      title: 'Symptom vs Root Cause vs Consequence',
      text: 'Symptom: Products are unavailable. Root Cause: Poor inventory tracking. Consequence: Lost sales and dissatisfied customers.',
    },
    {
      id: 'm3-sr-s2-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'Understanding the root cause helps identify more effective solutions.',
    },

    // 03
    {
      id: 'm3-sr-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Recognise Unmet Customer Needs',
    },
    {
      id: 'm3-sr-s3-p1',
      type: 'paragraph',
      text: 'An unmet need exists when available solutions do not adequately satisfy people’s requirements across three types:',
    },
    {
      id: 'm3-sr-s3-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Functional Needs:** Something needs to work better.',
        '**Convenience Needs:** People want to save time and effort.',
        '**Accessibility Needs:** People need easier access to a product or service.',
      ],
    },
    {
      id: 'm3-sr-s3-p2',
      type: 'paragraph',
      text: 'Five important problem signals to observe:',
    },
    {
      id: 'm3-sr-s3-l2',
      type: 'list',
      style: 'numbered',
      items: ['Frequency', 'Severity', 'Time and effort', 'Existing spending', 'Workarounds'],
    },
    {
      id: 'm3-sr-s3-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'Customer frustrations and existing workarounds can reveal gaps in the market.',
    },

    // 04
    {
      id: 'm3-sr-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Discover Problems Through Observation',
    },
    {
      id: 'm3-sr-s4-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Personal experiences.',
        'Homes and everyday activities.',
        'Local markets and businesses.',
        'Workplace and industry operations.',
        'Customer complaints and feedback.',
        'Existing workarounds.',
      ],
    },
    {
      id: 'm3-sr-s4-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'You do not need to invent a problem. Learn to notice problems that already exist.',
    },

    // 05
    {
      id: 'm3-sr-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Understand Problem, Idea and Opportunity',
    },
    {
      id: 'm3-sr-s5-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Problem:** A difficulty experienced by people (e.g., small retailers struggling with inventory management).',
        '**Business Idea:** A possible way to solve that difficulty (e.g., building an inventory application).',
        '**Business Opportunity:** A commercially and practically promising possibility supported by evidence of customer need (e.g., affordable inventory software built for underserved retailers).',
      ],
    },
    {
      id: 'm3-sr-s5-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'A good idea becomes a stronger business opportunity when customer demand and business feasibility are supported by evidence.',
    },

    // 06
    {
      id: 'm3-sr-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Evaluate a Potential Business Opportunity',
    },
    {
      id: 'm3-sr-s6-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Customer Demand:** Do people genuinely need a solution?',
        '**Willingness to Pay:** Are customers prepared to spend money?',
        '**Market Potential:** Is there a reachable group of potential customers?',
        '**Business Feasibility:** Can the solution realistically be delivered?',
        '**Timing:** Why is the opportunity relevant now?',
      ],
    },
    {
      id: 'm3-sr-s6-p1',
      type: 'paragraph',
      text: 'Market segmentation helps identify specific customer groups, and a **beachhead market** provides a focused starting point.',
    },
    {
      id: 'm3-sr-s6-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'Do not target everyone immediately. Understand a specific customer group first.',
    },

    // 07
    {
      id: 'm3-sr-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Recognise Opportunities Through Market Trends',
    },
    {
      id: 'm3-sr-s7-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Technology trends.',
        'Consumer behaviour trends.',
        'Demographic trends.',
        'Economic trends.',
        'Environmental trends.',
      ],
    },
    {
      id: 'm3-sr-s7-p1',
      type: 'paragraph',
      text: 'For example, the growth of digital payments created opportunities for merchant tools, payment management and financial technology services.',
    },
    {
      id: 'm3-sr-s7-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'Do not simply follow trends. Identify the new problems and needs created by those trends.',
    },

    // 08
    {
      id: 'm3-sr-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Apply the Six-Question Opportunity Framework',
    },
    {
      id: 'm3-sr-s8-l1',
      type: 'list',
      style: 'numbered',
      items: [
        'What problem needs to be solved?',
        'Who experiences this problem?',
        'How important is the problem?',
        'What alternatives already exist?',
        'Can a better solution realistically be delivered?',
        'Could a sustainable business model exist?',
      ],
    },
    {
      id: 'm3-sr-s8-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'Evidence is more valuable than assumptions.',
    },

    // 09
    {
      id: 'm3-sr-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Build Your Daily Founder Learning Habit',
    },
    {
      id: 'm3-sr-s9-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Read:** Explore business, technology and economic developments.',
        '**Observe:** Look for problems in your surroundings.',
        '**Record:** Maintain a Founder Journal of problems, trends and potential opportunities.',
      ],
    },
    {
      id: 'm3-sr-s9-p1',
      type: 'paragraph',
      text: 'Useful sources include Forbes, Harvard Business Review, World Economic Forum, YourStory, Inc42, RBI and McKinsey Insights.',
    },
    {
      id: 'm3-sr-s9-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'Consistent observation and reading improve your ability to recognise business opportunities.',
    },

    // 10
    {
      id: 'm3-sr-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Your Complete Opportunity Discovery Framework',
    },
    {
      id: 'm3-sr-s10-flow',
      type: 'flow',
      title: 'OBSERVE → IDENTIFY → UNDERSTAND → EVALUATE → PRIORITISE',
      steps: [
        { label: '1. Observe', detail: 'Notice problems in everyday life and different industries.' },
        { label: '2. Identify', detail: 'Recognise the people experiencing those problems.' },
        {
          label: '3. Understand',
          detail: 'Investigate root causes, unmet needs and existing workarounds.',
        },
        {
          label: '4. Evaluate',
          detail: 'Examine demand, market potential, feasibility and timing.',
        },
        {
          label: '5. Prioritise',
          detail: 'Select the opportunities that deserve deeper research.',
        },
      ],
    },

    // Founder Reflection
    {
      id: 'm3-sr-ref-h',
      type: 'heading',
      level: 2,
      text: 'Founder Reflection',
    },
    {
      id: 'm3-sr-ref-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Can you now distinguish a real problem from an assumed problem?',
        'Can you identify the root cause behind an everyday inconvenience?',
        'Can you explain why a business idea is not automatically a business opportunity?',
        'Can you evaluate an opportunity using customer demand and feasibility?',
        'Can you connect a market trend with a new customer need?',
      ],
    },
    {
      id: 'm3-sr-ref-p1',
      type: 'paragraph',
      text: 'You do not need perfect answers. You need the habit of asking better questions and looking for evidence.',
    },

    // Your Final Takeaway
    {
      id: 'm3-sr-final-h',
      type: 'heading',
      level: 2,
      text: 'Your Final Takeaway',
    },
    {
      id: 'm3-sr-final-p1',
      type: 'paragraph',
      text: 'Founder, in Module 03, you learned an important entrepreneurial skill: seeing opportunities in situations that other people may overlook. You learned to observe problems, understand unmet needs, investigate their causes and evaluate whether they can become sustainable business opportunities.',
    },
    {
      id: 'm3-sr-final-n1',
      type: 'note',
      label: 'Module 03 Complete',
      variant: 'blue',
      text: '**Problems create possibilities. Research reveals potential. Execution creates value.** Keep observing, keep learning and keep questioning. — Satyajit Das, EPEEX',
    },
  ],
};
