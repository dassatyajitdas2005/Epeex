import type { Lesson } from '@/types';

export const MODULE_11_LESSON_01: Partial<Lesson> = {
  title: 'Business Strategy & Strategic Planning',
  description:
    'Distinguish daily management from strategic management, define Purpose, Vision, Mission & Values, align Corporate, Business & Functional strategies, apply SWOT & PESTLE, and build SMART strategic plans.',
  readingTime: 24,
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
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Imagine you start a business today. During the first year, you acquire customers, generate revenue, hire a few employees, and launch new products. Everything looks positive. But after three years, you realise that your business has no clear direction—different teams are working towards different priorities, you're investing money in activities that don't support your long-term goals, and every new opportunity distracts you from the previous one.",
    },
    {
      id: 'm11-l1-intro-note',
      type: 'note',
      label: 'Core Principle',
      text: '**Running a business and strategically managing a business are two different things.** Running a business focuses on daily activities. Strategic management focuses on the direction, priorities, and long-term success of the entire organisation.',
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
      text: "**Definition:** Strategic management is the continuous process of defining an organisation's long-term direction, analysing its environment and capabilities, selecting appropriate strategies, implementing decisions, and evaluating performance. It decides where we want the business to go, what we want to achieve, which opportunities to pursue, what resources we need, what to prioritise, and how we will know we are progressing.",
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
      text: "For example, a restaurant manager decides how to manage today's staff schedule and customer orders, while a strategic manager decides whether the restaurant should expand into another city, introduce a delivery-focused business model, or target a new customer segment. Both responsibilities are important, but they operate at different levels.",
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
      id: 'm11-l1-s2-p1',
      type: 'paragraph',
      text: 'Before selecting a strategy, a business needs to understand its identity and desired future through four connected concepts:',
    },
    {
      id: 'm11-l1-s2-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**A. Business Purpose — Why Do We Exist?** The fundamental reason a business exists beyond simply earning revenue (e.g., a healthcare technology company existing to improve access to reliable healthcare services through technology).',
        "**B. Vision — Where Do We Want to Go?** Describes the future position or impact an organisation wants to achieve over the long term (ambitious, future-oriented, clear, meaningful, inspiring). Example: **Microsoft's** corporate vision around empowering every person and organisation on the planet to achieve more.",
        "**C. Mission — What Do We Do and Whom Do We Serve?** Explains the organisation's fundamental business activities, customers served, and how it fulfils its purpose (e.g., a digital education business providing accessible, structured, and practical learning for aspiring entrepreneurs).",
        "**D. Core Values — How Do We Behave?** Fundamental principles guiding behaviour and real decisions (integrity, customer commitment, innovation, accountability, transparency, continuous learning)—if you claim customer trust, communicate honestly about pricing, limitations, and commitments.",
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

    // 03. Strategic Intent
    {
      id: 'm11-l1-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Strategic Intent — Turning Ambition Into Direction',
    },
    {
      id: 'm11-l1-s3-p1',
      type: 'paragraph',
      text: "**Definition:** Strategic intent is the organisation's clearly defined long-term ambition and the priorities that guide its major decisions and resource commitments—connecting what the organisation wants to achieve with the capabilities it must develop, markets that matter, where to invest, and what to avoid.",
    },
    {
      id: 'm11-l1-s3-ex',
      type: 'example',
      company: 'SpaceX',
      title: 'Ambition Backed by Capability Building',
      text: 'SpaceX was founded with an ambitious long-term direction connected to making life multiplanetary—far larger than launching an individual rocket. It required developing capabilities in rocket engineering, reusable launch systems, manufacturing, launch operations, advanced propulsion, and space transportation.',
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
        "**A. Corporate-Level Strategy:** Determines overall direction and scope—which industries to operate in, markets to enter, acquisitions, international expansion, investment priorities, and diversification (e.g., **Alphabet** managing its portfolio across Google and other specialised initiatives).",
        "**B. Business-Level Strategy:** Determines how a particular business unit competes in its chosen market—target customers, value proposition, positioning, and product priorities (e.g., Google Search vs YouTube operate in different competitive environments).",
        '**C. Functional-Level Strategy:** Translates business priorities into departmental decisions across **Marketing** (positioning, acquisition, channels), **Financial** (budgets, investment priorities), **Human Resource** (recruitment, training, retention), **Technology** (infrastructure, automation, security), and **Operations** (process improvement, supply chain, quality).',
      ],
    },
    {
      id: 'm11-l1-s4-p1',
      type: 'paragraph',
      text: 'For example, when expanding into five new Indian cities: **Corporate** approves geographical expansion, **Business** chooses customer segments and services, and **Functional** teams plan local campaigns, budgets, hiring, and delivery systems. **Founder Insight:** A strategy is weak when departments work hard but move towards different goals.',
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
      text: 'A SWOT analysis should lead to decisions, not remain a four-box document—for example, using pharmacy expertise to build a specialised product rather than competing head-on with broad enterprise software providers.',
    },
    {
      id: 'm11-l1-s5-h3-b',
      type: 'heading',
      level: 3,
      text: 'B. PESTLE Analysis (External Macro-Environment)',
    },
    {
      id: 'm11-l1-s5-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**P — Political:** Government policies, political stability, public spending, and trade policies (e.g., Indian policies supporting electric mobility).',
        '**E — Economic:** Inflation, interest rates, purchasing power, employment, and economic growth (e.g., EV battery costs and financing).',
        '**S — Social:** Demographics, cultural changes, lifestyle, education, and consumer attitudes (e.g., consumer acceptance and charging concerns).',
        '**T — Technological:** AI, automation, digital infrastructure, and technological innovation (e.g., battery performance and charging infrastructure).',
        '**L — Legal:** Employment laws, consumer protection, IP, taxation, and industry regulations (e.g., vehicle safety standards).',
        '**E — Environmental:** Climate change, sustainability requirements, resource availability, and environmental regulations (e.g., emissions and battery recycling).',
      ],
    },
    {
      id: 'm11-l1-s5-p2',
      type: 'paragraph',
      text: '**Important:** SWOT and PESTLE are analysis tools—they do not automatically tell you which strategy to choose. Management must interpret the evidence and make decisions.',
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
      text: '**Strategic objectives** are significant, measurable outcomes an organisation aims to achieve to advance its vision using **SMART**: **S**pecific, **M**easurable, **A**chievable, **R**elevant, and **T**ime-Bound. Remember: SMART objectives must be based on realistic assumptions—a measurable target is not automatically a good target.',
    },
    {
      id: 'm11-l1-s6-compare',
      type: 'compare',
      leftTitle: 'Weak Objective',
      leftItems: ['"We want more customers." — Lacks outcome clarity, measurement, and deadline.'],
      rightTitle: 'SMART Objective',
      rightItems: [
        '"Acquire 500 paying customers within the next six months while maintaining a customer acquisition cost within the approved budget."',
      ],
    },

    // 07. Strategic Planning
    {
      id: 'm11-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Strategic Planning — Converting Direction Into a Plan',
    },
    {
      id: 'm11-l1-s7-p1',
      type: 'paragraph',
      text: 'A strategic plan clarifies where we are now, where we want to go, what must change, which priorities move us forward, what resources are needed, and how we will measure progress:',
    },
    {
      id: 'm11-l1-s7-list',
      type: 'list',
      style: 'numbered',
      items: [
        "**Step 1 — Define the Vision and Mission:** Establish future ambition and the organisation's purpose.",
        '**Step 2 — Analyse the Current Position:** Evaluate internal capabilities and external conditions.',
        '**Step 3 — Identify Strategic Priorities:** Decide which major areas deserve attention.',
        '**Step 4 — Set Strategic Objectives:** Convert priorities into measurable outcomes.',
        '**Step 5 — Select Strategic Initiatives:** Identify major programmes or projects required.',
        '**Step 6 — Allocate Resources:** Decide how money, people, technology, and management attention will be distributed.',
        '**Step 7 — Establish Measures of Success:** Define indicators showing whether the organisation is progressing.',
      ],
    },

    // 08. Resource Allocation & Opportunity Cost
    {
      id: 'm11-l1-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Resource Allocation — Strategy Requires Choices',
    },
    {
      id: 'm11-l1-s8-p1',
      type: 'paragraph',
      text: 'Resources include financial capital, human talent, technology, time, infrastructure, knowledge, and management attention. If you have ₹10 lakh available for business development and want to launch a new product, expand geographically, and improve operations simultaneously, your resources may force choices. **Opportunity cost** is the value of the next-best alternative you give up when making a decision—investing ₹5 lakh in a new product means it is no longer available for marketing or operations.',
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

    // 10. Intended vs Emergent Strategy
    {
      id: 'm11-l1-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Strategy Is Not a Fixed Document — Intended vs Emergent Strategy',
    },
    {
      id: 'm11-l1-s10-p1',
      type: 'paragraph',
      text: "Markets, customers, technology, and regulations change. Strategy scholar **Henry Mintzberg** distinguished **Intended Strategy** (the direction and actions originally planned) from **Emergent Strategy** (a strategic pattern that develops through experience, learning, and unexpected circumstances—such as discovering small businesses have a stronger unmet need than large enterprises). **Founder Insight:** Have a clear direction, but remain willing to change your route when evidence tells you something important.",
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
        { label: '1. Identity', detail: 'Write purpose, vision, mission, and core values.' },
        { label: '2. Position', detail: 'Evaluate internal SWOT and external PESTLE.' },
        { label: '3. Strategic Intent', detail: 'Define the future position you want to achieve.' },
        { label: '4. Priorities', detail: 'Identify the few major areas deserving attention.' },
        { label: '5. SMART Objectives', detail: 'Convert each priority into measurable outcomes.' },
        { label: '6. Initiatives', detail: 'Identify projects and programmes required.' },
        { label: '7. Resources', detail: 'Assign financial, human, technological, and operational resources.' },
        { label: '8. Success Measures', detail: 'Decide how you will evaluate progress.' },
        { label: '9. Review & Adapt', detail: 'Revisit assumptions and adjust as the environment changes.' },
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
      id: 'm11-l1-fw-p1',
      type: 'paragraph',
      text: 'Apply this lesson to your own business idea or an existing company you understand—make it logical rather than merely impressive:',
    },
    {
      id: 'm11-l1-fw-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Part 1 — Define the Business:** Business name, industry, main product/service, target customers, and problem being solved.',
        '**Part 2 — Define Strategic Identity:** Write one statement each for Purpose, Vision, Mission, and Core Values.',
        '**Part 3 — Conduct Strategic Analysis:** Prepare a SWOT (at least 2 points per category) and PESTLE explaining why each factor matters.',
        '**Part 4 — Set Three Strategic Objectives:** Create 3 SMART objectives (what, how measured, by when, why important).',
        '**Part 5 — Establish Strategic Priorities:** Choose the 3 most important initiatives and explain why.',
        '**Part 6 — Allocate Resources:** Identify money, people, technology, and time required for each initiative.',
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
      text: "**A business should not depend entirely on the founder remembering what to do next.** It needs a clear direction people can understand and work towards. **Don't just build a business that works today. Build a business that knows where it is going tomorrow.** In Lesson 02, we'll explore strategy implementation, organisational alignment, performance measurement, and strategic control!",
    },
  ],
  summary: [
    'Daily management runs today’s operations; strategic management defines long-term direction, priorities, and resource commitments.',
    'Purpose (why we exist), Vision (where we are going), Mission (what we do and whom we serve), Core Values (how we behave), and Strategic Intent form the foundation of direction.',
    'Corporate-level, Business-level, and Functional-level strategies must work together towards the same organisational goals.',
    'SWOT (internal strengths/weaknesses vs external opportunities/threats) and PESTLE (macro-environment) inform decisions rather than replacing judgement.',
    'SMART objectives convert broad visions into Specific, Measurable, Achievable, Relevant, and Time-bound targets.',
    'Resource allocation involves opportunity cost—choosing one priority means saying no to or delaying another.',
    'Effective founders combine Intended Strategy (deliberate planning) with Emergent Strategy (adapting as real-world evidence appears).',
  ],
  references: [],
};

