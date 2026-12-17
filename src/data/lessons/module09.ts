import type { Lesson } from '@/types';

export const MODULE_09_LESSON_01: Partial<Lesson> = {
  title: 'From Customer Problem to Product Design',
  description:
    'Transform customer problems into clear functional and non-functional requirements, design usable UX/UI, prioritise features with MoSCoW and RICE, and build a Product Definition Brief.',
  readingTime: 18,
  contentBlocks: [
    {
      id: 'm9-l1-obj',
      type: 'objectives',
      items: [
        'Define product development and explain its role in building a business.',
        'Differentiate between a product, a feature and a product experience.',
        'Translate customer problems into clear product requirements.',
        'Understand the importance of product design, usability and functionality.',
        'Identify the major stages of a product development process.',
        'Prioritise product features based on customer value and business needs.',
        'Understand how product teams collaborate to develop and improve products.',
        'Prepare a basic Product Definition Brief for a real business idea.',
      ],
    },

    // Introduction
    {
      id: 'm9-l1-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm9-l1-intro-note',
      type: 'note',
      label: 'Milestone · Module 09',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** First, congratulations once again on reaching Module 09.",
    },
    {
      id: 'm9-l1-intro-p1',
      type: 'paragraph',
      text: 'In the previous modules, we learned how to discover problems, understand customers, evaluate opportunities, design business models and test assumptions. Now, let’s take the next step.',
    },
    {
      id: 'm9-l1-intro-p2',
      type: 'paragraph',
      text: 'Imagine you have identified a genuine problem. You have spoken with potential customers. You understand what they need, and you have a business model that explains how your business could create and deliver value. But one important question remains: **What exactly are you going to build?**',
    },
    {
      id: 'm9-l1-intro-p3',
      type: 'paragraph',
      text: 'Will it be a physical product? A digital platform? A software application? A healthcare service? Or something completely different? And how will you make sure that what you build actually solves the problem? This is where Product Development begins.',
    },
    {
      id: 'm9-l1-intro-p4',
      type: 'paragraph',
      text: 'I want you to understand something from the beginning: product development is not simply about designing something attractive, writing software or manufacturing an item. It is a disciplined process of transforming a customer problem into a useful, usable, technically achievable and commercially sustainable solution. During this lesson, I want you to think like a product founder, not just a student.',
    },

    // 01. What Is Product Development?
    {
      id: 'm9-l1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is Product Development?',
    },
    {
      id: 'm9-l1-s1-p1',
      type: 'paragraph',
      text: '**Product Development** is the systematic process of researching, defining, designing, creating, improving and preparing a new or enhanced product for its intended users and market. In simple words, it is the process of turning an idea or identified customer need into something people can actually use.',
    },
    {
      id: 'm9-l1-s1-list1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Physical:** A smartphone, medicine, electric vehicle or water purifier.',
        '**Digital:** A mobile application, software platform or online learning system.',
        '**Service-based:** Healthcare consultation, financial services or professional support.',
        '**Hybrid:** A product that combines physical goods with digital technology or services.',
      ],
    },
    {
      id: 'm9-l1-s1-p2',
      type: 'paragraph',
      text: 'Suppose you identify a problem among independent pharmacies: many pharmacy owners struggle to monitor stock, identify near-expiry medicines, manage purchase records and understand which products need restocking. Simply saying, "I want to create pharmacy software" is not product development. You must decide:',
    },
    {
      id: 'm9-l1-s1-list2',
      type: 'list',
      style: 'bullet',
      items: [
        'Who exactly will use the software?',
        'Which problem should it solve first?',
        'What should the software actually do?',
        'How will the user interact with it?',
        'What information will it require?',
        'How will it fit into the pharmacy’s daily operations?',
        'What will make it reliable and useful?',
      ],
    },
    {
      id: 'm9-l1-s1-note',
      type: 'note',
      label: 'Remember',
      text: '**An idea tells you what you might create.** Product development determines what should actually be created and how it should work.',
    },

    // 02. Product vs Feature vs Product Experience
    {
      id: 'm9-l1-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Product vs Feature vs Product Experience',
    },
    {
      id: 'm9-l1-s2-p1',
      type: 'paragraph',
      text: 'Before developing anything, you must understand three different concepts:',
    },
    {
      id: 'm9-l1-s2-h3-a',
      type: 'heading',
      level: 3,
      text: 'A. Product',
    },
    {
      id: 'm9-l1-s2-pa',
      type: 'paragraph',
      text: 'A product is the complete offering that delivers value to a customer. Example: A pharmacy inventory management application.',
    },
    {
      id: 'm9-l1-s2-h3-b',
      type: 'heading',
      level: 3,
      text: 'B. Feature',
    },
    {
      id: 'm9-l1-s2-pb',
      type: 'paragraph',
      text: 'A feature is an individual capability or function within that product. Examples: stock management, expiry-date alerts, purchase tracking, sales reports, and supplier records.',
    },
    {
      id: 'm9-l1-s2-h3-c',
      type: 'heading',
      level: 3,
      text: 'C. Product Experience',
    },
    {
      id: 'm9-l1-s2-pc',
      type: 'paragraph',
      text: 'Product experience refers to how customers interact with, understand and experience the product throughout its use. For example, a pharmacy owner opens the application, checks today’s low-stock medicines, identifies products approaching expiry and creates a purchase list. The experience includes how easy the process is, how quickly information appears, how clearly the application communicates and whether the owner can complete the task without confusion.',
    },
    {
      id: 'm9-l1-s2-table',
      type: 'table',
      headers: ['Concept', 'Example'],
      rows: [
        ['Product', 'Pharmacy software'],
        ['Feature', 'Expiry alerts'],
        ['Product experience', 'Owner receives and understands an expiry warning easily'],
      ],
    },
    {
      id: 'm9-l1-s2-note',
      type: 'note',
      variant: 'amber',
      label: 'Key Insight',
      text: '**A product can have hundreds of features and still deliver a poor experience.** Adding more features does not automatically make a product better. The real question is whether those features help customers accomplish something valuable.',
    },

    // 03. Start With the Customer, Not Your Favourite Idea
    {
      id: 'm9-l1-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Start With the Customer, Not Your Favourite Idea',
    },
    {
      id: 'm9-l1-s3-p1',
      type: 'paragraph',
      text: 'Many founders become emotionally attached to their ideas. They imagine a beautiful application, a powerful technology or an advanced product and immediately start building it—forgetting to ask whether customers actually need it.',
    },
    {
      id: 'm9-l1-s3-p2',
      type: 'paragraph',
      text: 'Your product should not be designed around what you personally want to create. It should be designed around what your intended customers need and value. IDEO’s approach to human-centred design begins with understanding people and their experiences before developing solutions, so the product fits real human needs rather than forcing people to adapt to the founder’s assumptions.',
    },
    {
      id: 'm9-l1-s3-compare',
      type: 'compare',
      leftTitle: 'Founder A (Idea-First)',
      leftItems: [
        '"I want to build a modern application with AI, advanced analytics, attractive dashboards and 50 features."',
        'Starts with technology and feature quantity before checking real customer behaviour.',
      ],
      rightTitle: 'Founder B (Customer-First)',
      rightItems: [
        '"I observed that independent pharmacy owners struggle to identify medicines that are about to expire. I want to understand how frequently this happens, what they currently do and whether a simple solution would genuinely help them."',
        'Starts with a real customer problem; technology supports the solution.',
      ],
    },

    // 04. Translating Customer Problems Into Product Requirements
    {
      id: 'm9-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Translating Customer Problems Into Product Requirements',
    },
    {
      id: 'm9-l1-s4-p1',
      type: 'paragraph',
      text: 'A customer may describe a problem in ordinary language. A product team must translate that problem into something that can be designed, developed and evaluated. This is called **Requirement Definition**. A product requirement describes what a product must do, how it should behave or what conditions it must satisfy.',
    },
    {
      id: 'm9-l1-s4-p2',
      type: 'paragraph',
      text: 'For example, a pharmacy owner says: "I sometimes forget which medicines are close to their expiry dates." We move from a general complaint to a clear specification:',
    },
    {
      id: 'm9-l1-s4-list1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Customer Problem:** The owner cannot easily identify medicines approaching their expiry dates.',
        '**Product Requirement:** The system should allow users to record medicine expiry dates and identify products approaching their expiry.',
        '**Expected Behaviour:** The user can enter an expiry date for each stock batch; the system calculates remaining time before expiry, displays warning notifications, and shows an organised list of upcoming expiries.',
      ],
    },
    {
      id: 'm9-l1-s4-h3',
      type: 'heading',
      level: 3,
      text: 'Functional vs Non-Functional Requirements',
    },
    {
      id: 'm9-l1-s4-compare',
      type: 'compare',
      leftTitle: 'A. Functional Requirements (What it must do)',
      leftItems: [
        'Users can create an account.',
        'Users can add products.',
        'The application can generate reports.',
        'The system can send notifications.',
        'Customers can place an order.',
      ],
      rightTitle: 'B. Non-Functional Requirements (How well it works)',
      rightItems: [
        'Performance: The application should respond quickly.',
        'Security: User information must be protected.',
        'Reliability: The system should work consistently.',
        'Scalability: The system should support increasing usage.',
        'Accessibility: Different users should be able to interact with the product.',
      ],
    },
    {
      id: 'm9-l1-s4-p3',
      type: 'paragraph',
      text: 'Imagine an application can successfully record pharmacy stock but regularly loses saved information. It has the required functionality, but its reliability is poor. A product is not successful simply because its features work individually—it must also perform dependably in real-world conditions.',
    },

    // 05. Understanding Product Design
    {
      id: 'm9-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Understanding Product Design',
    },
    {
      id: 'm9-l1-s5-p1',
      type: 'paragraph',
      text: 'Product design is not limited to deciding how a product looks. It involves determining how the product works, how people interact with it and how its different elements come together to deliver value.',
    },
    {
      id: 'm9-l1-s5-h3-a',
      type: 'heading',
      level: 3,
      text: 'A. User Experience Design (UX)',
    },
    {
      id: 'm9-l1-s5-pa',
      type: 'paragraph',
      text: 'UX design focuses on the overall experience a person has while using a product: Can the user understand the product? Can they complete important tasks easily? Is the process confusing? Does it solve the intended problem? A pharmacy owner may not have time to navigate ten screens just to identify low-stock medicines—a well-designed experience makes important information easy to find.',
    },
    {
      id: 'm9-l1-s5-h3-b',
      type: 'heading',
      level: 3,
      text: 'B. User Interface Design (UI)',
    },
    {
      id: 'm9-l1-s5-pb',
      type: 'paragraph',
      text: 'UI design focuses on the visual and interactive elements through which users interact with a digital product—buttons, navigation menus, forms, icons, typography, colours, dashboards and screen layouts. **UX asks whether the experience works well. UI focuses on how the interface is presented and interacted with.** Both matter, but they are not the same thing.',
    },
    {
      id: 'm9-l1-s5-h3-c',
      type: 'heading',
      level: 3,
      text: 'C. Industrial and Physical Product Design',
    },
    {
      id: 'm9-l1-s5-pc',
      type: 'paragraph',
      text: 'For physical products, design involves shape and dimensions, material selection, weight and durability, manufacturing constraints, safety, packaging and ease of maintenance. Designing a medical device, for instance, requires more than making it attractive—its usability, safety, accuracy, materials and manufacturing quality can directly affect people’s lives.',
    },
    {
      id: 'm9-l1-s5-h3-d',
      type: 'heading',
      level: 3,
      text: 'D. Accessibility and Inclusive Design',
    },
    {
      id: 'm9-l1-s5-pd',
      type: 'paragraph',
      text: 'A good product considers users with visual or hearing limitations, people unfamiliar with technology, different languages, different levels of digital literacy and users with limited internet connectivity. A product that works only for highly experienced users may exclude a large part of its intended market.',
    },
    {
      id: 'm9-l1-s5-note',
      type: 'note',
      label: 'Core Principle',
      text: '**Product design is about making a solution useful, understandable and appropriate for the people who need it.**',
    },

    // 06. The Product Development Process
    {
      id: 'm9-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. The Product Development Process',
    },
    {
      id: 'm9-l1-s6-p1',
      type: 'paragraph',
      text: 'Different industries use different development methods, but many product development processes share a common sequence. For learning purposes, we use six stages:',
    },
    {
      id: 'm9-l1-s6-flow',
      type: 'flow',
      title: 'Six Stages of Product Development',
      steps: [
        {
          label: 'Stage 01 — Opportunity & Problem Definition',
          detail: 'Understand what problem we are solving, who experiences it, alternatives and value. Output: Defined product opportunity.',
        },
        {
          label: 'Stage 02 — Product Concept & Requirements',
          detail: 'Define target users, core purpose, main functions, user/technical requirements and constraints.',
        },
        {
          label: 'Stage 03 — Product Design & Architecture',
          detail: 'Plan user journeys, wireframes, UI, data/technical architecture (or CAD, materials & manufacturing specs for physical goods).',
        },
        {
          label: 'Stage 04 — Development & Engineering',
          detail: 'Build the working product via software, mechanical/electronics engineering, formulation or service design.',
        },
        {
          label: 'Stage 05 — Quality, Testing & Validation',
          detail: 'Verify function, safety, reliability, usability, specifications and applicable regulatory standards.',
        },
        {
          label: 'Stage 06 — Launch Preparation & Improvement',
          detail: 'Prepare production/delivery, pricing, packaging, support, distribution and monitor real-world feedback.',
        },
      ],
    },
    {
      id: 'm9-l1-s6-p2',
      type: 'paragraph',
      text: 'The sequence can be summarised as: **Problem → Requirements → Design → Development → Testing → Launch → Improvement**.',
    },
    {
      id: 'm9-l1-s6-note',
      type: 'note',
      variant: 'amber',
      label: 'Important Distinction',
      text: 'This six-stage framework is a **teaching model, not a universal mandatory sequence**. Real teams often revisit earlier stages as they learn. The **Stage-Gate** approach uses decision points between stages to assess evidence and risks, while **IDEO’s human-centred approach** is more iterative—moving between understanding, ideating, prototyping and learning.',
    },

    // 07. Product Feature Prioritisation
    {
      id: 'm9-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Product Feature Prioritisation — What Should You Build First?',
    },
    {
      id: 'm9-l1-s7-p1',
      type: 'paragraph',
      text: 'A common mistake among new product builders is wanting to add everything at once (inventory, expiry alerts, AI demand forecasting, multi-branch automation, accounting, loyalty programmes). **Feature Prioritisation** is the process of deciding which product capabilities deserve attention first, based on their value, importance, effort, risks and strategic relevance.',
    },
    {
      id: 'm9-l1-s7-h3-a',
      type: 'heading',
      level: 3,
      text: 'A. MoSCoW Prioritisation',
    },
    {
      id: 'm9-l1-s7-table1',
      type: 'table',
      headers: ['Category', 'Meaning', 'Pharmacy Software Example'],
      rows: [
        ['Must Have', 'Essential for the product to work as intended', 'Basic inventory recording'],
        ['Should Have', 'Important, but not immediately essential', 'Expiry alerts'],
        ['Could Have', 'Useful if resources allow', 'Advanced analytics'],
        ["Won't Have Now", 'Deliberately postponed', 'Multi-branch enterprise automation'],
      ],
    },
    {
      id: 'm9-l1-s7-h3-b',
      type: 'heading',
      level: 3,
      text: 'B. RICE Prioritisation',
    },
    {
      id: 'm9-l1-s7-p2',
      type: 'paragraph',
      text: 'RICE compares initiatives across four factors: **Reach** (users affected), **Impact** (how much it improves outcomes), **Confidence** (certainty in estimates), and **Effort** (work required). Formula: **RICE Score = (Reach × Impact × Confidence) ÷ Effort**.',
    },
    {
      id: 'm9-l1-s7-table2',
      type: 'table',
      headers: ['Factor (Illustrative Assumptions)', 'Feature A: Expiry Alerts', 'Feature B: Advanced Reports'],
      rows: [
        ['Reach', '100', '100'],
        ['Impact', '3', '1'],
        ['Confidence', '80%', '70%'],
        ['Effort', '4', '5'],
        ['RICE Score', '60', '14'],
      ],
    },
    {
      id: 'm9-l1-s7-p3',
      type: 'paragraph',
      text: 'These are hypothetical numbers, not actual market research. Under these assumptions, expiry alerts receive a higher priority. Remember: RICE is a decision-support tool, not a machine that automatically chooses the right feature—estimates must be grounded in evidence.',
    },
    {
      id: 'm9-l1-s7-h3-c',
      type: 'heading',
      level: 3,
      text: 'C. Value vs Effort Matrix',
    },
    {
      id: 'm9-l1-s7-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**High value, low effort:** Strong candidate to prioritise.',
        '**High value, high effort:** Consider carefully and plan.',
        '**Low value, low effort:** Optional improvement.',
        '**Low value, high effort:** Usually a lower priority.',
      ],
    },
    {
      id: 'm9-l1-s7-note',
      type: 'note',
      label: 'Founder Lesson',
      text: '**Your resources are limited.** Product development is not about building the maximum number of features—it is about choosing the right features for the right reasons.',
    },

    // 08. Understanding Product Teams and Their Responsibilities
    {
      id: 'm9-l1-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Understanding Product Teams and Their Responsibilities',
    },
    {
      id: 'm9-l1-s8-p1',
      type: 'paragraph',
      text: 'As a business grows, different specialists collaborate to connect customer understanding, business goals, design and technology:',
    },
    {
      id: 'm9-l1-s8-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Product Manager:** Responsible for understanding customer problems, product direction, priorities and coordination across the team.',
        '**Product Designer / UX Designer:** Works on user research, user journeys, usability and product experience.',
        '**UI Designer:** Creates the visual interface and interactive design elements.',
        '**Software Engineer / Developer:** Builds and maintains the technical product.',
        '**Quality Assurance (QA) Specialist:** Checks whether the product behaves as expected and identifies defects.',
        '**Data Analyst:** Helps teams understand usage, behaviour and product performance through data.',
        '**Marketing and Sales Teams:** Communicate the product’s value, reach customers and understand market responses.',
      ],
    },
    {
      id: 'm9-l1-s8-p2',
      type: 'paragraph',
      text: 'In a small startup, one person may perform multiple roles—a founder might manage product decisions, work with designers and coordinate developers. As the organisation grows, responsibilities become more specialised.',
    },

    // 09. Learning From Companies That Built Products People Use
    {
      id: 'm9-l1-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Learning From Companies That Built Products People Use',
    },
    {
      id: 'm9-l1-s9-ex1',
      type: 'example',
      company: 'Apple',
      title: 'Case Study 01 — Product Integration and Experience',
      text: 'Apple’s product strategy integrates hardware, software and services into a connected experience. The iPhone’s value is not limited to physical design—it combines hardware, operating system, applications, security features, ecosystem integration and user experience. **Founder takeaway:** Do not evaluate your product only by its individual features; evaluate the complete experience it delivers.',
    },
    {
      id: 'm9-l1-s9-ex2',
      type: 'example',
      company: 'Dyson',
      title: 'Case Study 02 — Engineering and Continuous Improvement',
      text: 'Dyson is widely known for building products around engineering challenges and repeated experimentation, including extensive prototyping and refinement for its bagless vacuum technology. **Founder takeaway:** A promising concept still needs systematic testing, engineering decisions and evidence that it performs as intended.',
    },
    {
      id: 'm9-l1-s9-ex3',
      type: 'example',
      company: 'Tesla',
      title: 'Case Study 03 — Software and Hardware Working Together',
      text: 'Tesla vehicles combine physical engineering with software-based capabilities—vehicle design, battery systems, software, user interfaces and connected services all shape the experience. **Founder takeaway:** Product development does not always end when the physical product is manufactured; software and services can continue shaping customer value.',
    },
    {
      id: 'm9-l1-s9-ex4',
      type: 'example',
      company: 'Amazon',
      title: 'Case Study 04 — Working Backwards (PR/FAQ)',
      text: 'Amazon popularised Working Backwards: instead of starting with a technology idea and building immediately, teams write a Press Release and Frequently Asked Questions (PR/FAQ) to clarify the intended customer offering and benefit before substantial development. **Founder takeaway:** Before building something, explain what it does, who it serves and why customers would care.',
    },

    // 10. Product Roadmaps — Where Are You Going?
    {
      id: 'm9-l1-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Product Roadmaps — Where Are You Going?',
    },
    {
      id: 'm9-l1-s10-p1',
      type: 'paragraph',
      text: 'A **Product Roadmap** is a strategic communication tool that explains the product’s direction, major priorities and intended development themes over time. It helps answer what we are trying to improve, which customer problems we are prioritising and how product decisions connect with business goals.',
    },
    {
      id: 'm9-l1-s10-table',
      type: 'table',
      headers: ['Development Horizon', 'Strategic Focus (Illustrative Pharmacy Software)'],
      rows: [
        ['Initial', 'Basic inventory and product records'],
        ['Next', 'Expiry alerts and purchase management'],
        ['Later', 'Reporting and business insights'],
        ['Future', 'Multi-branch operations and advanced automation'],
      ],
    },
    {
      id: 'm9-l1-s10-note',
      type: 'note',
      label: 'Remember',
      text: '**A product roadmap communicates direction.** It does not guarantee that every planned feature will be delivered exactly as originally imagined—customer feedback, technical challenges and market changes can all reshape it.',
    },

    // 11. Product Quality — More Than Just Making It Work
    {
      id: 'm9-l1-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Product Quality — More Than Just Making It Work',
    },
    {
      id: 'm9-l1-s11-p1',
      type: 'paragraph',
      text: 'A product may technically function yet fail to satisfy customers (confusing navigation, inconsistent performance, or missing safety compliance). **Product quality** is the extent to which a product meets defined requirements, performs reliably and satisfies the needs for which it was designed:',
    },
    {
      id: 'm9-l1-s11-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Functionality:** Does it perform the required tasks?',
        '**Reliability:** Does it perform consistently?',
        '**Usability:** Can customers use it effectively?',
        '**Performance:** Does it operate efficiently?',
        '**Safety:** Does it avoid unacceptable harm?',
        '**Maintainability:** Can it be supported and improved?',
        '**Compatibility:** Does it work with the required systems or environments?',
      ],
    },
    {
      id: 'm9-l1-s11-p2',
      type: 'paragraph',
      text: 'For digital products, teams also evaluate security, accessibility and scalability. For physical and regulated products—especially pharmaceuticals—formulation, stability, quality, safety, clinical evidence and formal regulatory approvals are critical. **A product is not ready simply because its creator is satisfied with it.**',
    },

    // 12. A Practical Product Development Framework
    {
      id: 'm9-l1-s12-h',
      type: 'heading',
      level: 2,
      text: '12. A Practical Product Development Framework',
    },
    {
      id: 'm9-l1-s12-flow',
      type: 'flow',
      title: "The Founder's Product Development Framework",
      steps: [
        { label: '1. Identify', detail: 'Understand the customer problem and the people experiencing it.' },
        { label: '2. Define', detail: 'Describe the product’s purpose, target users and expected outcomes.' },
        { label: '3. Specify', detail: 'Translate customer needs into functional and non-functional requirements.' },
        { label: '4. Design', detail: 'Plan the experience, interface, structure and technical approach.' },
        { label: '5. Prioritise', detail: 'Choose the most important capabilities based on value, effort and goals.' },
        { label: '6. Develop', detail: 'Coordinate people, resources and technical work to create the product.' },
        { label: '7. Evaluate', detail: 'Check quality, usability, performance and compliance with requirements.' },
        { label: '8. Improve', detail: 'Use evidence and feedback to guide future product decisions.' },
      ],
    },
    {
      id: 'm9-l1-s12-p1',
      type: 'paragraph',
      text: 'Complete flow: **Identify → Define → Specify → Design → Prioritise → Develop → Evaluate → Improve**. This is a practical learning framework, not a replacement for specialised engineering or regulatory standards.',
    },

    // 13. Founder Application — Your Product Development Challenge
    {
      id: 'm9-l1-s13-h',
      type: 'heading',
      level: 2,
      text: '13. Founder Application — Your Product Development Challenge',
    },
    {
      id: 'm9-l1-s13-p1',
      type: 'paragraph',
      text: 'Select one genuine problem and think about developing a product that could solve it. You do not need programming or advanced engineering to complete this task—your responsibility is to think clearly about the product before anyone starts building it.',
    },
    {
      id: 'm9-l1-s13-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Step 01 — Select a Real Problem:** Choose a problem you have personally observed or researched (e.g., pharmacy inventory, student learning organisation, small-business customer enquiries).',
        '**Step 02 — Identify Your Target User:** Describe who they are, what they do, what difficulty they face, how they manage it today and why they would try a new solution. ("Everyone" is not a useful target user.)',
        '**Step 03 — Define Your Product:** Give it a temporary name, state its type (physical, digital, service-based or hybrid), primary purpose and specific problem solved.',
        '**Step 04 — Identify the Core Features:** List 5 possible features, explain how each helps, and classify each as Must Have, Should Have, or Could Have.',
        '**Step 05 — Write Your Product Requirements:** Write at least 3 functional requirements (what it does) and 2 non-functional requirements (e.g., security, reliability).',
        '**Step 06 — Describe the Customer Experience:** Walk through the 4-step user flow from opening the product to completing the task and knowing what to do next.',
        '**Step 07 — Prepare Your Product Definition Brief:** Combine all 10 items (Product Name, Problem Statement, Target Customer, Product Description, Primary Value, Five Core Features, Functional & Non-Functional Requirements, Customer Experience, and Features to Prioritise First) into one clear brief.',
      ],
    },
    {
      id: 'm9-l1-s13-note',
      type: 'note',
      label: 'A Personal Note From Me',
      text: 'Founder, please don’t try to make this assignment look like a 100-page corporate document. I want to see your thinking. If you already completed the market observation or customer research task from our previous modules, use that evidence here instead of making assumptions.',
    },

    // Founder's Final Thought
    {
      id: 'm9-l1-final-h',
      type: 'heading',
      level: 2,
      text: "Founder's Final Thought",
    },
    {
      id: 'm9-l1-final-note',
      type: 'note',
      variant: 'amber',
      label: "Founder's Final Thought",
      text: "**Don't fall in love with the product you want to build. First, understand the problem your customer needs solved.** As you learn more about your customers, your product may change completely—that is not a weakness, it is responsible product development. **Keep learning. Keep questioning. And most importantly, keep building your ability to think.** See you in the next lesson!",
    },
  ],
  summary: [
    'Product development transforms customer needs and business opportunities into actual products and services.',
    'A product, its features and its overall customer experience are different concepts.',
    'Strong product development begins with understanding customers, not simply choosing technology.',
    'Product requirements translate customer problems into clear development expectations.',
    'Product design includes usability, functionality, interface, accessibility and technical considerations.',
    'A structured development process helps teams move from problem definition to launch preparation.',
    'Feature prioritisation helps founders use limited resources intelligently.',
    'Product development requires collaboration between different professional roles.',
    'Product roadmaps communicate strategic direction and priorities.',
    'Quality, reliability, safety and continuous improvement are essential to long-term product success.',
  ],
  references: [],
};

