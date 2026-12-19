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

export const MODULE_16_LESSON_02: Partial<Lesson> = {
  title: 'Supply Chain Management, Procurement, Logistics & Quality Management',
  description:
    'Master end-to-end supply chain management (Plan, Source, Make, Deliver, Return), strategic procurement, supplier evaluation & TCO, logistics, warehouse management (FIFO/FEFO), QA vs QC, TQM, Six Sigma (DMAIC), ISO 9001, supply chain resilience, and the EPEEX S.U.P.P.L.Y. Framework.',
  readingTime: 28,
  contentBlocks: [
    {
      id: 'm16-l2-obj',
      type: 'objectives',
      items: [
        'Understand supply chain management and its strategic importance.',
        'Distinguish supply chain management, procurement, purchasing, and logistics.',
        'Understand supplier selection, sourcing, and purchasing decisions.',
        'Design a basic procurement and supplier management process.',
        'Understand warehousing, transportation, distribution, and reverse logistics.',
        'Apply supply chain performance measurements.',
        'Understand quality assurance, quality control, TQM, and Six Sigma.',
        'Identify supply chain disruptions and develop resilience strategies.',
        'Create a practical supply chain management plan.',
      ],
    },

    // Introduction
    {
      id: 'm16-l2-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm16-l2-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** A business is only as strong as the system that delivers its promise.",
    },
    {
      id: 'm16-l2-intro-p2',
      type: 'paragraph',
      text: 'In Lesson 01, we learned how to design business processes, improve productivity, manage capacity, and remove operational bottlenecks. Now I want you to look beyond your own organisation.',
    },
    {
      id: 'm16-l2-intro-p3',
      type: 'paragraph',
      text: 'Imagine you manufacture a pharmaceutical product. You have a modern factory, trained employees, excellent machinery, and a strong marketing team. Your product is ready, but one important raw material has not arrived. Production stops. Or perhaps your product is manufactured successfully, but the warehouse stores it incorrectly. A delivery partner delays the shipment, and the distributor receives it later than promised.',
    },
    {
      id: 'm16-l2-intro-p4',
      type: 'paragraph',
      text: 'Your marketing team has created demand, your sales team has secured orders, and your factory has produced the goods. Yet the customer is still waiting. Where did the business fail? The problem may be in the supply chain. A business does not operate in isolation. It depends on suppliers, manufacturers, warehouses, distributors, transport partners, retailers, and customers. Today, we will understand how these interconnected activities work together.',
    },

    // 01. What Is Supply Chain Management?
    {
      id: 'm16-l2-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is Supply Chain Management?',
    },
    {
      id: 'm16-l2-s1-p1',
      type: 'paragraph',
      text: 'Supply Chain Management (SCM) is the coordination of activities, resources, information, and relationships involved in sourcing materials, producing goods or services, and delivering value to customers.',
    },
    {
      id: 'm16-l2-s1-note1',
      type: 'note',
      label: 'In Simple Language',
      text: '**Supply chain management ensures that the right product reaches the right customer, in the right quantity, at the right time, in the right condition, and at an appropriate cost.**',
    },
    {
      id: 'm16-l2-s1-p2',
      type: 'paragraph',
      text: "Let's understand this through a simple example. You purchase a smartphone from a retail store. Have you ever thought about how many organisations may have contributed to that one purchase?",
    },
    {
      id: 'm16-l2-s1-list',
      type: 'list',
      style: 'bullet',
      items: [
        'A company supplies the display.',
        'Another manufactures semiconductor components.',
        'Another supplies the battery.',
        'A manufacturer assembles the phone.',
        'Logistics companies transport it.',
        'Warehouses store it.',
        'Distributors supply retailers.',
        'The retailer sells it to you.',
      ],
    },
    {
      id: 'm16-l2-s1-p3',
      type: 'paragraph',
      text: 'All these activities form a supply chain. The basic supply chain structure is: **RAW MATERIAL SUPPLIERS → MANUFACTURERS → DISTRIBUTORS → RETAILERS → CUSTOMERS**. However, modern supply chains are much more complex—involving multiple suppliers, contract manufacturers, warehouses, technology platforms, transport providers, and international partners.',
    },
    {
      id: 'm16-l2-s1-h3',
      type: 'heading',
      level: 3,
      text: 'Supply Chain vs Operations Management',
    },
    {
      id: 'm16-l2-s1-table',
      type: 'table',
      headers: ['Operations Management', 'Supply Chain Management'],
      rows: [
        ['Focuses on managing processes within an organisation', 'Coordinates activities across organisations'],
        ['Manages production and service delivery', 'Manages sourcing, production, distribution, and returns'],
        ['Focuses on internal capacity and productivity', 'Focuses on the entire supply network'],
        ['Improves internal operational performance', 'Improves end-to-end supply chain performance'],
      ],
    },
    {
      id: 'm16-l2-s1-p4',
      type: 'paragraph',
      text: 'Think of operations management as managing how your business works. Think of supply chain management as managing how your business connects with the wider network that makes delivery possible.',
    },

    // 02. The Five Major Stages of a Supply Chain
    {
      id: 'm16-l2-s2-h',
      type: 'heading',
      level: 2,
      text: '02. The Five Major Stages of a Supply Chain',
    },
    {
      id: 'm16-l2-s2-p1',
      type: 'paragraph',
      text: "Let's break the supply chain into five important stages:",
    },
    {
      id: 'm16-l2-s2-h3-a',
      type: 'heading',
      level: 3,
      text: 'A. Plan',
    },
    {
      id: 'm16-l2-s2-pa',
      type: 'paragraph',
      text: 'Planning determines what the business expects to sell, produce, purchase, and distribute. It includes demand forecasting, production planning, inventory requirements, capacity planning, and supply planning. Example: A pharmaceutical distributor estimates that demand for a particular medicine may increase during a seasonal period, so it must plan its purchases before demand arrives.',
    },
    {
      id: 'm16-l2-s2-h3-b',
      type: 'heading',
      level: 3,
      text: 'B. Source',
    },
    {
      id: 'm16-l2-s2-pb',
      type: 'paragraph',
      text: 'Sourcing means identifying and managing suppliers that can provide the required materials, products, or services. It includes supplier identification, supplier evaluation, price negotiation, contract management, and supplier performance monitoring. Example: A manufacturer identifies suppliers for packaging materials and active pharmaceutical ingredients.',
    },
    {
      id: 'm16-l2-s2-h3-c',
      type: 'heading',
      level: 3,
      text: 'C. Make',
    },
    {
      id: 'm16-l2-s2-pc',
      type: 'paragraph',
      text: 'This stage transforms materials and resources into finished products or services. It includes production scheduling, manufacturing, assembly, quality checks, and packaging. Example: A pharmaceutical manufacturer converts approved raw materials into finished dosage forms through controlled manufacturing processes.',
    },
    {
      id: 'm16-l2-s2-h3-d',
      type: 'heading',
      level: 3,
      text: 'D. Deliver',
    },
    {
      id: 'm16-l2-s2-pd',
      type: 'paragraph',
      text: 'This stage ensures that products reach the intended customers. It includes order processing, warehousing, picking and packing, transportation, distribution, and delivery confirmation. Example: A distributor transports finished products from a warehouse to pharmacies.',
    },
    {
      id: 'm16-l2-s2-h3-e',
      type: 'heading',
      level: 3,
      text: 'E. Return',
    },
    {
      id: 'm16-l2-s2-pe',
      type: 'paragraph',
      text: 'Products may sometimes need to move backwards through the supply chain due to damaged products, incorrect deliveries, product recalls, customer returns, or expired/unsaleable inventory. The business must establish procedures for receiving, inspecting, documenting, and handling returned products.',
    },
    {
      id: 'm16-l2-s2-flow',
      type: 'flow',
      title: 'The Complete Supply Chain (SCOR-Aligned)',
      steps: [
        { label: 'Plan', detail: 'Forecast demand, plan inventory, capacity & supply.' },
        { label: 'Source', detail: 'Identify, evaluate, negotiate & manage suppliers.' },
        { label: 'Make', detail: 'Schedule, manufacture, assemble, check quality & pack.' },
        { label: 'Deliver', detail: 'Process orders, warehouse, pick/pack, transport & confirm.' },
        { label: 'Return', detail: 'Inspect, document & handle returns, recalls or expired stock.' },
      ],
    },
    {
      id: 'm16-l2-s2-p2',
      type: 'paragraph',
      text: 'This simplified structure is closely related to the process-oriented thinking used in supply chain frameworks such as SCOR (Supply Chain Operations Reference). Modern SCOR also considers enabling activities and performance management.',
    },

    // 03. Procurement
    {
      id: 'm16-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Procurement: How Businesses Acquire What They Need',
    },
    {
      id: 'm16-l2-s3-p1',
      type: 'paragraph',
      text: 'Imagine your company needs ₹10 lakh worth of raw materials. You have three suppliers: Supplier A offers the lowest price; Supplier B offers better quality and reliable delivery; Supplier C offers flexible payment terms but has a history of late deliveries. A beginner may select Supplier A because the price is lowest. An experienced procurement manager evaluates the total business impact. This is the difference between simply purchasing something and managing procurement strategically.',
    },
    {
      id: 'm16-l2-s3-compare',
      type: 'compare',
      leftTitle: 'Purchasing',
      leftItems: ['Mainly refers to the transactional activity of buying goods and services.'],
      rightTitle: 'Procurement',
      rightItems: [
        'Broader strategic function: identifying needs, sourcing suppliers, evaluating proposals, negotiating terms, purchasing, managing contracts, and reviewing supplier performance.',
      ],
    },
    {
      id: 'm16-l2-s3-h3',
      type: 'heading',
      level: 3,
      text: 'The 10-Step Procurement Process',
    },
    {
      id: 'm16-l2-s3-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Identify the Requirement:** Understand exactly what the business needs (e.g., 5,000 units of approved packaging material).',
        '**Prepare Specifications:** Define required quality, quantity, technical characteristics, delivery requirements, and conditions.',
        '**Identify Potential Suppliers:** Search for suppliers who can meet the requirement.',
        '**Request Quotations:** Request prices and commercial details via RFQ (Request for Quotation) or RFP (Request for Proposal) for complex requirements.',
        '**Evaluate Suppliers:** Compare price, quality, delivery reliability, capacity, compliance, and service.',
        '**Negotiate and Approve:** Negotiate commercial terms and obtain required internal approvals.',
        '**Issue Purchase Order:** A Purchase Order (PO) formally records goods/services ordered and agreed conditions.',
        '**Receive and Inspect:** Verify that supplied goods match the order and meet required specifications.',
        '**Verify Invoice and Make Payment:** Match relevant documents, investigate differences, and process payment per approved terms.',
        '**Evaluate Supplier Performance:** Review quality, delivery, pricing, responsiveness, and reliability.',
      ],
    },
    {
      id: 'm16-l2-s3-note',
      type: 'note',
      variant: 'amber',
      label: 'Remember',
      text: '**Procurement is not just about buying cheaply.** A cheaper supplier may create higher total costs through defective materials, production delays, repeated inspections, or customer complaints. The real objective is to obtain the required value at an acceptable total cost and risk.',
    },

    // 04. Supplier Selection
    {
      id: 'm16-l2-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Supplier Selection: Choose Partners, Not Just Vendors',
    },
    {
      id: 'm16-l2-s4-p1',
      type: 'paragraph',
      text: 'A supplier can directly influence your product quality, delivery commitments, reputation, and profitability. Evaluate suppliers on six important factors:',
    },
    {
      id: 'm16-l2-s4-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Quality:** Can the supplier consistently meet your specifications?',
        '**Price:** Is the commercial offer competitive?',
        '**Delivery Reliability:** Can the supplier deliver the required quantity within the agreed time?',
        '**Production Capacity:** Can the supplier support your current and future requirements?',
        '**Financial Stability:** Is the supplier financially capable of maintaining operations and fulfilling commitments?',
        '**Compliance and Reputation:** Does the supplier meet relevant legal, regulatory, ethical, and contractual requirements?',
      ],
    },
    {
      id: 'm16-l2-s4-table',
      type: 'table',
      headers: ['Evaluation Factor (Illustrative Weight)', 'Supplier A', 'Supplier B', 'Supplier C'],
      rows: [
        ['Quality score (30%)', '9/10', '8/10', '7/10'],
        ['Price score (20%)', '7/10', '9/10', '10/10'],
        ['Delivery score (20%)', '9/10', '8/10', '5/10'],
        ['Capacity score (15%)', '8/10', '9/10', '7/10'],
        ['Compliance score (15%)', '9/10', '9/10', '7/10'],
      ],
    },
    {
      id: 'm16-l2-s4-f1',
      type: 'formula',
      label: 'Weighted Supplier Score',
      lines: [
        {
          label: 'Multiply each score by its priority weight and sum them up (scores above are illustrative)',
          expression: 'Supplier Score = Σ (Factor Score × Factor Weight)',
          tone: 'blue',
        },
      ],
    },
    {
      id: 'm16-l2-s4-compare',
      type: 'compare',
      leftTitle: 'Single Sourcing (One Supplier)',
      leftItems: [
        'Advantages: Stronger supplier relationship, easier coordination, potential volume discounts, consistent specifications.',
        'Risks: Dependence on one supplier, greater disruption exposure, limited alternatives during shortages.',
      ],
      rightTitle: 'Multiple Sourcing (Several Suppliers)',
      rightItems: [
        'Advantages: Reduced dependence, more flexibility, alternative supply during disruption, greater negotiating options.',
        'Risks: More coordination, different quality levels, potentially lower purchasing volumes per supplier.',
      ],
    },
    {
      id: 'm16-l2-s4-note',
      type: 'note',
      label: 'Founder Insight',
      text: 'Do not automatically choose one supplier or several suppliers. Choose the sourcing strategy according to the importance of the material, supply risk, cost, quality requirements, and availability of alternatives.',
    },

    // 05. Total Cost of Ownership (TCO)
    {
      id: 'm16-l2-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Total Cost of Ownership: The Price Tag Is Not the Full Cost',
    },
    {
      id: 'm16-l2-s5-p1',
      type: 'paragraph',
      text: 'Imagine two suppliers offer the same machine. Supplier A looks cheaper initially, so let us compare total costs over three years:',
    },
    {
      id: 'm16-l2-s5-table',
      type: 'table',
      headers: ['Particulars', 'Supplier A', 'Supplier B'],
      rows: [
        ['Purchase price', '₹5,00,000', '₹5,50,000'],
        ['Installation', '₹40,000', '₹20,000'],
        ['Annual maintenance', '₹80,000 (3 yrs: ₹2,40,000)', '₹30,000 (3 yrs: ₹90,000)'],
        ['Expected annual downtime cost', '₹60,000 (3 yrs: ₹1,80,000)', '₹20,000 (3 yrs: ₹60,000)'],
        ['3-Year Total Cost of Ownership', '₹9,60,000', '₹7,20,000'],
      ],
    },
    {
      id: 'm16-l2-s5-p2',
      type: 'paragraph',
      text: 'Supplier B costs more initially but has a lower estimated three-year total cost. **Total Cost of Ownership (TCO)** considers the full cost of acquiring, operating, maintaining, and eventually disposing of an asset or product—including training, energy, financing, risk, and disposal costs where relevant. **Never judge a purchase only by its initial price. Understand what it will cost the business over its useful life.**',
    },

    // 06. Logistics
    {
      id: 'm16-l2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Logistics: Move Products Efficiently',
    },
    {
      id: 'm16-l2-s6-p1',
      type: 'paragraph',
      text: 'Logistics management involves planning, implementing, and controlling the movement and storage of goods and related information across five key areas:',
    },
    {
      id: 'm16-l2-s6-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**A. Transportation:** Moving goods by road, rail, air, sea, or multimodal transport—chosen by distance, cost, speed, product characteristics, and delivery requirements (e.g., road for regional, sea for large international shipments).',
        '**B. Warehousing:** Storing goods safely until needed—supporting accurate stock records, faster fulfilment, reduced damage, efficient picking/packing, and inventory visibility.',
        '**C. Order Fulfilment:** Complete process: (1) Order receipt, (2) Inventory confirmation, (3) Picking, (4) Packing, (5) Dispatch, (6) Transportation, (7) Delivery confirmation.',
        '**D. Distribution Management:** Moving products through appropriate channels (e.g., **Manufacturer → Carrying & Forwarding Agent → Distributor → Retailer → Customer** in certain Indian markets).',
        '**E. Reverse Logistics:** Moving products backwards for returns, repair/refurbishment, recycling, packaging recovery, and recall management—vital for electronics, pharmaceuticals, and e-commerce.',
      ],
    },

    // 07. Warehouse Management
    {
      id: 'm16-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Warehouse Management: Control What Happens Inside the Warehouse',
    },
    {
      id: 'm16-l2-s7-p1',
      type: 'paragraph',
      text: 'A warehouse is an operational facility managing movement, identification, protection, and dispatch of inventory. If a pharmaceutical distributor holding 5,000 product batches cannot identify the right batch or expiry date, sending the wrong product is a process and control failure.',
    },
    {
      id: 'm16-l2-s7-list1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Receiving:** Accept goods from suppliers and verify quantities and documentation.',
        '**Inspection:** Check goods for damage, specification differences, and quality requirements.',
        '**Put-away:** Move accepted goods into designated storage locations.',
        '**Storage:** Maintain products under required storage conditions.',
        '**Picking:** Select the correct products for customer orders.',
        '**Packing:** Pack appropriately to protect products during transportation.',
        '**Dispatch:** Release orders for delivery and maintain dispatch records.',
      ],
    },
    {
      id: 'm16-l2-s7-p2',
      type: 'paragraph',
      text: '**Warehouse Layout:** Common zones—receiving, inspection, storage, picking, packing, dispatch, and returns/quarantine—should reduce unnecessary movement and support efficient operations.',
    },
    {
      id: 'm16-l2-s7-compare',
      type: 'compare',
      leftTitle: 'FIFO — First In, First Out',
      leftItems: ['Goods received first are issued first.'],
      rightTitle: 'FEFO — First Expiry, First Out',
      rightItems: [
        'Goods with the earliest expiry date are issued first—essential for medicines and perishable foods. In pharma, storage, traceability, batch control, and expiry management must follow applicable regulatory requirements.',
      ],
    },

    // 08. Quality Management
    {
      id: 'm16-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Quality Management: Quality Must Be Built into the System',
    },
    {
      id: 'm16-l2-s8-p1',
      type: 'paragraph',
      text: 'If a company delivers 10,000 products in a month and 800 are defective, it faces complaints, returns, replacement costs, warranty expenses, reputation damage, and regulatory consequences. **Quality management** ensures products and services consistently meet defined requirements through four concepts: **Quality Planning** (defining specifications, testing & limits), **Quality Assurance (QA)** (processes to prevent defects), **Quality Control (QC)** (inspecting/testing outputs to detect defects), and **Quality Improvement** (finding root causes and preventing recurrence).',
    },
    {
      id: 'm16-l2-s8-table',
      type: 'table',
      headers: ['Quality Assurance (QA)', 'Quality Control (QC)'],
      rows: [
        ['Process-oriented', 'Output-oriented'],
        ['Focuses on prevention', 'Focuses on detection'],
        ['Builds reliable processes', 'Checks actual results'],
        ['Includes audits and procedures', 'Includes inspections and testing'],
      ],
    },
    {
      id: 'm16-l2-s8-p2',
      type: 'paragraph',
      text: 'Both are necessary. Inspection alone cannot replace a properly designed quality system.',
    },

    // 09. Total Quality Management (TQM)
    {
      id: 'm16-l2-s9-h',
      type: 'heading',
      level: 2,
      text: "09. Total Quality Management (TQM): Make Quality Everyone's Responsibility",
    },
    {
      id: 'm16-l2-s9-p1',
      type: 'paragraph',
      text: 'Customers do not experience production, packaging, warehousing, and logistics separately—they experience the final result. TQM is an organisational culture built on four principles:',
    },
    {
      id: 'm16-l2-s9-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Customer Focus:** Understand what customers actually require and measure whether the business delivers it.',
        '**Employee Involvement:** Train and encourage employees to identify and improve operational problems.',
        '**Process Approach:** Manage activities as connected processes rather than isolated tasks.',
        '**Continuous Improvement:** Regularly identify opportunities to improve quality, speed, cost, and reliability.',
      ],
    },

    // 10. Six Sigma
    {
      id: 'm16-l2-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Six Sigma: Reduce Variation and Defects',
    },
    {
      id: 'm16-l2-s10-p1',
      type: 'paragraph',
      text: 'Six Sigma is a data-driven approach to improving process performance by reducing variation and defects. If a company promises 3-day delivery but actual orders arrive in 2, 3, 8, 4, and 10 days, it has a consistency problem. Six Sigma is often associated with ~3.4 defects per million opportunities (under its traditional long-term convention), though the real lesson for small businesses is simpler: **measure the problem, find its actual cause, improve the process, and ensure it does not return.**',
    },
    {
      id: 'm16-l2-s10-flow',
      type: 'flow',
      title: 'The DMAIC Improvement Framework',
      steps: [
        { label: 'D — Define', detail: 'Define the problem, customer requirements & objective (e.g., too many late orders).' },
        { label: 'M — Measure', detail: 'Collect reliable data (actual delivery times & late-order %).' },
        { label: 'A — Analyse', detail: 'Identify root causes (warehouse delays, bad inventory, transport scheduling).' },
        { label: 'I — Improve', detail: 'Implement solutions (better picking processes & dispatch scheduling).' },
        { label: 'C — Control', detail: 'Monitor weekly on-time delivery so improvements continue.' },
      ],
    },

    // 11. ISO 9001
    {
      id: 'm16-l2-s11-h',
      type: 'heading',
      level: 2,
      text: '11. ISO 9001: Build a Recognised Quality Management System',
    },
    {
      id: 'm16-l2-s11-p1',
      type: 'paragraph',
      text: 'ISO 9001 is an internationally recognised standard for Quality Management Systems (QMS). It helps organisations define processes and responsibilities, understand customer requirements, manage risks and opportunities, control documented information, monitor performance, address nonconformities, and improve operations. Certification alone does not automatically guarantee product quality—nor is it product certification—but effectively implementing a QMS demonstrates operational discipline to large corporate customers.',
    },

    // 12. Supply Chain Risk & Resilience
    {
      id: 'm16-l2-s12-h',
      type: 'heading',
      level: 2,
      text: '12. Supply Chain Risk & Resilience: What Happens When Something Goes Wrong?',
    },
    {
      id: 'm16-l2-s12-p1',
      type: 'paragraph',
      text: 'Supply chain resilience is the ability of a supply network to prepare for, respond to, recover from, and adapt to disruptions. Five major risks include: **(1) Supplier Risk** (failure to deliver, financial trouble, poor quality), **(2) Transportation Risk** (accidents, infrastructure, weather), **(3) Demand Risk** (unexpected demand swings), **(4) Geopolitical & Regulatory Risk** (trade restrictions, policy changes, conflict), and **(5) Quality & Product Risk** (defective materials disrupting operations and trust).',
    },
    {
      id: 'm16-l2-s12-p2',
      type: 'paragraph',
      text: '**How to Build Resilience:** Identify critical suppliers, maintain qualified alternatives, monitor supplier performance, keep appropriate safety stock for critical items, improve visibility, prepare contingency plans, avoid single-location/single-supplier dependence, and review risks regularly. Balance efficiency (low inventory, few suppliers) with resilience (backup suppliers, strategic buffers).',
    },
    {
      id: 'm16-l2-s12-note',
      type: 'note',
      variant: 'amber',
      label: 'Founder Insight',
      text: '**Do not design your business only for the best possible day.** Design it to continue operating when something unexpected happens.',
    },

    // 13. Supply Chain Performance KPIs
    {
      id: 'm16-l2-s13-h',
      type: 'heading',
      level: 2,
      text: '13. Supply Chain Performance: Measure What Actually Matters',
    },
    {
      id: 'm16-l2-s13-f1',
      type: 'formula',
      label: 'On-Time Delivery (OTD) Formula',
      lines: [
        {
          label: 'Example: 190 on-time deliveries out of 200 total deliveries',
          expression: 'OTD = (On-Time Deliveries ÷ Total Deliveries) × 100 = 95%',
          tone: 'green',
        },
      ],
    },
    {
      id: 'm16-l2-s13-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**On-Time Delivery (OTD):** % of deliveries completed by the promised date.',
        '**Order Fulfilment Rate:** Proportion of customer orders successfully fulfilled.',
        '**Perfect Order Rate:** Orders delivered accurately, completely, on time, and in acceptable condition.',
        '**Supplier Defect Rate:** Proportion of received units/deliveries failing quality requirements.',
        '**Inventory Accuracy:** How closely recorded inventory matches actual physical stock.',
        '**Lead Time:** Time from a defined start point (e.g., PO placement) to completion (receipt).',
        '**Cost Per Order:** Operational cost of processing and fulfilling an order.',
        '**Return Rate:** Proportion of products or orders returned in a period.',
      ],
    },
    {
      id: 'm16-l2-s13-p1',
      type: 'paragraph',
      text: 'If sales grow 30% while on-time delivery falls, defects rise, returns increase, and logistics costs climb, the business is growing commercially while weakening operationally. Evaluate both growth and the quality of that growth.',
    },

    // 14. Real-World Supply Chain Lessons
    {
      id: 'm16-l2-s14-h',
      type: 'heading',
      level: 2,
      text: '14. Real-World Supply Chain Lessons',
    },
    {
      id: 'm16-l2-s14-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Toyota — Synchronisation & Built-in Quality:** Just-in-Time (what is needed, when needed, right quantity) and Jidoka (detect abnormalities & stop defects) plus continuous improvement and supplier coordination.',
        '**Amazon — Fulfilment as a Competitive Capability:** Customer experience depends heavily on inventory, fulfilment centres, tech, transport, and delivery networks customers never see.',
        '**Zara — Connecting Market Demand with Supply:** Responsive fashion supply chain linking store feedback, product decisions, and distribution tightly to real demand.',
        '**Walmart — Information & Distribution Coordination:** Connecting retail demand, inventory data, suppliers, distribution centres, and replenishment processes across a vast network.',
      ],
    },

    // 15. EPEEX S.U.P.P.L.Y. Framework
    {
      id: 'm16-l2-s15-h',
      type: 'heading',
      level: 2,
      text: '15. The EPEEX S.U.P.P.L.Y. Framework',
    },
    {
      id: 'm16-l2-s15-flow',
      type: 'flow',
      title: 'Study → Understand → Plan → Protect → Link → Yield',
      steps: [
        { label: 'S — Study the Demand', detail: 'Understand customer requirements, sales patterns & expected demand.' },
        { label: 'U — Understand the Suppliers', detail: 'Identify supplier capabilities, risks, quality & reliability.' },
        { label: 'P — Plan Procurement', detail: 'Define specifications, quantities, schedules & commercial terms.' },
        { label: 'P — Protect Product Quality', detail: 'Establish inspection, process controls & quality standards.' },
        { label: 'L — Link Logistics', detail: 'Coordinate warehousing, transportation, distribution & returns.' },
        { label: 'Y — Yield Better Performance', detail: 'Measure results, investigate problems & improve continuously.' },
      ],
    },

    // Founder's Practical Challenge
    {
      id: 'm16-l2-ch-h',
      type: 'heading',
      level: 2,
      text: "Founder's Practical Challenge — Pharmaceutical Distribution Supply Chain",
    },
    {
      id: 'm16-l2-ch-p1',
      type: 'paragraph',
      text: 'Your pharmaceutical distribution company faces 6 issues: two suppliers frequently delay deliveries, some products approach expiry, warehouse inventory records are inaccurate, customers complain about incomplete orders, transport costs are rising, and there is no formal supplier review. Design a better supply chain:',
    },
    {
      id: 'm16-l2-ch-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Task 1 — Map the Supply Chain:** Create the flow from manufacturer to final customer, identifying partners and activities.',
        '**Task 2 — Supplier Evaluation:** Prepare 5 criteria to evaluate suppliers and select reliability over cheapest price.',
        '**Task 3 — Warehouse Improvement:** Suggest 5 improvements across receiving, storage, picking, packing, and dispatch (including batch & expiry management).',
        '**Task 4 — Quality Management:** Explain QA vs QC and suggest 3 controls reducing incorrect or damaged deliveries.',
        '**Task 5 — Risk and Resilience:** Identify 3 major supply chain risks and how to prepare for each.',
        '**Task 6 — Build Your KPI Dashboard:** Select 5 monthly indicators (OTD, fulfilment rate, supplier defect rate, inventory accuracy, lead time, cost per order, return rate).',
        '**Final Founder Question:** A financially stable major supplier with occasional delivery delays offers a 12% discount for exclusivity. Would you accept? Explain using TCO, supplier risk, business continuity, and customer commitments.',
      ],
    },

    // Closing Message
    {
      id: 'm16-l2-final-h',
      type: 'heading',
      level: 2,
      text: 'A Message Before You Move Forward',
    },
    {
      id: 'm16-l2-final-note',
      type: 'note',
      variant: 'amber',
      label: 'Module 16 Lessons Complete · Satyajit Das',
      text: 'Customers may never meet your supplier, visit your warehouse, or see your logistics system—but they experience the result of all those activities. Never confuse a low purchase price with a good business decision. **A strong business does not just create value. It builds a reliable system to deliver that value.**',
    },
  ],
  summary: [
    'Supply Chain Management coordinates activities across organisations (Plan → Source → Make → Deliver → Return) so the right product reaches the right customer at the right time, quantity, condition, and cost.',
    'Strategic procurement goes beyond buying cheaply—evaluating suppliers on Quality, Price, Delivery, Capacity, Financial Stability, and Compliance using weighted scoring and Total Cost of Ownership (TCO).',
    'Balance Single vs Multiple sourcing based on material criticality and disruption risk, and design warehouse flows with FIFO and FEFO (essential for expiry-sensitive products like medicines).',
    'Quality Assurance (process-oriented prevention) and Quality Control (output-oriented detection) work together with TQM, Six Sigma (DMAIC), and ISO 9001 QMS systems.',
    'Build supply chain resilience against Supplier, Transport, Demand, Geopolitical/Regulatory, and Quality risks—design operations to survive disruptions, not just best-case days.',
    'Track end-to-end KPIs (On-Time Delivery, Fulfilment Rate, Perfect Order Rate, Defect Rate, Inventory Accuracy, Lead Time, Cost/Order, Return Rate) and apply the EPEEX S.U.P.P.L.Y. Framework.',
  ],
  references: [],
};