export const MODULE_11_LESSON_02: Partial<Lesson> = {
  title: 'Strategy Execution, Implementation & Performance Control',
  description:
    'Bridge strategy formulation and execution using the McKinsey 7-S Framework, Bain’s results delivery and McKinsey’s analytical discipline, KPIs, the Balanced Scorecard, and Strategic Control.',
  readingTime: 22,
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
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Suppose you create an excellent business strategy—a clear vision, talented team, sufficient resources, and ambitious targets. Yet employees don't understand priorities, departments don't coordinate, money is spent on the wrong activities, and nobody measures whether the business is progressing. Will your strategy succeed? Probably not.",
    },
    {
      id: 'm11-l2-intro-note',
      type: 'note',
      label: 'Core Principle',
      text: '**A strategy creates direction. Execution turns that direction into results.** Today we understand how organisations implement strategies, coordinate teams, measure performance, and adapt—and learn from Bain & Company and McKinsey & Company.',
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
        'Deciding what the organisation wants to achieve and choosing the approach to achieve it.',
        'Example: A software company decides to target hospitals and pharmacies.',
      ],
      rightTitle: 'Strategy Implementation',
      rightItems: [
        'Converting decisions into actual activities through people, resources, processes, and systems.',
        'Example: Recruit healthcare specialists, develop software, form partnerships, allocate budgets, and acquire customers.',
      ],
    },
    {
      id: 'm11-l2-s1-p1',
      type: 'paragraph',
      text: 'A strategy is incomplete until people can act on it. The Strategic Management Cycle is continuous: **ANALYSE → FORMULATE → IMPLEMENT → MEASURE → ADAPT**.',
    },

    // 02. McKinsey 7-S Framework
    {
      id: 'm11-l2-s2-h',
      type: 'heading',
      level: 2,
      text: '02. McKinsey 7-S Framework — Align Your Entire Organisation',
    },
    {
      id: 'm11-l2-s2-p1',
      type: 'paragraph',
      text: 'Emerging from work involving McKinsey consultants and management thinkers in the late 1970s, the **7-S Framework** explains that organisational success requires alignment between seven connected elements:',
    },
    {
      id: 'm11-l2-s2-list',
      type: 'list',
      style: 'numbered',
      items: [
        "**1. Strategy:** The organisation's plan for achieving its objectives and competing successfully (e.g., specialising in healthcare technology).",
        '**2. Structure:** How the organisation is organised—departments, responsibilities, and reporting relationships (product, sales, technology, support).',
        '**3. Systems:** Processes and procedures through which daily work gets done (CRM software, financial reporting, recruitment, customer support).',
        '**4. Shared Values:** Central beliefs and principles influencing organisational behaviour (customer trust, transparency, quality, accountability).',
        '**5. Skills:** Capabilities and expertise available within the organisation (software development, healthcare knowledge, financial analysis, leadership).',
        '**6. Staff:** The people employed and how their roles and capabilities support objectives.',
        '**7. Style:** Leadership and management approach (e.g., collaborative culture where employees communicate problems and suggest improvements).',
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
      text: 'If a company invests heavily in AI healthcare software without hiring healthcare experts, developers miss medical workflows and sales cannot explain value. **Changing your strategy may require changing your people, systems, skills, and leadership approach as well.**',
    },

    // 03. Bain & Company
    {
      id: 'm11-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Bain & Company — The Strategy of Delivering Results',
    },
    {
      id: 'm11-l2-s3-p1',
      type: 'paragraph',
      text: '**Bain & Company** was founded in **1973** in Boston by Bill Bain and colleagues who had previously worked at Boston Consulting Group (BCG). Bill Bain believed consulting should not stop after delivering an impressive report—**consulting should be judged by the results it helps clients achieve.**',
    },
    {
      id: 'm11-l2-s3-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Long-Term Client Relationships:** Close, continuing relationships with senior business leaders rather than isolated projects.',
        '**2. Results-Oriented Consulting:** Focus on measurable improvements in client performance, not simply producing recommendations.',
        '**3. Implementation Focus:** Working alongside clients to turn recommendations into practical action.',
        '**4. Economic Performance:** Connecting strategic decisions with financial outcomes and business value.',
        '**5. Shared Responsibility:** Historically using performance-linked fees and equity-based arrangements in some engagements.',
      ],
    },
    {
      id: 'm11-l2-s3-p2',
      type: 'paragraph',
      text: "Bain's Results Delivery philosophy asks: **How will these recommendations be implemented, and how will the company know whether they worked?** That is the difference between giving advice and helping create business impact.",
    },

    // 04. McKinsey & Company
    {
      id: 'm11-l2-s4-h',
      type: 'heading',
      level: 2,
      text: '04. McKinsey & Company — Building a Firm Around Management Thinking',
    },
    {
      id: 'm11-l2-s4-p1',
      type: 'paragraph',
      text: '**McKinsey & Company** was founded in **1926** in Chicago by University of Chicago professor James O. McKinsey. After his death in 1937, Marvin Bower shaped its culture around professional standards, independence of advice, rigorous research, long-term client trust, and the responsibility to disagree when client assumptions were wrong.',
    },
    {
      id: 'm11-l2-s4-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. CEO-Level Advisory:** Working with senior executives on important organisational decisions.',
        '**2. Analytical Problem-Solving:** Emphasising research, evidence, structured analysis, and understanding root causes before proposing solutions.',
        '**3. Knowledge Development:** Sharing management insights through research platforms, including the *McKinsey Quarterly* (1964).',
        '**4. One-Firm Model:** Offices and partners operating as one integrated organisation.',
        '**5. Organisational Transformation:** Helping organisations develop capabilities, improve performance, and manage change.',
      ],
    },
    {
      id: 'm11-l2-s4-p2',
      type: 'paragraph',
      text: "**McKinsey's strategic lesson:** Strong decisions require independent thinking, rigorous analysis, and organisational alignment.",
    },

    // 05. Bain vs McKinsey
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

    // 06. 7-S in Action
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
      text: 'If your company hires talented developers but fails to establish customer support, the technology may work while customers struggle to use it. Organisational elements must support each other.',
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
      text: 'A **KPI (Key Performance Indicator)** is a measurable value used to evaluate progress towards a specific business objective across four areas: **Financial** (revenue growth, gross margin, operating profit, cash flow), **Customer** (retention, satisfaction, CAC, complaints), **Operational** (delivery time, production efficiency, error rate, inventory turnover), and **People** (employee retention, productivity, training completion, engagement).',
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

    // 08. Balanced Scorecard
    {
      id: 'm11-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Balanced Scorecard — Measure More Than Money',
    },
    {
      id: 'm11-l2-s8-p1',
      type: 'paragraph',
      text: 'Developed by **Robert S. Kaplan and David P. Norton**, the **Balanced Scorecard** evaluates performance through four perspectives so rising revenue does not hide unhappy customers, departing staff, or rising errors:',
    },
    {
      id: 'm11-l2-s8-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Financial Perspective:** Are we creating financial value? (Revenue growth, profitability, ROI.)',
        '**2. Customer Perspective:** How do customers experience our business? (Customer satisfaction, retention, complaints.)',
        '**3. Internal Process Perspective:** Which internal activities must perform well? (Delivery efficiency, product quality, order-processing time.)',
        '**4. Learning and Growth Perspective:** Are we developing capabilities needed for future performance? (Employee skills, technology development, training, innovation.)',
      ],
    },
    {
      id: 'm11-l2-s8-note',
      type: 'note',
      variant: 'amber',
      label: 'Founder Insight',
      text: '**Revenue tells you something about business performance.** It does not tell you everything about organisational health.',
    },

    // 09. Strategic Control
    {
      id: 'm11-l2-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Strategic Control — Correcting the Direction',
    },
    {
      id: 'm11-l2-s9-p1',
      type: 'paragraph',
      text: 'Suppose your 6-month target is 500 paying customers and at month three you have acquired only 120. A weak founder tells sales to work harder; a strategic founder investigates root causes (broad market, unsuitable pricing, weak urgency, ineffective sales or marketing):',
    },
    {
      id: 'm11-l2-s9-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Set Standards:** Define expected outcomes and performance targets.',
        '**2. Measure Actual Performance:** Collect reliable information about what is happening.',
        '**3. Identify Variances:** Compare actual performance with the expected target.',
        '**4. Take Corrective Action:** Improve the process, change priorities, reallocate resources, or reconsider the strategy.',
      ],
    },

    // 10. Strategy Execution Framework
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
        { label: '1. Communicate', detail: 'Ensure employees understand business direction and priorities.' },
        { label: '2. Align', detail: 'Ensure structure, systems, skills, people, leadership, and shared values support strategy.' },
        { label: '3. Assign', detail: 'Define who owns each objective and initiative.' },
        { label: '4. Resource', detail: 'Provide required budget, people, technology, and time.' },
        { label: '5. Measure', detail: 'Choose measurable KPIs reflecting strategic objectives.' },
        { label: '6. Monitor', detail: 'Review progress regularly and identify problems early.' },
        { label: '7. Correct', detail: 'Resolve execution gaps and adjust resources or processes.' },
        { label: '8. Adapt', detail: 'Use new information to improve the strategy.' },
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
      text: 'Take the strategic plan you created in Lesson 01 and prepare an execution plan:',
    },
    {
      id: 'm11-l2-fw-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Part 1 — Select Three Strategic Objectives:** Choose 3 objectives from your previous strategic plan.',
        '**Part 2 — Assign Responsibilities:** Identify who is responsible, supporting departments/roles, and required resources.',
        '**Part 3 — Select KPIs:** Choose at least 2 meaningful KPIs for each objective.',
        '**Part 4 — Apply the 7-S Framework:** Identify one possible gap in each of the 7 organisational elements.',
        '**Part 5 — Create a Review Process:** Decide review frequency, participants, issue recording, and corrective action approval.',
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
      text: 'Look at Bain and McKinsey—they built organisations around distinct professional philosophies, talented people, client trust, and scalable systems. **A good strategy gives your business direction. A well-aligned organisation gives that strategy the ability to work. And continuous measurement helps you understand whether it is actually delivering results.** You have now completed both lessons of Module 11!',
    },
  ],
  summary: [
    'Strategy formulation decides what to achieve; strategy implementation converts those decisions into coordinated action across people, systems, and budgets.',
    'The McKinsey 7-S Framework aligns Hard elements (Strategy, Structure, Systems) with Soft elements (Shared Values, Skills, Staff, Style).',
    'Bain & Company’s philosophy teaches results-oriented execution and measurable client impact, while McKinsey & Company emphasises independent, evidence-led analysis.',
    'Track meaningful KPIs across Financial, Customer, Operational, and People dimensions rather than relying on vanity numbers.',
    'The Balanced Scorecard (Financial, Customer, Internal Processes, Learning & Growth) prevents short-term revenue from hiding deeper organisational issues.',
    'Strategic control—set standards, measure performance, identify variances, and take corrective action—keeps execution on track.',
  ],
  references: [],
};