export const MODULE_09_LESSON_02: Partial<Lesson> = {
  title: 'Product Testing, Iteration & Product-Market Fit',
  description:
    'Master QA testing, usability testing, customer feedback levels, product iteration cycles, key metrics (Activation, Retention, Churn, Conversion, CSAT, NPS), Product-Market Fit, and when to persevere, improve, or pivot.',
  readingTime: 24,
  contentBlocks: [
    {
      id: 'm9-l2-obj',
      type: 'objectives',
      items: [
        'Explain the purpose of product testing and distinguish it from product development.',
        'Differentiate between usability testing, quality assurance and product validation.',
        'Design a structured product testing process using representative users.',
        'Collect, interpret and prioritise customer feedback.',
        'Understand product iteration and continuous improvement.',
        'Identify meaningful product performance and customer retention metrics.',
        'Explain product-market fit and recognise its practical indicators.',
        'Decide when a product needs improvement, repositioning or a major change in direction.',
        'Prepare a practical Product Testing & Validation Report.',
      ],
    },

    // Introduction
    {
      id: 'm9-l2-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm9-l2-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.**",
    },
    {
      id: 'm9-l2-intro-p2',
      type: 'paragraph',
      text: 'In our previous lesson, we learned how to transform a customer problem into a product concept. We explored product requirements, product design, feature prioritisation and the product development process.',
    },
    {
      id: 'm9-l2-intro-p3',
      type: 'paragraph',
      text: 'Now imagine that you have developed the first working version of your product. You have spent time, money and effort building it. Your team believes it is ready. The design looks good, the features are working and you are excited to introduce it to customers.',
    },
    {
      id: 'm9-l2-intro-p4',
      type: 'paragraph',
      text: 'But there is a problem. You have not yet established whether customers can actually use it, whether it solves their problem effectively or whether they would choose it over existing alternatives. This is where many founders make a mistake. They assume that because they like their product, customers will like it too. But a founder’s excitement is not proof of customer demand.',
    },
    {
      id: 'm9-l2-intro-note',
      type: 'note',
      label: 'Core Principle',
      text: '**A product is not validated because you have built it. It is validated through evidence that it works for the people it is intended to serve.** During this lesson, I want you to develop a different way of thinking. Instead of defending your product, learn to examine it. Instead of avoiding criticism, learn from it. Instead of assuming success, look for evidence.',
    },

    // 01. Why Does a Product Need Testing?
    {
      id: 'm9-l2-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Why Does a Product Need Testing?',
    },
    {
      id: 'm9-l2-s1-p1',
      type: 'paragraph',
      text: 'Let’s start with a simple situation. Imagine you have developed a digital platform for independent pharmacy owners. Your product includes:',
    },
    {
      id: 'm9-l2-s1-list1',
      type: 'list',
      style: 'bullet',
      items: [
        'Medicine inventory management.',
        'Expiry-date alerts.',
        'Purchase records.',
        'Stock reports.',
        'Supplier management.',
      ],
    },
    {
      id: 'm9-l2-s1-p2',
      type: 'paragraph',
      text: 'You have tested the application yourself. Everything appears to work. Now you give it to five pharmacy owners. One owner cannot understand the dashboard. Another finds the stock-entry process too complicated. A third says that expiry alerts are useful but wants to receive them through WhatsApp. Another owner does not want to enter every medicine manually. Suddenly, you discover problems that were not obvious during development. This is exactly why testing matters.',
    },
    {
      id: 'm9-l2-s1-p3',
      type: 'paragraph',
      text: '**Product Testing** is the process of evaluating a product under defined conditions to identify defects, measure performance, understand usability and determine whether it meets its intended requirements. Testing helps answer several important questions:',
    },
    {
      id: 'm9-l2-s1-list2',
      type: 'list',
      style: 'numbered',
      items: [
        'Does the product work as intended?',
        'Can customers use it without unnecessary difficulty?',
        'Does it solve the problem it was designed to solve?',
        'Is the experience reliable?',
        'What needs to be improved before wider adoption?',
      ],
    },
    {
      id: 'm9-l2-s1-p4',
      type: 'paragraph',
      text: 'There is an important distinction here. A product can be technically functional but commercially unsuccessful. For example, an application may work perfectly but solve a problem that customers do not consider important. Likewise, a product may solve an important problem but be so difficult to use that customers abandon it. That is why testing must examine both the product itself and the value it delivers to customers.',
    },
    {
      id: 'm9-l2-s1-note',
      type: 'note',
      variant: 'amber',
      label: 'Founder Lesson',
      text: '**Do not test only whether your product works.** Test whether it works for the right people, in the right situation, and for the right reason.',
    },

    // 02. Three Different Types of Product Evaluation
    {
      id: 'm9-l2-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Three Different Types of Product Evaluation',
    },
    {
      id: 'm9-l2-s2-p1',
      type: 'paragraph',
      text: 'People often use the word testing for everything. However, professional product teams examine different aspects of a product through different activities. Let’s understand three important ones.',
    },
    {
      id: 'm9-l2-s2-h3-a',
      type: 'heading',
      level: 3,
      text: 'A. Quality Assurance (QA) Testing',
    },
    {
      id: 'm9-l2-s2-pa',
      type: 'paragraph',
      text: 'Quality Assurance focuses on whether the product meets its defined quality requirements and whether defects can be prevented or identified. For a software product, this may include: functional testing, performance testing, security testing, compatibility testing, regression testing, and reliability testing.',
    },
    {
      id: 'm9-l2-s2-pa2',
      type: 'paragraph',
      text: 'Example: Suppose a pharmacy application allows users to record medicine stock. A QA tester may check: Does the system save the correct quantity? What happens when the user enters an invalid number? Does the system prevent unauthorised access? Does the application continue working when many records are stored? Does an existing feature still work after a new update? QA is not simply asking whether the application looks good. It is checking whether the product performs according to its requirements.',
    },
    {
      id: 'm9-l2-s2-h3-b',
      type: 'heading',
      level: 3,
      text: 'B. Usability Testing',
    },
    {
      id: 'm9-l2-s2-pb',
      type: 'paragraph',
      text: 'Usability testing evaluates how effectively real or representative users can interact with a product to complete specific tasks. The National Institute of Standards and Technology (NIST) describes usability evaluation in terms of effectiveness, efficiency and user satisfaction:',
    },
    {
      id: 'm9-l2-s2-list-b',
      type: 'list',
      style: 'bullet',
      items: [
        '**Effectiveness:** Can the user successfully complete the intended task?',
        '**Efficiency:** How much time and effort does it take?',
        '**Satisfaction:** How does the user feel about the experience?',
      ],
    },
    {
      id: 'm9-l2-s2-pb2',
      type: 'paragraph',
      text: 'Example: Give a pharmacy owner a task: "Find the medicines that will expire within the next 30 days." Then observe: Can the owner find the expiry section? Do they understand the displayed information? Can they complete the task? Do they make mistakes? Do they need help? Do not immediately guide the user. Observe what happens naturally. You may discover that the problem is not the expiry feature itself—the problem may be that users cannot find it.',
    },
    {
      id: 'm9-l2-s2-h3-c',
      type: 'heading',
      level: 3,
      text: 'C. Product Validation',
    },
    {
      id: 'm9-l2-s2-pc',
      type: 'paragraph',
      text: 'Product validation examines whether the proposed product or solution is appropriate for the intended customer and genuinely addresses the problem. It goes beyond checking whether the product functions. Questions include: Is this an important problem for the target customer? Does the solution improve the customer’s situation? Does the customer prefer it over existing alternatives? Is the customer willing to adopt it? Is there evidence that customers will pay for it? For example, pharmacy software may pass technical testing and usability testing, but owners may still refuse to adopt it because their existing billing system is sufficient. That is a product validation problem, not necessarily a software defect.',
    },
    {
      id: 'm9-l2-s2-table',
      type: 'table',
      headers: ['Evaluation', 'Main Question'],
      rows: [
        ['Quality Assurance', 'Does the product meet its requirements?'],
        ['Usability Testing', 'Can people use it effectively?'],
        ['Product Validation', 'Does it solve a meaningful customer problem?'],
      ],
    },

    // 03. How to Conduct Usability Testing
    {
      id: 'm9-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. How to Conduct Usability Testing',
    },
    {
      id: 'm9-l2-s3-p1',
      type: 'paragraph',
      text: 'Now let’s move from theory to practical execution. Suppose you have developed a prototype of your product. A prototype is an early representation of a product that helps explore or evaluate its design before the complete product is built. It may be a paper sketch, a clickable design, a basic website, a working software version or a physical sample. You do not always need a fully developed product to begin usability testing.',
    },
    {
      id: 'm9-l2-s3-flow',
      type: 'flow',
      title: 'The Five-Step Usability Testing Process',
      steps: [
        {
          label: 'Step 01 — Select the Right Participants',
          detail: 'Choose people who represent your intended customers. Testing pharmacy software only with college students will not give reliable evidence about pharmacy owners. Participants should reflect the actual users and context.',
        },
        {
          label: 'Step 02 — Define the Testing Tasks',
          detail: 'Give realistic tasks (add a new medicine, check stock quantity, identify near-expiry items, generate a purchase list). Describe what to accomplish, not where to click.',
        },
        {
          label: 'Step 03 — Observe Without Interfering',
          detail: 'Let participants use the product independently. Watch where they hesitate, misunderstand, make mistakes or take longer than expected. Do not immediately defend your design.',
        },
        {
          label: 'Step 04 — Collect Feedback',
          detail: 'Ask open questions: What was easy? What was difficult? Was anything confusing? What did you expect? Avoid leading questions like "Don’t you think this dashboard is easy to use?"',
        },
        {
          label: 'Step 05 — Analyse and Document',
          detail: 'Bring together observations from all participants. Identify repeated problems, their seriousness and changes that improve the experience (NIST guidance is a useful reference).',
        },
      ],
    },

    // 04. Understanding Customer Feedback
    {
      id: 'm9-l2-s4-h',
      type: 'heading',
      level: 2,
      text: "04. Understanding Customer Feedback — Don't Just Collect Opinions",
    },
    {
      id: 'm9-l2-s4-p1',
      type: 'paragraph',
      text: 'Founder, there is something I want you to understand very carefully. Not every customer suggestion should become a product feature. Imagine you show your pharmacy application to ten owners: one says "Add AI", another says "Make the dashboard colourful", a third says "I need WhatsApp notifications", and a fourth says "I don’t need another application—I already have billing software." Should you immediately add AI, redesign the dashboard and build WhatsApp integration? No. You must first understand what is behind the feedback.',
    },
    {
      id: 'm9-l2-s4-list1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Level 01 — Opinions:** Example: "I think this application is good." An opinion tells you what someone says, but does not necessarily prove they need the product.',
        '**Level 02 — Observed Behaviour:** Example: The owner struggles to find the expiry report and repeatedly asks for assistance. This provides evidence of a usability problem.',
        '**Level 03 — Existing Behaviour and Commitment:** Example: The owner currently spends money on a separate inventory service or agrees to participate in a genuine pilot. Stronger evidence that the problem matters.',
        '**Level 04 — Actual Usage and Retention:** Example: The owner continues using the application, regularly checks stock and relies on its expiry alerts. Evidence that the product may be delivering ongoing value.',
      ],
    },
    {
      id: 'm9-l2-s4-p2',
      type: 'paragraph',
      text: 'These are not universal scientific grades of evidence, but a useful way to think critically about feedback. Instead of asking "Would you use this product?", try asking: How do you currently solve this problem? When did you last experience it? What did you do? How much time or money did it cost? What do you dislike about your current solution? What would make you change your existing process?',
    },
    {
      id: 'm9-l2-s4-note',
      type: 'note',
      label: 'The Important Principle',
      text: '**Pay attention to what customers actually do,** not only what they say they might do.',
    },

    // 05. Product Iteration
    {
      id: 'm9-l2-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Product Iteration — Why the First Version Is Rarely the Final Version',
    },
    {
      id: 'm9-l2-s5-p1',
      type: 'paragraph',
      text: 'Let’s say you release the first version of your application and customers start using it. You discover the registration process is too long, the dashboard is confusing, important information is missing, notifications arrive at inconvenient times and users abandon a process. Should you ignore the feedback because development is already complete? Absolutely not. You improve the product. This is called **Product Iteration**: the repeated process of making changes to a product based on testing, customer feedback, performance data and new learning.',
    },
    {
      id: 'm9-l2-s5-p2',
      type: 'paragraph',
      text: 'Think about the process: **Build → Test → Learn → Improve → Test Again**. For example, in a pharmacy application: Version 1 lets owners record stock; feedback shows manual entry is slow; Version 2 improves data entry and adds search; new feedback asks for faster low-stock alerts; Version 3 adds low-stock alerts and organised views; Version 4 improves notification preferences. The important point is not how many versions you release, but whether each iteration solves a meaningful problem.',
    },
    {
      id: 'm9-l2-s5-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Corrective Improvement:** Fixing an existing problem (e.g., correcting an error that displays an incorrect stock quantity).',
        '**2. Usability Improvement:** Making the product easier to understand and use (e.g., simplifying the medicine-entry process).',
        '**3. Value Enhancement:** Adding or improving a capability that creates meaningful customer value (e.g., introducing a useful expiry-management report).',
      ],
    },
    {
      id: 'm9-l2-s5-p3',
      type: 'paragraph',
      text: 'Not every improvement requires a new feature. Sometimes removing an unnecessary step creates more value than adding another capability.',
    },

    // 06. Prioritising Product Improvements
    {
      id: 'm9-l2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Prioritising Product Improvements',
    },
    {
      id: 'm9-l2-s6-p1',
      type: 'paragraph',
      text: 'Once feedback starts coming in, you may have dozens of possible improvements, but your resources are limited. Evaluate each potential improvement through three dimensions: **Impact** (how much value will the change create?), **Urgency** (how important is it to address now?), and **Effort** (how much time, money and technical work will it require?).',
    },
    {
      id: 'm9-l2-s6-table',
      type: 'table',
      headers: ['Improvement', 'Impact', 'Urgency', 'Effort'],
      rows: [
        ['Fix incorrect stock calculation', 'High', 'High', 'Medium'],
        ['Improve dashboard colours', 'Low', 'Low', 'Low'],
        ['Simplify stock entry', 'High', 'High', 'Medium'],
        ['Add advanced AI reports', 'Unproven', 'Low', 'High'],
      ],
    },
    {
      id: 'm9-l2-s6-p2',
      type: 'paragraph',
      text: 'Fixing incorrect stock calculations should receive immediate attention—a visually attractive dashboard should not take priority over a feature that produces incorrect business information. **The Founder Rule:** Prioritise improvements that solve repeated customer problems, remove usage barriers, improve reliability or safety, support the main purpose and have reasonable implementation cost. Also consider legal, security and safety requirements immediately even if they affect relatively few users.',
    },

    // 07. Product Performance Metrics
    {
      id: 'm9-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Product Performance Metrics — Measure What Matters',
    },
    {
      id: 'm9-l2-s7-p1',
      type: 'paragraph',
      text: 'A **product metric** is a measurable indicator used to understand a product’s performance, customer behaviour or business outcomes. A common mistake is measuring only downloads or registrations: Application A with 10,000 downloads where most users leave delivers less consistent value than Application B with 2,000 downloads used regularly.',
    },
    {
      id: 'm9-l2-s7-f1',
      type: 'formula',
      label: 'A. Activation Rate — Users Completing First Meaningful Action',
      lines: [
        {
          label: 'Example: 40 of 100 registered pharmacy users add their first medicine and complete setup',
          expression: 'Activation Rate = (40 ÷ 100) × 100 = 40%',
          tone: 'blue',
        },
      ],
    },
    {
      id: 'm9-l2-s7-f2',
      type: 'formula',
      label: 'B. Retention Rate — Users Returning After Initial Period',
      lines: [
        {
          label: 'Example: 60 of 100 users remain active after 30 days under defined criteria',
          expression: 'Retention Rate = (60 ÷ 100) × 100 = 60%',
          tone: 'green',
        },
      ],
    },
    {
      id: 'm9-l2-s7-f3',
      type: 'formula',
      label: 'C. Customer Churn Rate — Customers Stopping Use or Payment',
      lines: [
        {
          label: 'Example: 20 of 200 paying customers cancel during the month',
          expression: 'Customer Churn Rate = (20 ÷ 200) × 100 = 10%',
          tone: 'white',
        },
      ],
    },
    {
      id: 'm9-l2-s7-f4',
      type: 'formula',
      label: 'D. Conversion Rate — Users Completing a Desired Action',
      lines: [
        {
          label: 'Example: 50 of 1,000 product page visitors purchase or subscribe',
          expression: 'Conversion Rate = (50 ÷ 1,000) × 100 = 5%',
          tone: 'blue',
        },
      ],
    },
    {
      id: 'm9-l2-s7-f5',
      type: 'formula',
      label: 'E. CSAT & F. Net Promoter Score (NPS)',
      lines: [
        {
          label: 'CSAT rates experience on a 5-point scale; NPS (9–10 Promoters, 7–8 Passives, 0–6 Detractors) ranges −100 to +100',
          expression: 'NPS = % Promoters − % Detractors',
          tone: 'green',
        },
      ],
    },
    {
      id: 'm9-l2-s7-table',
      type: 'table',
      headers: ['Metric', 'What It Helps You Understand'],
      rows: [
        ['Activation', 'Are users reaching initial value?'],
        ['Retention', 'Are users returning?'],
        ['Churn', 'Are customers leaving?'],
        ['Conversion', 'Are users completing desired actions?'],
        ['CSAT', 'Are customers satisfied?'],
        ['NPS', 'Are customers willing to recommend?'],
      ],
    },
    {
      id: 'm9-l2-s7-note',
      type: 'note',
      label: 'Founder Lesson',
      text: '**Do not collect metrics just to create impressive dashboards.** Use them to make better product decisions.',
    },

    // 08. What Is Product-Market Fit?
    {
      id: 'm9-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. What Is Product-Market Fit?',
    },
    {
      id: 'm9-l2-s8-p1',
      type: 'paragraph',
      text: '**Product-Market Fit (PMF)**—popularised by Marc Andreessen—describes a situation in which a product satisfies a meaningful market need and customers demonstrate strong, sustained demand for it. Don’t treat PMF as a single certificate or number; understand it through multiple forms of evidence. If 100 pharmacies sign up and 70 stop after one month, that is not PMF. If more pharmacies complete onboarding, use it repeatedly, depend on its stock information, pay for its value and refer peers, those are stronger indicators of approaching PMF.',
    },
    {
      id: 'm9-l2-s8-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Strong Customer Need:** Your product solves a problem customers consider important.',
        '**2. Repeated Usage:** Customers continue using the product because it provides ongoing value.',
        '**3. Customer Retention:** A meaningful proportion of customers remain active over time.',
        '**4. Willingness to Pay:** Customers demonstrate willingness to exchange money for the value received (where a paid model is intended).',
        '**5. Organic Recommendation:** Satisfied customers recommend the product or bring other potential customers to it.',
      ],
    },
    {
      id: 'm9-l2-s8-note',
      type: 'note',
      variant: 'amber',
      label: 'A Very Important Founder Lesson',
      text: 'Do not confuse these things: **getting funding, having a large number of downloads, having a beautiful website, or receiving compliments is NOT proof of product-market fit.** Look for sustained customer behaviour and evidence of real value. Y Combinator’s guidance repeatedly emphasises understanding customer problems, launching, learning and iterating.',
    },

    // 09. Problem-Solution Fit vs PMF vs Business Model Fit
    {
      id: 'm9-l2-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Product-Market Fit Is Not the Same as Problem-Solution Fit',
    },
    {
      id: 'm9-l2-s9-table',
      type: 'table',
      headers: ['Stage / Fit', 'Core Question', 'Pharmacy Software Example'],
      rows: [
        ['Problem-Solution Fit', 'Can this solution address the problem?', 'Proposed software helps pharmacies monitor expiry dates.'],
        ['Product-Market Fit', 'Do customers genuinely want and value this product?', 'Pharmacies adopt it, use it repeatedly, remain customers and pay for it.'],
        ['Business Model Fit', 'Can the business deliver that value sustainably?', 'Subscription revenue covers development, infrastructure, support and operations.'],
      ],
    },
    {
      id: 'm9-l2-s9-p1',
      type: 'paragraph',
      text: 'You may have a useful product without a sustainable business model. Likewise, a potentially profitable business model cannot compensate for a product nobody wants.',
    },

    // 10. Pivot, Persevere or Improve?
    {
      id: 'm9-l2-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Pivot, Persevere or Improve?',
    },
    {
      id: 'm9-l2-s10-p1',
      type: 'paragraph',
      text: 'If your product is not performing as expected—customers are not returning, features are ignored or paid users are too few—there are three broad responses:',
    },
    {
      id: 'm9-l2-s10-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**A. Persevere:** Continuing with the current direction because available evidence shows the core problem and product approach are worth pursuing (e.g., customers rely on expiry alerts and ask for improvements).',
        '**B. Improve:** Making targeted changes to the existing product without changing its underlying direction (e.g., simplifying a confusing dashboard and onboarding).',
        '**C. Pivot:** A significant change in strategy based on learning and evidence—changing target customer, problem, product offering, distribution channel or revenue model (e.g., shifting from single pharmacies to healthcare distributors after validating a more urgent multi-retailer stock problem).',
      ],
    },
    {
      id: 'm9-l2-s10-p2',
      type: 'paragraph',
      text: 'Do not pivot just because something is difficult or after one negative review. Investigate whether the problem is important, the customer segment is right, the product is usable, pricing is a barrier, and whether the issue is temporary or structural. **A smart founder does not change direction randomly. A smart founder changes direction when evidence justifies it.**',
    },

    // 11. Real Companies
    {
      id: 'm9-l2-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Real Companies — Learning Through Product Evolution',
    },
    {
      id: 'm9-l2-s11-ex1',
      type: 'example',
      company: 'Dropbox',
      title: 'Case Study 01 — Demonstrating Value Before Building Everything',
      text: 'Dropbox’s early team used a demonstration video to explain how file synchronisation would work before building the complete product experience, communicating intended value and validating early customer interest to guide priorities.',
    },
    {
      id: 'm9-l2-s11-ex2',
      type: 'example',
      company: 'Airbnb',
      title: 'Case Study 02 — Learning From Real Customer Behaviour',
      text: 'Airbnb’s founders worked closely with early hosts and guests and identified practical experience improvements—including better-quality listing photographs—showing that small experience improvements influence customer confidence.',
    },
    {
      id: 'm9-l2-s11-ex3',
      type: 'example',
      company: 'Slack',
      title: 'Case Study 03 — Product Learning Through Its Earlier Work',
      text: 'Slack emerged from an internal communication tool built while the team was developing an online game called Glitch. When the game did not succeed as hoped, the internal tool became the validated foundation of Slack.',
    },
    {
      id: 'm9-l2-s11-ex4',
      type: 'example',
      company: 'Netflix',
      title: 'Case Study 04 — Adapting the Product and Business Over Time',
      text: 'Netflix evolved from DVD-by-mail into a streaming platform and later a major content producer as technology, customer expectations and distribution changed—showing long-term relevance requires continuous adaptation.',
    },

    // 12. Validation Framework
    {
      id: 'm9-l2-s12-h',
      type: 'heading',
      level: 2,
      text: '12. The Product Testing and Validation Framework',
    },
    {
      id: 'm9-l2-s12-flow',
      type: 'flow',
      title: 'Prepare → Select → Test → Observe → Analyse → Prioritise → Iterate → Measure → Validate → Decide',
      steps: [
        { label: '1. Prepare', detail: 'Define the product, target customer and assumptions that need testing.' },
        { label: '2. Select', detail: 'Choose representative users who genuinely match the intended segment.' },
        { label: '3. Test', detail: 'Ask users to complete realistic tasks using your prototype or product.' },
        { label: '4. Observe', detail: 'Record behaviour, confusion, errors, time taken and reactions.' },
        { label: '5. Analyse', detail: 'Identify repeated issues, customer value and patterns in the evidence.' },
        { label: '6. Prioritise', detail: 'Select the most important improvements based on impact, urgency and effort.' },
        { label: '7. Iterate', detail: 'Make changes and test the improved product again.' },
        { label: '8. Measure', detail: 'Track meaningful metrics such as activation, retention, conversion and satisfaction.' },
        { label: '9. Validate', detail: 'Evaluate whether customers repeatedly receive value and show genuine demand.' },
        { label: '10. Decide', detail: 'Persevere, improve or pivot based on the evidence.' },
      ],
    },

    // 13. Founder Application
    {
      id: 'm9-l2-s13-h',
      type: 'heading',
      level: 2,
      text: '13. Founder Application — Your Product Validation Challenge',
    },
    {
      id: 'm9-l2-s13-p1',
      type: 'paragraph',
      text: 'Bring back the Product Definition Brief from Lesson 01 and investigate whether your proposed product can genuinely help someone:',
    },
    {
      id: 'm9-l2-s13-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Step 01 — Select Your Product:** Write down product name, target customer, main problem, primary solution and most important feature.',
        '**Step 02 — Identify Five Potential Users:** Find 5 people who reasonably match your target customer (not just friends). Five participants reveal early issues, though not statistical proof.',
        '**Step 03 — Show Your Product Concept:** Show a paper sketch, wireframe, clickable prototype, working demo or physical sample and assign 1–2 realistic tasks without immediately explaining the interface.',
        '**Step 04 — Collect Honest Feedback:** Ask what they understood, what was difficult, whether it completed the task, how they currently solve it, what to improve and whether they would use it (never pressure positive answers).',
        '**Step 05 — Identify the Main Problems:** Record Observation, Evidence and Possible Improvement in a table.',
        '**Step 06 — Prioritise Three Improvements:** Explain the problem, how many participants faced it, severity, proposed change and why it should be prioritised.',
        '**Step 07 — Prepare Your Product Validation Report:** Include Product Name, Target Customer, Problem, Testing Method, Participants, Tasks, Observed Problems, Feedback, 3 Priority Improvements, Learnings and your Decision (Persevere, Improve or Pivot).',
      ],
    },
    {
      id: 'm9-l2-s13-note',
      type: 'note',
      label: 'A Personal Challenge From Me',
      text: '**Do not try to prove that your product is perfect. Try to discover where it is weak.** Respect participants, ask permission before recording, protect personal info and never collect confidential data. **Your job as a founder is not to make everyone say your idea is brilliant—it is to learn whether your product deserves to exist in the market.**',
    },

    // Founder's Final Thought
    {
      id: 'm9-l2-final-h',
      type: 'heading',
      level: 2,
      text: "Founder's Final Thought",
    },
    {
      id: 'm9-l2-final-note',
      type: 'note',
      variant: 'amber',
      label: "Founder's Final Thought · Satyajit Das",
      text: '**Never become so attached to your product that you stop listening to your customers.** Your first version may be wrong, your second may still need improvement, and your direction may even change. Complete your assignment honestly—the evidence you collect will be more valuable than positive feedback. **Keep learning. Keep testing. Keep improving.** — **Satyajit Das**, Founder, EPEEX',
    },
  ],
  summary: [
    'Product testing helps identify defects, usability problems and gaps between customer needs and product performance.',
    'Quality Assurance, Usability Testing and Product Validation evaluate different aspects of a product.',
    'Representative users and realistic tasks help reveal genuine usability problems.',
    'Customer feedback must be examined alongside actual behaviour and evidence.',
    'Product iteration improves a product through repeated testing and learning.',
    'Feature improvements should be prioritised according to customer value, urgency, effort and risk.',
    'Activation, retention, churn, conversion, CSAT and NPS help measure different aspects of product performance.',
    'Product-Market Fit means that a product demonstrates meaningful value and sustained demand within a target market.',
    'Problem-Solution Fit, Product-Market Fit and Business Model Fit represent different stages of business validation.',
    'Founders should persevere, improve or pivot based on evidence rather than personal attachment.',
  ],
  references: [],
};

