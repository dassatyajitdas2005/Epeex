import { Lesson } from '../../types';

export const MODULE_19_CONTENT: Partial<Lesson> = {
  title:
    'Business Communication: Communicate Clearly. Influence Professionally. Build Trust.',
  contentBlocks: [
    {
      id: 'b19-0',
      type: 'objectives',
      items: [
        'Understand the communication process and the five purposes of business communication.',
        'Master verbal, non-verbal, written, and visual communication alongside active listening.',
        'Use clear corporate English for introductions, opinions, professional disagreement, emails, reports, and proposals.',
        "Structure executive presentations with Barbara Minto's SCQA / Pyramid Principle and Chip & Dan Heath's SUCCESs model.",
        'Run purposeful meetings with clear agendas, minutes, and action ownership.',
        "Apply ethical persuasion (Cialdini, Ethos/Logos/Pathos), principled negotiation (BATNA), and Crucial Conversations.",
        'Communicate effectively with customers, across digital/cross-cultural channels, with data, during crises, and via the EPEEX C.L.E.A.R. framework.',
      ],
    },
    {
      id: 'b19-1',
      type: 'heading',
      level: 2,
      text: 'Hello Founder!',
    },
    {
      id: 'b19-2',
      type: 'paragraph',
      text: "Welcome back to EPEEX. I'm Satyajit Das, and today we're going to work on one of the most valuable skills in business: communication. Imagine you have developed an excellent product, yet when an investor asks, \"What exactly does your business do?\", you take five minutes to explain something that should take thirty seconds — and the investor loses interest. Meanwhile, another founder with an average product explains the problem, opportunity, business model and vision clearly and convincingly. Business is not only about what you know; it is also about how effectively you transfer that knowledge to other people.",
    },
    {
      id: 'b19-3',
      type: 'chips',
      label: 'A founder communicates with:',
      items: [
        'Customers',
        'Employees',
        'Investors',
        'Business partners',
        'Suppliers',
        'Government authorities',
        'Media',
        'Competitors',
        'Stakeholders',
      ],
    },
    {
      id: 'b19-4',
      type: 'paragraph',
      text: 'Every conversation creates an impression. Every email represents your professionalism. Every presentation is an opportunity to influence a decision. By the end of this module, you should be able to communicate more effectively as a founder, manager, entrepreneur and business professional.',
    },

    {
      id: 'b19-5',
      type: 'heading',
      level: 2,
      text: 'PART 1 — UNDERSTANDING BUSINESS COMMUNICATION',
    },
    {
      id: 'b19-6',
      type: 'heading',
      level: 2,
      text: '1. What Is Business Communication?',
    },
    {
      id: 'b19-7',
      type: 'paragraph',
      text: 'Business communication is the structured exchange of information, ideas, instructions, feedback and decisions within and outside an organisation. Its purpose is not simply to share information — it is to create understanding and enable action.',
    },
    {
      id: 'b19-8',
      type: 'compare',
      leftTitle: 'Unclear Email',
      leftTone: 'rose',
      leftItems: [
        '"Please complete the report as soon as possible."',
        'The employee does not know which report, what info is required, what "as soon as possible" means, who needs it, or what happens next.',
      ],
      rightTitle: 'Clear, Actionable Email',
      rightTone: 'green',
      rightItems: [
        '"Please submit the monthly sales performance report by 4 PM on Friday, including revenue, qualified leads, conversion rate and regional performance. I will use it for Monday\'s management review."',
        'Provides context, responsibility and a deadline.',
      ],
    },
    {
      id: 'b19-9',
      type: 'note',
      label: 'CENTRAL PRINCIPLE',
      text: '**The central principle of business communication:** A message is not successful merely because it was sent. **It is successful when the intended person understands it correctly and knows what to do next.**',
    },

    {
      id: 'b19-10',
      type: 'heading',
      level: 2,
      text: '2. The Communication Process',
    },
    {
      id: 'b19-11',
      type: 'flow',
      title: 'Eight Elements of the Communication Process',
      steps: [
        { label: '1. Sender', detail: 'Initiates the message.' },
        { label: '2. Encoding', detail: 'Converts idea into words/signals.' },
        { label: '3. Message', detail: 'Information being communicated.' },
        { label: '4. Channel', detail: 'Email, phone, meeting, etc.' },
        { label: '5. Receiver', detail: 'Person receiving the message.' },
        { label: '6. Decoding', detail: 'Interpreting the message.' },
        { label: '7. Feedback', detail: "Receiver's response." },
        { label: '8. Noise', detail: 'Anything interfering with understanding.' },
      ],
    },
    {
      id: 'b19-12',
      type: 'paragraph',
      text: 'Business example: If a founder only says "Improve delivery," one manager may focus on hiring delivery staff, another on warehouse management, and a third on supplier delays. Communication becomes effective when the founder clarifies the desired outcome and receives confirmation that the team understands it. **Founder lesson:** Never assume that people understand a message exactly as you intended it.',
    },

    {
      id: 'b19-13',
      type: 'heading',
      level: 2,
      text: '3. The Five Purposes of Business Communication',
    },
    {
      id: 'b19-14',
      type: 'table',
      headers: ['Purpose', 'Meaning', 'Example'],
      rows: [
        ['Inform', 'Share information', 'Announcing a new policy'],
        [
          'Instruct',
          'Explain what needs to be done',
          'Assigning a project',
        ],
        [
          'Persuade',
          'Influence a decision',
          'Presenting an investor proposal',
        ],
        [
          'Build relationships',
          'Develop trust',
          'Communicating with clients',
        ],
        [
          'Resolve',
          'Address an issue',
          'Handling a customer complaint',
        ],
      ],
    },
    {
      id: 'b19-15',
      type: 'note',
      label: 'PRE-MESSAGE CHECK',
      text: 'Before sending an important message, ask yourself: **What should the other person know, feel or do after receiving this message?** That question will improve the quality of your communication.',
    },

    {
      id: 'b19-16',
      type: 'heading',
      level: 2,
      text: 'PART 2 — COMMUNICATION SKILLS EVERY FOUNDER NEEDS',
    },
    {
      id: 'b19-17',
      type: 'heading',
      level: 2,
      text: '4. The Four Major Forms of Business Communication',
    },
    {
      id: 'b19-18',
      type: 'cards',
      items: [
        {
          title: 'A. Verbal Communication',
          description:
            'Spoken words (meetings, client calls, interviews, negotiations, presentations, team discussions). Requires clarity, appropriate vocabulary, tone, confidence and listening.',
        },
        {
          title: 'B. Non-Verbal Communication',
          description:
            'Facial expressions, eye contact, posture, gestures, personal space, voice tone. Interpret carefully — a single gesture does not reliably reveal what someone thinks or feels.',
        },
        {
          title: 'C. Written Communication',
          description:
            'Emails, business proposals, reports, contracts, meeting minutes, company policies, presentations. Creates a record, so accuracy and clarity are vital.',
        },
        {
          title: 'D. Visual Communication',
          description:
            'Charts, graphs, infographics, dashboards, process diagrams, business presentations. A good chart can communicate a business trend more quickly than a long paragraph.',
        },
      ],
    },
    {
      id: 'b19-19',
      type: 'paragraph',
      text: '**Remember:** Choose the communication form according to the purpose, audience and complexity of the message.',
    },

    {
      id: 'b19-20',
      type: 'heading',
      level: 2,
      text: '5. The Most Important Communication Skill: Active Listening',
    },
    {
      id: 'b19-21',
      type: 'paragraph',
      text: 'Active listening means giving attention to the speaker, understanding their message, asking relevant questions and responding thoughtfully.',
    },
    {
      id: 'b19-22',
      type: 'compare',
      leftTitle: 'Weak Response',
      leftTone: 'rose',
      leftItems: [
        'Customer: "Your software is difficult to use."',
        'Response: "Our software is very easy. You just need to understand it."',
      ],
      rightTitle: 'Active Listening Response',
      rightTone: 'green',
      rightItems: [
        '"Thank you for sharing that. Could you tell me which part of the software is creating difficulty for your team?"',
        'Helps you discover the actual problem.',
      ],
    },
    {
      id: 'b19-23',
      type: 'cards',
      items: [
        {
          title: '1. Give attention',
          description: 'Avoid unnecessary interruptions and distractions.',
        },
        {
          title: '2. Ask open questions',
          description:
            'Encourage the person to explain ("Could you elaborate on that?", "What would you consider an ideal outcome?").',
        },
        {
          title: '3. Clarify',
          description:
            'Confirm what you have understood ("Let me make sure I have understood your point.").',
        },
        {
          title: '4. Paraphrase',
          description:
            'Restate the important point in your own words ("If I understand correctly, your main concern is...").',
        },
        {
          title: '5. Respond thoughtfully',
          description:
            'Address the actual concern ("Is there anything important I may have missed?").',
        },
      ],
    },

    {
      id: 'b19-24',
      type: 'heading',
      level: 2,
      text: 'PART 3 — PROFESSIONAL ENGLISH FOR THE BUSINESS WORLD',
    },
    {
      id: 'b19-25',
      type: 'heading',
      level: 2,
      text: '6. Corporate English: Speak Professionally, Not Complicatedly',
    },
    {
      id: 'b19-26',
      type: 'paragraph',
      text: 'Professional English does not mean using difficult vocabulary to impress people. It means communicating clearly, respectfully and confidently in a professional environment.',
    },
    {
      id: 'b19-27',
      type: 'table',
      headers: ['Casual or unclear', 'Professional alternative'],
      rows: [
        [
          'I want to tell you something.',
          "I'd like to discuss something with you.",
        ],
        ['Send me the details.', 'Could you please share the details?'],
        ["I don't know.", "I don't have that information at the moment."],
        ['We will do it.', 'We will take responsibility for completing it.'],
        ['You are wrong.', 'I see it differently.'],
        ['I will call you later.', "I'll follow up with you shortly."],
        ['Wait for some time.', 'Thank you for your patience.'],
        [
          'We have a problem.',
          "We've identified an issue that needs attention.",
        ],
        [
          "I can't do this.",
          'This may be difficult within the current timeline.',
        ],
        [
          'Tell me what happened.',
          'Could you walk me through what happened?',
        ],
      ],
    },
    {
      id: 'b19-28',
      type: 'cards',
      items: [
        {
          title: 'A. Introducing Yourself Professionally',
          description:
            'Answer: 1. Who are you? 2. What do you do? 3. Why are you relevant? Example: "Good morning. I\'m Satyajit Das, founder of EPEEX. We are developing an entrepreneurship learning platform focused on practical business knowledge and execution."',
        },
        {
          title: 'B. Starting a Business Conversation',
          description:
            '"Thank you for taking the time to meet with me." / "The purpose of today\'s discussion is..." / "I\'d like to understand your current requirements." / "Before we proceed, may I clarify a few points?"',
        },
        {
          title: 'C. Explaining Your Opinion',
          description:
            '"In my opinion, this approach offers a practical solution." / "Based on the available information, I would recommend..." / "From a business perspective, this could create long-term value."',
        },
        {
          title: 'D. Disagreeing Professionally & E. Ending',
          description:
            '"I understand your perspective. However, I believe there may be a more effective approach." / "Let\'s evaluate both approaches before making a decision." / "Thank you for your time. I look forward to working together."',
        },
      ],
    },

    {
      id: 'b19-29',
      type: 'heading',
      level: 2,
      text: 'PART 4 — PROFESSIONAL WRITING',
    },
    {
      id: 'b19-30',
      type: 'heading',
      level: 2,
      text: '7. Business Email Writing',
    },
    {
      id: 'b19-31',
      type: 'paragraph',
      text: 'A strong business email should be clear, concise, respectful, properly structured and action-oriented: 1. Subject line, 2. Professional greeting, 3. Purpose, 4. Relevant details, 5. Required action/next step, 6. Professional closing, 7. Name and designation.',
    },
    {
      id: 'b19-32',
      type: 'example',
      company: 'Business Email',
      title: 'Three Practical Business Email Templates',
      text: '• Example 1 — Requesting a Meeting (Subject: Request for a Business Discussion): "Dear Mr. Sharma, I hope you are doing well. I am writing to request a meeting to discuss a potential business collaboration between our organisations. I would appreciate the opportunity to understand your requirements and explore areas of mutual interest. Please let me know a convenient time for a discussion. Thank you for your consideration. Best regards, Satyajit Das"\n\n• Example 2 — Following Up With a Client (Subject: Follow-Up on Website Development Proposal): "Dear Mr. Roy, I hope you are doing well. I am following up on the website development proposal shared earlier. Please let me know if you have had an opportunity to review it. I would be happy to clarify any questions or discuss the next steps. I look forward to your response. Best regards, Satyajit Das"\n\n• Example 3 — Communicating a Delay (Subject: Update Regarding Project Delivery Timeline): "Dear Mr. Sen, I would like to inform you that the project delivery timeline has been affected by an unexpected technical issue. Our team is currently working to resolve it. We will share an updated delivery schedule by tomorrow. We apologise for the inconvenience and appreciate your understanding. Best regards, Project Team"',
    },
    {
      id: 'b19-33',
      type: 'chips',
      label: 'Email Writing Mistakes to Avoid:',
      items: [
        'Vague subjects ("Hello", "Important")',
        'Informal abbreviations ("u", "pls", "thx")',
        'ALL CAPS writing',
        'Wrong recipient',
        'Unnecessarily long paragraphs',
        'Forgetting attachments',
        'Unconfirmed timeline commitments',
      ],
    },

    {
      id: 'b19-34',
      type: 'heading',
      level: 2,
      text: '8. Business Reports: Communicating With Evidence',
    },
    {
      id: 'b19-35',
      type: 'table',
      headers: ['Report Section', 'What to include'],
      rows: [
        ['Executive summary', 'Main findings'],
        ['Background', 'Context and objective'],
        ['Data and findings', 'Evidence and observations'],
        ['Analysis', 'What the findings mean'],
        ['Recommendations', 'What should happen next'],
        ['Action plan', 'Responsibility and timeline'],
      ],
    },
    {
      id: 'b19-36',
      type: 'paragraph',
      text: 'Separate facts, assumptions and recommendations: **Fact:** Sales declined by 12% compared with the previous month. **Possible explanation:** The decline may be related to reduced advertising activity. **Recommendation:** Analyse channel performance and test a revised campaign. Do not present a possible explanation as a proven fact.',
    },

    {
      id: 'b19-37',
      type: 'heading',
      level: 2,
      text: '9. Business Proposals: Turning an Idea Into an Opportunity',
    },
    {
      id: 'b19-38',
      type: 'paragraph',
      text: "A strong proposal covers: 1. Title & company info, 2. Executive summary, 3. Understanding of client's problem, 4. Proposed solution, 5. Scope of work, 6. Deliverables, 7. Timeline, 8. Pricing & payment terms, 9. Responsibilities & assumptions, 10. Next steps.",
    },
    {
      id: 'b19-39',
      type: 'compare',
      leftTitle: 'Weak Proposal',
      leftTone: 'rose',
      leftItems: ['"We will create a modern website for your business."'],
      rightTitle: 'Stronger, Problem-Focused Proposal',
      rightTone: 'green',
      rightItems: [
        '"Your business currently depends primarily on offline customer acquisition. We propose developing an e-commerce website with product catalogues, online ordering, payment integration and an order-management process to improve customer accessibility and support online sales."',
      ],
    },
    {
      id: 'b19-40',
      type: 'note',
      label: 'PROPOSAL LESSON',
      text: '**Founder lesson:** Do not sell only what you can build. **Explain the business problem your solution is designed to address.**',
    },

    {
      id: 'b19-41',
      type: 'heading',
      level: 2,
      text: 'PART 5 — PRESENTATION AND PUBLIC SPEAKING',
    },
    {
      id: 'b19-42',
      type: 'heading',
      level: 2,
      text: '10. How to Present an Idea Like a Business Leader',
    },
    {
      id: 'b19-43',
      type: 'paragraph',
      text: 'A good 3-minute business presentation answers: What is the problem? Who experiences it? Why does it matter? What is your solution? How does your business work? What evidence supports your approach? What do you need from the audience? Follow the 3-Part Structure: **Opening** (capture attention & problem) → **Main Message** (idea, evidence & solution) → **Closing** (summarise value & next step).',
    },
    {
      id: 'b19-44',
      type: 'cards',
      items: [
        {
          title: 'S — Situation',
          description:
            'What is happening? Example: Small businesses increasingly depend on digital channels.',
        },
        {
          title: 'C — Complication',
          description:
            'What has changed or become difficult? Example: Many local businesses still lack an effective online ordering system.',
        },
        {
          title: 'Q — Question',
          description:
            'What needs to be answered? Example: How can they serve customers digitally without building a complex technology operation?',
        },
        {
          title: 'A — Answer',
          description:
            'What is the recommended response? Example: Develop a simple, affordable ordering platform with integrated payment and order management.',
        },
      ],
    },
    {
      id: 'b19-45',
      type: 'paragraph',
      text: 'The Pyramid Principle (Barbara Minto): Present the main recommendation first ("I recommend launching the product in two cities first, rather than expanding nationally immediately"), followed by supporting arguments and evidence.',
    },

    {
      id: 'b19-46',
      type: 'heading',
      level: 2,
      text: '11. How to Create Memorable Business Presentations',
    },
    {
      id: 'b19-47',
      type: 'chips',
      label: "Chip & Dan Heath's SUCCESs principles (Made to Stick):",
      items: [
        'Simple — Central message',
        'Unexpected — Challenge assumptions',
        'Concrete — Specific examples',
        'Credible — Provide evidence',
        'Emotional — Why it matters',
        'Stories — Memorable narratives',
      ],
    },
    {
      id: 'b19-48',
      type: 'paragraph',
      text: 'Avoid reading every word from slides, using too much text, showing unexplained charts, speaking without a clear objective, using confusing jargon, or ending without a next step. Your slides should support your message, not replace your communication.',
    },

    {
      id: 'b19-49',
      type: 'heading',
      level: 2,
      text: 'PART 6 — BUSINESS MEETINGS AND DISCUSSIONS',
    },
    {
      id: 'b19-50',
      type: 'heading',
      level: 2,
      text: '12. How to Conduct Effective Meetings',
    },
    {
      id: 'b19-51',
      type: 'paragraph',
      text: 'A meeting is successful when it creates clarity, decisions or useful progress. Before arranging one, ask: "Can this issue be resolved through a short message or document instead?" Weekly Agenda: 1. Previous week\'s performance, 2. Sales & customer updates, 3. Project delivery status, 4. Key challenges, 5. Decisions required, 6. Action owners and deadlines.',
    },
    {
      id: 'b19-52',
      type: 'table',
      headers: ['Discussion (Meeting Minutes)', 'Decision / Action', 'Owner', 'Deadline'],
      rows: [
        [
          'Website delivery delay',
          'Complete testing',
          'Development lead',
          'Friday',
        ],
        [
          'Customer complaints',
          'Review support process',
          'Support manager',
          'Monday',
        ],
        [
          'New campaign',
          'Prepare campaign plan',
          'Marketing lead',
          'Wednesday',
        ],
      ],
    },

    {
      id: 'b19-53',
      type: 'heading',
      level: 2,
      text: 'PART 7 — PERSUASION, NEGOTIATION AND INFLUENCE',
    },
    {
      id: 'b19-54',
      type: 'heading',
      level: 2,
      text: '13. Persuasion: Helping People Understand Your Proposal',
    },
    {
      id: 'b19-55',
      type: 'paragraph',
      text: "Ethical persuasion respects the audience's ability to make an informed decision. Robert Cialdini's principles (*Influence*): Reciprocity, Commitment & consistency, Social proof, Authority, Liking, Scarcity, Unity — always used ethically without invented testimonials or exaggerated results.",
    },
    {
      id: 'b19-56',
      type: 'cards',
      items: [
        {
          title: 'Ethos — Credibility',
          description:
            'Why should the audience trust you? (e.g., explain your relevant experience and preparation.)',
        },
        {
          title: 'Logos — Logic',
          description:
            'What evidence and reasoning support your message? (e.g., customer research, product details, realistic financial assumptions.)',
        },
        {
          title: 'Pathos — Emotion',
          description:
            'Why should the audience care? (e.g., explain the educational problem you want to address.)',
        },
      ],
    },

    {
      id: 'b19-57',
      type: 'heading',
      level: 2,
      text: '14. Negotiation: Communicating to Reach an Agreement',
    },
    {
      id: 'b19-58',
      type: 'paragraph',
      text: 'When a client says "Your price is too high — reduce it by 40%", explore project scope and priorities rather than blindly cutting price. Understand your **BATNA** (Best Alternative to a Negotiated Agreement) so you avoid accepting damaging terms. Four principles from *Getting to Yes*: 1. Separate people from the problem, 2. Focus on interests, not only positions, 3. Develop options creating mutual value, 4. Use objective criteria.',
    },

    {
      id: 'b19-59',
      type: 'heading',
      level: 2,
      text: 'PART 8 — DIFFICULT CONVERSATIONS AND CONFLICT',
    },
    {
      id: 'b19-60',
      type: 'heading',
      level: 2,
      text: '15. How to Handle Difficult Conversations',
    },
    {
      id: 'b19-61',
      type: 'flow',
      title: 'Five-Step Approach (Crucial Conversations)',
      steps: [
        { label: 'Step 1 — Prepare' },
        { label: 'Step 2 — Separate facts from assumptions' },
        { label: 'Step 3 — Explain the impact' },
        { label: 'Step 4 — Listen' },
        { label: 'Step 5 — Agree on the next step' },
      ],
    },
    {
      id: 'b19-62',
      type: 'paragraph',
      text: 'Example: Instead of "You are not serious about your work," say: "The agreed delivery date was Monday, but the work is still incomplete. This is affecting the client\'s launch schedule. Can you explain what caused the delay, and what support or changes are needed to complete it?"',
    },

    {
      id: 'b19-63',
      type: 'heading',
      level: 2,
      text: 'PART 9 — CUSTOMER AND CLIENT COMMUNICATION',
    },
    {
      id: 'b19-64',
      type: 'heading',
      level: 2,
      text: '16. Communicating With Customers',
    },
    {
      id: 'b19-65',
      type: 'paragraph',
      text: 'When a customer receives a damaged product, never say "That\'s not our fault." Apologise, acknowledge inconvenience, request order details/photo, explain resolution options, confirm timeline, follow up, and record recurring problems. Service recovery turns complaints into operational improvements.',
    },
    {
      id: 'b19-66',
      type: 'heading',
      level: 2,
      text: '17. Communicating Value Instead of Features',
    },
    {
      id: 'b19-67',
      type: 'flow',
      title: 'Useful Communication Structure',
      steps: [
        { label: 'Feature', detail: 'Automated reporting / online payments.' },
        {
          label: 'Benefit',
          detail: 'Generate reports faster / pay without manual confirmation.',
        },
        {
          label: 'Business Impact',
          detail: 'Less manual work and smoother customer purchases.',
        },
      ],
    },

    {
      id: 'b19-68',
      type: 'heading',
      level: 2,
      text: 'PART 10 — DIGITAL AND CROSS-CULTURAL COMMUNICATION',
    },
    {
      id: 'b19-69',
      type: 'heading',
      level: 2,
      text: '18. Professional Communication in the Digital Workplace',
    },
    {
      id: 'b19-70',
      type: 'table',
      headers: ['Channel', 'Best suited for'],
      rows: [
        ['Email', 'Formal communication and records'],
        ['Instant messaging', 'Short coordination and updates'],
        ['Video meetings', 'Discussions and relationship building'],
        ['Project management tools', 'Tasks, owners and deadlines'],
        ['CRM', 'Customer interaction history'],
        ['Documentation', 'Procedures, decisions and knowledge'],
      ],
    },
    {
      id: 'b19-71',
      type: 'paragraph',
      text: 'Asynchronous communication updates should include: Context, Current status, Work completed, Blockers, Required decision, and Next step. **19. Cross-Cultural Communication:** Respect preferences, avoid stereotypes, confirm important details in writing, speak clearly without unnecessary idioms, consider time zones, and ask when expectations are unclear.',
    },

    {
      id: 'b19-72',
      type: 'heading',
      level: 2,
      text: 'PART 11 — STORYTELLING AND BUSINESS COMMUNICATION',
    },
    {
      id: 'b19-73',
      type: 'heading',
      level: 2,
      text: '20. Why Stories Matter in Business',
    },
    {
      id: 'b19-74',
      type: 'paragraph',
      text: 'Facts explain information; stories help people understand why it matters. Simple Business Story Structure: 1. Character (who experiences the problem), 2. Situation (what is happening), 3. Conflict (what makes it difficult), 4. Solution (how your product helps), 5. Outcome (expected or demonstrated improvement). Keep business stories truthful and evidence-based.',
    },

    {
      id: 'b19-75',
      type: 'heading',
      level: 2,
      text: 'PART 12 — DATA-DRIVEN COMMUNICATION',
    },
    {
      id: 'b19-76',
      type: 'heading',
      level: 2,
      text: '21. Communicating With Numbers',
    },
    {
      id: 'b19-77',
      type: 'table',
      headers: ['Metric', 'Result', 'Interpretation'],
      rows: [
        ['Monthly revenue', '₹25 lakh', 'Revenue generated'],
        ['Previous revenue', '₹20 lakh', 'Comparison period'],
        ['Revenue growth', '25%', 'Increase over previous period'],
        ['Customer complaints', '45', 'Requires investigation'],
        [
          'Repeat purchase rate',
          '32%',
          'Indicates returning customer activity',
        ],
      ],
    },
    {
      id: 'b19-78',
      type: 'paragraph',
      text: 'Three Principles of Data Communication: **1. Give context** (what the number represents), **2. Explain significance** (why it matters), **3. Recommend action** (what should happen next).',
    },

    {
      id: 'b19-79',
      type: 'heading',
      level: 2,
      text: 'PART 13 — CRISIS AND REPUTATION COMMUNICATION',
    },
    {
      id: 'b19-80',
      type: 'heading',
      level: 2,
      text: '22. Communicating During a Business Crisis',
    },
    {
      id: 'b19-81',
      type: 'note',
      label: 'CRISIS COMMUNICATION RULE',
      text: '**Founder lesson:** During a crisis, **communicate facts, actions and timelines. Never invent certainty.** (Verify what is known, identify what is uncertain, inform stakeholders, explain actions, provide realistic updates, correct inaccuracies, and record communication.)',
    },

    {
      id: 'b19-82',
      type: 'heading',
      level: 2,
      text: 'PART 14 — COMMUNICATION AS A BUSINESS SYSTEM',
    },
    {
      id: 'b19-83',
      type: 'heading',
      level: 2,
      text: '23. Build a Communication Culture Inside Your Company',
    },
    {
      id: 'b19-84',
      type: 'chips',
      items: [
        'A. Clear Reporting',
        'B. Documentation',
        'C. Feedback Channels',
        'D. Communication Standards',
        'E. Decision Records',
        'F. Communication Training',
        'G. Communication Measurement',
      ],
    },

    {
      id: 'b19-85',
      type: 'heading',
      level: 2,
      text: 'PART 15 — BUSINESS COMMUNICATION CASE STUDIES',
    },
    {
      id: 'b19-86',
      type: 'example',
      company: 'Amazon',
      title: 'Case 1 — Amazon: Written Communication and Decision-Making',
      text: 'Amazon uses structured written memos explaining the business problem, supporting information and reasoning rather than relying solely on slides. Lesson: Writing organises thinking, evidence supports recommendations, and meetings focus on understanding and decisions.',
    },
    {
      id: 'b19-87',
      type: 'example',
      company: 'Apple',
      title: 'Case 2 — Apple: Communicating Through Simplicity',
      text: 'Apple highlights the experience and value that matter to the target audience rather than overwhelming customers with technical specs. Lesson: Simplify the message, understand the audience, highlight relevant benefits, and avoid unnecessary jargon.',
    },
    {
      id: 'b19-88',
      type: 'example',
      company: 'Airbnb',
      title: 'Case 3 — Airbnb: Trust Through Customer Communication',
      text: 'Clear expectations, platform info, reviews and support communication help hosts and guests trust one another. Lesson: Trust is influenced by communication, clear policies reduce uncertainty, and support is part of the product experience.',
    },
    {
      id: 'b19-89',
      type: 'example',
      company: 'Technology Agency',
      title: 'Case 4 — A Small Indian Technology Agency',
      text: 'A 12-person agency facing missed updates, unclear dev requirements, and unrealistic sales deadlines introduces a standard kickoff document, written scope approval, weekly client updates, a project channel, change-request process, and clear client communication ownership. Lesson: Communication problems are often process problems, not simply language problems.',
    },

    {
      id: 'b19-90',
      type: 'heading',
      level: 2,
      text: 'PART 16 — THE EPEEX C.L.E.A.R. FRAMEWORK',
    },
    {
      id: 'b19-91',
      type: 'cards',
      items: [
        {
          title: 'C — Context',
          description:
            'Explain the background. What is happening and why are you communicating?',
        },
        {
          title: 'L — Listener',
          description:
            'Understand the audience. What do they know, need and expect?',
        },
        {
          title: 'E — Evidence',
          description:
            'Support your message with facts, examples and relevant information.',
        },
        {
          title: 'A — Action',
          description:
            'Explain what needs to happen next. What decision, response or action is required?',
        },
        {
          title: 'R — Response',
          description:
            'Invite feedback, clarify understanding and confirm the next step.',
        },
      ],
    },

    {
      id: 'b19-92',
      type: 'heading',
      level: 2,
      text: 'PART 17 & 18 — DEVELOPMENT PLAN & RECOMMENDED BOOKS',
    },
    {
      id: 'b19-93',
      type: 'table',
      headers: ['Period (30-Day Plan)', 'Focus', 'Practical activity'],
      rows: [
        [
          'Days 1–5',
          'Professional speaking',
          'Practise self-introductions and business conversations',
        ],
        [
          'Days 6–10',
          'Listening',
          'Conduct conversations using open-ended questions',
        ],
        [
          'Days 11–15',
          'Writing',
          'Draft emails, reports and professional messages',
        ],
        [
          'Days 16–20',
          'Presentation',
          'Prepare and deliver a short business pitch',
        ],
        [
          'Days 21–25',
          'Influence',
          'Practise negotiation and difficult conversations',
        ],
        [
          'Days 26–30',
          'Integration',
          'Deliver a complete business presentation and written proposal',
        ],
      ],
    },
    {
      id: 'b19-94',
      type: 'table',
      headers: ['Book', 'Author', 'Key learning'],
      rows: [
        [
          'The Pyramid Principle',
          'Barbara Minto',
          'Structured thinking and executive communication',
        ],
        [
          'Made to Stick',
          'Chip Heath and Dan Heath',
          'Making ideas memorable',
        ],
        [
          'Crucial Conversations',
          'Kerry Patterson et al.',
          'Difficult and high-stakes conversations',
        ],
        [
          'Getting to Yes',
          'Roger Fisher, William Ury & Bruce Patton',
          'Principled negotiation',
        ],
        ['Influence', 'Robert B. Cialdini', 'Psychology of persuasion'],
        [
          "HBR's 10 Must Reads on Communication",
          'Harvard Business Review',
          'Leadership and communication practices',
        ],
        [
          'Talk Like TED',
          'Carmine Gallo',
          'Presentation and public speaking',
        ],
        [
          'The Bezos Blueprint',
          'Carmine Gallo',
          'Clear communication and writing',
        ],
        [
          'How to Win Friends and Influence People',
          'Dale Carnegie',
          'Relationship building and interpersonal communication',
        ],
        [
          'Nonviolent Communication',
          'Marshall B. Rosenberg',
          'Empathetic communication and conflict resolution',
        ],
        ['On Writing Well', 'William Zinsser', 'Clear and effective writing'],
        [
          'The Art of Explanation',
          'Lee LeFever',
          'Explaining complex ideas simply',
        ],
      ],
    },

    {
      id: 'b19-95',
      type: 'heading',
      level: 2,
      text: 'PART 19 — FOUNDER CHALLENGE: Build a Complete Business Communication System',
    },
    {
      id: 'b19-96',
      type: 'callout',
      variant: 'application',
      title: 'Founder Challenge — Nexora Technologies Business Communication Strategy',
      text: 'Imagine you are the founder of Nexora Technologies (20 employees, 35 active clients, Sales/Dev/Support teams, expanding into 2 cities) facing unverified sales promises, incomplete dev requirements, delayed client updates, inconclusive meetings, and founder-resolved misunderstandings.\n\n• Task 1 — Founder Introduction: 45–60 second introduction (who you are, what Nexora does, problem solved, why it exists).\n• Task 2 — Client Email: Professional email explaining a 3-day project delay, taking responsibility, giving revised timeline & next step.\n• Task 3 — Business Proposal: One-page e-commerce website proposal for a retail business (problem, solution, deliverables, benefits, timeline, next step).\n• Task 4 — Team Meeting: 30-minute agenda between sales, development, and support to solve incomplete project requirements.\n• Task 5 — Difficult Conversation: Professional response to an angry client after a missed deadline (acknowledge, no excuses, resolution).\n• Task 6 — Three-Minute Business Pitch: Opening, Problem, Target customer, Solution, Business value, Closing.\n\nFinal Submission: "Nexora Technologies — Business Communication Strategy" containing all six tasks. Make every message understandable, professional and useful.',
    },

    {
      id: 'b19-97',
      type: 'heading',
      level: 2,
      text: 'FINAL THOUGHT — FROM SATYAJIT DAS',
    },
    {
      id: 'b19-98',
      type: 'paragraph',
      text: 'Founder, I want you to remember one thing: you can have knowledge, skills, experience and a great business idea, but if you cannot communicate your thinking, people may never understand its real value. With an employee you communicate direction; with a customer, value; with an investor, opportunity and evidence; with a partner, expectations; with a supplier, requirements; and with your team, vision and responsibility. Learn to listen before responding, explain before persuading, and understand before negotiating.',
    },
    {
      id: 'b19-99',
      type: 'note',
      label: "SATYAJIT DAS'S MESSAGE",
      text: '**Professional communication is not about speaking more. It is about making every important message count.**',
    },
    {
      id: 'b19-100',
      type: 'paragraph',
      text: "Your business may grow through products, technology, capital and strategy. But people will understand, trust and support that business through communication. Keep practising, Founder. **I'll see you in the next module, Founder!**",
    },
  ],
  summary: [
    'A message is successful when the intended person understands it correctly and knows what to do next.',
    'Active listening uncovers real problems before responding.',
    'Corporate English is about clarity, respect, and purpose — not complicated vocabulary.',
    'Executive presentations work best with SCQA, the Pyramid Principle, and SUCCESs.',
    'Effective meetings end with clear decisions, action owners, and deadlines.',
    'Ethical persuasion combines Ethos, Logos, and Pathos alongside principled BATNA negotiation.',
    'Communication problems in growing companies are often process problems.',
  ],
  references: [],
};
