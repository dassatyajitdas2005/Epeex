import type { Lesson } from '@/types';

export const MODULE_11_LESSON_02: Partial<Lesson> = {
  title: 'Strategy Execution, Implementation & Performance Control',
  description:
    'Bridge strategy formulation and execution using the McKinsey 7-S Framework, Bain’s results delivery and McKinsey’s analytical discipline, KPIs, the Balanced Scorecard, and Strategic Control.',
  readingTime: 19,
  contentBlocks: [
    {
      id: 'm11-l2-obj',
      type: 'objectives',
      items: [
        'Explain strategy implementation and distinguish it from strategy formulation.',
        'Understand how organisational structure, people, and systems support execution.',
        'Apply the McKinsey 7-S Framework to organisational alignment.',
        "Understand Bain's results-oriented consulting approach.",
        'Learn how McKinsey and Bain developed their consulting businesses.',
        'Use KPIs and the Balanced Scorecard to monitor strategic performance.',
        'Understand strategic control, corrective action, and continuous improvement.',
        'Prepare a practical Strategy Execution Plan.',
      ],
    },

    // Introduction
    {
      id: 'm11-l2-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm11-l2-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Suppose you create an excellent business strategy—a clear vision, talented team, sufficient resources and ambitious targets. Yet employees don't understand priorities, departments don't coordinate, budgets go to the wrong activities and nobody measures progress. Will your strategy succeed? Probably not.",
    },
    {
      id: 'm11-l2-intro-note',
      type: 'note',
      label: 'Core Principle',
      text: '**A strategy creates direction. Execution turns that direction into results.** Today we explore how organisations implement strategies, coordinate teams, measure performance and adapt—and what we can learn from Bain & Company and McKinsey & Company.',
    },

    // 01. Strategy Formulation vs Strategy Implementation
    {
      id: 'm11-l2-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Strategy Formulation vs Strategy Implementation',
    },
    {
      id: 'm11-l2-s1-compare',
      type: 'compare',
      leftTitle: 'Strategy Formulation',
      leftItems: [
        'Deciding what the organisation wants to achieve and choosing the approach.',
        'Example: A software company decides to target hospitals and pharmacies.',
      ],
      rightTitle: 'Strategy Implementation',
      rightItems: [
        'Converting decisions into actual activities through people, resources, processes and systems.',
        'Example: Recruit healthcare specialists, build software, form partnerships, allocate budgets and acquire customers.',
      ],
    },
    {
      id: 'm11-l2-s1-p1',
      type: 'paragraph',
      text: 'A strategy is incomplete until people can act on it. The continuous cycle is: **ANALYSE → FORMULATE → IMPLEMENT → MEASURE → ADAPT**.',
    },

    // 02. McKinsey 7-S Framework — Align Your Entire Organisation
    {
      id: 'm11-l2-s2-h',
      type: 'heading',
      level: 2,
      text: '02. McKinsey 7-S Framework — Align Your Entire Organisation',
    },
    {
      id: 'm11-l2-s2-p1',
      type: 'paragraph',
      text: 'Developed by McKinsey consultants and management thinkers in the late 1970s, the **7-S Framework** explains that organisational success requires alignment between seven connected elements:',
    },
    {
      id: 'm11-l2-s2-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Strategy:** Plan for achieving objectives and competing (e.g., specialising in healthcare tech).',
        '**Structure:** Departments, responsibilities and reporting relationships (product, sales, tech, support).',
        '**Systems:** Daily processes and procedures (CRM, financial reporting, hiring, customer support).',
        '**Shared Values:** Central beliefs and principles (customer trust, transparency, quality, accountability).',
        '**Skills:** Capabilities and expertise available (software engineering, healthcare knowledge, leadership).',
        '**Staff:** The people employed and how their roles support objectives.',
        '**Style:** Leadership and management culture (collaborative, open communication).',
      ],
    },
    {
      id: 'm11-l2-s2-table',
      type: 'table',
      headers: ['Hard Elements', 'Soft Elements'],
      rows: [
        ['Strategy', 'Shared Values'],
        ['Structure', 'Skills'],
        ['Systems', 'Style'],
        ['', 'Staff'],
      ],
    },
    {
      id: 'm11-l2-s2-note',
      type: 'note',
      variant: 'amber',
      label: 'Founder Insight',
      text: 'If a company invests heavily in AI healthcare software without hiring healthcare experts, developers miss medical workflows and sales cannot explain value. **Changing your strategy may require changing your people, systems, skills and leadership approach as well.**',
    },

    // 03. Bain & Company — The Strategy of Delivering Results
    {
      id: 'm11-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Bain & Company — The Strategy of Delivering Results',
    },
    {
      id: 'm11-l2-s3-p1',
      type: 'paragraph',
      text: '**Bain & Company** was founded in **1973** in Boston by Bill Bain and former BCG colleagues around one core philosophy: **Consulting should be judged by the results it helps clients achieve**—not merely by leaving behind an impressive report.',
    },
    {
      id: 'm11-l2-s3-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Long-Term Client Relationships:** Continuing partnerships with senior leaders rather than isolated projects.',
        '**Results-Oriented Consulting:** Focus on measurable improvements in client performance.',
        '**Implementation Focus:** Working alongside clients to turn recommendations into practical action.',
        '**Economic Performance:** Connecting strategic decisions directly to financial outcomes.',
        '**Shared Responsibility:** Historically using performance-linked fees or equity arrangements in select engagements.',
      ],
    },
    {
      id: 'm11-l2-s3-p2',
      type: 'paragraph',
      text: 'Bain’s Results Delivery philosophy asks: **How will these recommendations be implemented, and how will the company know whether they worked?**',
    },

    // 04. McKinsey & Company — Building a Firm Around Management Thinking
    {
      id: 'm11-l2-s4-h',
      type: 'heading',
      level: 2,
      text: '04. McKinsey & Company — Building a Firm Around Management Thinking',
    },
    {
      id: 'm11-l2-s4-p1',
      type: 'paragraph',
      text: '**McKinsey & Company** was founded in **1926** in Chicago by University of Chicago professor James O. McKinsey, and later shaped by Marvin Bower around professional standards, independence of advice, rigorous research and the responsibility to disagree when client assumptions are wrong.',
    },
    {
      id: 'm11-l2-s4-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**CEO-Level Advisory:** Advising senior executives on major organisational decisions.',
        '**Analytical Problem-Solving:** Emphasising research, evidence and structured analysis of root causes.',
        '**Knowledge Development:** Investing in management research, including the *McKinsey Quarterly* (1964).',
        '**One-Firm Model:** Offices and partners operating as one integrated organisation.',
        '**Organisational Transformation:** Helping clients build capabilities, improve performance and manage change.',
      ],
    },
    {
      id: 'm11-l2-s4-p2',
      type: 'paragraph',
      text: '**McKinsey’s strategic lesson:** Strong decisions require independent thinking, rigorous analysis and organisational alignment.',
    },

    // 05. Bain vs McKinsey — Understanding Their Approaches
    {
      id: 'm11-l2-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Bain vs McKinsey — Understanding Their Approaches',
    },
    {
      id: 'm11-l2-s5-table',
      type: 'table',
      headers: ['Area', 'Bain & Company', 'McKinsey & Company'],
      rows: [
        ['Founded', '1973', '1926'],
        ['Founder', 'Bill Bain and colleagues', 'James O. McKinsey'],
        ['Historical emphasis', 'Results-oriented consulting', 'Professional management advice and rigorous analysis'],
        ['Client approach', 'Long-term relationships and implementation focus', 'Senior leadership advice and organisational transformation'],
        ['Strategic philosophy', 'Turn recommendations into measurable outcomes', 'Solve complex problems through evidence and capabilities'],
        ['Key learning', 'Measure results', 'Think independently and analyse deeply'],
      ],
    },
    {
      id: 'm11-l2-s5-note',
      type: 'note',
      label: 'Founder Takeaway',
      text: "**Combine Bain's results-oriented mindset with McKinsey's analytical discipline.** You need both to build a strong business.",
    },

    // 06. The McKinsey 7-S Framework in Action
    {
      id: 'm11-l2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. The McKinsey 7-S Framework in Action — A Simple Business Example',
    },
    {
      id: 'm11-l2-s6-table',
      type: 'table',
      headers: ['7-S Element', 'Hypothetical Pharmacy Software Business Decision'],
      rows: [
        ['Strategy', 'Specialise in pharmacy management software'],
        ['Structure', 'Product, technology, sales, and support teams'],
        ['Systems', 'Customer onboarding, inventory records, and reporting'],
        ['Shared Values', 'Reliability, trust, and customer focus'],
        ['Skills', 'Pharmacy workflow knowledge and software development'],
        ['Staff', 'Developers, pharmacy experts, and sales professionals'],
        ['Style', 'Collaborative, evidence-led leadership'],
      ],
    },
    {
      id: 'm11-l2-s6-p1',
      type: 'paragraph',
      text: 'If you hire talented developers but fail to build customer support, the technology may work while customers struggle to use it. Organisational elements must support each other.',
    },

    // 07. Performance Measurement — KPIs
    {
      id: 'm11-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Performance Measurement — How Do You Know Your Strategy Is Working?',
    },
    {
      id: 'm11-l2-s7-p1',
      type: 'paragraph',
      text: 'A **KPI (Key Performance Indicator)** is a measurable value used to evaluate progress towards a specific business objective across four areas: **Financial** (revenue growth, gross margin, operating profit, cash flow), **Customer** (retention, satisfaction, CAC, complaints), **Operational** (delivery time, efficiency, error rate, inventory turnover), and **People** (employee retention, productivity, training, engagement).',
    },
    {
      id: 'm11-l2-s7-f1',
      type: 'formula',
      label: 'Example KPI — Customer Retention Rate',
      lines: [
        {
          label: 'Formula',
          expression: 'Retention Rate = ((Customers at End − New Customers) ÷ Customers at Start) × 100',
          tone: 'blue',
        },
        {
          label: 'Example: 1,000 start → 900 end with 200 new customers acquired',
          expression: '((900 − 200) ÷ 1,000) × 100 = 70%',
          tone: 'green',
        },
      ],
    },

    // 08. Balanced Scorecard — Measure More Than Money
    {
      id: 'm11-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Balanced Scorecard — Measure More Than Money',
    },
    {
      id: 'm11-l2-s8-p1',
      type: 'paragraph',
      text: 'Developed by **Robert S. Kaplan and David P. Norton**, the **Balanced Scorecard** evaluates performance across four perspectives so rising revenue does not hide unhappy customers or rising errors:',
    },
    {
      id: 'm11-l2-s8-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Financial Perspective:** Are we creating financial value? (Revenue growth, profitability, ROI.)',
        '**2. Customer Perspective:** How do customers experience us? (Satisfaction, retention, complaints.)',
        '**3. Internal Process Perspective:** Which internal activities must excel? (Delivery efficiency, quality, order-processing time.)',
        '**4. Learning & Growth Perspective:** Are we building future capabilities? (Employee skills, tech, training, innovation.)',
      ],
    },
    {
      id: 'm11-l2-s8-note',
      type: 'note',
      variant: 'amber',
      label: 'Founder Insight',
      text: '**Revenue tells you something about business performance.** It does not tell you everything about organisational health.',
    },

    // 09. Strategic Control — Correcting the Direction
    {
      id: 'm11-l2-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Strategic Control — Correcting the Direction',
    },
    {
      id: 'm11-l2-s9-p1',
      type: 'paragraph',
      text: 'If your 6-month target is 500 paying customers and you reach 120 at month three, a strategic founder investigates root causes (too broad a market, wrong pricing, weak product urgency, ineffective sales or marketing) rather than merely telling sales to work harder:',
    },
    {
      id: 'm11-l2-s9-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Set Standards:** Define expected outcomes and performance targets.',
        '**2. Measure Actual Performance:** Collect reliable data on what is happening.',
        '**3. Identify Variances:** Compare actual performance against targets.',
        '**4. Take Corrective Action:** Improve processes, reprioritise, reallocate resources or adjust strategy.',
      ],
    },

    // 10. Your Strategy Execution Framework
    {
      id: 'm11-l2-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Your Strategy Execution Framework',
    },
    {
      id: 'm11-l2-s10-flow',
      type: 'flow',
      title: 'COMMUNICATE → ALIGN → ASSIGN → RESOURCE → MEASURE → MONITOR → CORRECT → IMPROVE',
      steps: [
        { label: '1. Communicate', detail: 'Ensure employees understand direction and priorities.' },
        { label: '2. Align', detail: 'Align structure, systems, skills, staff, style and shared values.' },
        { label: '3. Assign', detail: 'Define who owns each objective and initiative.' },
        { label: '4. Resource', detail: 'Provide required budget, people, tech and time.' },
        { label: '5. Measure', detail: 'Choose KPIs reflecting strategic objectives.' },
        { label: '6. Monitor', detail: 'Review progress regularly and catch gaps early.' },
        { label: '7. Correct', detail: 'Resolve execution gaps and adjust processes.' },
        { label: '8. Improve', detail: 'Use new evidence to refine the strategy.' },
      ],
    },

    // Founder's Fieldwork
    {
      id: 'm11-l2-fw-h',
      type: 'heading',
      level: 2,
      text: "Founder's Fieldwork — Turn Your Strategy Into Action",
    },
    {
      id: 'm11-l2-fw-p1',
      type: 'paragraph',
      text: 'Take the strategic plan you created in Lesson 01 and build an execution plan:',
    },
    {
      id: 'm11-l2-fw-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Part 1 — Select Three Strategic Objectives:** Pick 3 objectives from your strategic plan.',
        '**Part 2 — Assign Responsibilities:** Define who owns each objective, supporting roles and required resources.',
        '**Part 3 — Select KPIs:** Choose at least 2 meaningful KPIs per objective.',
        '**Part 4 — Apply the 7-S Framework:** Identify one possible gap in each of the 7 organisational elements.',
        '**Part 5 — Create a Review Process:** Set review frequency, participants, issue tracking and corrective approval.',
        '**Part 6 — Your Final Decision:** Answer: **If your business fails to achieve its strategic target, how will you identify whether the problem is the strategy itself or the way it was implemented?**',
      ],
    },

    // Final Word From Satyajit
    {
      id: 'm11-l2-final-h',
      type: 'heading',
      level: 2,
      text: 'Final Word From Satyajit',
    },
    {
      id: 'm11-l2-final-note',
      type: 'note',
      variant: 'amber',
      label: 'Module 11 Lessons Complete',
      text: '**A good strategy gives your business direction. A well-aligned organisation gives that strategy the ability to work. And continuous measurement helps you understand whether it is actually delivering results.** Become a founder who can organise people, allocate resources, measure performance and take responsibility for execution. You have now completed both lessons of Module 11!',
    },
  ],
  references: [],
};