export const MODULE_11_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision: Strategic Management',
  description:
    'Connect Module 11: Strategic Analysis, Formulation & Execution, Purpose/Vision/Mission/Values, 3 Strategy Levels, SWOT & PESTLE, SMART Objectives, McKinsey 7-S, Bain & McKinsey, KPIs, Balanced Scorecard, and Strategic Control.',
  readingTime: 10,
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
      text: "Strategic Management is the process of defining an organisation's long-term direction, making important decisions, allocating resources, and ensuring that the business achieves its objectives. It connects three important activities:",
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
        '**Functional Strategy:** How will departments such as marketing, finance, HR and operations support the business strategy?',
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
      text: 'These frameworks help founders identify their current position and understand the factors that may influence future decisions.',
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
        '**Resource Allocation:** Money, people, technology and time must be assigned according to business priorities.',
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
      text: 'A company may have an excellent strategy, but if its employees lack the required skills or its systems do not support the plan, execution can fail.',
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
        'Founded by James O. McKinsey; Marvin Bower later shaped its culture and professional standards.',
        'Reputation for structured management advice, analytical thinking and professional consulting.',
        'Key lesson: Build trust through rigorous analysis, professional standards and independent thinking.',
      ],
      rightTitle: 'Bain & Company (Founded 1973)',
      rightItems: [
        'Founded by Bill Bain and colleagues.',
        'Distinctive emphasis on measurable client results, long-term relationships and implementation-focused consulting.',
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
      text: '**Key Performance Indicators (KPIs)**—such as Revenue Growth, Customer Retention, CAC, Profit Margin, and Employee Productivity—evaluate progress towards objectives. The **Balanced Scorecard** (Robert Kaplan and David Norton) evaluates performance through four perspectives:',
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
    {
      id: 'm11-sr-s9-p1',
      type: 'paragraph',
      text: 'A founder must be willing to adjust a strategy when evidence shows that the current approach is not working.',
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
      text: 'Founder, completing 11 modules is a meaningful milestone. **Knowing how to build a business and actually building one are two different journeys.** Turn what you learn into decisions, experiments and action. Keep learning. Keep questioning. Most importantly, keep executing. **Congratulations on completing Module 11!** See you in **Module 12 — Marketing & Branding**!',
    },
  ],
  references: [],
};
