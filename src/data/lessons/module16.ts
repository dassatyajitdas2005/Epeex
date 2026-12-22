import { Lesson } from '../../types';

export const MODULE_16_CONTENT: Partial<Lesson> = {
  title:
    'Operations Management: Build Systems. Improve Processes. Deliver Excellence.',
  contentBlocks: [
    {
      id: 'b16-0',
      type: 'objectives',
      items: [
        'Shift from founder-dependent work to repeatable, scalable operational systems balancing efficiency and effectiveness.',
        'Apply the Input–Process–Output model and map business processes to eliminate delays and rework.',
        'Identify and elevate operational bottlenecks using Eliyahu Goldratt’s Theory of Constraints.',
        'Eliminate the seven wastes using Lean Management (Just-in-Time & Jidoka) and improve quality via TQM, Kaizen, Six Sigma (DMAIC), and PDCA.',
        'Plan operational capacity, calculate Capacity Utilisation, and manage inventory using ROP, Safety Stock, EOQ, ABC Analysis, and FIFO/FEFO.',
        'Coordinate procurement, supply chains, S&OP, logistics, SOPs, facility layout, 5S, service operations, KPIs/OEE, technology, and operational risk.',
        'Apply the EPEEX O.P.E.R.A.T.I.O.N.S. framework to diagnose and redesign an operating system.',
      ],
    },
    {
      id: 'b16-1',
      type: 'heading',
      level: 2,
      text: 'Welcome Back, Founder!',
    },
    {
      id: 'b16-2',
      type: 'paragraph',
      text: "Hello Founder! I'm Satyajit Das, and welcome back to EPEEX. Let me start with a simple question. Imagine you own a restaurant. Your marketing campaign is successful. Customers are arriving, orders are increasing and revenue is growing. But there is a problem:",
    },
    {
      id: 'b16-3',
      type: 'list',
      style: 'bullet',
      items: [
        'Customers wait 40 minutes for their food.',
        "Employees don't know their responsibilities.",
        'Ingredients frequently run out.',
        'Orders are delivered incorrectly.',
        'Some customers receive excellent service, while others receive poor service.',
      ],
    },
    {
      id: 'b16-4',
      type: 'paragraph',
      text: 'Is this a marketing problem? No. It is an operations problem. A business can attract thousands of customers, but if it cannot serve them consistently, growth can become a serious challenge. This is why operations management matters.',
    },
    {
      id: 'b16-5',
      type: 'note',
      label: 'CORE DEFINITION',
      text: '**Operations Management is the process of designing, planning, organising and controlling the activities that transform business resources into products and services that customers value.** In simple language: **Marketing brings customers. Sales converts demand into revenue. Operations makes sure the business delivers what it promised.**',
    },
    {
      id: 'b16-6',
      type: 'paragraph',
      text: 'In this module, we will move beyond basic definitions and understand how successful businesses build systems that work consistently.',
    },

    {
      id: 'b16-7',
      type: 'heading',
      level: 2,
      text: '1. The Operations Mindset: From Doing Work to Building Systems',
    },
    {
      id: 'b16-8',
      type: 'paragraph',
      text: 'Many small businesses depend heavily on their owners: handling customer complaints, purchasing inventory, checking product quality, managing employees, tracking orders, and solving every operational problem. This may work when the business is small. But imagine the business grows from 10 customers per day to 500 customers per day — can the owner personally manage every order? Obviously not. This is where the founder must change their mindset.',
    },
    {
      id: 'b16-9',
      type: 'compare',
      leftTitle: 'Business A (Owner-Dependent)',
      leftTone: 'rose',
      leftItems: [
        'The founder personally checks every order, speaks to every customer and solves every problem.',
      ],
      rightTitle: 'Business B (System-Driven)',
      rightTone: 'green',
      rightItems: [
        'Clear responsibilities and documented procedures.',
        'Defined quality standards and inventory controls.',
        'Performance measurements and a process for handling complaints.',
        "Stronger foundation for scaling because operations are less dependent on one person's constant involvement.",
      ],
    },
    {
      id: 'b16-10',
      type: 'compare',
      leftTitle: 'Efficiency',
      leftTone: 'blue',
      leftItems: [
        'Using resources wisely and reducing unnecessary time, effort and cost.',
      ],
      rightTitle: 'Effectiveness',
      rightTone: 'green',
      rightItems: [
        'Achieving the intended result.',
        'Example: Completing 100 deliveries in 1 hour with 15 wrong deliveries is high speed, but poor effectiveness. A strong operation focuses on both.',
      ],
    },

    {
      id: 'b16-11',
      type: 'heading',
      level: 2,
      text: '2. The Input–Process–Output Model',
    },
    {
      id: 'b16-12',
      type: 'flow',
      title: 'Every business operation can be understood through a simple model:',
      steps: [
        {
          label: 'INPUT',
          detail:
            'People, raw materials, equipment, technology, information, capital, time.',
        },
        {
          label: 'PROCESS',
          detail:
            'Manufacturing, packaging, quality inspection, order processing, customer support, delivery.',
        },
        {
          label: 'OUTPUT',
          detail:
            'Manufactured product, completed online order, repaired vehicle, consulting service, delivered meal.',
        },
      ],
    },
    {
      id: 'b16-13',
      type: 'table',
      headers: ['Stage (Practical example: A bakery)', 'Activity'],
      rows: [
        ['Input', 'Flour, sugar, employees, ovens and electricity'],
        ['Process', 'Mixing, baking, quality checking and packaging'],
        ['Output', 'Fresh packaged bakery products'],
      ],
    },
    {
      id: 'b16-14',
      type: 'paragraph',
      text: 'Now think like an operations manager. If the bakery produces poor-quality bread, where could the problem exist? Poor-quality raw materials, incorrect measurements, untrained employees, equipment problems, inconsistent baking temperature, or weak quality inspection. An operations manager does not simply blame the final product — they investigate the entire process.',
    },
    {
      id: 'b16-15',
      type: 'note',
      label: 'CORE LESSON',
      text: '**Core lesson:** Output quality depends heavily on the **quality and control of the processes** that produce it.',
    },

    {
      id: 'b16-16',
      type: 'heading',
      level: 2,
      text: '3. Process Design: How Work Should Actually Happen',
    },
    {
      id: 'b16-17',
      type: 'paragraph',
      text: 'A process is a sequence of connected activities designed to achieve a specific result. Every business has processes, even when they are not formally documented.',
    },
    {
      id: 'b16-18',
      type: 'example',
      company: 'Online Clothing Business',
      title: 'Process Example: An Online Clothing Business Order',
      text: '1. Order is received → 2. Payment is confirmed → 3. Product availability is checked → 4. Product is picked from inventory → 5. Product is inspected → 6. Product is packed → 7. Shipping label is generated → 8. Courier collects the package → 9. Customer receives delivery → 10. Return or complaint is handled if required.',
    },
    {
      id: 'b16-19',
      type: 'paragraph',
      text: 'Process mapping means visually representing the steps involved in completing a task. It helps identify unnecessary activities, repeated work, delays, confusing responsibilities, approval bottlenecks, and errors and rework. For example, instead of requiring three manager approvals for routine office supplies, establishing a spending limit reduces delays without removing financial control.',
    },
    {
      id: 'b16-20',
      type: 'list',
      style: 'numbered',
      items: [
        'What result should this process achieve?',
        'Who is responsible for each activity?',
        'What resources are required?',
        'Where could errors or delays occur?',
        'How will we measure the result?',
      ],
    },
    {
      id: 'b16-21',
      type: 'paragraph',
      text: 'A good process should be understandable, repeatable, measurable and adaptable.',
    },

    {
      id: 'b16-22',
      type: 'heading',
      level: 2,
      text: '4. The Theory of Constraints: Find the Biggest Bottleneck',
    },
    {
      id: 'b16-23',
      type: 'paragraph',
      text: "One of the most valuable ideas in operations management comes from Eliyahu M. Goldratt's book **The Goal**. The central idea is that every system has constraints that limit its overall performance. A constraint is anything that restricts the system from achieving more of its goal.",
    },
    {
      id: 'b16-24',
      type: 'table',
      headers: [
        'Production stage (Small Furniture Manufacturing)',
        'Daily capacity',
      ],
      rows: [
        ['Cutting', '100 units'],
        ['Assembly', '70 units'],
        ['Painting (Bottleneck)', '40 units'],
        ['Packaging', '80 units'],
      ],
    },
    {
      id: 'b16-25',
      type: 'paragraph',
      text: 'What is the maximum possible daily output? Not 100 units, not 80 units — approximately 40 units because painting is the bottleneck. Even if cutting and assembly become faster, the entire system cannot consistently deliver more than the painting stage can process.',
    },
    {
      id: 'b16-26',
      type: 'flow',
      title: 'The Five Focusing Steps',
      steps: [
        {
          label: 'Step 1 — Identify the constraint',
          detail: "Find the activity limiting the system's output.",
        },
        {
          label: 'Step 2 — Exploit the constraint',
          detail:
            'Use the existing constraint as effectively as possible (e.g., keep painting fed with materials and instructions).',
        },
        {
          label: 'Step 3 — Subordinate other activities',
          detail:
            "Align other processes with the constraint's capacity; avoid piling up excess unfinished inventory.",
        },
        {
          label: 'Step 4 — Elevate the constraint',
          detail:
            'Increase its capacity through equipment, training, additional shifts or process redesign.',
        },
        {
          label: 'Step 5 — Repeat',
          detail:
            'Once improved, another bottleneck may appear — find it and improve again.',
        },
      ],
    },
    {
      id: 'b16-27',
      type: 'paragraph',
      text: "The founder's lesson: Do not improve every department randomly. Find the factor restricting the overall business and focus your improvement efforts there.",
    },

    {
      id: 'b16-28',
      type: 'heading',
      level: 2,
      text: '5. Lean Management: Eliminate Waste, Not Value',
    },
    {
      id: 'b16-29',
      type: 'paragraph',
      text: "One of the most influential operations philosophies comes from the Toyota Production System and the books *The Machine That Changed the World* and *Lean Thinking*. Lean management focuses on creating more customer value while reducing activities that consume resources without creating meaningful value. Toyota's production philosophy includes two important pillars: **Just-in-Time** (producing and moving what is needed, when it is needed, in the quantity needed) and **Jidoka** (building quality into the process and responding when abnormalities occur).",
    },
    {
      id: 'b16-30',
      type: 'cards',
      items: [
        {
          title: '1. Overproduction',
          description:
            'Producing more or earlier than customers need (e.g., a bakery prepares 500 extra unsold products).',
        },
        {
          title: '2. Waiting',
          description:
            'Employees, machines or customers remain idle because the next activity is not ready.',
        },
        {
          title: '3. Transportation',
          description:
            'Unnecessary movement of materials or products between distant storage areas.',
        },
        {
          title: '4. Overprocessing',
          description:
            'Performing unnecessary work or adding complexity customers do not value (e.g., multiple approvals for routine low-value tasks).',
        },
        {
          title: '5. Inventory',
          description:
            'Holding more raw materials, WIP or finished products than necessary.',
        },
        {
          title: '6. Motion',
          description:
            'Unnecessary movement by employees while performing work (e.g., walking across a facility for basic packaging materials).',
        },
        {
          title: '7. Defects',
          description:
            'Errors that require correction, replacement or rework. (An 8th modern waste is unused human talent.)',
        },
      ],
    },
    {
      id: 'b16-31',
      type: 'paragraph',
      text: 'Lean is not simply cost cutting: reducing employee training, maintenance, or customer support damages quality and people. Lean means eliminating unnecessary work while protecting customer value, quality and people.',
    },

    {
      id: 'b16-32',
      type: 'heading',
      level: 2,
      text: '6. Quality Management: Build Quality Into the Process',
    },
    {
      id: 'b16-33',
      type: 'paragraph',
      text: 'Imagine two companies manufacturing the same product: Company A checks quality only after production is complete; Company B designs its process to prevent defects from occurring in the first place. Company B has the stronger quality system. Quality management is not just about finding defective products — it is about designing processes that consistently meet defined requirements.',
    },
    {
      id: 'b16-34',
      type: 'cards',
      items: [
        {
          title: 'A. Total Quality Management (TQM)',
          description:
            'Organisation-wide approach built on customer focus, leadership commitment, employee participation, process orientation, continuous improvement, evidence-based decisions, and strong supplier relationships.',
        },
        {
          title: 'B. Kaizen — Continuous Improvement',
          description:
            'Improve small things consistently instead of waiting for a major crisis. Small improvements repeated hundreds of times create meaningful operational benefits.',
        },
        {
          title: 'C. Six Sigma (DMAIC)',
          description:
            'Data-driven approach to reducing variation and defects using DMAIC: Define, Measure, Analyse, Improve, Control.',
        },
        {
          title: 'D. The PDCA Cycle',
          description:
            'Plan (design improvement), Do (test it), Check (compare results), Act (standardise or revise). Treat improvement as a continuous cycle.',
        },
      ],
    },
    {
      id: 'b16-35',
      type: 'table',
      headers: ['DMAIC Stage', 'Meaning'],
      rows: [
        ['Define', 'Clearly define the problem'],
        ['Measure', 'Collect relevant performance data'],
        ['Analyse', 'Identify root causes'],
        ['Improve', 'Test and implement solutions'],
        ['Control', 'Maintain the improvement'],
      ],
    },

    {
      id: 'b16-36',
      type: 'heading',
      level: 2,
      text: '7. Capacity Planning: Can Your Business Handle More Demand?',
    },
    {
      id: 'b16-37',
      type: 'paragraph',
      text: 'Capacity is the maximum output a business can produce or deliver within a given period under defined conditions (e.g., a restaurant’s tables, kitchen employees, delivery partners and cooking stations).',
    },
    {
      id: 'b16-38',
      type: 'cards',
      items: [
        {
          title: 'Design Capacity',
          description:
            'The maximum output a system is designed to achieve under ideal conditions.',
        },
        {
          title: 'Effective Capacity',
          description:
            'The output that can realistically be achieved after considering normal operating constraints.',
        },
        {
          title: 'Actual Output',
          description: 'What the business actually produces.',
        },
      ],
    },
    {
      id: 'b16-39',
      type: 'formula',
      label: 'CAPACITY UTILISATION',
      lines: [
        {
          label: 'Formula',
          expression:
            'Capacity Utilisation = (Actual Output ÷ Design Capacity) × 100',
          tone: 'blue',
        },
        {
          label: 'Example (750 ÷ 1,000 units/day)',
          expression: 'Capacity Utilisation = 75%',
          tone: 'green',
        },
      ],
    },
    {
      id: 'b16-40',
      type: 'paragraph',
      text: 'A higher utilisation rate is not automatically better — operating too close to full capacity can cause longer waiting times, maintenance problems, employee fatigue, delayed deliveries and reduced flexibility during demand spikes. Before expanding capacity, investigate whether demand is consistent, existing processes are efficient, bottlenecks are understood, existing resources can be used better, and the business is financially prepared. Do not expand an inefficient process and expect it to become efficient automatically.',
    },

    {
      id: 'b16-41',
      type: 'heading',
      level: 2,
      text: '8. Inventory Management: Avoid Too Much and Too Little Stock',
    },
    {
      id: 'b16-42',
      type: 'paragraph',
      text: 'Inventory management is the process of planning and controlling the quantity, movement and availability of stock. Too little inventory causes lost sales; too much inventory creates storage expenses, expiry or obsolescence, damage, tied-up cash and increased handling costs.',
    },
    {
      id: 'b16-43',
      type: 'formula',
      label: 'REORDER POINT (ROP) & ECONOMIC ORDER QUANTITY (EOQ)',
      lines: [
        {
          label: 'Reorder Point Formula',
          expression:
            'Reorder Point = Demand During Lead Time + Safety Stock',
          tone: 'blue',
        },
        {
          label: 'ROP Example (20/day × 5 days + 30 safety)',
          expression: 'Reorder Point = 130 units',
          tone: 'green',
        },
        {
          label: 'EOQ Formula',
          expression: 'EOQ = √(2DS ÷ H)',
          tone: 'blue',
        },
        {
          label: 'EOQ Example (D=10,000, S=₹200, H=₹10)',
          expression: 'EOQ = √4,00,000 ≈ 632 units',
          tone: 'white',
        },
      ],
    },
    {
      id: 'b16-44',
      type: 'cards',
      items: [
        {
          title: 'Safety Stock',
          description:
            'Additional inventory maintained to protect against unexpected demand increases or supply delays (reduces stockouts, though excess raises holding costs).',
        },
        {
          title: 'ABC Analysis',
          description:
            'A items (high-value, closer management), B items (medium-value, regular control), C items (lower-value, simpler controls) — adjusted for criticality and expiry.',
        },
        {
          title: 'FIFO — First In, First Out',
          description:
            'Older inventory is issued or sold before newer inventory.',
        },
        {
          title: 'FEFO — First Expiry, First Out',
          description:
            'Inventory with the earliest expiry date is issued or sold first — especially vital for pharmaceutical and food products.',
        },
      ],
    },

    {
      id: 'b16-45',
      type: 'heading',
      level: 2,
      text: '9. Procurement and Supplier Management',
    },
    {
      id: 'b16-46',
      type: 'paragraph',
      text: 'Operations depend on suppliers. Procurement is the process of obtaining the goods and services a business needs.',
    },
    {
      id: 'b16-47',
      type: 'list',
      style: 'numbered',
      items: [
        'Identify the requirement.',
        'Prepare specifications.',
        'Find potential suppliers.',
        'Request quotations.',
        'Evaluate suppliers.',
        'Negotiate terms.',
        'Issue purchase orders.',
        'Receive and inspect goods.',
        'Process invoices and payments.',
        'Review supplier performance.',
      ],
    },
    {
      id: 'b16-48',
      type: 'chips',
      label:
        'Do not select a supplier based only on the lowest price. Evaluate:',
      items: [
        'Product quality',
        'Price and total cost',
        'Delivery reliability',
        'Lead time',
        'Financial and operational stability',
        'Compliance requirements',
        'Communication',
        'After-sales support',
        'Dependence and concentration risk',
      ],
    },
    {
      id: 'b16-49',
      type: 'paragraph',
      text: 'A strong supplier relationship improves product availability, quality consistency, delivery reliability, cost planning, innovation and problem resolution. However, depending on a single supplier for a critical material can create risk — consider alternative suppliers where practical.',
    },

    {
      id: 'b16-50',
      type: 'heading',
      level: 2,
      text: '10. Supply Chain Management: Connect the Entire Business',
    },
    {
      id: 'b16-51',
      type: 'flow',
      title: 'Example: Packaged Food Supply Chain',
      steps: [
        { label: 'FARMERS' },
        { label: 'RAW MATERIAL SUPPLIERS' },
        { label: 'MANUFACTURER' },
        { label: 'WAREHOUSE' },
        { label: 'DISTRIBUTOR' },
        { label: 'RETAILER' },
        { label: 'CUSTOMER' },
      ],
    },
    {
      id: 'b16-52',
      type: 'paragraph',
      text: 'Every stage must coordinate with the others. Supply chain management includes demand forecasting, procurement, production planning, inventory management, warehousing, logistics, distribution, and returns/reverse logistics.',
    },
    {
      id: 'b16-53',
      type: 'compare',
      leftTitle: 'Demand Planning',
      leftTone: 'blue',
      leftItems: [
        'Estimating what customers are likely to buy and when (e.g., festival season demand increase).',
      ],
      rightTitle: 'Supply Planning & S&OP',
      rightTone: 'green',
      rightItems: [
        'Deciding how to obtain, produce and deliver enough supply (raw materials, inventory, shifts, supplier capacity).',
        'S&OP (Sales & Operations Planning) aligns sales, marketing, operations, procurement and finance around one shared operating plan.',
      ],
    },

    {
      id: 'b16-54',
      type: 'heading',
      level: 2,
      text: '11. Logistics and Fulfilment: Deliver the Promise',
    },
    {
      id: 'b16-55',
      type: 'paragraph',
      text: 'A product is not valuable to a customer merely because it has been manufactured — it must reach the customer in the expected condition, location and timeframe. Logistics management deals with the movement and storage of goods.',
    },
    {
      id: 'b16-56',
      type: 'cards',
      items: [
        {
          title: 'Inbound Logistics',
          description: 'Movement of materials and supplies into the business.',
        },
        {
          title: 'Internal Logistics',
          description:
            'Movement of materials and products within the business.',
        },
        {
          title: 'Outbound Logistics',
          description:
            'Movement of finished products towards customers or distribution partners.',
        },
        {
          title: 'Warehousing',
          description: 'Storing and managing inventory.',
        },
        {
          title: 'Order Fulfilment',
          description: 'Managing an order from placement through delivery.',
        },
        {
          title: 'Reverse Logistics',
          description:
            'Handling returns, repairs, recycling or movement of goods back through the supply chain.',
        },
      ],
    },
    {
      id: 'b16-57',
      type: 'note',
      label: 'FOUNDER INSIGHT',
      text: '**Founder insight:** Delivery is not merely the final step of operations. **It is part of the value the customer purchased.**',
    },

    {
      id: 'b16-58',
      type: 'heading',
      level: 2,
      text: '12. Standard Operating Procedures (SOPs)',
    },
    {
      id: 'b16-59',
      type: 'paragraph',
      text: 'An SOP is a documented set of instructions describing how a specific task should be performed so results remain consistent across employees. A useful SOP contains: Title and purpose, Scope, Responsible person/role, Required tools/materials, Step-by-step instructions, Quality/safety checks, Exception-handling process, Records to be maintained, and Review date/document owner.',
    },
    {
      id: 'b16-60',
      type: 'flow',
      title: 'Example: Customer Complaint SOP',
      steps: [
        { label: 'Step 1: Receive & record' },
        { label: 'Step 2: Confirm order details' },
        { label: 'Step 3: Categorise complaint' },
        { label: 'Step 4: Assign team' },
        { label: 'Step 5: Investigate cause' },
        { label: 'Step 6: Resolve within SLA' },
        { label: 'Step 7: Inform customer' },
        { label: 'Step 8: Record & improve' },
      ],
    },

    {
      id: 'b16-61',
      type: 'heading',
      level: 2,
      text: '13. Facility Layout and Workplace Organisation',
    },
    {
      id: 'b16-62',
      type: 'paragraph',
      text: 'The physical arrangement of a business influences productivity, safety and service quality. A well-designed layout reduces unnecessary movement and improves workflow.',
    },
    {
      id: 'b16-63',
      type: 'cards',
      items: [
        {
          title: '1. Product Layout',
          description:
            'Resources arranged according to sequence of production (assembly-line manufacturing).',
        },
        {
          title: '2. Process Layout',
          description:
            'Similar activities or machines grouped together (varied processing routes).',
        },
        {
          title: '3. Fixed-Position Layout',
          description:
            'Product remains in one place while people, equipment and materials move around it (construction, large projects).',
        },
        {
          title: '4. Cellular Layout',
          description:
            'Resources arranged into cells that handle groups of similar products or processes.',
        },
      ],
    },
    {
      id: 'b16-64',
      type: 'chips',
      label: '5S Workplace Organisation:',
      items: [
        'Sort — Remove unnecessary items',
        'Set in Order — Arrange logically',
        'Shine — Keep clean',
        'Standardise — Consistent practices',
        'Sustain — Maintain over time',
      ],
    },

    {
      id: 'b16-65',
      type: 'heading',
      level: 2,
      text: '14. Service Operations: Not Every Business Manufactures Products',
    },
    {
      id: 'b16-66',
      type: 'paragraph',
      text: "Operations management is equally important in service businesses (e.g., a diagnostic centre's appointment booking, registration, sample collection, handling, testing, verification, report delivery and support). In service industries, the customer's experience is part of the operation itself.",
    },
    {
      id: 'b16-67',
      type: 'cards',
      items: [
        {
          title: 'Service Quality',
          description: 'Is the service accurate and reliable?',
        },
        {
          title: 'Waiting Time',
          description: 'How long does the customer wait?',
        },
        {
          title: 'Consistency',
          description:
            'Does the customer receive a similar standard of service each time?',
        },
        {
          title: 'Capacity & Service Recovery',
          description:
            'How many customers can be served, and how does the business respond when something goes wrong?',
        },
      ],
    },

    {
      id: 'b16-68',
      type: 'heading',
      level: 2,
      text: '15. Performance Measurement: The Operations Dashboard',
    },
    {
      id: 'b16-69',
      type: 'table',
      headers: ['KPI', 'What it measures'],
      rows: [
        ['Throughput', 'Output produced or processed per unit of time'],
        ['Cycle Time', 'Time required to complete a process or unit'],
        ['Lead Time', 'Time between request or order and fulfilment'],
        [
          'Defect Rate',
          'Percentage of output that fails quality requirements',
        ],
        [
          'On-Time Delivery',
          'Percentage of deliveries completed on schedule',
        ],
        ['Inventory Turnover', 'How frequently inventory is sold or used'],
        [
          'Capacity Utilisation',
          'How much of available capacity is being used',
        ],
        ['OEE', 'Overall Equipment Effectiveness'],
        ['Order Accuracy', 'Percentage of orders completed correctly'],
        ['Customer Complaints', 'Number or rate of operational complaints'],
      ],
    },
    {
      id: 'b16-70',
      type: 'formula',
      label: 'OVERALL EQUIPMENT EFFECTIVENESS (OEE)',
      lines: [
        {
          label: 'Formula',
          expression: 'OEE = Availability × Performance × Quality',
          tone: 'blue',
        },
        {
          label: 'Example (90% × 95% × 98%)',
          expression: 'OEE = 0.90 × 0.95 × 0.98 ≈ 83.79%',
          tone: 'green',
        },
      ],
    },
    {
      id: 'b16-71',
      type: 'paragraph',
      text: 'Do not measure everything — a small business does not need 50 KPIs. Choose a few measures that directly connect to customer experience, cost, quality and delivery (for example, a restaurant might monitor average order preparation time, order accuracy, food waste, customer complaints, and table utilisation).',
    },

    {
      id: 'b16-72',
      type: 'heading',
      level: 2,
      text: '16. Technology and Automation in Operations',
    },
    {
      id: 'b16-73',
      type: 'chips',
      label: 'Operational technologies include:',
      items: [
        'ERP Systems',
        'Inventory Management Software',
        'CRM Systems',
        'Warehouse Management Systems',
        'Barcode and QR Systems',
        'Automation',
        'Business Intelligence',
      ],
    },
    {
      id: 'b16-74',
      type: 'note',
      label: 'TECH PRINCIPLE',
      text: 'But remember: **Technology does not automatically fix a broken process.** If a business automates an inefficient process without redesigning it, it may simply make the inefficiency faster. **First understand the process. Then improve it. Then decide where technology can help.**',
    },

    {
      id: 'b16-75',
      type: 'heading',
      level: 2,
      text: '17. Operational Risk and Business Continuity',
    },
    {
      id: 'b16-76',
      type: 'paragraph',
      text: 'Operations can be disrupted by unexpected events: supplier failure, equipment breakdown, power interruptions, cyber incidents, transportation delays, labour shortages, natural disasters, or quality failures. A business should not wait for a disruption to begin planning.',
    },
    {
      id: 'b16-77',
      type: 'cards',
      items: [
        {
          title: '1. Identify Critical Activities',
          description:
            'Which processes must continue for the business to function?',
        },
        {
          title: '2. Identify Dependencies',
          description:
            'Which suppliers, systems, people and facilities are essential?',
        },
        {
          title: '3. Assess Potential Disruptions',
          description: 'What could interrupt each critical activity?',
        },
        {
          title: '4. Prepare Alternatives',
          description:
            'Can the business use another supplier, location or delivery method?',
        },
        {
          title: '5. Define Responsibilities',
          description:
            'Who makes decisions during an operational emergency?',
        },
        {
          title: '6. Test the Plan',
          description: 'A continuity plan should be tested and updated.',
        },
      ],
    },
    {
      id: 'b16-78',
      type: 'paragraph',
      text: 'Resilience is not about predicting every problem. It is about preparing the business to respond when problems occur.',
    },

    {
      id: 'b16-79',
      type: 'heading',
      level: 2,
      text: '18. Sustainable Operations: Efficiency With Responsibility',
    },
    {
      id: 'b16-80',
      type: 'paragraph',
      text: 'Modern operations management must consider more than cost and output — businesses also influence energy consumption, water usage, waste generation, packaging, transportation emissions, working conditions, supplier practices, and product life cycles. Sustainability should be integrated into operational decisions (reducing unnecessary packaging, improving energy efficiency, preventing material waste, optimising transport routes, managing water responsibly, improving repair/recycling, selecting responsible suppliers) rather than treated only as a marketing statement.',
    },

    {
      id: 'b16-81',
      type: 'heading',
      level: 2,
      text: '19. Business Cases: Learn From Different Operating Models',
    },
    {
      id: 'b16-82',
      type: 'example',
      company: 'Toyota',
      title: 'Case A — Toyota: Build Quality Into the System',
      text: "Toyota's Production System is built on Just-in-Time and Jidoka, focusing on reducing waste, improving flow, preventing defects and encouraging continuous improvement. Lesson: Do not depend only on final inspection — design processes that make problems visible and help prevent defects.",
    },
    {
      id: 'b16-83',
      type: 'example',
      company: "McDonald's",
      title: "Case B — McDonald's: Consistency Across Locations",
      text: 'Delivering a recognisable customer experience across many locations requires standardised procedures, employee training, equipment planning, supplier coordination and quality controls. Lesson: A business can expand more consistently when its core operating processes are documented, trainable and measurable.',
    },
    {
      id: 'b16-84',
      type: 'example',
      company: 'Zara',
      title: 'Case C — Zara: Connecting Market Response With Operations',
      text: 'Zara is studied for its responsive fashion supply chain and close connection between customer demand, design, production and distribution. Lesson: Operational responsiveness can become a competitive capability.',
    },
    {
      id: 'b16-85',
      type: 'example',
      company: 'Amazon',
      title: 'Case D — Amazon: Fulfilment at Scale',
      text: 'Large e-commerce operations depend on coordinated inventory, warehousing, technology, order processing and logistics. Lesson: Customer experience is influenced by the complete fulfilment system, not only the website where the order is placed.',
    },
    {
      id: 'b16-86',
      type: 'example',
      company: 'Cloud Kitchen',
      title: 'Case E — A Small Indian Cloud Kitchen',
      text: 'Initially, the founder personally manages every order. As demand increases, the business introduces a standard menu, recipe specifications, ingredient inventory controls, order preparation targets, packaging checks, delivery coordination, and customer complaint records. Lesson: You do not need a large corporation to start thinking like a professional operations manager.',
    },

    {
      id: 'b16-87',
      type: 'heading',
      level: 2,
      text: '20. The EPEEX O.P.E.R.A.T.I.O.N.S. Framework',
    },
    {
      id: 'b16-88',
      type: 'paragraph',
      text: 'This is an original EPEEX learning framework designed to help founders review and improve their operating systems.',
    },
    {
      id: 'b16-89',
      type: 'cards',
      items: [
        {
          title: 'O — Objectives',
          description:
            'Define the operational results the business must achieve.',
        },
        {
          title: 'P — Processes',
          description: 'Map how work moves from beginning to completion.',
        },
        {
          title: 'E — Efficiency',
          description:
            'Identify waste, delays, duplication and unnecessary costs.',
        },
        {
          title: 'R — Resources',
          description:
            'Manage people, materials, equipment, technology and capacity.',
        },
        {
          title: 'A — Assurance of Quality',
          description:
            'Create standards, inspections and continuous improvement systems.',
        },
        {
          title: 'T — Throughput',
          description:
            'Understand bottlenecks and improve the flow of work.',
        },
        {
          title: 'I — Inventory and Supply',
          description:
            'Coordinate suppliers, stock, demand and fulfilment.',
        },
        {
          title: 'O — Operational Measurement',
          description: 'Track KPIs and review actual performance.',
        },
        {
          title: 'N — Navigation of Risk',
          description: 'Prepare for disruptions and operational failures.',
        },
        {
          title: 'S — Sustainability',
          description:
            'Build responsible processes that can support long-term performance.',
        },
      ],
    },

    {
      id: 'b16-90',
      type: 'heading',
      level: 2,
      text: 'FOUNDER CHALLENGE — Build an Operating System',
    },
    {
      id: 'b16-91',
      type: 'table',
      headers: [
        'FreshRoute Kitchen Activity (Task 2)',
        'Capacity per hour',
      ],
      rows: [
        ['Order confirmation', '100 orders'],
        ['Food preparation', '60 orders'],
        ['Cooking', '45 orders'],
        ['Packaging', '80 orders'],
        ['Dispatch', '70 orders'],
      ],
    },
    {
      id: 'b16-92',
      type: 'callout',
      variant: 'application',
      title: 'Founder Challenge — FreshRoute Operating System',
      text: 'Imagine you are the founder of FreshRoute, a growing Indian food delivery and cloud-kitchen business receiving ~150 orders/day with delayed orders, stockouts, inconsistent quality, unclear responsibilities, rising food waste, and unrecorded complaints.\n\n• Task 1 — Map the Process: Create a complete process map from order placement to delivery and identify at least three failure points.\n• Task 2 — Find the Bottleneck: Using the hourly capacities above (Cooking = 45 orders/hr), identify the bottleneck and explain how you would improve it.\n• Task 3 — Design an Inventory System: Select five ingredients and define daily consumption, supplier lead time, safety stock, and reorder point.\n• Task 4 — Create Three SOPs: Write short procedures for 1. Receiving & checking ingredients, 2. Preparing & packaging an order, and 3. Handling customer complaints.\n• Task 5 — Build an Operations Dashboard: Choose five KPIs for daily/weekly review and explain why each matters.\n• Task 6 — Prepare a 30-Day Improvement Plan: Week 1 (baseline data), Week 2 (redesign & assign roles), Week 3 (SOPs & controls), Week 4 (measure & improve).\n\nFinal deliverable: "FreshRoute — Operations Improvement Plan". Think like an operations manager responsible for delivering the right product, at the right quality, at the right time and with the right use of resources.',
    },

    {
      id: 'b16-93',
      type: 'heading',
      level: 2,
      text: 'A FINAL MESSAGE FROM SATYAJIT DAS',
    },
    {
      id: 'b16-94',
      type: 'paragraph',
      text: "Founder, let me leave you with one important thought. A business may begin with one person, one product and one customer. But a scalable business needs something more powerful than the founder's personal effort: it needs a system that can deliver quality even when the founder is not personally supervising every activity, identifies problems before they become serious, helps employees understand their responsibilities, and improves with experience, information and feedback.",
    },
    {
      id: 'b16-95',
      type: 'paragraph',
      text: 'Remember, growth increases complexity. Without strong operations, that complexity can damage quality, customer satisfaction and profitability. Do not build a business where you have to solve the same problem every day. Build a business that learns how to prevent that problem from happening again.',
    },
    {
      id: 'b16-96',
      type: 'note',
      label: "SATYAJIT DAS'S MESSAGE",
      text: '**Your goal is not simply to work harder. Your goal is to build an operation that works smarter, consistently and responsibly.**',
    },
    {
      id: 'b16-97',
      type: 'paragraph',
      text: "I'll see you in the next module, Founder!",
    },
  ],
  summary: [
    'What operations management means and why every business needs it.',
    'How inputs are transformed into products and services.',
    'How to design and map business processes.',
    'How the Theory of Constraints identifies bottlenecks.',
    'How Lean Management reduces operational waste.',
    'How TQM, Kaizen, Six Sigma and PDCA support quality improvement.',
    'How to plan capacity and measure utilisation.',
    'How inventory management uses ROP, safety stock, EOQ and ABC analysis.',
    'How procurement and supplier management work.',
    'How supply chains connect suppliers, businesses and customers.',
    'How logistics and order fulfilment affect customer experience.',
    'Why SOPs create consistency and accountability.',
    'How facility layout and 5S improve workplace organisation.',
    'How service operations differ from manufacturing operations.',
    'How operational KPIs measure performance.',
    'How technology and automation support business processes.',
    'How to prepare for operational risks and disruptions.',
    'Why sustainability belongs in operational decision-making.',
  ],
  references: [],
};
