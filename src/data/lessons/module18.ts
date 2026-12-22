import { Lesson } from '../../types';

export const MODULE_18_CONTENT: Partial<Lesson> = {
  title:
    'Leadership & People: Building People. Building Teams. Building Organisations.',
  contentBlocks: [
    {
      id: 'b18-0',
      type: 'objectives',
      items: [
        'Distinguish management from leadership and navigate the transition from individual contributor to organisational builder.',
        'Adapt across five leadership styles (Autocratic, Democratic, Transformational, Servant, Situational).',
        "Build high-performance teams by overcoming Lencioni's Five Dysfunctions and fostering psychological safety.",
        'Hire with structured evidence, assign ownership with RACI, and scale through the Five Levels of Delegation.',
        "Motivate employees (Herzberg's Two-Factor & Maslow), give Radical Candor feedback, and manage KRAs, KPIs, and OKRs.",
        'Shape company culture, resolve task vs relationship conflicts, develop future leaders (Multipliers), and lead through crisis.',
        'Apply the EPEEX L.E.A.D.E.R. framework and design a 30-day leadership & people system.',
      ],
    },
    {
      id: 'b18-1',
      type: 'heading',
      level: 2,
      text: 'Welcome back, Founder!',
    },
    {
      id: 'b18-2',
      type: 'paragraph',
      text: 'I hope you have completed the Founder Challenge from our previous module, Business Law & Compliance. Now, let\'s discuss something that can determine whether your business grows or remains dependent on you: **PEOPLE.**',
    },
    {
      id: 'b18-3',
      type: 'paragraph',
      text: 'You can have a brilliant business model, sufficient capital, a powerful marketing strategy and an excellent product. But if you cannot build and lead the right team, your business will eventually face a serious limitation. Think about this: When a business has five employees, the founder can personally supervise almost everything. But what happens when it has 50 employees? What about 500? Or 5,000? The founder cannot make every decision, solve every problem or personally monitor every task. This is where leadership becomes essential.',
    },
    {
      id: 'b18-4',
      type: 'flow',
      title: 'As your business grows, your responsibility must change:',
      steps: [
        { label: '1. At the beginning, you do the work.' },
        { label: '2. Then, you manage people who do the work.' },
        { label: '3. Later, you build leaders who manage teams.' },
        {
          label:
            '4. Eventually, create an organisation that performs without constant involvement.',
        },
      ],
    },
    {
      id: 'b18-5',
      type: 'paragraph',
      text: 'That is the journey from being a business owner to becoming an organisational leader.',
    },

    {
      id: 'b18-6',
      type: 'heading',
      level: 2,
      text: '1. Leadership Is Not the Same as Management',
    },
    {
      id: 'b18-7',
      type: 'paragraph',
      text: 'People often use leadership and management as interchangeable terms. They are connected, but they are not identical.',
    },
    {
      id: 'b18-8',
      type: 'compare',
      leftTitle: 'Management',
      leftTone: 'blue',
      leftItems: [
        'Focuses on organising work, allocating resources, setting targets, monitoring performance and maintaining consistency.',
        'Product launch: Prepare project schedule, assign responsibilities, track budget, monitor deadlines, review performance.',
      ],
      rightTitle: 'Leadership',
      rightTone: 'green',
      rightItems: [
        'Focuses on direction, influence, trust, motivation, decision-making and helping people move towards a shared objective.',
        'Product launch: Explain why the product matters, create confidence during uncertainty, bring departments together, challenge weak assumptions, take responsibility when things go wrong.',
      ],
    },
    {
      id: 'b18-9',
      type: 'note',
      label: 'FOUNDER INSIGHT',
      text: '**Founder insight:** Management creates operational discipline. Leadership creates direction and commitment. **One without the other creates an incomplete organisation.**',
    },

    {
      id: 'b18-10',
      type: 'heading',
      level: 2,
      text: '2. The Leadership Transition: From Doer to Builder',
    },
    {
      id: 'b18-11',
      type: 'paragraph',
      text: 'One of the biggest challenges for a founder is learning to stop doing everything personally. Initially in a small digital agency, you find clients, design websites, write code, handle payments, respond to complaints and manage delivery. Now imagine you have 15 employees — if you continue performing every task yourself, you become the bottleneck.',
    },
    {
      id: 'b18-12',
      type: 'table',
      headers: ['Stage', 'Your primary responsibility'],
      rows: [
        ['Individual contributor', 'Deliver the work'],
        ['Team leader', 'Guide a small team'],
        ['Manager', 'Coordinate people and resources'],
        ['Department head', 'Lead managers and functions'],
        ['Business leader', 'Build organisational capability'],
      ],
    },
    {
      id: 'b18-13',
      type: 'paragraph',
      text: 'This transition is not automatic. It requires new skills. A founder who is excellent at selling may not automatically be excellent at managing people. A talented developer may not automatically become a good engineering manager. Leadership is a capability that must be developed.',
    },

    {
      id: 'b18-14',
      type: 'heading',
      level: 2,
      text: '3. Understanding Different Leadership Styles',
    },
    {
      id: 'b18-15',
      type: 'paragraph',
      text: 'There is no single leadership style that works in every situation. Your approach should depend on the team, the task, the urgency and the experience of the people involved.',
    },
    {
      id: 'b18-16',
      type: 'cards',
      items: [
        {
          title: 'A. Autocratic Leadership',
          description:
            'Leader makes decisions with limited team participation. Useful for urgent decisions, safety issues, or clear tasks with limited time. Risk: constant use discourages initiative and independent thinking.',
        },
        {
          title: 'B. Democratic Leadership',
          description:
            'Leader actively involves team members in decision-making. Useful when different perspectives improve decisions, team has expertise, and commitment matters. Risk: too much discussion can delay decisions.',
        },
        {
          title: 'C. Transformational Leadership',
          description:
            'Leader creates a compelling vision and encourages meaningful change. Useful when entering a new market, transforming, or needing larger purpose. Risk: inspiration without execution creates unrealistic expectations.',
        },
        {
          title: 'D. Servant Leadership',
          description:
            'Leader focuses on supporting the team, removing obstacles and helping people develop. Useful for building trust, coaching, and collaboration. Risk: supporting people does not mean avoiding difficult decisions or accountability.',
        },
        {
          title: 'E. Situational Leadership',
          description:
            "Adapts approach to employee's competence, experience, confidence and task (e.g., new sales executive needs clear instructions; experienced sales manager needs targets, authority and occasional strategic guidance).",
        },
      ],
    },
    {
      id: 'b18-17',
      type: 'note',
      label: 'LEADERSHIP RULE',
      text: 'The lesson is simple: **Do not lead every person in exactly the same way.**',
    },

    {
      id: 'b18-18',
      type: 'heading',
      level: 2,
      text: '4. Building a High-Performance Team',
    },
    {
      id: 'b18-19',
      type: 'paragraph',
      text: "A team is not simply a group of people working in the same office. A real team has a shared objective, clear responsibilities, mutual trust, reliable communication, complementary skills, and collective accountability. A useful reference is Patrick Lencioni's *The Five Dysfunctions of a Team*.",
    },
    {
      id: 'b18-20',
      type: 'table',
      headers: ['Dysfunction', 'What happens'],
      rows: [
        ['Absence of trust', 'People hide mistakes and weaknesses'],
        ['Fear of conflict', 'Important disagreements remain unspoken'],
        ['Lack of commitment', 'Decisions are unclear or not supported'],
        [
          'Avoidance of accountability',
          'People hesitate to challenge poor performance',
        ],
        [
          'Inattention to results',
          'Individual interests replace team objectives',
        ],
      ],
    },
    {
      id: 'b18-21',
      type: 'paragraph',
      text: 'Consider a marketing team where the manager believes the creative team is slow and the creative team believes the manager keeps changing requirements, yet nobody discusses the actual problem — resulting in missed deadlines, frustration and wasted money. A healthy team discusses disagreements professionally, clarifies decisions and takes responsibility for results. Remember: A team without disagreement is not necessarily a healthy team — sometimes, it is simply a team where people are afraid to speak.',
    },

    {
      id: 'b18-22',
      type: 'heading',
      level: 2,
      text: '5. Hiring: Bringing the Right People Into Your Organisation',
    },
    {
      id: 'b18-23',
      type: 'paragraph',
      text: 'Your first important hiring decision is not about choosing the most impressive résumé — it is about identifying the person who can solve the problem your business actually has. Before hiring anyone, answer three questions: 1. What business problem needs to be solved? 2. What responsibilities will this person own? 3. What measurable result should this role deliver?',
    },
    {
      id: 'b18-24',
      type: 'cards',
      items: [
        {
          title: 'Step 1 — Define the role',
          description:
            'Write a clear job description explaining responsibilities, required skills, experience and reporting relationships.',
        },
        {
          title: 'Step 2 — Identify essential competencies',
          description:
            'Separate must-have skills from learnable skills (for a junior sales executive, communication, listening, discipline and willingness to learn may matter more than years of experience).',
        },
        {
          title: 'Step 3 — Evaluate evidence',
          description:
            'Use work samples, practical assignments, structured interview questions, problem-solving exercises, and reference checks.',
        },
        {
          title: 'Step 4 — Assess working behaviour',
          description:
            'Look for ownership, honesty, learning ability, reliability and respect for others.',
        },
        {
          title: 'Step 5 — Make a structured decision',
          description:
            'Compare candidates against the same job-related criteria; avoid hiring only because someone is personally similar to you.',
        },
      ],
    },
    {
      id: 'b18-25',
      type: 'note',
      label: 'HIRING RULE',
      text: 'Hiring a friend without required skills creates both a business performance issue and a personal relationship issue. Maintain professional hiring standards for everyone: **Hire for the role. Develop for the future. Evaluate through evidence.**',
    },

    {
      id: 'b18-26',
      type: 'heading',
      level: 2,
      text: '6. Building an Organisation: Roles, Responsibilities and Accountability',
    },
    {
      id: 'b18-27',
      type: 'table',
      headers: ['Function (Small E-commerce Company)', 'Primary responsibility'],
      rows: [
        ['Marketing', 'Generate qualified demand'],
        ['Sales', 'Convert opportunities into customers'],
        ['Operations', 'Deliver orders accurately'],
        ['Finance', 'Manage money and financial reporting'],
        ['Customer support', 'Resolve customer issues'],
        ['Technology', 'Maintain digital systems'],
      ],
    },
    {
      id: 'b18-28',
      type: 'paragraph',
      text: 'RACI is a responsibility-assignment framework: **R — Responsible** (does the work), **A — Accountable** (owns the final outcome), **C — Consulted** (provides input), **I — Informed** (receives updates). Example: Launching a new website.',
    },
    {
      id: 'b18-29',
      type: 'table',
      headers: ['Activity', 'Founder', 'Designer', 'Developer', 'Marketing'],
      rows: [
        ['Approve requirements', 'A', 'C', 'C', 'C'],
        ['Design interface', 'I', 'R', 'C', 'C'],
        ['Build website', 'I', 'C', 'R', 'I'],
        ['Prepare campaign', 'A', 'I', 'C', 'R'],
      ],
    },
    {
      id: 'b18-30',
      type: 'paragraph',
      text: 'If everybody is responsible, sometimes nobody feels accountable.',
    },

    {
      id: 'b18-31',
      type: 'heading',
      level: 2,
      text: '7. Delegation: The Skill That Allows a Founder to Scale',
    },
    {
      id: 'b18-32',
      type: 'paragraph',
      text: 'Delegation means transferring responsibility and appropriate decision-making authority to another person — not simply distributing tasks. Effective delegation explains what result is expected, why it matters, available resources, what decisions the employee can make, deadline, and when escalation is necessary.',
    },
    {
      id: 'b18-33',
      type: 'cards',
      items: [
        {
          title: '1. Follow instructions',
          description: 'Complete the task exactly as directed.',
        },
        {
          title: '2. Research and recommend',
          description: 'Analyse the issue and suggest a solution.',
        },
        {
          title: '3. Decide with approval',
          description: 'Prepare a decision for approval before acting.',
        },
        {
          title: '4. Decide and inform',
          description: 'Make the decision and communicate it.',
        },
        {
          title: '5. Full ownership',
          description: 'Own the result within agreed boundaries.',
        },
      ],
    },
    {
      id: 'b18-34',
      type: 'paragraph',
      text: 'The Founder Trap: Some founders say, "Nobody can do this work as well as I can." If you never train anyone, it will remain true tomorrow. Your job is not to remain the only person capable of doing important work — it is to develop people who can do it well.',
    },

    {
      id: 'b18-35',
      type: 'heading',
      level: 2,
      text: '8. Employee Motivation: Why People Give Their Best',
    },
    {
      id: 'b18-36',
      type: 'paragraph',
      text: 'Salary matters, but compensation is not the only factor influencing motivation. People also value recognition, career growth, learning opportunities, fair treatment, job security, autonomy, a sense of purpose, and respectful leadership.',
    },
    {
      id: 'b18-37',
      type: 'compare',
      leftTitle: "Herzberg's Hygiene Factors",
      leftTone: 'blue',
      leftItems: [
        'Salary, working conditions, company policies and job security.',
        'Poor conditions can create dissatisfaction.',
      ],
      rightTitle: "Herzberg's Motivators",
      rightTone: 'green',
      rightItems: [
        'Achievement, recognition, responsibility, growth and meaningful work.',
        'These can strengthen satisfaction and engagement.',
      ],
    },
    {
      id: 'b18-38',
      type: 'paragraph',
      text: "Abraham Maslow's Hierarchy of Needs (1. Physiological needs, 2. Safety and security, 3. Belonging, 4. Esteem and recognition, 5. Self-actualisation) is also a useful broad way to understand motivation, not a rigid formula.",
    },

    {
      id: 'b18-39',
      type: 'heading',
      level: 2,
      text: '9. Feedback: Correcting People Without Destroying Confidence',
    },
    {
      id: 'b18-40',
      type: 'paragraph',
      text: "Kim Scott's *Radical Candor* offers a useful principle: **Care Personally, Challenge Directly** — respecting the person while being clear about the behaviour or result that needs improvement.",
    },
    {
      id: 'b18-41',
      type: 'compare',
      leftTitle: 'Weak / Overly Indirect Feedback',
      leftTone: 'rose',
      leftItems: [
        'Weak: "You are careless. You never do anything on time."',
        'Overly indirect: "Everything is fine. Just try to improve a little."',
      ],
      rightTitle: 'Constructive Feedback',
      rightTone: 'green',
      rightItems: [
        '"The last three reports were submitted after the agreed deadline. This delayed the management review. I want to understand what is causing the delay and agree on a process that helps you submit the next report on time."',
        'Structure: 1. Describe observable behaviour → 2. Explain impact → 3. Listen → 4. Agree on improvement → 5. Set review date.',
      ],
    },
    {
      id: 'b18-42',
      type: 'paragraph',
      text: 'Praise should also be specific — explain what was done well and why it mattered. Feedback is not a punishment; it is a tool for improvement.',
    },

    {
      id: 'b18-43',
      type: 'heading',
      level: 2,
      text: '10. Performance Management: Measuring What People Actually Deliver',
    },
    {
      id: 'b18-44',
      type: 'paragraph',
      text: 'Start with three concepts: **KRA** (Key Result Areas — major areas of responsibility), **KPI** (Key Performance Indicators — measurements used to track performance), and **OKR** (Objectives and Key Results — connecting an ambitious objective with measurable outcomes).',
    },
    {
      id: 'b18-45',
      type: 'example',
      company: 'Sales Executive',
      title: 'Example: Sales Executive KRA, KPIs & OKR',
      text: 'KRA: Customer acquisition and revenue generation.\nKPIs: Qualified leads contacted, Meetings completed, Conversion rate, Revenue generated, Follow-up completion, Customer retention contribution.\n\nExample OKR (Objective: Improve the quality and consistency of the sales pipeline):\n• Increase qualified opportunities from 40 to 60 per month.\n• Improve proposal-to-deal conversion from 20% to 25%.\n• Ensure 95% of active leads receive timely follow-up.\n\n(Illustrative targets, not universal benchmarks.) Do not reward only the number of sales if employees mislead customers — combine Results, Quality, Behaviour, Collaboration, Customer impact, and Learning & development.',
    },

    {
      id: 'b18-46',
      type: 'heading',
      level: 2,
      text: '11. Building Company Culture',
    },
    {
      id: 'b18-47',
      type: 'compare',
      leftTitle: 'Company A (Unhealthy Culture)',
      leftTone: 'rose',
      leftItems: [
        'Employees hide mistakes.',
        'Managers take credit for team achievements.',
        'People avoid difficult conversations.',
        'Decisions depend on office politics.',
      ],
      rightTitle: 'Company B (Healthy Culture)',
      rightTone: 'green',
      rightItems: [
        'People can raise concerns.',
        'Managers share credit.',
        'Expectations are clear.',
        'Mistakes are examined for learning and correction; performance is evaluated fairly.',
      ],
    },
    {
      id: 'b18-48',
      type: 'note',
      label: 'CULTURE TRUTH',
      text: 'Culture develops through everyday decisions: who gets hired, promoted, and rewarded; how mistakes and disagreements are handled; and whether leaders follow the same rules. **Culture is what happens when nobody is reading the company values poster.**',
    },

    {
      id: 'b18-49',
      type: 'heading',
      level: 2,
      text: '12. Psychological Safety: Creating an Environment Where People Can Speak',
    },
    {
      id: 'b18-50',
      type: 'paragraph',
      text: "Google's Project Aristotle highlighted five dynamics of effective teams: 1. Psychological safety, 2. Dependability, 3. Structure and clarity, 4. Meaning, 5. Impact. Psychological safety means employees feel able to ask questions, admit mistakes, raise concerns and suggest ideas without unreasonable fear of humiliation or punishment — while still maintaining high performance standards, accountability and consequences for misconduct.",
    },

    {
      id: 'b18-51',
      type: 'heading',
      level: 2,
      text: '13. Conflict Management and Difficult Conversations',
    },
    {
      id: 'b18-52',
      type: 'compare',
      leftTitle: 'Task Conflict',
      leftTone: 'blue',
      leftItems: [
        'Disagreement about ideas, priorities or methods (e.g., product wants fast launch vs finance wants more testing).',
        'Can improve decisions when examined with evidence and shared objectives.',
      ],
      rightTitle: 'Relationship Conflict',
      rightTone: 'rose',
      rightItems: [
        'Personal hostility, disrespect or ongoing interpersonal tension.',
        'Do not allow unresolved personal conflicts to become permanent organisational problems.',
      ],
    },
    {
      id: 'b18-53',
      type: 'list',
      style: 'numbered',
      items: [
        'Understand the actual disagreement.',
        'Separate facts from assumptions.',
        'Listen to both sides.',
        'Identify the shared objective.',
        'Agree on a decision and owner.',
        'Review the outcome.',
      ],
    },

    {
      id: 'b18-54',
      type: 'heading',
      level: 2,
      text: '14. Building Future Leaders: Leadership Development',
    },
    {
      id: 'b18-55',
      type: 'paragraph',
      text: 'If every important decision requires the founder, the organisation has a leadership bottleneck. Develop future leaders by assigning project ownership, coaching through difficult decisions, giving stretch responsibilities, providing regular feedback, encouraging cross-functional learning, creating clear promotion criteria, and preparing successors.',
    },
    {
      id: 'b18-56',
      type: 'compare',
      leftTitle: 'Diminishers (Liz Wiseman)',
      leftTone: 'rose',
      leftItems: [
        'Dominate discussions, control decisions and make themselves the centre of every problem.',
        '"I already know the answer. Just do what I say."',
      ],
      rightTitle: 'Multipliers',
      rightTone: 'green',
      rightItems: [
        'Draw out the intelligence, ideas and capabilities of people around them.',
        '"What are we missing? Who has a different perspective? What would you recommend?"',
      ],
    },

    {
      id: 'b18-57',
      type: 'heading',
      level: 2,
      text: '15. Organisational Structure: Designing the Team for Growth',
    },
    {
      id: 'b18-58',
      type: 'cards',
      items: [
        {
          title: 'Stage 1 — Founder-led startup',
          description:
            'The founder coordinates most activities; roles are flexible and employees handle several responsibilities.',
        },
        {
          title: 'Stage 2 — Functional organisation',
          description:
            'Separate functions emerge: Marketing, Sales, Finance, Operations, Technology, Human resources.',
        },
        {
          title: 'Stage 3 — Department leadership',
          description:
            'Department heads take responsibility for people, budgets and performance.',
        },
        {
          title: 'Stage 4 — Leadership team',
          description:
            "Senior leaders coordinate the organisation's overall priorities and strategic decisions. Build clarity, not bureaucracy.",
        },
      ],
    },

    {
      id: 'b18-59',
      type: 'heading',
      level: 2,
      text: '16. Employee Development, Retention and Succession',
    },
    {
      id: 'b18-60',
      type: 'flow',
      title: 'A practical employee development cycle:',
      steps: [
        { label: 'Identify' },
        { label: 'Develop' },
        { label: 'Apply' },
        { label: 'Review' },
        { label: 'Grow' },
      ],
    },
    {
      id: 'b18-61',
      type: 'paragraph',
      text: 'Employee Retention: People may leave due to poor management, lack of career opportunities, unfair compensation, excessive workload, weak culture, or better opportunities elsewhere. Succession Planning: Ask "If our operations manager leaves tomorrow, can the business continue?" Document critical knowledge, cross-train employees and develop potential successors.',
    },

    {
      id: 'b18-62',
      type: 'heading',
      level: 2,
      text: '17. Leading During Crisis and Uncertainty',
    },
    {
      id: 'b18-63',
      type: 'paragraph',
      text: 'Imagine your company loses its biggest customer. Avoid blaming employees, hiding the situation, making unsupported promises, or reacting emotionally. Instead: 1. Establish the facts, 2. Understand financial & operational impact, 3. Communicate honestly, 4. Set immediate priorities, 5. Assign clear responsibilities, 6. Support affected employees, 7. Review progress frequently. People need leaders who can communicate reality and still provide direction.',
    },

    {
      id: 'b18-64',
      type: 'heading',
      level: 2,
      text: '18. Business Cases: Learning from Different Organisations',
    },
    {
      id: 'b18-65',
      type: 'example',
      company: 'Southwest Airlines',
      title: 'Case 1 — Southwest Airlines: Culture and Employee Experience',
      text: 'Customer experience is influenced by the people delivering the service. A business cannot consistently promise excellent service while ignoring the working conditions and capabilities of its employees. Founder takeaway: Employee experience and customer experience are connected.',
    },
    {
      id: 'b18-66',
      type: 'example',
      company: 'Microsoft',
      title: 'Case 2 — Microsoft: A Growth Mindset in Leadership',
      text: "Microsoft's cultural transformation under Satya Nadella is associated with learning, collaboration and a growth mindset. Founder takeaway: A growing organisation must remain willing to learn, adapt and collaborate rather than protect existing status.",
    },
    {
      id: 'b18-67',
      type: 'example',
      company: 'Toyota',
      title: 'Case 3 — Toyota: Developing People Through the Production System',
      text: 'Toyota connects continuous improvement with respect for people, encouraging employees to identify problems and improve work processes. Founder takeaway: The people closest to a process often have valuable knowledge about how to improve it.',
    },
    {
      id: 'b18-68',
      type: 'example',
      company: 'Family Distribution Business',
      title: 'Case 4 — A Small Indian Business: The Founder Dependency Problem',
      text: 'A family-owned food distribution business where the founder handles every negotiation, complaint, schedule, stock decision and payment approval introduces defined job responsibilities, a trained operations manager, written SOPs, financial approval limits, weekly reviews, and a backup person. Objective: remove unnecessary dependence on the founder.',
    },

    {
      id: 'b18-69',
      type: 'heading',
      level: 2,
      text: "19. The Leader's Operating System",
    },
    {
      id: 'b18-70',
      type: 'table',
      headers: ['Frequency', 'Leadership activity', 'Purpose'],
      rows: [
        [
          'Daily',
          'Short team coordination',
          'Identify priorities and blockers',
        ],
        [
          'Weekly',
          'Team performance review',
          'Review progress and responsibilities',
        ],
        [
          'Monthly',
          'One-to-one conversations',
          'Discuss performance and development',
        ],
        [
          'Quarterly',
          'Goals and capability review',
          'Evaluate priorities and skills',
        ],
        [
          'Annually',
          'Organisation and succession review',
          'Prepare for future growth',
        ],
      ],
    },
    {
      id: 'b18-71',
      type: 'paragraph',
      text: 'Keep meetings purposeful: every meeting needs a clear objective, the right participants, relevant information, decisions/actions, and an owner and deadline.',
    },

    {
      id: 'b18-72',
      type: 'heading',
      level: 2,
      text: '20. The EPEEX L.E.A.D.E.R. Framework',
    },
    {
      id: 'b18-73',
      type: 'cards',
      items: [
        {
          title: 'L — Listen to People',
          description:
            'Understand employees, customers and different perspectives before making important decisions.',
        },
        {
          title: 'E — Establish Direction',
          description:
            "Communicate priorities, expectations and the organisation's purpose.",
        },
        {
          title: 'A — Assign Ownership',
          description:
            'Give people clear responsibilities, authority and measurable outcomes.',
        },
        {
          title: 'D — Develop Capabilities',
          description:
            'Coach, train and create opportunities for employees to grow.',
        },
        {
          title: 'E — Encourage Accountability',
          description: 'Address performance honestly and consistently.',
        },
        {
          title: 'R — Reinforce Culture',
          description:
            'Demonstrate the values and behaviours you expect from the organisation.',
        },
      ],
    },

    {
      id: 'b18-74',
      type: 'heading',
      level: 2,
      text: '21. Recommended Business Books',
    },
    {
      id: 'b18-75',
      type: 'table',
      headers: ['Book', 'Author', 'What you can learn'],
      rows: [
        [
          'High Output Management',
          'Andrew S. Grove',
          'Managing teams, meetings, output and managerial leverage',
        ],
        [
          'The Five Dysfunctions of a Team',
          'Patrick Lencioni',
          'Trust, conflict, commitment and accountability',
        ],
        ['Radical Candor', 'Kim Scott', 'Honest feedback with respect'],
        [
          'Multipliers',
          'Liz Wiseman',
          'Developing the intelligence and capability of others',
        ],
        [
          'Leaders Eat Last',
          'Simon Sinek',
          'Trust, responsibility and leadership culture',
        ],
        [
          'First, Break All the Rules',
          'Marcus Buckingham & Curt Coffman',
          'Understanding employee strengths and management',
        ],
        [
          'The Effective Executive',
          'Peter F. Drucker',
          'Decision-making, priorities and effectiveness',
        ],
        [
          'The Culture Code',
          'Daniel Coyle',
          'Building trust, belonging and team culture',
        ],
        [
          'Team of Teams',
          'Gen. Stanley McChrystal et al.',
          'Coordination and adaptability in complex organisations',
        ],
        [
          'The Making of a Manager',
          'Julie Zhuo',
          'Practical lessons for new managers',
        ],
      ],
    },
    {
      id: 'b18-76',
      type: 'paragraph',
      text: 'My suggested reading order: Start with *High Output Management*, then *The Five Dysfunctions of a Team*, followed by *Radical Candor* and *Multipliers*.',
    },

    {
      id: 'b18-77',
      type: 'heading',
      level: 2,
      text: '22. FOUNDER CHALLENGE — Build Your First Leadership System',
    },
    {
      id: 'b18-78',
      type: 'table',
      headers: ['Week (30-Day Leadership Action Plan)', 'Priority'],
      rows: [
        ['Week 1', 'Understand people, responsibilities and problems'],
        ['Week 2', 'Define roles, ownership and expectations'],
        ['Week 3', 'Introduce feedback and performance reviews'],
        ['Week 4', 'Evaluate progress and develop future leaders'],
      ],
    },
    {
      id: 'b18-79',
      type: 'callout',
      variant: 'application',
      title: 'Founder Challenge — Nexora Digital Solutions Leadership Plan',
      text: 'Imagine you are the founder of Nexora Digital Solutions (20 employees: websites, software, digital services) facing founder dependency, sales-vs-dev blame, uneven ownership, inconsistent delivery, and scaling limits.\n\n• Part A — Organisational Design: Major departments, responsibilities, reporting relationships, and critical roles.\n• Part B — Hiring Strategy: Prioritise three roles (job title, responsibilities, essential skills, expected outcomes, candidate evaluation).\n• Part C — Delegation Plan: Five founder responsibilities to delegate (owner, decision-making authority, review process).\n• Part D — Team Performance System: Three KPIs each for Sales, Development, and Customer Support without encouraging metric manipulation.\n• Part E — Culture and Leadership: Five behavioural principles every employee and manager should follow.\n• Part F — Your 30-Day Leadership Action Plan: Week 1 through Week 4.\n\nFinal Submission: "Nexora — Founder Leadership & People Development Plan" demonstrating how to move from personally managing every task to building a team that delivers results.',
    },

    {
      id: 'b18-80',
      type: 'heading',
      level: 2,
      text: 'One final thought from me:',
    },
    {
      id: 'b18-81',
      type: 'paragraph',
      text: 'Founder, your company may begin with your idea, but its future will depend on the people who build it with you. If every problem requires your involvement, you have built a business that depends on you. If your people can solve problems, make responsible decisions and develop other capable people, you are building an organisation.',
    },
    {
      id: 'b18-82',
      type: 'note',
      label: 'LEADERSHIP CLOSING',
      text: 'Your next challenge is not simply to become a better manager. **It is to become a leader who makes other people better.**',
    },
    {
      id: 'b18-83',
      type: 'paragraph',
      text: "**I'll see you in the next module, Founder!**",
    },
  ],
  summary: [
    'Leadership and management are connected, but different.',
    'A founder must transition from doing everything to developing people.',
    'Hiring should be based on role requirements and evidence.',
    'Delegation requires ownership and appropriate authority.',
    'Motivation involves more than salary.',
    'Feedback should be honest, respectful and actionable.',
    'Performance should be measured through meaningful outcomes.',
    'Culture is created through everyday leadership behaviour.',
    'Strong teams need trust, clarity and accountability.',
    'A scalable business develops leaders at multiple levels.',
  ],
  references: [],
};
