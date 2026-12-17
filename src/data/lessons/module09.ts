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
  readingTime: 20,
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
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** In Lesson 01, we learned how to transform a customer problem into a product concept—covering requirements, design, feature prioritisation and the development process.",
    },
    {
      id: 'm9-l2-intro-p2',
      type: 'paragraph',
      text: 'Now imagine that you have developed the first working version of your product. Your team believes it is ready, the design looks good and you are excited to introduce it to customers. But you have not yet established whether customers can actually use it, whether it solves their problem effectively or whether they would choose it over existing alternatives.',
    },
    {
      id: 'm9-l2-intro-note',
      type: 'note',
      label: 'Core Principle',
      text: "**A product is not validated because you have built it.** It is validated through evidence that it works for the people it is intended to serve. Instead of defending your product, examine it. Instead of avoiding criticism, learn from it.",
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
      text: 'Suppose you build a pharmacy inventory platform with medicine inventory, expiry alerts, purchase records, stock reports and supplier management. You test it yourself and everything works. Then you give it to five pharmacy owners: one cannot understand the dashboard, another finds stock-entry too complicated, a third wants expiry alerts on WhatsApp, and another does not want to enter every medicine manually.',
    },
    {
      id: 'm9-l2-s1-p2',
      type: 'paragraph',
      text: '**Product Testing** is the process of evaluating a product under defined conditions to identify defects, measure performance, understand usability and determine whether it meets its intended requirements. It answers five questions:',
    },
    {
      id: 'm9-l2-s1-list',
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
      id: 'm9-l2-s1-p3',
      type: 'paragraph',
      text: 'A product can be technically functional yet commercially unsuccessful—either because it solves an unimportant problem or because it is too difficult to use.',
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
      id: 'm9-l2-s2-h3-a',
      type: 'heading',
      level: 3,
      text: 'A. Quality Assurance (QA) Testing',
    },
    {
      id: 'm9-l2-s2-pa',
      type: 'paragraph',
      text: 'Quality Assurance focuses on whether the product meets its defined quality requirements and whether defects can be prevented or identified—including functional, performance, security, compatibility, regression and reliability testing. For example, a QA tester checks whether the pharmacy app saves the right quantity, handles invalid numbers, blocks unauthorised access and keeps working after new updates.',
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
      text: 'Usability testing evaluates how effectively real or representative users can interact with a product to complete specific tasks. NIST describes usability in terms of **Effectiveness** (can the user complete the task?), **Efficiency** (how much time and effort does it take?), and **Satisfaction** (how does the user feel about the experience?). Give a pharmacy owner a task like "Find medicines expiring within 30 days" and observe without immediately guiding them.',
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
      text: 'Product validation examines whether the proposed product is appropriate for the intended customer and genuinely solves an important problem—whether customers prefer it over alternatives, are willing to adopt it and will pay for it. Software can pass QA and usability testing yet fail validation if owners feel their existing billing system is already sufficient.',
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
      text: 'You do not need a fully developed product to begin usability testing—a prototype (paper sketch, clickable design, basic website, working version or physical sample) is enough. Follow the five-step process:',
    },
    {
      id: 'm9-l2-s3-flow',
      type: 'flow',
      title: 'The Five-Step Usability Testing Process',
      steps: [
        {
          label: 'Step 01 — Select the Right Participants',
          detail: 'Choose people who represent your intended customers (e.g., actual pharmacy owners, not only college friends).',
        },
        {
          label: 'Step 02 — Define the Testing Tasks',
          detail: 'Give realistic tasks describing what to accomplish (e.g., add a medicine, check stock, find near-expiry items)—not where to click.',
        },
        {
          label: 'Step 03 — Observe Without Interfering',
          detail: 'Watch where users hesitate, misunderstand or make mistakes. Do not defend your design or explain how it works.',
        },
        {
          label: 'Step 04 — Collect Feedback',
          detail: 'Ask open questions (what was easy, difficult, confusing or expected). Avoid leading questions like "Don’t you think this is easy?"',
        },
        {
          label: 'Step 05 — Analyse and Document',
          detail: 'Combine observations across participants to spot repeated issues, their severity and needed improvements.',
        },
      ],
    },

    // 04. Understanding Customer Feedback — Don't Just Collect Opinions
    {
      id: 'm9-l2-s4-h',
      type: 'heading',
      level: 2,
      text: "04. Understanding Customer Feedback — Don't Just Collect Opinions",
    },
    {
      id: 'm9-l2-s4-p1',
      type: 'paragraph',
      text: 'Not every customer suggestion ("Add AI", "Make it colourful", "Add WhatsApp") should immediately become a feature. Examine what lies behind the feedback using four levels:',
    },
    {
      id: 'm9-l2-s4-list1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Level 01 — Opinions:** "I think this application is good." Tells you what someone says, not whether they need it.',
        '**Level 02 — Observed Behaviour:** The owner struggles to find the expiry report and repeatedly asks for help. Evidence of a usability issue.',
        '**Level 03 — Existing Behaviour & Commitment:** The owner already pays for another inventory tool or joins a genuine pilot. Stronger evidence the problem matters.',
        '**Level 04 — Actual Usage & Retention:** The owner keeps using the app, checks stock regularly and relies on expiry alerts. Evidence of ongoing value.',
      ],
    },
    {
      id: 'm9-l2-s4-p2',
      type: 'paragraph',
      text: 'Instead of asking "Would you use this product?", ask: How do you currently solve this problem? When did you last experience it? What did it cost in time or money? What do you dislike about your current solution?',
    },
    {
      id: 'm9-l2-s4-note',
      type: 'note',
      label: 'Important Principle',
      text: '**Pay attention to what customers actually do,** not only what they say they might do.',
    },

    // 05. Product Iteration — Why the First Version Is Rarely the Final Version
    {
      id: 'm9-l2-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Product Iteration — Why the First Version Is Rarely the Final Version',
    },
    {
      id: 'm9-l2-s5-p1',
      type: 'paragraph',
      text: '**Product Iteration** is the repeated process of making changes to a product based on testing, customer feedback, performance data and new learning: **Build → Test → Learn → Improve → Test Again**.',
    },
    {
      id: 'm9-l2-s5-p2',
      type: 'paragraph',
      text: 'For example, Version 1 of a pharmacy app records stock; owners find manual entry slow, so Version 2 adds faster search; Version 3 adds low-stock alerts; Version 4 refines notification preferences. Three common types of product changes:',
    },
    {
      id: 'm9-l2-s5-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Corrective Improvement:** Fixing an existing problem (e.g., correcting a wrong stock-quantity calculation).',
        '**Usability Improvement:** Making the product easier to understand and use (e.g., simplifying medicine entry).',
        '**Value Enhancement:** Adding or improving a capability that creates meaningful value (e.g., an expiry-management report).',
      ],
    },
    {
      id: 'm9-l2-s5-p3',
      type: 'paragraph',
      text: 'Not every improvement requires a new feature—sometimes removing an unnecessary step creates more value than adding another capability.',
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
      text: 'Because resources are limited, evaluate each improvement across three dimensions: **Impact** (value for customers), **Urgency** (importance of fixing now), and **Effort** (time, money and technical work).',
    },
    {
      id: 'm9-l2-s6-table',
      type: 'table',
      headers: ['Improvement', 'Impact', 'Urgency', 'Effort'],
      rows: [
        ['Fix incorrect stock calculation', 'High', 'High', 'Medium'],
        ['Simplify stock entry', 'High', 'High', 'Medium'],
        ['Improve dashboard colours', 'Low', 'Low', 'Low'],
        ['Add advanced AI reports', 'Unproven', 'Low', 'High'],
      ],
    },
    {
      id: 'm9-l2-s6-p2',
      type: 'paragraph',
      text: 'Prioritise changes that solve repeated customer problems, remove usage barriers, improve reliability or safety, support the main purpose and have reasonable cost. Serious legal, security or safety issues require immediate attention even if they affect relatively few users.',
    },

    // 07. Product Performance Metrics — Measure What Matters
    {
      id: 'm9-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Product Performance Metrics — Measure What Matters',
    },
    {
      id: 'm9-l2-s7-p1',
      type: 'paragraph',
      text: 'Measuring only downloads or registrations is misleading: an app with 10,000 downloads that everyone abandons delivers less sustained value than an app with 2,000 downloads used regularly. Track meaningful **Product Metrics**:',
    },
    {
      id: 'm9-l2-s7-f1',
      type: 'formula',
      label: 'A. Activation Rate — Users Completing First Meaningful Action',
      lines: [
        {
          label: 'Example: 40 of 100 registered pharmacy users add their first medicine',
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
          label: 'Example: 60 of 100 users remain active after 30 days',
          expression: 'Retention Rate = (60 ÷ 100) × 100 = 60%',
          tone: 'green',
        },
      ],
    },
    {
      id: 'm9-l2-s7-f3',
      type: 'formula',
      label: 'C. Customer Churn Rate — Customers Leaving in a Period',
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
      label: 'D. Conversion Rate — Users Completing Desired Action',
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
          label: 'CSAT uses a 5-point satisfaction scale; NPS ranges from −100 to +100',
          expression: 'NPS = % Promoters (9–10) − % Detractors (0–6)',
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
      text: '**Product-Market Fit (PMF)**—popularised by Marc Andreessen—describes a situation in which a product satisfies a meaningful market need and customers demonstrate strong, sustained demand for it. If 100 pharmacies sign up and 70 leave within a month, you do not have PMF. If pharmacies complete onboarding, use it repeatedly, depend on its stock alerts, pay for it and refer peers, you are approaching PMF.',
    },
    {
      id: 'm9-l2-s8-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Strong Customer Need:** Solves a problem customers consider important.',
        '**Repeated Usage:** Customers continue using the product for ongoing value.',
        '**Customer Retention:** A meaningful proportion remain active over time.',
        '**Willingness to Pay:** Customers pay for the value received (where a paid model is intended).',
        '**Organic Recommendation:** Satisfied customers refer other potential customers.',
      ],
    },
    {
      id: 'm9-l2-s8-note',
      type: 'note',
      variant: 'amber',
      label: 'Very Important Founder Lesson',
      text: '**Getting funding, high downloads, a beautiful website or polite compliments are NOT proof of product-market fit.** Look for sustained customer behaviour and evidence of real value (as Y Combinator emphasises: understand customer problems, launch, learn and iterate).',
    },

    // 09. Product-Market Fit Is Not the Same as Problem-Solution Fit
    {
      id: 'm9-l2-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Problem-Solution Fit vs Product-Market Fit vs Business Model Fit',
    },
    {
      id: 'm9-l2-s9-table',
      type: 'table',
      headers: ['Stage / Fit', 'Core Question', 'Pharmacy Software Example'],
      rows: [
        ['Problem-Solution Fit', 'Can this solution address the problem?', 'Software helps monitor medicine expiry dates.'],
        ['Product-Market Fit', 'Do customers genuinely want and value this product?', 'Pharmacies adopt it, use it repeatedly and pay for it.'],
        ['Business Model Fit', 'Can the business deliver that value sustainably?', 'Subscription revenue covers development, cloud and support costs.'],
      ],
    },
    {
      id: 'm9-l2-s9-p1',
      type: 'paragraph',
      text: 'You may have a useful product without a sustainable business model; likewise, a profitable-looking model cannot compensate for a product nobody wants.',
    },

    // 10. Pivot, Persevere or Improve?
    {
      id: 'm9-l2-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Pivot, Persevere or Improve?',
    },
    {
      id: 'm9-l2-s10-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**A. Persevere:** Continue with the current direction because evidence shows the core problem and product approach are working (e.g., users rely on expiry alerts and request refinements).',
        '**B. Improve:** Make targeted changes to the existing product without changing its direction (e.g., simplifying a confusing dashboard and onboarding).',
        '**C. Pivot:** Make a significant change in strategy based on evidence—changing target customer, problem, offering, channel or revenue model (e.g., shifting from single pharmacies to healthcare distributors after discovering a more urgent multi-retailer stock problem).',
      ],
    },
    {
      id: 'm9-l2-s10-note',
      type: 'note',
      label: 'Decision Discipline',
      text: '**Do not pivot emotionally after one negative review.** Investigate whether the issue is temporary or structural. A smart founder changes direction when evidence justifies it.',
    },

    // 11. Real Companies — Learning Through Product Evolution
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
      text: 'Dropbox used a short demonstration video to show how file synchronisation would work before building the complete system, validating early customer understanding and demand.',
    },
    {
      id: 'm9-l2-s11-ex2',
      type: 'example',
      company: 'Airbnb',
      title: 'Case Study 02 — Learning From Real Customer Behaviour',
      text: 'Airbnb founders worked closely with early hosts and guests and discovered that better-quality listing photographs significantly improved confidence and bookings.',
    },
    {
      id: 'm9-l2-s11-ex3',
      type: 'example',
      company: 'Slack',
      title: 'Case Study 03 — Product Learning Through Earlier Work',
      text: 'Slack began as an internal communication tool built while the team was developing an online game (Glitch). When the game struggled, the internal tool became a validated new company.',
    },
    {
      id: 'm9-l2-s11-ex4',
      type: 'example',
      company: 'Netflix',
      title: 'Case Study 04 — Adapting the Product and Business Over Time',
      text: 'Netflix evolved from DVD-by-mail to streaming and original content production as technology, customer expectations and distribution changed.',
    },

    // 12. The Product Testing and Validation Framework
    {
      id: 'm9-l2-s12-h',
      type: 'heading',
      level: 2,
      text: '12. The Product Testing and Validation Framework',
    },
    {
      id: 'm9-l2-s12-flow',
      type: 'flow',
      title: "The Founder's Product Validation Framework",
      steps: [
        { label: '1. Prepare', detail: 'Define the product, target customer and assumptions to test.' },
        { label: '2. Select', detail: 'Choose representative users matching your target segment.' },
        { label: '3. Test', detail: 'Ask users to complete realistic tasks with your prototype or product.' },
        { label: '4. Observe', detail: 'Record behaviour, confusion, errors, time taken and reactions.' },
        { label: '5. Analyse', detail: 'Identify repeated issues, customer value and evidence patterns.' },
        { label: '6. Prioritise', detail: 'Select top improvements by impact, urgency and effort.' },
        { label: '7. Iterate', detail: 'Make changes and test the improved product again.' },
        { label: '8. Measure', detail: 'Track activation, retention, conversion and satisfaction.' },
        { label: '9. Validate', detail: 'Evaluate whether customers repeatedly get value and show real demand.' },
        { label: '10. Decide', detail: 'Persevere, improve or pivot based on the evidence.' },
      ],
    },

    // 13. Founder Application — Your Product Validation Challenge
    {
      id: 'm9-l2-s13-h',
      type: 'heading',
      level: 2,
      text: '13. Founder Application — Your Product Validation Challenge',
    },
    {
      id: 'm9-l2-s13-p1',
      type: 'paragraph',
      text: 'Bring back the Product Definition Brief from Lesson 01 and test whether your proposed product genuinely helps real people:',
    },
    {
      id: 'm9-l2-s13-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Step 01 — Select Your Product:** Write down product name, target customer, main problem, primary solution and most important feature.',
        '**Step 02 — Identify Five Potential Users:** Speak with 5 people who genuinely match your target customer (not just friends). Five users reveal early issues, though not statistical proof.',
        '**Step 03 — Show Your Product Concept:** Show a sketch, wireframe, clickable prototype, demo or physical sample and assign 1–2 realistic tasks without guiding them.',
        '**Step 04 — Collect Honest Feedback:** Ask what they understood, what was difficult, whether it solved the task, how they solve it today, what to improve and whether they would use it.',
        '**Step 05 — Identify the Main Problems:** Record Observation, Evidence and Possible Improvement in a table.',
        '**Step 06 — Prioritise Three Improvements:** Explain the problem, how many users faced it, severity, proposed fix and why it comes first.',
        '**Step 07 — Prepare Your Product Validation Report:** Document all 11 items ending with your evidence-based decision: **Persevere, Improve or Pivot**.',
      ],
    },
    {
      id: 'm9-l2-s13-note',
      type: 'note',
      label: 'A Personal Challenge From Me',
      text: '**Do not try to prove that your product is perfect—try to discover where it is weak.** Respect participants, ask permission before recording and never collect confidential data. Your job is to learn whether your product deserves to exist in the market.',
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
      label: "Founder's Final Thought",
      text: "**Never become so attached to your product that you stop listening to your customers.** Your first version may be wrong, your second may still need improvement, and your direction may even change. **Keep learning. Keep testing. Keep improving.** — **Satyajit Das**, Founder, EPEEX",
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
  readingTime: 9,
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
      text: 'Take a moment to recognise your progress. You started this journey by understanding how entrepreneurs think, how businesses create value, how opportunities are discovered and how business models work. Now, you have also learned how to transform an idea into a product, test it and improve it through customer feedback. Let’s bring everything together.',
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
      text: 'A strong product begins with understanding the people who will use it: target customers, their problems and needs, existing alternatives, their expectations and the value your product should deliver. Avoid building something simply because you find it interesting—build around a problem that matters to customers.',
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
      text: 'Customer feedback should guide improvement, but not every suggestion deserves immediate implementation. Examine customer opinions, observed behaviour, existing actions and actual usage/retention. Product iteration follows: **Build → Test → Learn → Improve → Test Again**. Be willing to improve the product instead of becoming emotionally attached to the first version.',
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
      title: 'End-to-End Product Journey',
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
      text: 'If you completed both assignments, you should now have a **Product Definition Brief** and a **Product Validation Report**. Keep them together—they will become useful reference documents as your entrepreneurial journey progresses.',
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
      text: 'Founder, I want you to appreciate how far you have come. Nine modules ago, we started with a simple question: What does it actually mean to think like an entrepreneur? Today, you have explored how to identify a problem, understand customers, evaluate opportunities, design a business model and develop a product. **Hats off to your consistency, Founder. Keep going.**',
    },
    {
      id: 'm9-sr-next-note',
      type: 'note',
      variant: 'amber',
      label: 'Next Stop: Module 10 — Competitive Strategy',
      text: '**How will your business compete in a market where other companies are already offering solutions?** In the next module, we will explore competitors, competitive advantages, differentiation, market positioning and strategic decisions. I’ll see you in Module 10, Founder.',
    },
  ],
  references: [],
};
