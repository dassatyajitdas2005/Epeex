import { Lesson } from '../../types';

export const MODULE_24_CONTENT: Partial<Lesson> = {
  title:
    'Governance & Sustainability: Building a Business That Deserves to Last',
  contentBlocks: [
    {
      id: 'b24-0',
      type: 'objectives',
      items: [
        'Define Corporate Governance and distinguish it from daily Management.',
        'Build the Five Foundations of Good Governance: Transparency, Accountability, Fairness, Responsibility, and Independence/Oversight.',
        'Understand governance participants, staged governance structures, ethical decision-making, conflict of interest, whistleblowing, and internal controls (segregation of duties).',
        'Apply the Triple Bottom Line (People, Planet, Profit), ESG, Materiality (Impact vs Financial), and Scope 1, 2, 3 emissions.',
        'Distinguish CSR (Companies Act Section 135) from ESG, and understand GRI, ISSB (IFRS S1/S2), and SEBI BRSR reporting while avoiding greenwashing.',
        'Use the EPEEX T.R.U.S.T. framework, a 90-day governance & sustainability plan, and a Founder Governance Dashboard.',
      ],
    },
    {
      id: 'b24-1',
      type: 'heading',
      level: 2,
      text: 'Welcome to the Final Module of EPEEX',
    },
    {
      id: 'b24-2',
      type: 'paragraph',
      text: 'Hello Founder! We have reached the final module of our entrepreneurship journey. Think about what you have learned so far — opportunities, customers, business models, products, competition, finance, operations, leadership, technology and expansion. But what will protect everything you have built when your business becomes bigger, more powerful and more influential? A business can have excellent revenue and still fail due to poor leadership, unethical decisions, weak controls, corruption, environmental damage or a loss of public trust.',
    },
    {
      id: 'b24-3',
      type: 'note',
      label: 'CORE IDEA',
      text: '**Building a business is about creating value. Governing a business is about protecting that value. Sustaining a business is about making sure that value can continue into the future.**',
    },

    {
      id: 'b24-4',
      type: 'heading',
      level: 2,
      text: '1. What Is Corporate Governance?',
    },
    {
      id: 'b24-5',
      type: 'paragraph',
      text: 'Corporate governance is the system through which a business is directed, controlled, monitored and held accountable — answering: Who has authority to make decisions? Who is responsible when something goes wrong? How are important decisions reviewed? How does the company protect shareholders and stakeholders? How does it ensure actions are ethical, transparent and lawful? The OECD describes corporate governance as the relationships between management, board, shareholders and stakeholders, together with structures to set objectives, direct the company and monitor performance. **Remember:** Governance is not simply paperwork — it is the operating system of responsible decision-making.',
    },

    {
      id: 'b24-6',
      type: 'heading',
      level: 2,
      text: '2. Governance Is Not the Same as Management',
    },
    {
      id: 'b24-7',
      type: 'table',
      headers: ['Management', 'Governance'],
      rows: [
        ['Runs the business', 'Oversees how the business is run'],
        ['Executes strategy', 'Provides direction and oversight'],
        ['Manages daily operations', 'Monitors accountability and performance'],
        ['Allocates operational resources', 'Reviews major decisions and risks'],
        ['Leads employees', 'Holds leadership accountable'],
      ],
    },
    {
      id: 'b24-8',
      type: 'paragraph',
      text: 'Management focuses on execution. Governance ensures that execution happens within responsible boundaries.',
    },

    {
      id: 'b24-9',
      type: 'heading',
      level: 2,
      text: '3. The Five Foundations of Good Governance',
    },
    {
      id: 'b24-10',
      type: 'cards',
      items: [
        {
          title: '3.1 Transparency',
          description:
            'Communicating relevant and accurate information honestly (accurate financials, clear pricing/terms, honest investor updates, risk disclosure, transparent policies, truthful ads — never hiding losses behind revenue).',
        },
        {
          title: '3.2 Accountability',
          description:
            'People are answerable for their decisions and responsibilities — clear ownership, reviewing decisions and correcting failures rather than blaming.',
        },
        {
          title: '3.3 Fairness',
          description:
            'Treating employees, customers, suppliers, investors and minority shareholders fairly and according to agreed terms.',
        },
        {
          title: '3.4 Responsibility',
          description:
            'Considering legal, financial, social and environmental consequences of decisions (quality, safety, waste, environmental impact).',
        },
        {
          title: '3.5 Independence and Oversight',
          description:
            'Important decisions receive appropriate review (independent directors, auditors, advisers, review committees) rather than depending on one individual.',
        },
      ],
    },
    {
      id: 'b24-11',
      type: 'note',
      label: 'EPEEX FOUNDER INSIGHT',
      text: '**EPEEX Founder Insight:** A strong business does not depend on everyone agreeing with the founder. **It creates an environment where people can question decisions respectfully and present evidence.**',
    },

    {
      id: 'b24-12',
      type: 'heading',
      level: 2,
      text: '4. Key Participants & 5. Building a Governance Structure',
    },
    {
      id: 'b24-13',
      type: 'cards',
      items: [
        {
          title: 'Founders & Shareholders',
          description:
            'Founders establish vision and culture within legal/agreement boundaries; Shareholders own shares and exercise voting, information and meeting rights.',
        },
        {
          title: 'Board of Directors',
          description:
            'Provides oversight, approves major strategy, reviews financial performance & controls, monitors risks, oversees leadership, ensures disclosures.',
        },
        {
          title: 'Management Team & Auditors',
          description:
            'Management (CEO, CFO, COO, functional heads) executes daily strategy; Auditors independently examine financial info and assurance areas.',
        },
        {
          title: 'Stakeholders',
          description:
            'Employees, customers, suppliers, creditors, communities, regulators and others affected by the business.',
        },
      ],
    },
    {
      id: 'b24-14',
      type: 'cards',
      items: [
        {
          title: 'Early-stage business',
          description:
            'Written founder responsibilities, clear ownership/decision rights, separate personal & business finances, basic bookkeeping/approvals, written agreements, simple code of conduct.',
        },
        {
          title: 'Growing business',
          description:
            'Defined management roles, monthly financial reviews, hiring/workplace policies, documented approval limits, complaint & data protection procedures, risk reviews, independent advice.',
        },
        {
          title: 'Established company',
          description:
            'Board oversight, audit & risk committees, formal internal controls, conflict-of-interest declarations, internal audit, compliance systems, sustainability & governance reporting.',
        },
      ],
    },

    {
      id: 'b24-15',
      type: 'heading',
      level: 2,
      text: '6. Ethics: The Character of a Business & 7. Internal Controls',
    },
    {
      id: 'b24-16',
      type: 'list',
      style: 'numbered',
      items: [
        'Is this decision legal?',
        'Is it honest?',
        'Is it fair to the people affected?',
        'Would I be comfortable explaining it publicly?',
        'Does it create long-term value or only short-term benefit?',
        'Can I defend the decision using facts and evidence?',
      ],
    },
    {
      id: 'b24-17',
      type: 'paragraph',
      text: '**Conflict of Interest & Whistleblowing:** Disclose private interests that could improperly influence decisions, and provide a safe, confidential, non-retaliatory channel for reporting suspected misconduct so employees are never afraid to speak up.',
    },
    {
      id: 'b24-18',
      type: 'table',
      headers: ['Internal Control Activity (Segregation of Duties)', 'Responsible role'],
      rows: [
        ['Request a purchase', 'Department manager'],
        ['Verify supplier and invoice', 'Accounts team'],
        ['Approve expenditure', 'Authorised manager'],
        ['Release payment', 'Finance team'],
        ['Review bank reconciliation', 'Independent reviewer'],
      ],
    },
    {
      id: 'b24-19',
      type: 'note',
      label: 'CONTROL RULE',
      text: '**A founder should remember:** Trust is important, but **a good system should not depend on trust alone**.',
    },

    {
      id: 'b24-20',
      type: 'heading',
      level: 2,
      text: '8. Sustainability, 9. Triple Bottom Line & 10. ESG',
    },
    {
      id: 'b24-21',
      type: 'paragraph',
      text: 'Sustainability is the ability to create long-term value while considering economic performance, environmental impact and social well-being (aligned with the 17 UN Sustainable Development Goals). The **Triple Bottom Line** frames this as **People, Planet and Profit**.',
    },
    {
      id: 'b24-22',
      type: 'cards',
      items: [
        {
          title: '9.1 People — Social Sustainability',
          description:
            'Employee health & safety, fair wages, equal opportunity, development, customer safety, supply-chain human rights, community relationships, inclusion.',
        },
        {
          title: '9.2 Planet — Environmental Sustainability',
          description:
            'Energy, water, greenhouse gas emissions, waste, packaging, pollution, raw material sourcing, product repair, reuse and recycling.',
        },
        {
          title: '9.3 Profit — Economic Sustainability',
          description:
            'Healthy unit economics, responsible financial management, productivity, long-term investment, innovation, resilience, reliable customer relationships.',
        },
      ],
    },
    {
      id: 'b24-23',
      type: 'cards',
      items: [
        {
          title: 'E — Environmental',
          description:
            'How the business affects the environment (electricity, emissions, industrial waste).',
        },
        {
          title: 'S — Social',
          description:
            'How the business affects people (safe working conditions, responsible supplier labour, safe & reliable products).',
        },
        {
          title: 'G — Governance',
          description:
            'How the business is directed and controlled (accurate financials, proper approvals, disclosed conflicts, accountable management).',
        },
      ],
    },

    {
      id: 'b24-24',
      type: 'heading',
      level: 2,
      text: '11. Measuring Sustainability, 12. Materiality & 13. Scope 1, 2, 3 Emissions',
    },
    {
      id: 'b24-25',
      type: 'table',
      headers: ['Area (GreenCart Example)', 'Possible measurement'],
      rows: [
        ['Energy', 'Electricity consumed per month'],
        ['Packaging', 'Packaging weight per order (e.g., 100g → 80g)'],
        ['Waste', 'Food waste as a percentage of stock purchased'],
        ['Transport', 'Fuel used per delivery'],
        ['Employees', 'Workplace incidents and training hours'],
        ['Suppliers', '% of suppliers assessed against defined standards'],
        ['Customers', 'Complaints and product-quality incidents'],
      ],
    },
    {
      id: 'b24-26',
      type: 'compare',
      leftTitle: 'Impact Perspective (Materiality)',
      leftTone: 'blue',
      leftItems: [
        'How does the company affect people, society and the environment? (e.g., textile manufacturer: water, chemicals, labour; software: data privacy, cybersecurity, energy, responsible AI).',
      ],
      rightTitle: 'Financial Perspective (Materiality)',
      rightTone: 'green',
      rightItems: [
        "How might sustainability-related risks and opportunities affect the company's financial performance, cash flows, access to finance or cost of capital?",
      ],
    },
    {
      id: 'b24-27',
      type: 'cards',
      items: [
        {
          title: 'Scope 1 — Direct Emissions',
          description:
            'Emissions from sources owned or controlled by the company (e.g., fuel burned in a company-owned delivery vehicle).',
        },
        {
          title: 'Scope 2 — Purchased Energy Emissions',
          description:
            'Indirect emissions from purchased electricity, steam, heating or cooling consumed (e.g., office or factory electricity).',
        },
        {
          title: 'Scope 3 — Other Value-Chain Emissions',
          description:
            'Other indirect value-chain emissions (purchased raw materials, supplier manufacturing, business travel, commuting, third-party transport, product use & end-of-life).',
        },
      ],
    },

    {
      id: 'b24-28',
      type: 'heading',
      level: 2,
      text: '14. CSR vs ESG, 15. Reporting & 16. Avoiding Greenwashing',
    },
    {
      id: 'b24-29',
      type: 'paragraph',
      text: '**CSR vs ESG:** Under Section 135 of India’s Companies Act, 2013, CSR applies to companies meeting thresholds in the preceding FY (net worth ≥ ₹500 crore, OR turnover ≥ ₹1,000 crore, OR net profit ≥ ₹5 crore — generally spending ≥ 2% of average net profits over 3 preceding FYs). CSR does not replace ESG: donating to a school does not make a polluting factory responsible. **Reporting Standards:** GRI (impacts on economy, environment, people), ISSB IFRS S1 & S2 (sustainability & climate financial disclosures for investors), and SEBI BRSR (Indian regulatory reporting for specified listed entities).',
    },
    {
      id: 'b24-30',
      type: 'compare',
      leftTitle: 'Greenwashing (Misleading)',
      leftTone: 'rose',
      leftItems: [
        '"Our product is 100% eco-friendly."',
        '"We are a zero-carbon company."',
        '"We are a completely sustainable packaging company."',
      ],
      rightTitle: 'Specific, Verifiable Claim',
      rightTone: 'green',
      rightItems: [
        '"We reduced the average packaging material used per shipment by 18% compared with our previous packaging design, measured across the same product range."',
        'Founder Rule: Never make a sustainability claim stronger than the evidence supporting it.',
      ],
    },
    {
      id: 'b24-31',
      type: 'chips',
      label: '17. How Sustainability Creates Business Value:',
      items: [
        'Cost Reduction (energy, water, waste)',
        'Customer Trust',
        'Supply-Chain Access',
        'Earlier Risk Reduction',
        'Product & Model Innovation',
        'Long-Term Resilience',
      ],
    },

    {
      id: 'b24-32',
      type: 'heading',
      level: 2,
      text: '18. Real-World Business Lessons',
    },
    {
      id: 'b24-33',
      type: 'example',
      company: 'Tata Group',
      title: 'Tata Group — Values and Institutional Trust',
      text: 'Associated with a long-standing emphasis on ethical business conduct and institutional values. Learning point: Trust is built through consistent conduct across hiring, supplier selection, customer treatment and leadership decisions — not marketing statements alone.',
    },
    {
      id: 'b24-34',
      type: 'example',
      company: 'Patagonia',
      title: 'Patagonia — Purpose and Environmental Responsibility',
      text: 'Places environmental responsibility at the centre of its brand through product durability, repair and reuse. Learning point: Connect sustainability with actual business practices rather than keeping it as a separate campaign.',
    },
    {
      id: 'b24-35',
      type: 'example',
      company: 'Unilever',
      title: 'Unilever — Sustainability and Business Strategy',
      text: 'Connects sustainability ambitions with product portfolios, suppliers, consumers, operations and measurable business outcomes across the organisation.',
    },
    {
      id: 'b24-36',
      type: 'example',
      company: 'Amul',
      title: 'Amul — Cooperative Structure',
      text: 'Connects producers, processing, distribution and consumers through a cooperative structure — showing how ownership and governance structures influence how economic value is shared.',
    },

    {
      id: 'b24-37',
      type: 'heading',
      level: 2,
      text: '19. Governance Dashboard, 20. EPEEX T.R.U.S.T. & 21. 90-Day Plan',
    },
    {
      id: 'b24-38',
      type: 'table',
      headers: ['Dashboard Area', 'Questions to review'],
      rows: [
        ['Financial control', 'Are accounts accurate and reviewed?'],
        ['Legal compliance', 'Are applicable filings and licences current?'],
        ['Ethics', 'Are conflicts of interest declared?'],
        ['People', 'Are workplace issues being addressed?'],
        ['Customers', 'Are complaints and safety concerns tracked?'],
        ['Risk', 'Are major business risks reviewed?'],
        ['Data', 'Are customer and company records protected?'],
        ['Sustainability', 'Are material impacts measured?'],
        ['Accountability', 'Does every major decision have a clear owner?'],
        ['Transparency', 'Is important information communicated accurately?'],
      ],
    },
    {
      id: 'b24-39',
      type: 'cards',
      items: [
        {
          title: 'T — Transparency',
          description:
            'Communicate honestly, maintain reliable records and do not hide material information.',
        },
        {
          title: 'R — Responsibility',
          description:
            'Consider consequences for customers, employees, suppliers, communities and the environment.',
        },
        {
          title: 'U — Understanding Accountability',
          description:
            'Define who owns each important decision, process and outcome.',
        },
        {
          title: 'S — Sustainability',
          description:
            'Build economic, social and environmental considerations into business strategy.',
        },
        {
          title: 'T — Trust Through Systems',
          description:
            'Create controls, policies, review mechanisms and evidence-based reporting that make responsible conduct repeatable.',
        },
      ],
    },
    {
      id: 'b24-40',
      type: 'cards',
      items: [
        {
          title: 'Days 1–30: Understand',
          description:
            'Review ownership/responsibilities, identify legal/regulatory obligations, separate finances, check conflicts, review policies, identify key environmental/social impacts.',
        },
        {
          title: 'Days 31–60: Build',
          description:
            'Create approval & expenditure policy, document key processes, establish complaint/incident reporting, assign risk owners, select sustainability indicators & baseline.',
        },
        {
          title: 'Days 61–90: Measure and Improve',
          description:
            'Review financial/operational controls, verify policy compliance, review feedback, compare sustainability vs baseline, address gaps, present report to leadership.',
        },
      ],
    },

    {
      id: 'b24-41',
      type: 'heading',
      level: 2,
      text: '22. Common Mistakes Founders Must Avoid & 23. Recommended Books',
    },
    {
      id: 'b24-42',
      type: 'chips',
      label: 'Ten Mistakes to Avoid:',
      items: [
        '1. Treating governance as paperwork',
        '2. Keeping all authority with the founder',
        '3. Ignoring conflicts of interest',
        '4. Mixing personal and business finances',
        '5. Unsupported sustainability claims',
        '6. Treating CSR as all of sustainability',
        '7. Measuring everything without priorities',
        '8. Ignoring suppliers',
        '9. Policies nobody follows',
        '10. Thinking governance is only for large firms',
      ],
    },
    {
      id: 'b24-43',
      type: 'table',
      headers: ['Book', 'Author / Editor', 'What to learn'],
      rows: [
        [
          'Corporate Sustainability: Managing Responsible Business in a Globalised World',
          'Rasche, Morsing, Moon & Kourula (eds.)',
          'Corporate sustainability, stakeholder responsibility & ESG',
        ],
        [
          'Corporate Governance',
          'Bob Tricker',
          'Governance structures, boards and accountability',
        ],
        [
          'Corporate Sustainability in Practice',
          'Taticchi & Demartini (eds.)',
          'Implementing sustainability strategies',
        ],
        ['The Triple Bottom Line', 'Andrew Savitz', 'People, planet and profit'],
        [
          'Green to Gold',
          'Daniel C. Esty & Andrew S. Winston',
          'Environmental strategy and business value',
        ],
        [
          'Conscious Capitalism',
          'John Mackey & Raj Sisodia',
          'Purpose, stakeholders and responsible business',
        ],
        [
          'Business Ethics',
          'Andrew Crane & Dirk Matten',
          'Ethical decision-making in business',
        ],
        [
          'Leading the Sustainable Business Transformation',
          'Julia Binder & Knut Haanaes (eds.)',
          'Integrating sustainability into corporate strategy',
        ],
      ],
    },

    {
      id: 'b24-44',
      type: 'heading',
      level: 2,
      text: '24. FINAL FOUNDER CHALLENGE — THE RESPONSIBLE BUSINESS BLUEPRINT',
    },
    {
      id: 'b24-45',
      type: 'callout',
      variant: 'application',
      title: 'Founder Challenge — NOVA EARTH Governance & Sustainability Strategy',
      text: 'You are the founder of NOVA EARTH TECHNOLOGIES PRIVATE LIMITED (85 employees, ₹18 crore revenue, 12,000 customers, 25 suppliers, 1 manufacturing facility, national distribution) facing 10 rapid-growth gaps: founder-only expense approvals, undocumented supplier selection, no COI process, rising electricity use, unmeasured packaging waste, inconsistent safety training, unreviewed complaints, unverified "100% eco-friendly" claims, irregular financial/ops reviews, and enterprise buyer requirements.\n\n• Part A — Governance Design: Top 5 weaknesses, Founder/Management/Board roles, expense approval system, conflict-of-interest process, misconduct reporting, financial/ops review schedule.\n• Part B — Ethical Business: 3 ethical risks, handling misleading environmental claims, basic code of conduct, fair supplier-selection process.\n• Part C — Sustainability Strategy: People, Planet, and Profit plan.\n• Part D — Measurement: At least 6 indicators (2 governance, 2 social, 2 environmental) with method, owner, frequency, and target.\n• Part E — Your 90-Day Roadmap: Priority actions, owners, resources, expected results, review dates.\n\nFinal Submission: "NOVA EARTH — Governance & Sustainability Strategy" presented as if to the Board of Directors.',
    },

    {
      id: 'b24-46',
      type: 'heading',
      level: 2,
      text: '25. Final Thoughts — Your Journey as a Founder',
    },
    {
      id: 'b24-47',
      type: 'paragraph',
      text: 'Hello Founder, we have now completed all 24 modules of EPEEX. Completing a course and becoming a capable entrepreneur are two different things — now the real work begins. Remember three principles: **First:** Build a business that solves a real problem. **Second:** Build systems that allow the business to operate without depending on you for every decision. **Third:** Build an organisation that creates value responsibly and earns the trust of the people it serves.',
    },
    {
      id: 'b24-48',
      type: 'paragraph',
      text: 'A successful founder does not measure achievement only by revenue, valuation or headcount. Ask: Are we solving a meaningful problem? Are customers receiving genuine value? Are employees treated fairly? Are we financially responsible? Are our decisions ethical? Are we creating a positive long-term impact? **EPEEX was designed to help you think like an entrepreneur. Your consistency, judgement and execution will determine what you build with that knowledge.**',
    },
    {
      id: 'b24-49',
      type: 'note',
      label: 'GRADUATION MILESTONE',
      variant: 'amber',
      text: 'Congratulations on completing the EPEEX Entrepreneurship Learning Journey. **The course ends here. Your entrepreneurial journey does not.**',
    },
    {
      id: 'b24-50',
      type: 'paragraph',
      text: "I'll see you beyond the modules, Founder!",
    },
  ],
  summary: [
    'Corporate governance is the operating system of responsible decision-making (Transparency, Accountability, Fairness, Responsibility, Oversight).',
    'Management runs the business; governance oversees accountability, major decisions, and risk boundaries.',
    'Internal controls and segregation of duties protect the business from errors and fraud.',
    'Sustainability integrates People, Planet, and Profit (Triple Bottom Line) and ESG into core strategy.',
    'Distinguish CSR (Companies Act Section 135) from ESG, and back every sustainability claim with measurable evidence to avoid greenwashing.',
    'Use GRI, ISSB (IFRS S1/S2), and BRSR principles as you scale, and apply the EPEEX T.R.U.S.T. framework.',
  ],
  references: [],
};
