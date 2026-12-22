import { Lesson } from '../../types';

export const MODULE_22_CONTENT: Partial<Lesson> = {
  title:
    'Risk & Resilience: Prepare for Uncertainty. Build a Business That Can Survive, Adapt and Grow.',
  contentBlocks: [
    {
      id: 'b22-0',
      type: 'objectives',
      items: [
        'Distinguish Risk from Uncertainty and understand why internal dependencies create disruption.',
        'Classify the ten types of business risks: Strategic, Financial, Operational, Market, Technology/Cybersecurity, Legal/Compliance, Reputational, People/Talent, Supply Chain, and Environmental/External.',
        'Identify risks proactively and prioritise them using the Probability × Impact Matrix and Risk Score.',
        'Define Risk Appetite, Tolerance, and Capacity, and choose among Avoid, Reduce/Mitigate, Share/Transfer, and Accept.',
        'Protect financial stability (cash reserves, burn rate, runway, debt, concentration) and build a 5-step Business Continuity Plan (RTO/RPO).',
        'Apply the NIST Cybersecurity Framework 2.0, diversify supply chains, lead a 5-step Crisis Response, and maintain a Risk Register.',
        'Apply the EPEEX R.E.S.I.L.I.E.N.C.E. framework to build an adaptable, crisis-ready organisation.',
      ],
    },
    {
      id: 'b22-1',
      type: 'heading',
      level: 2,
      text: 'Welcome Back, Founder!',
    },
    {
      id: 'b22-2',
      type: 'paragraph',
      text: 'In the previous module, we learned how businesses use data to understand performance and make better decisions. But what if your business has excellent data, a great marketing strategy, a talented team and a profitable business model, and suddenly something goes wrong? Your biggest supplier shuts down, your website gets hacked, customers stop purchasing, or a new regulation affects your business. Today, we go beyond growth to understand how to protect your business, prepare for uncertainty and recover when unexpected situations occur.',
    },

    {
      id: 'b22-3',
      type: 'heading',
      level: 2,
      text: '1. First, Understand the Difference Between Risk and Uncertainty',
    },
    {
      id: 'b22-4',
      type: 'compare',
      leftTitle: 'Uncertainty',
      leftTone: 'blue',
      leftItems: [
        'Means you do not have complete knowledge about what will happen.',
        'Example: Launching a new clothing brand without knowing whether customers will actually purchase your products.',
      ],
      rightTitle: 'Risk',
      rightTone: 'rose',
      rightItems: [
        'Refers to the effect of uncertainty on objectives — it can create negative consequences or opportunities.',
        'Specific risks you can identify & assess: late manufacturer delivery, higher marketing spend, negative reviews, website issues, competitor price cuts.',
      ],
    },
    {
      id: 'b22-5',
      type: 'note',
      label: 'FOUNDER MINDSET',
      text: 'A beginner asks: "What if something goes wrong?" A prepared founder asks: **"What could go wrong, how would it affect the business, and what would we do about it?"**',
    },

    {
      id: 'b22-6',
      type: 'heading',
      level: 2,
      text: '2. Why Do Businesses Fail or Experience Serious Disruption?',
    },
    {
      id: 'b22-7',
      type: 'paragraph',
      text: "A restaurant depending on one food supplier, a startup running on one critical cloud service, a manufacturer hit by raw-material price spikes, or a growing company where the founder approves every decision — not every problem comes from competitors or the market. Some problems are created by the company's own dependencies, processes and decisions. Risk management must be part of business planning, not an afterthought.",
    },

    {
      id: 'b22-8',
      type: 'heading',
      level: 2,
      text: '3. The Different Types of Business Risks',
    },
    {
      id: 'b22-9',
      type: 'cards',
      items: [
        {
          title: 'A. Strategic Risk',
          description:
            'Entering the wrong market, unsuitable business model, ignoring changing expectations, expanding too quickly, or losing relevance (e.g., investing in physical stores while customers move online).',
        },
        {
          title: 'B. Financial Risk',
          description:
            'Cash shortages, excessive debt, rising interest, delayed customer payments (60-day receivables vs 15-day payables), unexpected expenses, currency fluctuations.',
        },
        {
          title: 'C. Operational Risk',
          description:
            'Manufacturing defects, employee mistakes, equipment failure, delivery delays, poor inventory management (e.g., pharmacy system shows stock, shelf is empty), incorrect billing, weak internal controls.',
        },
        {
          title: 'D. Market Risk',
          description:
            'Changing demand, new competitors, price fluctuations, shifting consumer preferences, economic slowdown, interest/exchange-rate movements.',
        },
        {
          title: 'E. Technology & Cybersecurity Risk',
          description:
            'Data breaches, ransomware, unauthorised access, website outages, software failures, cloud disruptions, data loss — harming customer trust, operations and reputation.',
        },
        {
          title: 'F. Legal & Compliance Risk',
          description:
            'Incorrect registrations, tax non-compliance, IP disputes, employment-law violations, consumer protection issues, privacy failures, missing licences (MCA, GST, labour, state & sector regulators).',
        },
        {
          title: 'G. Reputational Risk',
          description:
            'Poor service, misleading ads, product quality issues, unethical practices, employee misconduct, data privacy incidents, negative public communication. Trust takes time to build, but irresponsible decisions damage it quickly.',
        },
        {
          title: 'H. People & Talent Risk',
          description:
            'Losing key employees, poor hiring, lack of training, workplace conflict, weak leadership, single-person knowledge dependency, unclear responsibilities.',
        },
        {
          title: 'I. Supply Chain Risk',
          description:
            'Supplier failure, transport disruptions, raw material shortages, quality problems, geopolitical disruptions, dependence on one supplier.',
        },
        {
          title: 'J. Environmental & External Risks',
          description:
            'Floods, cyclones, extreme heat, fires, infrastructure failures, public health emergencies, political/economic disruptions (highlighted in WEF Global Risks Report 2026).',
        },
      ],
    },

    {
      id: 'b22-10',
      type: 'heading',
      level: 2,
      text: '4. Risk Identification — Learn to See Problems Before They Happen',
    },
    {
      id: 'b22-11',
      type: 'cards',
      items: [
        {
          title: '1. Brainstorming',
          description:
            'Bring together finance, operations, marketing, technology and management to identify what could disrupt each team.',
        },
        {
          title: '2. Process Mapping',
          description:
            'Study workflows (Customer order → Payment → Inventory → Packaging → Delivery) and ask what happens if any stage fails.',
        },
        {
          title: '3. Historical Analysis',
          description:
            'Study previous incidents, customer complaints, financial losses and operational failures.',
        },
        {
          title: '4. Scenario Analysis',
          description:
            'Ask "What if our main supplier stops for 30 days?", "What if our website goes down during a major sale?", or "What if revenue falls 40%?"',
        },
        {
          title: '5. Expert & Stakeholder Consultation',
          description:
            'Talk to employees, suppliers, customers, legal and tech specialists — risks are often visible first on the front line.',
        },
      ],
    },

    {
      id: 'b22-12',
      type: 'heading',
      level: 2,
      text: '5. Risk Assessment — Which Risk Should You Handle First?',
    },
    {
      id: 'b22-13',
      type: 'table',
      headers: ['Likelihood', 'Impact', 'Priority'],
      rows: [
        ['Low', 'Low', 'Generally lower'],
        ['Low', 'High', 'Requires attention'],
        ['High', 'Low', 'Monitor and manage'],
        ['High', 'High', 'Usually urgent'],
      ],
    },
    {
      id: 'b22-14',
      type: 'table',
      headers: ['Business risk (Illustrative)', 'Likelihood', 'Impact'],
      rows: [
        ['Minor website delay', 'Medium', 'Low'],
        ['Main supplier failure', 'Medium', 'High'],
        ['Customer data breach', 'Low', 'Very High'],
        ['Small packaging defect', 'High', 'Low'],
        ['Major cash shortage', 'Medium', 'Very High'],
      ],
    },
    {
      id: 'b22-15',
      type: 'formula',
      label: 'SIMPLE RISK SCORE (1–5 SCALE)',
      lines: [
        {
          label: 'Formula',
          expression: 'Risk Score = Likelihood × Impact',
          tone: 'blue',
        },
        {
          label: 'Example (Likelihood 4 × Impact 5)',
          expression: 'Risk Score = 4 × 5 = 20 (High-priority item)',
          tone: 'green',
        },
      ],
    },
    {
      id: 'b22-16',
      type: 'paragraph',
      text: 'Some risks, such as serious safety, legal or cybersecurity events, may require attention even when their estimated likelihood is low.',
    },

    {
      id: 'b22-17',
      type: 'heading',
      level: 2,
      text: '6. Risk Appetite — How Much Risk Should Your Business Accept?',
    },
    {
      id: 'b22-18',
      type: 'cards',
      items: [
        {
          title: 'Risk Appetite',
          description:
            'The broad amount and type of risk an organisation is willing to pursue or retain while working towards its objectives.',
        },
        {
          title: 'Risk Tolerance',
          description:
            'The acceptable variation around a particular objective or performance level.',
        },
        {
          title: 'Risk Capacity',
          description:
            'The maximum risk the organisation can bear without threatening its survival or essential obligations.',
        },
      ],
    },

    {
      id: 'b22-19',
      type: 'heading',
      level: 2,
      text: '7. Four Ways to Respond to Business Risk',
    },
    {
      id: 'b22-20',
      type: 'cards',
      items: [
        {
          title: '1. Avoid the Risk',
          description:
            'Do not undertake the activity creating unacceptable risk (e.g., delay launching in a regulated industry until approvals and expertise are in place).',
        },
        {
          title: '2. Reduce or Mitigate the Risk',
          description:
            'Reduce likelihood or impact (e.g., qualify a second supplier and maintain appropriate backup inventory).',
        },
        {
          title: '3. Share or Transfer the Risk',
          description:
            'Insurance, contractual risk allocation, outsourcing, specialist providers — note that cyber insurance does not remove the need to protect customer data.',
        },
        {
          title: '4. Accept the Risk',
          description:
            'Consciously accept small, manageable or cost-prohibitive risks while monitoring their effects — never an excuse to ignore problems.',
        },
      ],
    },
    {
      id: 'b22-21',
      type: 'note',
      label: "FOUNDER'S RULE",
      text: 'Every important risk should have: **an identified owner, a response plan, a monitoring method, and a clear escalation process.** If nobody is responsible for a risk, it may remain unmanaged.',
    },

    {
      id: 'b22-22',
      type: 'heading',
      level: 2,
      text: "8. Financial Resilience — Protect the Company's Ability to Survive",
    },
    {
      id: 'b22-23',
      type: 'formula',
      label: 'CASH RUNWAY FORMULA',
      lines: [
        {
          label: 'Formula',
          expression: 'Cash Runway = Available Cash ÷ Monthly Net Cash Burn',
          tone: 'blue',
        },
        {
          label: 'Example (₹12 lakh ÷ ₹2 lakh/month)',
          expression: 'Runway = 12 ÷ 2 = 6 months',
          tone: 'green',
        },
      ],
    },
    {
      id: 'b22-24',
      type: 'chips',
      label: 'Five Financial Resilience Areas to Monitor:',
      items: [
        '1. Cash Reserves',
        '2. Burn Rate',
        '3. Cash Runway',
        '4. Debt Management',
        '5. Customer & Revenue Concentration',
      ],
    },

    {
      id: 'b22-25',
      type: 'heading',
      level: 2,
      text: '9. Business Continuity Planning — What If Your Business Stops Tomorrow?',
    },
    {
      id: 'b22-26',
      type: 'flow',
      title: 'Five Steps to Build a Business Continuity Plan (BCP)',
      steps: [
        {
          label: 'Step 1 — Identify Critical Activities',
          detail: 'Order processing, payments, inventory, delivery, support.',
        },
        {
          label: 'Step 2 — Identify Dependencies',
          detail: 'Website, database, payment gateway, internet, people, cloud.',
        },
        {
          label: 'Step 3 — Identify Alternatives',
          detail:
            'Backup internet, alt suppliers, secondary payments, manual SOPs.',
        },
        {
          label: 'Step 4 — Assign Responsibilities',
          detail:
            'Who declares incident, contacts suppliers, updates customers, recovers tech.',
        },
        {
          label: 'Step 5 — Test the Plan',
          detail: 'Conduct simulations, tabletop exercises and recovery tests.',
        },
      ],
    },
    {
      id: 'b22-27',
      type: 'compare',
      leftTitle: 'RTO — Recovery Time Objective',
      leftTone: 'blue',
      leftItems: [
        'The target time within which a system or activity should be restored after disruption (e.g., RTO of 4 hours).',
      ],
      rightTitle: 'RPO — Recovery Point Objective',
      rightTone: 'green',
      rightItems: [
        'The maximum acceptable amount of data loss measured in time (e.g., RPO of 1 hour = recover data to ≤1 hour before disruption).',
        'ISO 22301 provides an international framework for business continuity management.',
      ],
    },

    {
      id: 'b22-28',
      type: 'heading',
      level: 2,
      text: '10. Cybersecurity Resilience — Protect Your Digital Business',
    },
    {
      id: 'b22-29',
      type: 'cards',
      items: [
        {
          title: '1. Govern (NIST CSF 2.0)',
          description:
            'Establish cybersecurity responsibilities, policies and oversight.',
        },
        {
          title: '2. Identify',
          description:
            'Understand your digital assets, systems, data, suppliers and vulnerabilities.',
        },
        {
          title: '3. Protect',
          description:
            'Strong authentication (MFA), access controls, encryption, training, software updates, secure backups.',
        },
        {
          title: '4. Detect',
          description:
            'Identify unusual activity and possible security incidents.',
        },
        {
          title: '5. Respond',
          description:
            'Contain the problem, investigate it, coordinate response and communicate appropriately.',
        },
        {
          title: '6. Recover',
          description:
            'Restore affected systems and services, verify integrity and learn from the incident.',
        },
      ],
    },
    {
      id: 'b22-30',
      type: 'paragraph',
      text: 'Practical example: If an employee receives an urgent payment email pretending to be from a director, verify through an independent channel, follow payment approval processes, report suspicious activity, and investigate. Always enable MFA, enforce least-privilege access, maintain tested backups, update software, and train employees against phishing.',
    },

    {
      id: 'b22-31',
      type: 'heading',
      level: 2,
      text: '11. Supply Chain Resilience — Never Depend Blindly on One Source',
    },
    {
      id: 'b22-32',
      type: 'example',
      company: 'Toyota',
      title: 'Supply Chain Lesson: Toyota (2011 Earthquake & Tsunami)',
      text: 'In its 2011 earthquake and tsunami response, Toyota faced serious supply-chain disruption — showing that supply-chain dependencies extend far beyond direct suppliers (several direct suppliers may rely on the same upstream source).\n\nReduce supplier concentration risk via: Supplier Diversification, Supplier Assessment, Safety Stock, Supply Chain Visibility, and Alternative Logistics.\n\nFounder lesson: Don\'t simply ask how many suppliers you have. Understand where those suppliers obtain their critical resources.',
    },

    {
      id: 'b22-33',
      type: 'heading',
      level: 2,
      text: '12. Crisis Management — What Should a Founder Do When Something Goes Wrong?',
    },
    {
      id: 'b22-34',
      type: 'flow',
      title: 'A Five-Step Crisis Response',
      steps: [
        { label: 'Step 1 — Establish the Facts' },
        { label: 'Step 2 — Protect People & Critical Operations' },
        { label: 'Step 3 — Activate the Response Team' },
        { label: 'Step 4 — Communicate Responsibly' },
        { label: 'Step 5 — Recover and Learn' },
      ],
    },
    {
      id: 'b22-35',
      type: 'compare',
      leftTitle: 'Company A (Denial)',
      leftTone: 'rose',
      leftItems: ['"We are not responsible. Everything is fine."'],
      rightTitle: 'Company B (Responsible)',
      rightTone: 'green',
      rightItems: [
        '"We are aware of the issue. Our team is investigating it, and we are taking steps to protect affected customers. We will provide verified updates through our official channels."',
      ],
    },

    {
      id: 'b22-36',
      type: 'heading',
      level: 2,
      text: '13. Organisational Resilience & 14. Risk Monitoring (Risk Register)',
    },
    {
      id: 'b22-37',
      type: 'cards',
      items: [
        {
          title: '1. Anticipation',
          description:
            'Recognise warning signs and prepare for possible disruptions.',
        },
        {
          title: '2. Preparation',
          description:
            'Develop plans, resources, responsibilities and alternatives.',
        },
        {
          title: '3. Response',
          description: 'Take coordinated action when a disruption occurs.',
        },
        {
          title: '4. Adaptation',
          description:
            'Learn from the experience and improve systems, strategy or business model.',
        },
      ],
    },
    {
      id: 'b22-38',
      type: 'table',
      headers: ['Risk (Risk Register)', 'Impact', 'Owner', 'Response'],
      rows: [
        [
          'Main supplier failure',
          'High',
          'Operations Head',
          'Qualify backup supplier',
        ],
        ['Cash shortage', 'High', 'Finance Head', 'Cash-flow monitoring'],
        ['Website outage', 'High', 'Technology Head', 'Recovery plan'],
        ['Employee resignation', 'Medium', 'HR Head', 'Cross-training'],
        [
          'Customer complaints',
          'Medium',
          'Customer Support',
          'Root-cause investigation',
        ],
      ],
    },
    {
      id: 'b22-39',
      type: 'paragraph',
      text: '**Residual Risk:** After introducing controls, some risk may remain (e.g., backups reduce data loss impact but do not eliminate every recovery problem). Continue monitoring residual exposure.',
    },

    {
      id: 'b22-40',
      type: 'heading',
      level: 2,
      text: '15. Business Resilience in Different Industries & 16. Recommended Books',
    },
    {
      id: 'b22-41',
      type: 'cards',
      items: [
        {
          title: 'A. E-commerce Business',
          description:
            'Risks: website outage, payment failure, stockouts, data breach, delivery disruption. Measures: backups, alt payments, supplier diversification, customer comms, data recovery.',
        },
        {
          title: 'B. Manufacturing Business',
          description:
            'Risks: machine breakdown, raw material shortage, defects, accidents, power outage. Measures: preventive maintenance, alt suppliers, QC, safety procedures, contingency plans.',
        },
        {
          title: 'C. Pharmacy Retail Business',
          description:
            'Risks: expiry losses, supplier disruption, inaccurate records, non-compliance, temperature failures. Measures: inventory monitoring, FEFO, qualified suppliers, training, licence checks, storage monitoring.',
        },
        {
          title: 'D. Technology Startup',
          description:
            'Risks: cyberattacks, cloud failure, data loss, key-person exit, single-provider lock-in. Measures: secure backups, access control, documented systems, recovery testing, cross-training, vendor assessment.',
        },
      ],
    },
    {
      id: 'b22-42',
      type: 'table',
      headers: ['Book', 'Author(s)', 'What you should learn'],
      rows: [
        [
          'The Black Swan',
          'Nassim Nicholas Taleb',
          'Unexpected events and the limits of prediction',
        ],
        [
          'Antifragile',
          'Nassim Nicholas Taleb',
          'Systems that benefit from volatility and stress',
        ],
        [
          'The Checklist Manifesto',
          'Atul Gawande',
          'Using checklists to reduce preventable failures',
        ],
        [
          'The Fifth Discipline',
          'Peter M. Senge',
          'Systems thinking and organisational learning',
        ],
        [
          'The Hard Thing About Hard Things',
          'Ben Horowitz',
          'Leadership through difficult business situations',
        ],
        [
          'Managing the Unexpected',
          'Karl E. Weick & Kathleen M. Sutcliffe',
          'High-reliability organisational practices',
        ],
        [
          'The Resilient Enterprise',
          'Yossi Sheffi',
          'Managing supply-chain disruption and resilience',
        ],
        [
          'Thinking in Bets',
          'Annie Duke',
          'Decision-making under uncertainty',
        ],
        [
          'Good Strategy/Bad Strategy',
          'Richard Rumelt',
          'Diagnosing challenges and responding coherently',
        ],
      ],
    },

    {
      id: 'b22-43',
      type: 'heading',
      level: 2,
      text: '17. The EPEEX R.E.S.I.L.I.E.N.C.E. Framework',
    },
    {
      id: 'b22-44',
      type: 'cards',
      items: [
        {
          title: 'R — Recognise the Risks',
          description:
            'Identify possible threats, dependencies and uncertainties.',
        },
        {
          title: 'E — Evaluate the Exposure',
          description:
            'Understand likelihood, impact, priority and risk appetite.',
        },
        {
          title: 'S — Select a Response',
          description: 'Decide whether to avoid, reduce, share or accept.',
        },
        {
          title: 'I — Implement Controls',
          description:
            'Introduce practical measures, responsibilities and safeguards.',
        },
        {
          title: 'L — Learn Through Testing',
          description: 'Test backups, response plans and operational processes.',
        },
        {
          title: 'I — Initiate Response',
          description: 'Take coordinated action when a disruption occurs.',
        },
        {
          title: 'E — Enable Recovery',
          description:
            'Restore essential operations and protect critical resources.',
        },
        {
          title: 'N — Navigate Change',
          description:
            'Adapt processes and strategies as the environment changes.',
        },
        {
          title: 'C — Communicate Clearly',
          description: 'Keep employees, customers and suppliers informed.',
        },
        {
          title: 'E — Evaluate and Improve',
          description:
            'Review the incident, identify lessons and improve the system.',
        },
      ],
    },

    {
      id: 'b22-45',
      type: 'heading',
      level: 2,
      text: '18. FOUNDER CHALLENGE — BUILD A RESILIENT COMPANY',
    },
    {
      id: 'b22-46',
      type: 'callout',
      variant: 'application',
      title: 'Founder Challenge — Nexora Technologies Risk & Business Resilience Strategy',
      text: 'Imagine you are the CEO of Nexora Technologies (25 employees, 500 paying B2B customers, 1 primary cloud provider, 1 major payment gateway, small support team, ₹8L MRR, limited reserves) facing 6 simultaneous shocks: cloud outage, key engineer resignation, payment gateway disruption, confirmed data security incident, acquisition slowdown, and unchanged fixed expenses.\n\n• Task 1 — Identify the Risks: Identify at least 8 risks across Strategic, Financial, Operational, Tech/Cybersecurity, Legal/Compliance, People/Talent, and Reputational.\n• Task 2 — Prioritise: Score top 5 risks (1–5 Likelihood × Impact) and explain assumptions.\n• Task 3 — Design Your Risk Response: Avoid, Reduce, Share/Transfer, or Accept for each high-priority risk.\n• Task 4 — Build a Business Continuity Plan: Critical activities, dependencies, backups, owners, comms, recovery targets.\n• Task 5 — Prepare a Cybersecurity Response: Containment, investigation, system protection, legal/contractual notifications, customer comms, secure recovery.\n• Task 6 — Protect Financial Stability: Cash reserves, monthly opex, concentration, slowdown, essential spend, financing alternatives.\n• Task 7 — Present Your CEO Report: "Nexora Technologies — Risk & Business Resilience Strategy" (executive summary, risk register, top 5 priorities, response strategy, BCP, cybersecurity plan, financial resilience, 90-day roadmap).',
    },

    {
      id: 'b22-47',
      type: 'heading',
      level: 2,
      text: 'A Final Conversation Between Us',
    },
    {
      id: 'b22-48',
      type: 'paragraph',
      text: 'Founder, as your business grows, employees, customers, suppliers, investors and lenders depend on you. Entrepreneurship requires taking calculated risks — there is a difference between being bold and being careless. **Be ambitious with your vision, disciplined with your decisions and prepared for uncertainty.** A strong business is not one that never experiences problems; it is one that can recognise problems, respond responsibly, learn from them and continue moving forward.',
    },
    {
      id: 'b22-49',
      type: 'note',
      label: 'RESILIENCE TRUTH',
      text: 'Remember: **Growth builds a business. Resilience helps protect its future.**',
    },
    {
      id: 'b22-50',
      type: 'paragraph',
      text: "I'll see you in the next module, Founder!",
    },
  ],
  summary: [
    'Every business operates under uncertainty; risk can create threats as well as opportunities.',
    'Strategic, financial, operational, technological, legal, reputational and people-related risks can affect business objectives.',
    'Risk identification should happen before a crisis; risk assessment helps prioritise attention and resources.',
    'Risk appetite, tolerance and capacity are different concepts; businesses can avoid, reduce, share or accept risks.',
    "Financial resilience protects a company's ability to meet obligations; BCP helps maintain or restore critical operations.",
    'Cybersecurity (NIST CSF 2.0) and supply-chain diversification reduce dangerous single-point dependencies.',
    'Crisis management requires coordinated decisions, truthful communication, and continuous review via a Risk Register.',
  ],
  references: [],
};