export const MODULE_16_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision: Operations Management',
  description:
    'Connect Module 16: Input–Transformation–Output, 5 Performance Objectives, Process Design & Productivity, Lean 7 Wastes & TOC, Supply Chain SCOR Stages, Strategic Procurement & TCO, Warehousing (FIFO/FEFO), QA/QC/TQM/Six Sigma/ISO 9001, 10 Operational KPIs, and O.P.E.R.A.T.E. & S.U.P.P.L.Y.',
  readingTime: 12,
  contentBlocks: [
    // Welcome
    {
      id: 'm16-sr-intro-h',
      type: 'heading',
      level: 2,
      text: 'Welcome to Module 16 Smart Revision',
    },
    {
      id: 'm16-sr-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome to your Module 16 Smart Revision.** Let's connect both lessons and understand how a business transforms resources into products and services, manages its supply chain, maintains quality and delivers value to customers.",
    },

    // 1. Understanding Operations Management
    {
      id: 'm16-sr-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Understanding Operations Management',
    },
    {
      id: 'm16-sr-s1-p1',
      type: 'paragraph',
      text: 'Operations Management is the process of planning, organising and controlling the activities that transform inputs into valuable outputs. Every business has operations—a restaurant transforms ingredients, employees and equipment into meals; a software agency transforms people, technology and information into digital products; a pharmaceutical company transforms raw materials into medicines.',
    },
    {
      id: 'm16-sr-s1-flow',
      type: 'flow',
      title: 'INPUT → TRANSFORMATION → OUTPUT',
      steps: [
        { label: 'Input', detail: 'People, materials, money, machines and information.' },
        { label: 'Transformation', detail: 'Activities and processes that create value.' },
        { label: 'Output', detail: 'Products or services delivered to customers.' },
      ],
    },
    {
      id: 'm16-sr-s1-p2',
      type: 'paragraph',
      text: 'A business needs more than resources. It needs a reliable system to use them.',
    },

    // 2. Operations Strategy and Performance
    {
      id: 'm16-sr-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Operations Strategy and Performance',
    },
    {
      id: 'm16-sr-s2-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Quality:** Does the product or service meet the required standard?',
        '**Speed:** How quickly can the business deliver?',
        '**Dependability:** Can customers trust the promised delivery?',
        '**Flexibility:** Can the business adapt to changing requirements?',
        '**Cost:** Can the business deliver value without unnecessary expenses?',
      ],
    },
    {
      id: 'm16-sr-s2-p1',
      type: 'paragraph',
      text: 'A company cannot always maximise all five simultaneously. Entrepreneurs must understand which objectives matter most to their customers.',
    },

    // 3. Process Design and Productivity
    {
      id: 'm16-sr-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Process Design and Productivity',
    },
    {
      id: 'm16-sr-s3-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**SOP (Standard Operating Procedure):** Documented instructions for performing a task consistently.',
        '**Workflow:** The sequence through which work moves.',
        '**Bottleneck:** The stage that limits the capacity of the entire process.',
        '**Capacity:** The maximum output a system can produce in a given period.',
        '**Cycle Time:** Time required to complete one unit of work.',
        '**Lead Time:** Total time between receiving a request and delivering the result.',
        '**Throughput:** The rate at which completed work moves through a system.',
      ],
    },
    {
      id: 'm16-sr-s3-f1',
      type: 'formula',
      label: 'Productivity Formula',
      lines: [
        {
          label: 'Example: 20 projects completed using 100 working hours',
          expression: 'Productivity = Output ÷ Input = 20 ÷ 100 = 0.2 projects per working hour',
          tone: 'blue',
        },
      ],
    },
    {
      id: 'm16-sr-s3-p1',
      type: 'paragraph',
      text: 'Remember the difference: **Productivity** measures output relative to input; **Efficiency** focuses on using resources with minimal waste; **Effectiveness** focuses on achieving the intended result.',
    },

    // 4. Lean Operations and Continuous Improvement
    {
      id: 'm16-sr-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Lean Operations and Continuous Improvement',
    },
    {
      id: 'm16-sr-s4-p1',
      type: 'paragraph',
      text: 'Lean thinking focuses on delivering customer value while reducing activities that do not create value. Seven commonly recognised wastes:',
    },
    {
      id: 'm16-sr-s4-list',
      type: 'list',
      style: 'numbered',
      items: [
        'Overproduction',
        'Waiting',
        'Transportation',
        'Over-processing',
        'Excess inventory',
        'Unnecessary motion',
        'Defects',
      ],
    },
    {
      id: 'm16-sr-s4-p2',
      type: 'paragraph',
      text: "Toyota's production system helped popularise **Just-in-Time (JIT)** (make or receive what is needed, when needed, in the required quantity) and **Jidoka** (build quality into the process by identifying problems and stopping to address them). The **Theory of Constraints** teaches that improving the system's main bottleneck can improve the entire operation.",
    },

    // 5. Understanding Supply Chain Management
    {
      id: 'm16-sr-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Understanding Supply Chain Management',
    },
    {
      id: 'm16-sr-s5-p1',
      type: 'paragraph',
      text: 'Operations Management focuses on how a business performs its work; **Supply Chain Management** connects the wider network involved in sourcing, producing, storing and delivering products (raw material suppliers, component manufacturers, assembly facilities, warehouses, logistics providers, retailers, and final customers). It coordinates organisations, information, materials and money.',
    },
    {
      id: 'm16-sr-s5-flow',
      type: 'flow',
      title: 'PLAN → SOURCE → MAKE → DELIVER → RETURN (SCOR-Aligned)',
      steps: [
        { label: 'Plan', detail: 'Estimate demand and prepare resources.' },
        { label: 'Source', detail: 'Select suppliers and procure materials.' },
        { label: 'Make', detail: 'Produce or assemble the product.' },
        { label: 'Deliver', detail: 'Store, transport and fulfil orders.' },
        { label: 'Return', detail: 'Manage returns, repairs and reverse logistics.' },
      ],
    },

    // 6. Procurement and Supplier Management
    {
      id: 'm16-sr-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Procurement and Supplier Management',
    },
    {
      id: 'm16-sr-s6-p1',
      type: 'paragraph',
      text: 'Procurement is the broader process of obtaining goods and services; purchasing is one part mainly concerned with buying. A 10-step practical procurement process:',
    },
    {
      id: 'm16-sr-s6-list',
      type: 'list',
      style: 'numbered',
      items: [
        'Identify the requirement.',
        'Prepare specifications.',
        'Identify potential suppliers.',
        'Request quotations or proposals.',
        'Compare suppliers.',
        'Negotiate terms.',
        'Issue a purchase order.',
        'Receive and inspect goods.',
        'Verify invoices and payments.',
        'Review supplier performance.',
      ],
    },
    {
      id: 'm16-sr-s6-note',
      type: 'note',
      label: 'Total Cost of Ownership (TCO)',
      text: 'Never select a supplier only because its initial price is lower. Consider purchase price, transportation, installation, maintenance, training, downtime, repairs, and replacement costs. **The best supplier is the one offering the strongest overall value and acceptable risk.**',
    },

    // 7. Inventory, Warehousing and Logistics
    {
      id: 'm16-sr-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Inventory, Warehousing and Logistics',
    },
    {
      id: 'm16-sr-s7-compare',
      type: 'compare',
      leftTitle: 'Inventory Rotation Methods',
      leftItems: [
        'FIFO — First In, First Out.',
        'FEFO — First Expired, First Out (especially important in pharmaceutical businesses because expiry dates matter).',
      ],
      rightTitle: 'Logistics Components',
      rightItems: [
        'Transportation, Warehousing, Order Fulfilment, Distribution, and Reverse Logistics.',
        'Balance stock availability against storage costs, expiry, damage and stockout risk.',
      ],
    },

    // 8. Quality Management
    {
      id: 'm16-sr-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Quality Management',
    },
    {
      id: 'm16-sr-s8-table',
      type: 'table',
      headers: ['Concept', 'Meaning'],
      rows: [
        ['Quality Planning', 'Establishing quality requirements'],
        ['Quality Assurance (QA)', 'Designing processes to prevent defects'],
        ['Quality Control (QC)', 'Inspecting and testing outputs to identify defects'],
        ['Quality Improvement', 'Continuously improving performance'],
      ],
    },
    {
      id: 'm16-sr-s8-p1',
      type: 'paragraph',
      text: '**Total Quality Management (TQM):** Organisation-wide culture focused on customer focus, employee involvement, process thinking, and continuous improvement. **Six Sigma (DMAIC):** Define, Measure, Analyse, Improve, Control to cut process variation and defects. **ISO 9001:** Requirements for a Quality Management System (QMS)—concerns the management system, not a guarantee every product is defect-free.',
    },

    // 9. Business Examples to Remember
    {
      id: 'm16-sr-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Business Examples to Remember',
    },
    {
      id: 'm16-sr-s9-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Toyota:** Lean production, continuous improvement, Just-in-Time and quality built into processes.',
        '**Amazon:** Large-scale fulfilment, inventory coordination, warehouse operations and delivery systems.',
        '**Zara:** Supply chain responsiveness and ability to react to changing fashion demand.',
        '**Walmart:** Supplier coordination, distribution networks and inventory efficiency.',
      ],
    },
    {
      id: 'm16-sr-s9-p1',
      type: 'paragraph',
      text: 'Do not copy these companies blindly—understand the operating principles and adapt them to your business size and customers.',
    },

    // 10. Important Operational KPIs
    {
      id: 'm16-sr-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Important Operational KPIs',
    },
    {
      id: 'm16-sr-s10-table',
      type: 'table',
      headers: ['KPI', 'What It Measures'],
      rows: [
        ['Productivity', 'Output per unit of input'],
        ['Capacity Utilisation', 'How much available capacity is being used'],
        ['Cycle Time', 'Time to complete a unit'],
        ['Lead Time', 'Total time from request to delivery'],
        ['On-Time Delivery', 'Orders delivered as promised'],
        ['Order Fulfilment Rate', 'Orders successfully fulfilled'],
        ['Inventory Accuracy', 'Difference between recorded and actual stock'],
        ['Defect Rate', 'Share of outputs with defects'],
        ['Supplier Lead Time', 'Time taken by a supplier to fulfil an order'],
        ['Cost per Order', 'Operational cost of fulfilling an order'],
      ],
    },

    // 11. The EPEEX Frameworks
    {
      id: 'm16-sr-s11-h',
      type: 'heading',
      level: 2,
      text: '11. The EPEEX Frameworks',
    },
    {
      id: 'm16-sr-s11-compare',
      type: 'compare',
      leftTitle: 'O.P.E.R.A.T.E. — Operations Management',
      leftItems: [
        'O — Observe: Understand the existing process.',
        'P — Pinpoint: Identify bottlenecks and waste.',
        'E — Establish: Create clear processes and standards.',
        'R — Resource: Allocate people, materials and technology.',
        'A — Align: Connect operations with customer expectations.',
        'T — Track: Measure performance using KPIs.',
        'E — Enhance: Improve the process continuously.',
      ],
      rightTitle: 'S.U.P.P.L.Y. — Supply Chain Management',
      rightItems: [
        'S — Study: Understand demand.',
        'U — Understand: Evaluate suppliers.',
        'P — Plan: Organise procurement.',
        'P — Protect: Maintain product quality.',
        'L — Link: Coordinate logistics.',
        'Y — Yield: Improve supply chain performance.',
      ],
    },

    // 12. Your Founder's Final Challenge
    {
      id: 'm16-sr-s12-h',
      type: 'heading',
      level: 2,
      text: "12. Your Founder's Final Challenge",
    },
    {
      id: 'm16-sr-s12-p1',
      type: 'paragraph',
      text: 'Your pharmaceutical distribution business faces delayed suppliers, expiring medicines, inaccurate warehouse records, incomplete orders, and rising transport costs. Prepare an **Operations & Supply Chain Improvement Plan** covering:',
    },
    {
      id: 'm16-sr-s12-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Operations:** Map how orders move from customer requests to final delivery.',
        '**Procurement:** Establish supplier selection and evaluation criteria.',
        '**Inventory:** Design a stock-control approach using FIFO or FEFO where appropriate.',
        '**Quality:** Explain how QA and QC will reduce errors.',
        '**Performance:** Select five KPIs to monitor business performance.',
      ],
    },
    {
      id: 'm16-sr-s12-p2',
      type: 'paragraph',
      text: 'Finally, if a supplier offers a 12% discount but has a history of delayed deliveries, would you accept? Evaluate total cost, customer impact, stock availability and business risk—not just the discount.',
    },

    // 13. Recommended Books
    {
      id: 'm16-sr-s13-h',
      type: 'heading',
      level: 2,
      text: '13. The Books Behind These Concepts',
    },
    {
      id: 'm16-sr-s13-list',
      type: 'list',
      style: 'bullet',
      items: [
        '*Operations Management* — Nigel Slack, Alistair Brandon-Jones and Nicola Burgess.',
        '*Operations Management* — Jay Heizer, Barry Render and Chuck Munson.',
        '*The Goal* — Eliyahu M. Goldratt.',
        '*The Toyota Way* — Jeffrey K. Liker.',
        '*Supply Chain Management: Strategy, Planning, and Operation* — Sunil Chopra.',
        '*The Essentials of Supply Chain Management* — Michael H. Hugos.',
      ],
    },

    // A Note From the Founder
    {
      id: 'm16-sr-msg-h',
      type: 'heading',
      level: 2,
      text: 'A Note From the Founder',
    },
    {
      id: 'm16-sr-msg-note',
      type: 'note',
      label: 'Milestone · 16 of 24 Modules Completed',
      text: '**A great business promise means very little if the business cannot deliver it consistently.** Operations create consistency. Supply chains create availability. Quality creates trust. You have completed **16 of the 24 modules**! Stop looking at a business only as a product or an idea—start looking at it as a complete operating system.',
    },
  ],
  references: [],
};