export const MODULE_09_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision: Product Development',
  description:
    'Connect everything from Module 09: product vs feature vs experience, requirements, UX/UI design, MoSCoW/RICE prioritisation, testing, iteration, product metrics, and Product-Market Fit.',
  readingTime: 10,
  contentBlocks: [
    // Welcome
    {
      id: 'm9-sr-intro-h',
      type: 'heading',
      level: 2,
      text: 'Welcome Back, Founder!',
    },
    {
      id: 'm9-sr-intro-note',
      type: 'note',
      label: 'Milestone · 9 Modules Completed',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** First of all, congratulations! You have now completed 9 modules of EPEEX.",
    },
    {
      id: 'm9-sr-intro-p1',
      type: 'paragraph',
      text: 'Take a moment to recognise your progress. You started this journey by understanding how entrepreneurs think, how businesses create value, how opportunities are discovered and how business models work. Now, you have also learned how to transform an idea into a product, test it and improve it through customer feedback. That’s an important step in your entrepreneurial journey. Let’s bring everything together.',
    },

    // 01. Understand Product Development
    {
      id: 'm9-sr-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Understand Product Development',
    },
    {
      id: 'm9-sr-s1-p1',
      type: 'paragraph',
      text: 'Product development is the process of transforming a customer problem or opportunity into a useful, usable and valuable product. You learned the difference between:',
    },
    {
      id: 'm9-sr-s1-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Product:** The complete offering.',
        '**Feature:** An individual capability of the product.',
        '**Product Experience:** How customers interact with and experience the product.',
      ],
    },
    {
      id: 'm9-sr-s1-note',
      type: 'note',
      label: 'Remember',
      text: '**More features do not automatically create a better product.** The real objective is to deliver meaningful customer value.',
    },

    // 02. Start With the Customer Problem
    {
      id: 'm9-sr-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Start With the Customer Problem',
    },
    {
      id: 'm9-sr-s2-p1',
      type: 'paragraph',
      text: 'A strong product begins with understanding the people who will use it. You learned to identify target customers, their problems and needs, existing alternatives, their expectations and the value your product should deliver. Avoid building something simply because you find it interesting—build around a problem that matters to customers.',
    },

    // 03. Translate Problems Into Product Requirements
    {
      id: 'm9-sr-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Translate Problems Into Product Requirements',
    },
    {
      id: 'm9-sr-s3-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Functional Requirements:** What the product must do.',
        '**Non-Functional Requirements:** How well the product should operate, including performance, reliability, security and accessibility.',
      ],
    },
    {
      id: 'm9-sr-s3-p1',
      type: 'paragraph',
      text: 'A product must not only perform its functions but also deliver a dependable experience.',
    },

    // 04. Understand Product Design
    {
      id: 'm9-sr-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Understand Product Design',
    },
    {
      id: 'm9-sr-s4-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**UX Design** — Overall user experience.',
        '**UI Design** — Visual and interactive interface.',
        '**Accessibility** — Making products usable by different people.',
        '**Physical Product Design** — Materials, shape, safety and engineering considerations.',
      ],
    },
    {
      id: 'm9-sr-s4-p1',
      type: 'paragraph',
      text: 'A successful product should be useful, understandable and appropriate for its intended users.',
    },

    // 05. Learn the Product Development Process
    {
      id: 'm9-sr-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Learn the Product Development Process',
    },
    {
      id: 'm9-sr-s5-list',
      type: 'list',
      style: 'numbered',
      items: [
        'Opportunity and Problem Definition.',
        'Product Concept and Requirements.',
        'Product Design and Architecture.',
        'Development and Engineering.',
        'Quality, Testing and Validation.',
        'Launch Preparation and Improvement.',
      ],
    },
    {
      id: 'm9-sr-s5-p1',
      type: 'paragraph',
      text: 'You also learned how product teams collaborate through product managers, designers, developers, QA specialists and other professionals.',
    },

    // 06. Prioritise the Right Features
    {
      id: 'm9-sr-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Prioritise the Right Features',
    },
    {
      id: 'm9-sr-s6-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**MoSCoW:** Must Have, Should Have, Could Have, Won’t Have Now.',
        '**RICE:** Reach, Impact, Confidence and Effort.',
        '**Value vs Effort:** Compare expected customer value with development effort.',
      ],
    },
    {
      id: 'm9-sr-s6-p1',
      type: 'paragraph',
      text: 'Your resources are limited. Choose features based on customer value and evidence, not excitement.',
    },

    // 07. Test Before You Scale
    {
      id: 'm9-sr-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Test Before You Scale',
    },
    {
      id: 'm9-sr-s7-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Quality Assurance:** Does the product meet its requirements?',
        '**Usability Testing:** Can customers use it effectively?',
        '**Product Validation:** Does it genuinely solve a meaningful customer problem?',
      ],
    },
    {
      id: 'm9-sr-s7-p1',
      type: 'paragraph',
      text: 'You also learned how to select representative participants, define testing tasks, observe behaviour and collect honest feedback.',
    },

    // 08. Learn From Feedback and Iterate
    {
      id: 'm9-sr-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Learn From Feedback and Iterate',
    },
    {
      id: 'm9-sr-s8-p1',
      type: 'paragraph',
      text: 'Customer feedback should guide improvement, but not every suggestion deserves immediate implementation. Examine customer opinions, observed behaviour, existing customer actions and actual product usage and retention. Product iteration follows: **Build → Test → Learn → Improve → Test Again**. A founder must be willing to improve the product instead of becoming emotionally attached to the first version.',
    },

    // 09. Measure Product Performance
    {
      id: 'm9-sr-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Measure Product Performance',
    },
    {
      id: 'm9-sr-s9-table',
      type: 'table',
      headers: ['Metric', 'What It Measures'],
      rows: [
        ['Activation', 'Initial meaningful product usage'],
        ['Retention', 'Users returning over time'],
        ['Churn', 'Customers leaving'],
        ['Conversion', 'Completion of a desired action'],
        ['CSAT', 'Customer satisfaction'],
        ['NPS', 'Willingness to recommend'],
      ],
    },
    {
      id: 'm9-sr-s9-p1',
      type: 'paragraph',
      text: 'Do not measure numbers just to create impressive dashboards. Measure what helps you make better decisions.',
    },

    // 10. Understand Product-Market Fit
    {
      id: 'm9-sr-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Understand Product-Market Fit',
    },
    {
      id: 'm9-sr-s10-p1',
      type: 'paragraph',
      text: 'Product-Market Fit means your product demonstrates meaningful value and sustained demand within a defined market:',
    },
    {
      id: 'm9-sr-s10-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Problem-Solution Fit:** Does the proposed solution address the problem?',
        '**Product-Market Fit:** Do customers genuinely want and value the product?',
        '**Business Model Fit:** Can the business deliver that value sustainably?',
      ],
    },
    {
      id: 'm9-sr-s10-p2',
      type: 'paragraph',
      text: 'Three possible responses to product learning: **Persevere**, **Improve**, or **Pivot**. Make these decisions using evidence, not emotion.',
    },

    // 11. Learn From Real Companies
    {
      id: 'm9-sr-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Learn From Real Companies',
    },
    {
      id: 'm9-sr-s11-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Apple:** Integrated product experience.',
        '**Dyson:** Engineering and repeated experimentation.',
        '**Tesla:** Hardware and software integration.',
        '**Dropbox:** Demonstrating customer interest.',
        '**Airbnb:** Learning from real customer experiences.',
        '**Slack:** Discovering a new opportunity through earlier product development.',
        '**Netflix:** Adapting products and business models over time.',
      ],
    },
    {
      id: 'm9-sr-s11-p1',
      type: 'paragraph',
      text: 'The goal is not to copy successful companies. It is to understand their decisions and apply the underlying lessons thoughtfully.',
    },

    // Complete Product Development Framework
    {
      id: 'm9-sr-fw-h',
      type: 'heading',
      level: 2,
      text: 'Your Complete Product Development Framework',
    },
    {
      id: 'm9-sr-fw-flow',
      type: 'flow',
      title: 'Problem → Define → Specify → Design → Prioritise → Develop → Test → Observe → Improve → Validate',
      steps: [
        { label: 'Problem → Define', detail: 'Understand the customer problem and define target users.' },
        { label: 'Specify → Design', detail: 'Translate needs into requirements and usable UX/UI.' },
        { label: 'Prioritise → Develop', detail: 'Focus on high-value features and build.' },
        { label: 'Test → Observe', detail: 'Watch real users complete tasks and gather evidence.' },
        { label: 'Improve → Validate', detail: 'Iterate until customers repeatedly receive real value.' },
      ],
    },

    // Founder Reflection
    {
      id: 'm9-sr-ref-h',
      type: 'heading',
      level: 2,
      text: 'Founder Reflection',
    },
    {
      id: 'm9-sr-ref-list',
      type: 'list',
      style: 'numbered',
      items: [
        'Why should a founder understand customers before developing a product?',
        'What is the difference between a product and its features?',
        'Why is a technically working product not necessarily a successful product?',
        'How can customer feedback improve a product?',
        'Why is product-market fit more than just downloads or registrations?',
        'When should a founder improve a product, persevere or pivot?',
      ],
    },
    {
      id: 'm9-sr-ref-p1',
      type: 'paragraph',
      text: 'Don’t worry about memorising every definition. Focus on understanding how these concepts connect. If you completed both assignments, you should now have a **Product Definition Brief** and a **Product Validation Report**. Keep them together—they will become useful reference documents as your entrepreneurial journey progresses.',
    },

    // A Personal Message From Me
    {
      id: 'm9-sr-msg-h',
      type: 'heading',
      level: 2,
      text: 'A Personal Message From Satyajit',
    },
    {
      id: 'm9-sr-msg-note',
      type: 'note',
      label: 'Hats Off · Consistency',
      text: 'Founder, I want you to appreciate how far you have come. Nine modules ago, we started with a simple question: What does it actually mean to think like an entrepreneur? Today, you have explored how to identify a problem, understand customers, evaluate opportunities, design a business model and develop a product. Completing lessons is only one part of learning—your ability to observe, question, experiment and apply what you learn will make the difference. **Hats off to your consistency, Founder. Keep going.**',
    },
    {
      id: 'm9-sr-next-note',
      type: 'note',
      variant: 'amber',
      label: 'Next Stop: Module 10 — Competitive Strategy',
      text: '**How will your business compete in a market where other companies are already offering solutions?** In the next module, we will explore competitors, competitive advantages, differentiation, market positioning and strategic decisions. Because building a good product is important—but understanding how to compete and create a distinctive position in the market is equally important. I’ll see you in Module 10, Founder.',
    },
  ],
  references: [],
};