export const MODULE_11_LESSON_01: Partial<Lesson> = {
  title: 'Business Strategy & Strategic Planning',
  description:
    'Distinguish daily management from strategic management, define Purpose, Vision, Mission & Values, align Corporate, Business & Functional strategies, apply SWOT & PESTLE, and build SMART strategic plans.',
  readingTime: 20,
  contentBlocks: [
    {
      id: 'm11-l1-obj',
      type: 'objectives',
      items: [
        'Explain strategic management and distinguish it from daily management.',
        'Understand the relationship between vision, mission, purpose, and core values.',
        'Identify the major levels of business strategy.',
        'Understand strategic intent and long-term business direction.',
        'Apply SWOT and PESTLE as strategic planning inputs.',
        'Convert a business vision into measurable strategic objectives.',
        'Understand the role of resource allocation and strategic priorities.',
        'Develop a practical Strategic Planning Blueprint for a business.',
      ],
    },

    // Introduction
    {
      id: 'm11-l1-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm11-l1-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Imagine starting a business today: in year one you acquire customers, generate revenue, hire employees and launch products. Everything looks positive—until three years later you realise the business has no clear direction, teams pull towards different priorities and every new opportunity distracts from the previous one.",
    },
    {
      id: 'm11-l1-intro-note',
      type: 'note',
      label: 'Core Principle',
      text: '**Running a business and strategically managing a business are two different things.** Running a business focuses on daily activities; strategic management focuses on the direction, priorities and long-term success of the entire organisation.',
    },

    // 01. What Is Strategic Management?
    {
      id: 'm11-l1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is Strategic Management?',
    },
    {
      id: 'm11-l1-s1-p1',
      type: 'paragraph',
      text: '**Definition:** Strategic management is the continuous process of defining an organisation’s long-term direction, analysing its environment and capabilities, selecting appropriate strategies, implementing decisions and evaluating performance. It connects present activities with the desired future.',
    },
    {
      id: 'm11-l1-s1-table',
      type: 'table',
      headers: ['Daily Management', 'Strategic Management'],
      rows: [
        ['Focuses on current activities', 'Focuses on long-term direction'],
        ['Handles operational problems', 'Addresses major business challenges'],
        ['Manages daily performance', 'Establishes strategic priorities'],
        ['Focuses on immediate targets', 'Focuses on long-term objectives'],
        ['Coordinates routine work', 'Guides major organisational decisions'],
      ],
    },
    {
      id: 'm11-l1-s1-p2',
      type: 'paragraph',
      text: 'A restaurant manager handles today’s staff schedule and orders; a strategic manager decides whether to expand to another city, launch a delivery model or target a new segment.',
    },
    {
      id: 'm11-l1-s1-note',
      type: 'note',
      variant: 'amber',
      label: 'Founder Insight',
      text: "**Don't become so occupied with managing today's business** that you forget to decide what tomorrow's business should look like.",
    },

    // 02. The Foundation of Strategic Direction
    {
      id: 'm11-l1-s2-h',
      type: 'heading',
      level: 2,
      text: '02. The Foundation of Strategic Direction',
    },
    {
      id: 'm11-l1-s2-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Purpose — Why Do We Exist?** The meaningful contribution beyond earning revenue (e.g., improving access to reliable healthcare through technology).',
        '**Vision — Where Do We Want to Go?** Long-term future position/impact (e.g., Microsoft’s vision: empowering every person and organisation on the planet to achieve more).',
        '**Mission — What Do We Do & Whom Do We Serve?** Fundamental activities, target customers and value provided (e.g., delivering accessible, structured learning for aspiring entrepreneurs).',
        '**Core Values — How Do We Behave?** Fundamental principles (integrity, customer commitment, innovation, accountability, transparency) that shape real decisions—not just website slogans.',
      ],
    },
    {
      id: 'm11-l1-s2-table',
      type: 'table',
      headers: ['Concept', 'Main Question'],
      rows: [
        ['Purpose', 'Why do we exist?'],
        ['Vision', 'Where do we want to go?'],
        ['Mission', 'What do we do and whom do we serve?'],
        ['Values', 'How should we behave?'],
      ],
    },

    // 03. Strategic Intent — Turning Ambition Into Direction
    {
      id: 'm11-l1-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Strategic Intent — Turning Ambition Into Direction',
    },
    {
      id: 'm11-l1-s3-p1',
      type: 'paragraph',
      text: '**Definition:** Strategic intent is the organisation’s clearly defined long-term ambition and the priorities that guide major decisions and resource commitments—connecting what you want to achieve with the capabilities you must build.',
    },
    {
      id: 'm11-l1-s3-ex',
      type: 'example',
      company: 'SpaceX',
      title: 'Ambition Backed by Capability Building',
      text: 'SpaceX’s long-term ambition of making life multiplanetary is far larger than launching a single rocket—it requires building capabilities in rocket engineering, reusable launch systems, manufacturing, launch operations, propulsion and space transportation.',
    },

    // 04. The Three Levels of Business Strategy
    {
      id: 'm11-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. The Three Levels of Business Strategy',
    },
    {
      id: 'm11-l1-s4-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**A. Corporate-Level Strategy:** Overall direction and scope—which industries or markets to enter, acquisitions, international expansion and portfolio priorities (e.g., Alphabet overseeing Google and other initiatives).',
        '**B. Business-Level Strategy:** How a specific unit competes in its market—target customers, value proposition, positioning and product priorities (e.g., Google Search vs YouTube).',
        '**C. Functional-Level Strategy:** Departmental decisions in Marketing, Finance, HR, Technology and Operations that execute business priorities.',
      ],
    },
    {
      id: 'm11-l1-s4-p1',
      type: 'paragraph',
      text: 'For example, when expanding into five new Indian cities: **Corporate** approves the expansion, **Business** chooses target segments and services, and **Functional** teams execute local campaigns, budgets, hiring and delivery. **Founder Insight:** A strategy is weak when departments work hard towards different goals.',
    },

    // 05. Strategic Analysis — SWOT & PESTLE
    {
      id: 'm11-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Strategic Analysis — Understand Before You Decide',
    },
    {
      id: 'm11-l1-s5-h3-a',
      type: 'heading',
      level: 3,
      text: 'A. SWOT Analysis (Internal vs External)',
    },
    {
      id: 'm11-l1-s5-table',
      type: 'table',
      headers: ['SWOT Dimension', 'Type', 'Healthcare Software Company Example'],
      rows: [
        ['Strengths', 'Internal', 'Strong understanding of pharmacy workflows'],
        ['Weaknesses', 'Internal', 'Limited financial resources'],
        ['Opportunities', 'External', 'Growing demand for digital inventory management'],
        ['Threats', 'External', 'Established software providers and changing regulations'],
      ],
    },
    {
      id: 'm11-l1-s5-p1',
      type: 'paragraph',
      text: 'A SWOT analysis must lead to decisions—such as building a specialised pharmacy product instead of competing head-on with broad enterprise suites.',
    },
    {
      id: 'm11-l1-s5-h3-b',
      type: 'heading',
      level: 3,
      text: 'B. PESTLE Analysis (Macro-Environment)',
    },
    {
      id: 'm11-l1-s5-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**P — Political:** Government policies, stability, public spending and trade rules (e.g., EV mobility incentives in India).',
        '**E — Economic:** Inflation, interest rates, purchasing power and growth (e.g., battery costs and financing).',
        '**S — Social:** Demographics, lifestyle, education and attitudes (e.g., consumer EV acceptance and charging concerns).',
        '**T — Technological:** AI, automation, digital infrastructure and innovation (e.g., battery range and charging tech).',
        '**L — Legal:** Employment, IP, tax, consumer and safety regulations (e.g., vehicle safety standards).',
        '**E — Environmental:** Climate, sustainability and resource constraints (e.g., emissions and battery recycling).',
      ],
    },

    // 06. Setting Strategic Objectives
    {
      id: 'm11-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Setting Strategic Objectives (SMART)',
    },
    {
      id: 'm11-l1-s6-p1',
      type: 'paragraph',
      text: '**Strategic objectives** convert a broad vision into measurable outcomes using **SMART**: **S**pecific, **M**easurable, **A**chievable, **R**elevant, and **T**ime-Bound.',
    },
    {
      id: 'm11-l1-s6-compare',
      type: 'compare',
      leftTitle: 'Weak Objective',
      leftItems: ['"We want more customers." — No clear target, metric or deadline.'],
      rightTitle: 'SMART Objective',
      rightItems: [
        '"Acquire 500 paying customers within the next six months while maintaining a customer acquisition cost within the approved budget."',
      ],
    },

    // 07. Strategic Planning — Converting Direction Into a Plan
    {
      id: 'm11-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Strategic Planning — Converting Direction Into a Plan',
    },
    {
      id: 'm11-l1-s7-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Step 1 — Define Vision and Mission:** Establish future ambition and purpose.',
        '**Step 2 — Analyse Current Position:** Evaluate internal capabilities and external conditions.',
        '**Step 3 — Identify Strategic Priorities:** Choose major areas deserving focus.',
        '**Step 4 — Set Strategic Objectives:** Convert priorities into measurable outcomes.',
        '**Step 5 — Select Strategic Initiatives:** Pick key programmes/projects.',
        '**Step 6 — Allocate Resources:** Distribute money, people, tech and attention.',
        '**Step 7 — Establish Measures of Success:** Define progress indicators.',
      ],
    },

    // 08. Resource Allocation — Strategy Requires Choices
    {
      id: 'm11-l1-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Resource Allocation & Opportunity Cost',
    },
    {
      id: 'm11-l1-s8-p1',
      type: 'paragraph',
      text: 'Strategy is meaningless without allocating capital, talent, technology, time and attention. With ₹10 lakh available, you may not be able to launch a new product, expand geographically and upgrade operations simultaneously. **Opportunity cost** is the value of the next-best alternative you give up when making a choice—investing ₹5 lakh in a new product leaves less for marketing or operations.',
    },
    {
      id: 'm11-l1-s8-note',
      type: 'note',
      label: 'Founder Insight',
      text: '**A strong strategy is not a list of everything you want to do.** It is a deliberate choice about what matters most with the resources you actually have.',
    },

    // 09. Long-Term, Mid-Term and Short-Term Planning
    {
      id: 'm11-l1-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Long-Term, Mid-Term and Short-Term Planning',
    },
    {
      id: 'm11-l1-s9-table',
      type: 'table',
      headers: ['Horizon', 'Focus', 'Software Company Example'],
      rows: [
        ['Long-Term', 'Future direction & market position', 'Become a recognised provider of healthcare technology solutions'],
        ['Mid-Term', 'Major development priorities', 'Develop specialised products for pharmacies and clinics'],
        ['Short-Term', 'Immediate measurable activities', 'Complete product testing and onboard first pilot customers'],
      ],
    },

    // 10. Strategy Is Not a Fixed Document
    {
      id: 'm11-l1-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Strategy Is Not a Fixed Document — Intended vs Emergent Strategy',
    },
    {
      id: 'm11-l1-s10-p1',
      type: 'paragraph',
      text: 'Markets, customers, technology and regulations change. Strategy scholar **Henry Mintzberg** distinguished **Intended Strategy** (the direction originally planned) from **Emergent Strategy** (strategic patterns developing through real-world learning—such as discovering small businesses have a stronger unmet need than large enterprises). **Founder Insight:** Have a clear direction, but stay willing to change your route when evidence tells you something important.',
    },

    // 11. Your Strategic Planning Blueprint
    {
      id: 'm11-l1-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Your Strategic Planning Blueprint',
    },
    {
      id: 'm11-l1-s11-flow',
      type: 'flow',
      title: 'PURPOSE → DIRECTION → ANALYSIS → PRIORITIES → OBJECTIVES → INITIATIVES → RESOURCES → MEASUREMENT → ADAPTATION',
      steps: [
        { label: '1. Identity', detail: 'Write purpose, vision, mission and core values.' },
        { label: '2. Position', detail: 'Evaluate internal SWOT and external PESTLE.' },
        { label: '3. Intent', detail: 'Define the future position you want to achieve.' },
        { label: '4. Priorities', detail: 'Select the few major areas deserving focus.' },
        { label: '5. Objectives', detail: 'Convert each priority into SMART targets.' },
        { label: '6. Initiatives', detail: 'Identify key projects required to hit targets.' },
        { label: '7. Resources', detail: 'Assign money, people, tech and operational capacity.' },
        { label: '8. Measures', detail: 'Define how progress will be evaluated.' },
        { label: '9. Review', detail: 'Revisit assumptions and adapt as conditions change.' },
      ],
    },

    // Founder's Fieldwork
    {
      id: 'm11-l1-fw-h',
      type: 'heading',
      level: 2,
      text: "Founder's Fieldwork — Create Your First Strategic Plan",
    },
    {
      id: 'm11-l1-fw-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Part 1 — Define the Business:** Business name, industry, main offering, target customers and problem solved.',
        '**Part 2 — Define Strategic Identity:** Write one statement each for Purpose, Vision, Mission and Core Values.',
        '**Part 3 — Conduct Strategic Analysis:** Prepare a SWOT (at least 2 points per category) and PESTLE explaining why each factor matters.',
        '**Part 4 — Set Three Strategic Objectives:** Write 3 SMART objectives (outcome, metric, deadline, importance).',
        '**Part 5 — Establish Strategic Priorities:** Choose the 3 most important initiatives and explain why.',
        '**Part 6 — Allocate Resources:** List money, people, tech and time needed for each initiative.',
        '**Part 7 — Write Your Strategic Direction:** Complete: *"Our business exists to __________. Our long-term vision is __________. Over the next __________, our three strategic priorities are __________. We will achieve them through __________."*',
      ],
    },

    // Final Word From Satyajit
    {
      id: 'm11-l1-final-h',
      type: 'heading',
      level: 2,
      text: 'Final Word From Satyajit',
    },
    {
      id: 'm11-l1-final-note',
      type: 'note',
      variant: 'amber',
      label: 'Final Word From Satyajit',
      text: "**A business should not depend entirely on the founder remembering what to do next.** It needs a clear direction people can understand and work towards. **Don't just build a business that works today. Build a business that knows where it is going tomorrow.** See you in Lesson 02!",
    },
  ],
  references: [],
};

