import type { Lesson } from '@/types';

export const MODULE_16_LESSON_01: Partial<Lesson> = {
  title: 'Operations Strategy, Process Design & Productivity',
  description:
    'Design scalable operating systems using Input–Transformation–Output, 5 Operational Objectives, Process Mapping & SOPs, Job/Batch/Mass/Continuous processes, Productivity, Bottlenecks & TOC, Little’s Law, Lean 7 Wastes, ERP/CRM tech, and EPEEX O.P.E.R.A.T.E.',
  readingTime: 26,
  contentBlocks: [
    {
      id: 'm16-l1-obj',
      type: 'objectives',
      items: [
        'Understand operations management and its role in business success.',
        'Explain the Input–Transformation–Output model.',
        'Distinguish operations strategy from business strategy.',
        'Design and analyse an effective business process.',
        'Understand different process types and operating models.',
        'Evaluate business productivity and operational efficiency.',
        'Understand capacity planning, bottlenecks, and workflow management.',
        'Create a practical operations plan for a business.',
      ],
    },

    // Introduction
    {
      id: 'm16-l1-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm16-l1-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** A great business needs a great operating system. Imagine two companies selling the exact same product at similar prices to the same customers: Company A delivers in 2 days with consistent quality, fast complaint handling and rare stockouts; Company B takes 7 days, makes frequent mistakes and struggles with orders. Company A may not have a better product or bigger marketing budget—it may simply have a better **operations system**.",
    },
    {
      id: 'm16-l1-intro-p2',
      type: 'paragraph',
      text: 'Marketing brings customers through the door and sales convinces them to purchase—but **operations determine whether the business can actually deliver what it promised.** Start thinking about the systems that make a business work every single day.',
    },

    // 01. What Is Operations Management?
    {
      id: 'm16-l1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is Operations Management?',
    },
    {
      id: 'm16-l1-s1-p1',
      type: 'paragraph',
      text: '**Operations management** is the process of designing, organising, managing, and improving the activities that transform resources into products and services—making sure a business delivers what it promises at the right quality, cost, and time. It exists in every industry, not just factories:',
    },
    {
      id: 'm16-l1-s1-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Example 1 — Amazon:** Behind a single online purchase, inventory availability, order processing, warehouse management, picking/packing, transportation, delivery, and returns must work together.',
        "**Example 2 — McDonald's:** Coordinates ingredient availability, food preparation, employee roles, kitchen equipment, order accuracy, hygiene, and service time for consistent branch experiences.",
        '**Example 3 — Website Development Agency:** Coordinates client enquiry, requirement discovery, project planning, UI/UX design, development, testing, client feedback, deployment, and support.',
      ],
    },

    // 02. Input–Transformation–Output Model
    {
      id: 'm16-l1-s2-h',
      type: 'heading',
      level: 2,
      text: '02. The Input–Transformation–Output Model',
    },
    {
      id: 'm16-l1-s2-p1',
      type: 'paragraph',
      text: 'Every operating system follows **INPUT → TRANSFORMATION PROCESS → OUTPUT**: **Inputs** (human resources, materials, capital, information, technology, time) go through a **Transformation Process** (factory manufacturing, hospital care, software engineering, meal prep) to create **Outputs** (smartphone, delivered food, completed website, consultation, online learning).',
    },
    {
      id: 'm16-l1-s2-table',
      type: 'table',
      headers: ['Stage', 'EPEEX Example'],
      rows: [
        ['Inputs', 'Content, technology, developers, research, capital'],
        ['Transformation', 'Course development, platform management, testing, customer support'],
        ['Outputs', 'Learning experience, completed lessons, learner progress'],
      ],
    },
    {
      id: 'm16-l1-s2-note',
      type: 'note',
      label: 'Founder Insight',
      text: '**Never look at your business only through the product it sells.** Understand every activity required to create and deliver that product.',
    },

    // 03. Operations Strategy
    {
      id: 'm16-l1-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Operations Strategy: Build the System Around Your Business Promise',
    },
    {
      id: 'm16-l1-s3-p1',
      type: 'paragraph',
      text: 'Business strategy decides where to compete and how to win; **operations strategy** designs operational capabilities to deliver that promise. Promising fast online grocery delivery while locating warehouses far away is strategic misalignment. Operations performance is evaluated across five objectives (with real trade-offs—you cannot maximise all five simultaneously):',
    },
    {
      id: 'm16-l1-s3-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Quality:** Meeting required standards (e.g., pharmaceutical manufacturing compliance).',
        '**2. Speed:** How quickly the product or service is delivered (e.g., faster food delivery).',
        '**3. Dependability:** Delivering what was promised, when promised (e.g., reliable B2B SaaS uptime).',
        '**4. Flexibility:** Adapting to changes in demand, design, volume, or customer needs.',
        '**5. Cost:** Delivering required value while controlling operational costs (e.g., warehouse efficiency).',
      ],
    },

    // 04. Process Design, Mapping & SOPs
    {
      id: 'm16-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Process Design, Process Mapping & SOPs',
    },
    {
      id: 'm16-l1-s4-flow',
      type: 'flow',
      title: 'Website Development Process Map (8 Stages)',
      steps: [
        { label: '1. Enquiry & Discovery', detail: 'Receive client enquiry; understand objectives, audience, pages, features & budget.' },
        { label: '2. Proposal & Design', detail: 'Agree scope, price & timeline; design interface and get client feedback.' },
        { label: '3. Development & Testing', detail: 'Build working website; test responsiveness, functionality, performance & errors.' },
        { label: '4. Deployment & Support', detail: 'Publish, hand over per agreed scope, and deliver ongoing support.' },
      ],
    },
    {
      id: 'm16-l1-s4-p1',
      type: 'paragraph',
      text: 'Process mapping spots unnecessary steps, rework, delays, missing approvals, unclear ownership, and automation opportunities. **Standard Operating Procedures (SOPs)** document step-by-step instructions (e.g., a 5-step customer support complaint SOP) so consistency survives staff turnover—while staying open to process improvements.',
    },

    // 05. Four Types of Operating Processes
    {
      id: 'm16-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Different Types of Operating Processes',
    },
    {
      id: 'm16-l1-s5-table',
      type: 'table',
      headers: ['Process Type', 'Volume', 'Customisation', 'Examples'],
      rows: [
        ['Job Production', 'Low', 'High', 'Custom furniture, consulting, bespoke software, interior design'],
        ['Batch Production', 'Medium', 'Moderate', 'Bakery, pharmaceutical tablet batches, garments, printed packaging'],
        ['Mass Production', 'High', 'Low', 'Automobile assembly, consumer electronics, household products'],
        ['Continuous Production', 'Very high', 'Usually low', 'Oil refining, chemical processing, cement, power generation'],
      ],
    },

    // 06. Productivity
    {
      id: 'm16-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Productivity: Get More Value from Your Resources',
    },
    {
      id: 'm16-l1-s6-f1',
      type: 'formula',
      label: 'Productivity Formulas (Output ÷ Input)',
      lines: [
        {
          label: 'Labour Productivity: 1,000 units / 200 hrs = 5 → 1,200 units / 200 hrs = 6 (+20% improvement)',
          expression: 'Labour Productivity = Output ÷ Labour Hours',
          tone: 'blue',
        },
        {
          label: 'Machine & Multifactor Productivity (labour + materials + capital)',
          expression: 'Machine Productivity = Output ÷ Machine Hours',
          tone: 'green',
        },
      ],
    },
    {
      id: 'm16-l1-s6-p1',
      type: 'paragraph',
      text: 'Distinguish **Productivity** (output per resource), **Efficiency** (minimum waste), and **Effectiveness** (achieving the intended result). Shipping 10 websites a month with errors and unhappy clients is productive in quantity, not effective.',
    },

    // 07. Capacity Planning, Bottlenecks & TOC
    {
      id: 'm16-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Capacity Planning, Bottlenecks & Theory of Constraints (TOC)',
    },
    {
      id: 'm16-l1-s7-table',
      type: 'table',
      headers: ['Website Agency Process', 'Monthly Capacity'],
      rows: [
        ['Requirement collection', '20 projects'],
        ['UI/UX design', '15 projects'],
        ['Development (Bottleneck!)', '10 projects'],
        ['Testing', '18 projects'],
        ['Deployment', '20 projects'],
      ],
    },
    {
      id: 'm16-l1-s7-p1',
      type: 'paragraph',
      text: 'A **bottleneck** limits overall system output (just like a kitchen preparing 20 orders/hr limits a 50-seat restaurant). **Eliyahu M. Goldratt’s Theory of Constraints (TOC)** teaches a 5-step cycle: (1) Identify the constraint, (2) Make the best use of it, (3) Align other activities with it, (4) Increase its capacity if needed (training, workflows, tech, outsourcing), and (5) Repeat when a new constraint emerges. **Founder Insight: Do not improve every department equally—fix the limiting constraint first.**',
    },

    // 08. Workflow Management & Little's Law
    {
      id: 'm16-l1-s8-h',
      type: 'heading',
      level: 2,
      text: "08. Workflow Management: Cycle Time, Throughput, Lead Time & Little's Law",
    },
    {
      id: 'm16-l1-s8-p1',
      type: 'paragraph',
      text: 'A website requiring 2 days of work can still take 7 days (**Lead Time**) due to waiting for approvals, busy designers, delayed client content, or unscheduled testing. Track **Cycle Time** (one unit/cycle), **Throughput** (completion rate), and **Lead Time** (request to delivery).',
    },
    {
      id: 'm16-l1-s8-f1',
      type: 'formula',
      label: "Little's Law (Work in Progress)",
      lines: [
        {
          label: 'Example: 4 projects/week × 2 weeks average flow time = 8 projects WIP',
          expression: 'WIP = Throughput × Flow Time',
          tone: 'blue',
        },
      ],
    },
    {
      id: 'm16-l1-s8-p2',
      type: 'paragraph',
      text: '**Starting more work does not always mean completing more work**—too much WIP overloads teams and lengthens delivery.',
    },

    // 09. Lean Operations & Seven Wastes
    {
      id: 'm16-l1-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Lean Operations: Remove Activities That Do Not Create Value',
    },
    {
      id: 'm16-l1-s9-p1',
      type: 'paragraph',
      text: "Inspired by **Toyota's Production System**—**Just-in-Time** (produce/deliver what is needed, when needed, in the required quantity), **Jidoka** (built-in quality, stopping at defects), and **Kaizen** (continuous improvement)—Lean eliminates seven common wastes without cutting people blindly:",
    },
    {
      id: 'm16-l1-s9-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Overproduction:** Producing more than customers need.',
        '**2. Waiting:** Employees, machines, or customers waiting for approvals or handoffs.',
        '**3. Transportation:** Unnecessary movement of materials or inventory.',
        '**4. Overprocessing:** Doing more work than required (e.g., complex unused reports or 5 approval meetings).',
        '**5. Inventory:** Holding excess slow-moving stock.',
        '**6. Motion:** Unnecessary employee/equipment movement across a workspace.',
        '**7. Defects:** Errors requiring rework or replacement (e.g., broken links on a delivered website).',
      ],
    },

    // 10 & 11. Technology & Real-World Lessons
    {
      id: 'm16-l1-s10-h',
      type: 'heading',
      level: 2,
      text: '10 & 11. Technology That Scales & Real-World Operations Lessons',
    },
    {
      id: 'm16-l1-s10-p1',
      type: 'paragraph',
      text: 'Fix broken processes before automating—otherwise you just automate inefficiency. Key systems include **ERP** (Odoo, SAP), **CRM** (Salesforce, HubSpot), **Inventory Management Systems** (for pharma distributors: POs, goods received, batch numbers, expiry dates, billing & compliance), **Project Management** (Asana, Jira, Trello), and **Business Process Automation**.',
    },
    {
      id: 'm16-l1-s10-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Toyota:** Consistency through process design, JIT, built-in quality, and Kaizen.',
        '**Amazon:** Customer delivery promises depend on inventory, warehouse, fulfilment, and transport coordination.',
        "**McDonald's:** Standardisation, training, and SOPs preserve consistency across locations.",
        '**SpaceX:** Design, testing, manufacturing, and feedback iterate together to learn from failures.',
      ],
    },

    // 12. EPEEX O.P.E.R.A.T.E. Framework
    {
      id: 'm16-l1-s12-h',
      type: 'heading',
      level: 2,
      text: '12. The EPEEX O.P.E.R.A.T.E. Framework',
    },
    {
      id: 'm16-l1-s12-flow',
      type: 'flow',
      title: 'Observe → Pinpoint → Establish → Resource → Align → Track → Enhance',
      steps: [
        { label: 'O — Observe', detail: 'Understand how work is currently performed (don’t assume it’s right).' },
        { label: 'P — Pinpoint', detail: 'Identify delays, errors, bottlenecks, and unnecessary activities.' },
        { label: 'E — Establish', detail: 'Define the required process, quality expectations, and responsibilities.' },
        { label: 'R — Resource', detail: 'Provide the right people, technology, materials, and capacity.' },
        { label: 'A — Align', detail: 'Ensure connected activities flow together without delays.' },
        { label: 'T — Track', detail: 'Monitor productivity, quality, cost, speed, and dependability.' },
        { label: 'E — Enhance', detail: 'Review performance and continuously improve the operating system.' },
      ],
    },

    // Founder's Practical Challenge
    {
      id: 'm16-l1-ch-h',
      type: 'heading',
      level: 2,
      text: "Founder's Practical Challenge — Build the Operations System",
    },
    {
      id: 'm16-l1-ch-p1',
      type: 'paragraph',
      text: 'Your website agency receives 15 new projects/month while capacities are: Requirement collection (20), UI/UX design (18), Development (10), Testing (15), Deployment (20):',
    },
    {
      id: 'm16-l1-ch-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Task 1 — Identify the Bottleneck:** Which stage limits overall delivery capacity, and why?',
        '**Task 2 — Design the Process:** Create a clear workflow from initial client enquiry to final delivery.',
        '**Task 3 — Improve Productivity:** Suggest 3 improvements to raise output without immediately hiring a large team.',
        '**Task 4 — Reduce Waste:** Identify 3 activities creating unnecessary delays or rework.',
        '**Task 5 — Operational KPIs:** Choose 5 monthly metrics (projects completed, avg delivery time, rework %, on-time rate, complaints, productivity, backlog).',
        '**Final Founder Question:** If you receive 30 projects next month while development can complete only 10, would you accept all 30 immediately or improve capacity, manage expectations, and build a reliable delivery plan first?',
      ],
    },

    // Recommended Reading & Closing
    {
      id: 'm16-l1-ref-h',
      type: 'heading',
      level: 2,
      text: 'Recommended Reading & Closing Message',
    },
    {
      id: 'm16-l1-ref-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Operations Management** — Nigel Slack, Alistair Brandon-Jones & Nicola Burgess.',
        '**Operations Management: Sustainability and Supply Chain Management** — Jay Heizer, Barry Render & Chuck Munson.',
        '**Operations Management** — William J. Stevenson.',
        '**The Goal** — Eliyahu M. Goldratt & Jeff Cox (Theory of Constraints).',
        '**The Toyota Way** — Jeffrey K. Liker & **Lean Thinking** — James P. Womack & Daniel T. Jones.',
      ],
    },
    {
      id: 'm16-l1-final-note',
      type: 'note',
      variant: 'amber',
      label: 'Founder Takeaway · Satyajit Das',
      text: 'When a business has 100 employees and 1,000 customers, the founder cannot manage every task personally. **A business should not depend on the founder being present for every task. It should depend on well-designed systems, capable people, and continuous improvement.**',
    },
  ],
  summary: [
    'Operations management ensures a business delivers what it promises at the right quality, cost, and time using the Input–Transformation–Output model.',
    'Align operations strategy with your market promise across five objectives—Quality, Speed, Dependability, Flexibility, and Cost—understanding their trade-offs.',
    'Clear process maps, SOPs, and choosing the right process type (Job, Batch, Mass, Continuous) prevent errors and inconsistent delivery.',
    'Measure Productivity (Output ÷ Input), Efficiency, and Effectiveness together—high output with poor quality is not effective.',
    'Use Theory of Constraints (TOC) to fix system bottlenecks first, manage WIP via Little’s Law (WIP = Throughput × Flow Time), and eliminate Lean’s 7 wastes.',
    'Improve processes before automating with ERP, CRM, Inventory, or Project Management tools, and apply EPEEX O.P.E.R.A.T.E. continuously.',
  ],
  references: [],
};