export const MODULE_11_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision: Strategic Management',
  description:
    'Connect Module 11: Strategic Analysis, Formulation & Execution, Purpose/Vision/Mission/Values, 3 Strategy Levels, SWOT & PESTLE, SMART Objectives, McKinsey 7-S, Bain & McKinsey, KPIs, Balanced Scorecard, and Strategic Control.',
  readingTime: 9,
  contentBlocks: [
    // 01. Understanding Strategic Management
    {
      id: 'm11-sr-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Understanding Strategic Management',
    },
    {
      id: 'm11-sr-s1-p1',
      type: 'paragraph',
      text: 'Strategic Management is the process of defining an organisation’s long-term direction, making important decisions, allocating resources and ensuring the business achieves its objectives. It connects three activities:',
    },
    {
      id: 'm11-sr-s1-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Strategic Analysis:** Understanding the business and its environment.',
        '**Strategy Formulation:** Deciding where the business wants to go and how to get there.',
        '**Strategy Execution:** Converting decisions into practical actions and measurable outcomes.',
      ],
    },

    // 02. Building Strategic Direction
    {
      id: 'm11-sr-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Building Strategic Direction',
    },
    {
      id: 'm11-sr-s2-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Purpose:** Why the organisation exists.',
        '**Vision:** What it wants to become.',
        '**Mission:** What it does and whom it serves.',
        '**Core Values:** Principles that guide decisions and behaviour.',
        '**Strategic Intent:** The long-term ambition that guides the organisation.',
      ],
    },
    {
      id: 'm11-sr-s2-note',
      type: 'note',
      label: 'Remember',
      text: '**A vision describes the destination;** strategy defines the path.',
    },

    // 03. Three Levels of Strategy
    {
      id: 'm11-sr-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Three Levels of Strategy',
    },
    {
      id: 'm11-sr-s3-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Corporate Strategy:** Which industries, markets or businesses should the organisation operate in?',
        '**Business Strategy:** How will it compete and create an advantage in a particular market?',
        '**Functional Strategy:** How will departments (marketing, finance, HR, operations) support the business strategy?',
      ],
    },

    // 04. Strategic Analysis
    {
      id: 'm11-sr-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Strategic Analysis',
    },
    {
      id: 'm11-sr-s4-compare',
      type: 'compare',
      leftTitle: 'SWOT Analysis',
      leftItems: ['Strengths', 'Weaknesses', 'Opportunities', 'Threats'],
      rightTitle: 'PESTLE Analysis',
      rightItems: ['Political', 'Economic', 'Social', 'Technological', 'Legal', 'Environmental'],
    },
    {
      id: 'm11-sr-s4-p1',
      type: 'paragraph',
      text: 'These frameworks help founders identify their current position and understand the internal and external factors that influence future decisions.',
    },

    // 05. Strategic Objectives & Resource Allocation
    {
      id: 'm11-sr-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Strategic Objectives & Resource Allocation',
    },
    {
      id: 'm11-sr-s5-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**SMART Objectives:** Specific, Measurable, Achievable, Relevant, Time-bound.',
        '**Resource Allocation:** Money, people, technology and time must be assigned according to priorities.',
      ],
    },
    {
      id: 'm11-sr-s5-note',
      type: 'note',
      variant: 'amber',
      label: 'Remember',
      text: '**Every opportunity has a cost.** Choosing one direction often means postponing another.',
    },

    // 06. Strategy Execution & Organisational Alignment
    {
      id: 'm11-sr-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Strategy Execution & Organisational Alignment (McKinsey 7-S)',
    },
    {
      id: 'm11-sr-s6-list',
      type: 'list',
      style: 'numbered',
      items: ['Strategy', 'Structure', 'Systems', 'Shared Values', 'Skills', 'Staff', 'Style'],
    },
    {
      id: 'm11-sr-s6-p1',
      type: 'paragraph',
      text: 'A company may have an excellent strategy, but if employees lack required skills or systems do not support the plan, execution can fail.',
    },

    // 07. Lessons from Bain & Company and McKinsey
    {
      id: 'm11-sr-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Lessons from Bain & Company and McKinsey',
    },
    {
      id: 'm11-sr-s7-compare',
      type: 'compare',
      leftTitle: 'McKinsey & Company (Founded 1926)',
      leftItems: [
        'Founded by James O. McKinsey; shaped by Marvin Bower.',
        'Reputation for structured management advice, analytical thinking and professional standards.',
        'Key lesson: Build trust through rigorous analysis, professional standards and independent thinking.',
      ],
      rightTitle: 'Bain & Company (Founded 1973)',
      rightItems: [
        'Founded by Bill Bain and colleagues.',
        'Emphasis on measurable client results, long-term relationships and implementation focus.',
        'Key lesson: Do not measure success only by recommendations—measure whether they create results.',
      ],
    },

    // 08. Measuring Strategic Performance
    {
      id: 'm11-sr-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Measuring Strategic Performance',
    },
    {
      id: 'm11-sr-s8-p1',
      type: 'paragraph',
      text: '**Key Performance Indicators (KPIs)**—such as Revenue Growth, Customer Retention, CAC, Profit Margin and Employee Productivity—track progress towards objectives. The **Balanced Scorecard** (Robert Kaplan & David Norton) evaluates performance across four perspectives:',
    },
    {
      id: 'm11-sr-s8-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Financial:** Are we creating financial value?',
        '**Customer:** Are customers satisfied?',
        '**Internal Processes:** Are our operations effective?',
        '**Learning & Growth:** Are our people and capabilities improving?',
      ],
    },

    // 09. Strategic Control
    {
      id: 'm11-sr-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Strategic Control',
    },
    {
      id: 'm11-sr-s9-list',
      type: 'list',
      style: 'numbered',
      items: [
        'Set performance standards.',
        'Measure actual results.',
        'Compare results with targets.',
        'Identify performance gaps.',
        'Take corrective action.',
        'Review and improve the strategy.',
      ],
    },

    // The Founder's Strategic Framework
    {
      id: 'm11-sr-fw-h',
      type: 'heading',
      level: 2,
      text: "The Founder's Strategic Framework",
    },
    {
      id: 'm11-sr-fw-flow',
      type: 'flow',
      title: 'ANALYSE → DEFINE → PLAN → ALIGN → EXECUTE → MEASURE → IMPROVE',
      steps: [
        { label: 'Analyse', detail: 'Study internal SWOT and external PESTLE.' },
        { label: 'Define', detail: 'Clarify Purpose, Vision, Mission & Values.' },
        { label: 'Plan', detail: 'Set SMART objectives and allocate resources.' },
        { label: 'Align', detail: 'Align 7-S (Structure, Systems, Skills, Staff, Style).' },
        { label: 'Execute', detail: 'Turn strategic priorities into daily action.' },
        { label: 'Measure', detail: 'Track KPIs and the Balanced Scorecard.' },
        { label: 'Improve', detail: 'Apply strategic control and adapt.' },
      ],
    },

    // Founder Reflection
    {
      id: 'm11-sr-ref-h',
      type: 'heading',
      level: 2,
      text: 'Founder Reflection',
    },
    {
      id: 'm11-sr-ref-list',
      type: 'list',
      style: 'bullet',
      items: [
        'Does your business have a clear long-term direction?',
        'Can you explain its strategy in simple words?',
        'Are your people and resources aligned with that strategy?',
        'Which KPIs would tell you whether the business is succeeding?',
        'What would you change if your results were consistently below expectations?',
      ],
    },

    // A Message From Satyajit Das
    {
      id: 'm11-sr-msg-h',
      type: 'heading',
      level: 2,
      text: 'A Message From Satyajit Das',
    },
    {
      id: 'm11-sr-msg-note',
      type: 'note',
      label: 'Milestone · Module 11 Complete',
      text: 'Founder, completing 11 modules is a meaningful milestone. **Knowing how to build a business and actually building one are two different journeys.** Turn what you learn into decisions, experiments and action. **Congratulations on completing Module 11!** See you in **Module 12 — Marketing & Branding**!',
    },
  ],
  references: [],
};
