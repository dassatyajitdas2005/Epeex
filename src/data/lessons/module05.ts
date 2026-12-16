import type { Lesson } from '@/types';

export const MODULE_05_LESSON_01: Partial<Lesson> = {
  title: 'Market Research & Understanding Your Market',
  description:
    'Learn primary and secondary research, qualitative vs quantitative methods, industry and competitor analysis, segmentation, and TAM/SAM/SOM market sizing.',
  readingTime: 14,
  contentBlocks: [
    {
      id: 'm5-l1-obj',
      type: 'objectives',
      items: [
        'Define market research and understand its importance in business.',
        'Differentiate between primary and secondary market research.',
        'Understand qualitative and quantitative research methods.',
        'Analyse industry conditions, market trends and competitive activity.',
        'Identify direct competitors, indirect competitors and alternative solutions.',
        'Understand basic market sizing through TAM, SAM and SOM.',
        'Prepare a basic market research plan using reliable information sources.',
      ],
    },

    // Introduction
    {
      id: 'm5-l1-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm5-l1-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome back to EPEEX. Imagine you want to open a business selling healthy snacks. You personally like the idea, your friends say it is interesting, and you believe many people will buy your products.",
    },
    {
      id: 'm5-l1-intro-p2',
      type: 'paragraph',
      text: "But before investing money, have you investigated how many people actually buy healthy snacks, what alternatives already exist, how much customers spend, which brands they trust, and what makes them choose one product over another? **A founder should never confuse personal interest with market demand.** In this lesson, we'll learn how to research an industry, understand market conditions, identify competitors, and make better decisions with reliable market intelligence.",
    },

    // 01. What Is Market Research?
    {
      id: 'm5-l1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is Market Research?',
    },
    {
      id: 'm5-l1-s1-p1',
      type: 'paragraph',
      text: 'Market research is the systematic process of collecting, analysing and interpreting information about customers, competitors, industries and market conditions to reduce uncertainty before making business decisions.',
    },
    {
      id: 'm5-l1-s1-ex',
      type: 'example',
      company: 'Pharmacy Software',
      title: 'Questions Before Building',
      text: 'Before building a pharmacy software product, investigate: How many small pharmacies could use it? What software do they currently use? What difficulties do they face? How much are they willing to spend? Which competitors already exist, and what features are missing?',
    },
    {
      id: 'm5-l1-s1-flow',
      type: 'flow',
      title: 'Market Research Flow',
      steps: [
        { label: 'Collect Information' },
        { label: 'Analyse Findings' },
        { label: 'Understand the Market' },
        { label: 'Make Better Decisions' },
      ],
    },

    // 02. Why Is Market Research Important?
    {
      id: 'm5-l1-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Why Is Market Research Important?',
    },
    {
      id: 'm5-l1-s2-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Understanding Customers:** Identify who your customers are, what they need and how they make purchasing decisions.',
        '**Measuring Market Demand:** Estimate whether enough potential customers exist for your offering.',
        '**Understanding Competitors:** Reveal what other businesses offer, how they operate and where gaps exist.',
        '**Reducing Business Risk:** Spot potential problems before investing significant resources.',
        '**Supporting Business Decisions:** Inform pricing, product development, marketing, positioning and expansion.',
      ],
    },
    {
      id: 'm5-l1-s2-ex',
      type: 'example',
      company: 'College Café',
      title: 'Research Reshapes Pricing & Model',
      text: 'Without research, you might open a café near a college selling expensive speciality coffee. Research may reveal that students prefer affordable beverages, quick service and comfortable seating—completely changing your pricing and business model.',
    },
    {
      id: 'm5-l1-s2-n1',
      type: 'note',
      label: 'Key Insight',
      variant: 'blue',
      text: '**Do not build a business around what you personally like. Understand what the market actually needs.**',
    },

    // 03. Primary vs Secondary Research
    {
      id: 'm5-l1-s3-h',
      type: 'heading',
      level: 2,
      text: '03. The Two Main Types of Market Research',
    },
    {
      id: 'm5-l1-s3-p1',
      type: 'paragraph',
      text: '**Primary Research** collects new information directly from customers or the market (interviews, surveys, observation, focus groups, product testing)—like visiting five pharmacies to ask owners how they manage stock. **Secondary Research** uses already published data (government reports, CDSCO/IBEF studies, annual reports, research papers, news).',
    },
    {
      id: 'm5-l1-s3-tbl',
      type: 'table',
      headers: ['Primary Research', 'Secondary Research'],
      rows: [
        ['Collect new information', 'Use existing information'],
        ['Direct customer interaction', 'Reports, databases and publications'],
        ['Specific to your research', 'May have been created for another purpose'],
        ['Can require more time', 'Often quicker to access'],
        ['Example: Customer interviews', 'Example: Industry reports'],
      ],
    },
    {
      id: 'm5-l1-s3-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'blue',
      text: 'Use secondary research to understand the bigger picture and primary research to investigate what is actually happening with your target customers.',
    },

    // 04. Qualitative vs Quantitative Research
    {
      id: 'm5-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Qualitative vs Quantitative Research',
    },
    {
      id: 'm5-l1-s4-p1',
      type: 'paragraph',
      text: '**Qualitative Research** explores experiences, motivations and frustrations (e.g., interviewing ten pharmacy owners to learn why software feels too complex). **Quantitative Research** measures numerical patterns and frequency (e.g., surveying 100 owners and finding 65 struggle with stock expiry tracking).',
    },
    {
      id: 'm5-l1-s4-tbl',
      type: 'table',
      headers: ['Qualitative', 'Quantitative'],
      rows: [
        ['Explores reasons and experiences', 'Measures numbers and patterns'],
        ['Usually descriptive', 'Usually numerical'],
        ['Interviews and observations', 'Surveys and structured data'],
        ['Answers "Why?" and "How?"', 'Answers "How many?" and "How much?"'],
      ],
    },
    {
      id: 'm5-l1-s4-n1',
      type: 'note',
      label: 'Key Insight',
      variant: 'blue',
      text: 'Qualitative research helps you understand behaviour. Quantitative research helps you measure patterns. Both complement each other.',
    },

    // 05. Understand Your Industry
    {
      id: 'm5-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Understand Your Industry Before Entering It',
    },
    {
      id: 'm5-l1-s5-p1',
      type: 'paragraph',
      text: 'Before entering a market, study five areas of your industry (for pharmacy software, this spans pharmaceutical retail, healthcare tech, inventory software, and small-business tech):',
    },
    {
      id: 'm5-l1-s5-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Industry Size:** How large is the industry in revenue, customers or activity?',
        '**Industry Growth:** Is it expanding, stable or declining?',
        '**Industry Trends:** What technological, economic or social changes affect it?',
        '**Industry Challenges:** What difficulties do businesses in it face?',
        '**Industry Regulations:** What laws, licences, standards or compliance rules apply?',
      ],
    },
    {
      id: 'm5-l1-s5-ex',
      type: 'example',
      company: "India's Digital Payments Industry",
      title: 'Studying Ecosystem Needs',
      text: 'Expanding digital payments changed how merchants accept payments and created demand for payment reconciliation, digital billing and merchant tools. A founder should study both payment adoption and the operational needs it creates.',
    },
    {
      id: 'm5-l1-s5-n1',
      type: 'note',
      label: 'Remember',
      variant: 'amber',
      text: 'An industry can be growing while a particular business opportunity within it is still unattractive. **Always investigate the specific market you plan to serve.**',
    },

    // 06. Understand Your Competitors
    {
      id: 'm5-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Understand Your Competitors',
    },
    {
      id: 'm5-l1-s6-cards',
      type: 'cards',
      items: [
        {
          title: 'A. Direct Competitors',
          description:
            'Offer similar products/services to the same target customers—e.g., two companies selling pharmacy inventory software.',
        },
        {
          title: 'B. Indirect Competitors',
          description:
            'Offer different products solving the same underlying problem—e.g., spreadsheet-based inventory systems.',
        },
        {
          title: 'C. Substitute Solutions',
          description:
            'Existing habits customers use instead—e.g., a pharmacy owner tracking stock in a paper notebook.',
        },
      ],
    },
    {
      id: 'm5-l1-s6-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'What products or services do they offer, and to whom?',
        'What pricing models do they use, and how do they reach customers?',
        'What do customers appreciate, and what complaints repeat?',
        'What makes their offering different—and where are customers still underserved?',
      ],
    },

    // 07. Market Segmentation
    {
      id: 'm5-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Market Segmentation: Understand the Different Groups',
    },
    {
      id: 'm5-l1-s7-cards',
      type: 'cards',
      items: [
        {
          title: '1. Demographic',
          description: 'Age, income, education, occupation—e.g., college students on monthly budgets.',
        },
        {
          title: '2. Geographic',
          description: 'Location—e.g., independent retailers in smaller Indian cities.',
        },
        {
          title: '3. Behavioural',
          description: 'Purchasing habits & usage—e.g., regular mobile-app grocery buyers.',
        },
        {
          title: '4. Psychographic',
          description: 'Lifestyle, attitudes & values—e.g., eco-conscious consumers.',
        },
      ],
    },
    {
      id: 'm5-l1-s7-n1',
      type: 'note',
      label: 'Key Insight',
      variant: 'blue',
      text: 'A broad learning platform could target school students, college students, professionals, or founders—each with different needs and budgets. **Define who you serve first.**',
    },

    // 08. TAM, SAM and SOM
    {
      id: 'm5-l1-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Understand Market Size: TAM, SAM and SOM',
    },
    {
      id: 'm5-l1-s8-cards',
      type: 'cards',
      items: [
        {
          title: 'TAM — Total Addressable Market',
          description: 'Total potential demand if the business served the entire relevant market.',
        },
        {
          title: 'SAM — Serviceable Available Market',
          description: 'The portion of TAM reachable by your product, geography and business model.',
        },
        {
          title: 'SOM — Serviceable Obtainable Market',
          description: 'The portion of SAM you can realistically capture given competition and capacity.',
        },
      ],
    },
    {
      id: 'm5-l1-s8-tbl',
      type: 'table',
      headers: ['Market Level', 'Hypothetical Calculation (₹6,000/yr)', 'Annual Revenue Potential'],
      rows: [
        ['TAM', '1,00,000 × ₹6,000', '₹60 crore'],
        ['SAM', '20,000 × ₹6,000', '₹12 crore'],
        ['SOM', '500 × ₹6,000', '₹30 lakh'],
      ],
    },
    {
      id: 'm5-l1-s8-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'amber',
      text: 'These are hypothetical figures—the entire market is never automatically yours. **A realistic smaller estimate is more useful than an unsupported big claim.**',
    },

    // 09. The Market Research Process
    {
      id: 'm5-l1-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Understand the Market Research Process',
    },
    {
      id: 'm5-l1-s9-flow',
      type: 'flow',
      title: '6-Step Market Research Process',
      steps: [
        {
          label: 'Step 1 — Define Problem',
          detail: 'Identify what you want to understand (e.g., why pharmacy owners dislike current tools).',
        },
        {
          label: 'Step 2 — Set Objectives',
          detail: 'List specific info needed: practices, pain points, tool usage, budget.',
        },
        {
          label: 'Step 3 — Select Methods',
          detail: 'Choose interviews, surveys, observation, reports, or a mix.',
        },
        { label: 'Step 4 — Collect Information', detail: 'Gather primary and secondary data.' },
        {
          label: 'Step 5 — Analyse Findings',
          detail: 'Spot repeated patterns, differences and concerns.',
        },
        {
          label: 'Step 6 — Make a Decision',
          detail: 'Decide what to investigate, improve or test next.',
        },
      ],
    },

    // 10. Reliable Sources & Quality Rule
    {
      id: 'm5-l1-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Where Can You Find Reliable Market Information?',
    },
    {
      id: 'm5-l1-s10-cards',
      type: 'cards',
      items: [
        {
          title: 'India-Focused Sources',
          description: 'MoSPI · RBI · Ministry of Commerce & Industry · NITI Aayog · IBEF · MCA',
        },
        {
          title: 'Global Business & Industry',
          description: 'Forbes · Harvard Business Review · World Economic Forum · McKinsey Insights · World Bank',
        },
        {
          title: 'Competitor & Market Observation',
          description: 'Company pricing pages · Product reviews · App stores · Annual reports · Trade events',
        },
      ],
    },
    {
      id: 'm5-l1-s10-l1',
      type: 'list',
      style: 'numbered',
      items: [
        'Who published it?',
        'When was it published?',
        'Where did the data come from?',
        'Does it measure the market you are studying?',
        'Is it supported by another reliable source?',
      ],
    },

    // 11. Practical Example: Local Pharmacy
    {
      id: 'm5-l1-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Practical Market Research Example: A Local Pharmacy',
    },
    {
      id: 'm5-l1-s11-ex',
      type: 'example',
      company: 'Independent Pharmacies',
      title: 'Bringing Primary, Secondary & Competitor Research Together',
      text: 'Research Question: Do independent pharmacies need a better inventory system? Primary: Speak with owners, watch stock & expiry tracking. Secondary: Study Indian pharma retail & healthcare tech reports. Competitors: Compare existing tools, pricing and reviews. Findings to test: manual records vs digital software, complexity, and varied budgets—leading to: "Is there a clearly defined group of pharmacy owners underserved by existing solutions?"',
    },

    // 12. Key Takeaways
    {
      id: 'm5-l1-takeaway',
      type: 'takeaway',
      title: '12. Key Takeaways',
      points: [
        'Market research helps businesses understand customers, competitors and industry conditions.',
        'Primary research collects new information directly from the market.',
        'Secondary research uses existing information and reports.',
        'Qualitative research explores experiences and reasons.',
        'Quantitative research measures patterns and numerical information.',
        'Industry analysis helps founders understand market conditions and changes.',
        'Competitors include direct competitors, indirect competitors and substitute solutions.',
        'Market segmentation helps identify specific customer groups.',
        'TAM, SAM and SOM help estimate different levels of market potential.',
        'Reliable information and careful analysis support stronger business decisions.',
      ],
    },

    // FOUNDER INTERACTION — FIELDWORK
    {
      id: 'm5-l1-fw-h',
      type: 'heading',
      level: 2,
      text: 'Founder Interaction — Your Market Research Fieldwork',
    },
    {
      id: 'm5-l1-fw-p1',
      type: 'paragraph',
      text: 'Become a market researcher in your own surroundings—visit a real business and speak to real people:',
    },
    {
      id: 'm5-l1-fw-cards',
      type: 'cards',
      items: [
        {
          title: 'Task 01 — Choose One Real Business',
          description:
            'Pick a local pharmacy, grocery store, café, clothing shop, mobile repair shop, coaching centre, or salon.',
        },
        {
          title: 'Task 02 — Observe the Market (10–15 min)',
          description:
            'Note offerings, main customers, popular items, how it attracts buyers, and nearby alternatives—record only what you observe.',
        },
        {
          title: 'Task 03 — Have a Real Conversation',
          description:
            'Politely ask: (1) Most common customers? (2) Top products/services? (3) Common customer difficulties? (4) What makes you different? (5) One thing to improve? Do not ask private sales figures.',
        },
        {
          title: 'Task 04 — Identify Two Competitors',
          description:
            'Compare 2 similar businesses on range, public pricing, customer experience, location, and strengths.',
        },
        {
          title: 'Task 05 — Market Research Report',
          description:
            'Document Business Name, Industry, Location, Target Customers, Offerings, Two Competitors, Customer Needs, Market Gap, One Improvement, and Key Learning.',
        },
      ],
    },

    // PERSONAL FOUNDER CHALLENGE
    {
      id: 'm5-l1-chal-h',
      type: 'heading',
      level: 2,
      text: 'Personal Founder Challenge',
    },
    {
      id: 'm5-l1-chal-n1',
      type: 'note',
      label: 'Reflect & Answer',
      variant: 'blue',
      text: '**If you had to start a small business in your current surroundings, which industry would you personally choose, and why?**',
    },
  ],
};

export const MODULE_05_LESSON_02: Partial<Lesson> = {
  title: 'Customer Psychology & Buying Behaviour',
  description:
    'Understand customer needs, wants, purchase motivations, the 5-stage buying journey, trust, perceived risk, pricing psychology, and customer experience.',
  readingTime: 14,
  contentBlocks: [
    {
      id: 'm5-l2-obj',
      type: 'objectives',
      items: [
        'Explain how psychological factors influence customer purchasing decisions.',
        'Distinguish between customer needs, wants and purchase motivations.',
        'Understand how perception, emotions and personal beliefs affect buying behaviour.',
        'Describe the customer buying journey from initial interest to post-purchase evaluation.',
        'Recognise the influence of trust, social proof and perceived risk on purchase decisions.',
        'Understand how customers evaluate price and perceived value.',
        "Apply customer psychology concepts to improve a business's customer experience.",
      ],
    },

    // Introduction
    {
      id: 'm5-l2-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm5-l2-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome back to EPEEX. Remember one important idea: customers do not simply buy products—they buy solutions, convenience, confidence, experiences and sometimes even a feeling.",
    },
    {
      id: 'm5-l2-intro-p2',
      type: 'paragraph',
      text: 'One customer buying a laptop wants better performance, while another wants professional status or a reliable device for learning. The product may be the same, but the reasons behind the purchase are very different. Understanding those reasons is the foundation of customer psychology.',
    },

    // 01. What Is Customer Psychology?
    {
      id: 'm5-l2-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is Customer Psychology?',
    },
    {
      id: 'm5-l2-s1-p1',
      type: 'paragraph',
      text: "**Customer psychology** is the study of how people's thoughts, emotions, motivations and perceptions influence their decisions to purchase, use and recommend products or services—explaining why buyers pick one brand, pay more, trust peer recommendations, abandon carts, or buy again.",
    },
    {
      id: 'm5-l2-s1-ex',
      type: 'example',
      company: 'Wireless Headphones',
      title: 'Specs vs Trustworthy Communication',
      text: 'Company A highlights only technical specs, while Company B communicates sound quality, comfort, reliability and after-sales support. Customers often choose Company B because its communication makes the offering feel more suitable and trustworthy.',
    },
    {
      id: 'm5-l2-s1-n1',
      type: 'note',
      label: 'Lesson',
      variant: 'blue',
      text: '**A purchasing decision is influenced by more than the product itself.**',
    },

    // 02. Needs, Wants & Purchase Motivation
    {
      id: 'm5-l2-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Needs, Wants & Purchase Motivation',
    },
    {
      id: 'm5-l2-s2-cmp',
      type: 'compare',
      leftTitle: 'Customer Needs',
      leftTone: 'blue',
      leftItems: [
        'A basic requirement or problem to solve.',
        'Examples: student needing college travel, business managing records, family needing healthcare.',
      ],
      rightTitle: 'Customer Wants',
      rightTone: 'green',
      rightItems: [
        'The specific product, service or experience preferred to satisfy that need.',
        'Example: choosing a bicycle, motorcycle, bus pass, or car for college travel.',
      ],
    },
    {
      id: 'm5-l2-s2-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Convenience:** Saving time and effort.',
        '**Security:** Feeling safe and reducing uncertainty.',
        '**Achievement:** Improving personal or professional performance.',
        '**Belonging:** Feeling connected to a group or community.',
        '**Comfort:** Making everyday life easier.',
        '**Recognition:** Expressing identity, status or personal achievement.',
      ],
    },
    {
      id: 'm5-l2-s2-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'blue',
      text: "A product's features explain what it does. **Understanding customer motivation explains why someone may want it.**",
    },

    // 03. The Psychology Behind Buying Decisions
    {
      id: 'm5-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. The Psychology Behind Buying Decisions',
    },
    {
      id: 'm5-l2-s3-cards',
      type: 'cards',
      items: [
        {
          title: 'A. Perception',
          description:
            'How a person interprets information—one sees a premium phone as an investment, another as an unnecessary expense. Shaped by quality, packaging, design, CX and reputation.',
        },
        {
          title: 'B. Emotions',
          description:
            'Smooth shopping creates satisfaction; reliable service builds confidence; poor support causes disappointment. Emotional appeal must always be backed by real quality.',
        },
        {
          title: 'C. Beliefs and Attitudes',
          description:
            'Beliefs (what a buyer thinks is true) and attitudes (overall positive/negative evaluation) grow from experience, reviews, recommendations and communication.',
        },
        {
          title: 'D. Attention',
          description:
            'In a crowded market, a clear message, relevant benefit, useful design or recognisable brand earns initial attention—before trust closes the sale.',
        },
      ],
    },

    // 04. Understanding the Customer Buying Journey
    {
      id: 'm5-l2-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Understanding the Customer Buying Journey',
    },
    {
      id: 'm5-l2-s4-flow',
      type: 'flow',
      title: 'Five Stages of the Buying Journey',
      steps: [
        {
          label: 'Stage 1: Need Recognition',
          detail: 'Realising a problem—e.g., manual customer records are getting hard to manage.',
        },
        {
          label: 'Stage 2: Information Search',
          detail: 'Searching Google, watching demos, asking peers, reading reviews, visiting stores.',
        },
        {
          label: 'Stage 3: Evaluation of Alternatives',
          detail: 'Comparing price, quality, features, reliability, convenience, support, reputation.',
        },
        {
          label: 'Stage 4: Purchase Decision',
          detail: 'Selecting an option—hidden delivery fees, payment friction or low trust can still stop checkout.',
        },
        {
          label: 'Stage 5: Post-Purchase Evaluation',
          detail: 'Satisfaction, Delight, or Dissatisfaction shapes repeat buys, reviews and loyalty.',
        },
      ],
    },
    {
      id: 'm5-l2-s4-n1',
      type: 'note',
      label: 'Important',
      variant: 'amber',
      text: 'Routine purchases happen quickly, while expensive or unfamiliar purchases usually involve deeper evaluation.',
    },

    // 05. What Influences a Customer's Purchase Decision?
    {
      id: 'm5-l2-s5-h',
      type: 'heading',
      level: 2,
      text: "05. What Influences a Customer's Purchase Decision?",
    },
    {
      id: 'm5-l2-s5-cards',
      type: 'cards',
      items: [
        {
          title: 'A. Personal Factors',
          description:
            'Age, life stage, income, lifestyle, occupation, preferences and past experiences (e.g., student vs working professional laptop priorities).',
        },
        {
          title: 'B. Social Factors & Social Proof',
          description:
            'Family, friends, online reviews, experts and communities. Social proof helps uncertain buyers gain confidence from peers like them.',
        },
        {
          title: 'C. Cultural Factors',
          description:
            'Shared values, traditions, beliefs and regional patterns shaping food, clothing and festive buying.',
        },
      ],
    },

    // 06. Trust, Risk & Purchase Confidence
    {
      id: 'm5-l2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Trust, Risk & Purchase Confidence',
    },
    {
      id: 'm5-l2-s6-p1',
      type: 'paragraph',
      text: '**Perceived risk** is the possibility of a negative outcome imagined by the customer across five areas:',
    },
    {
      id: 'm5-l2-s6-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Financial risk:** What if the money is wasted?',
        '**Performance risk:** What if the product does not work properly?',
        '**Time risk:** What if the service wastes valuable time?',
        '**Privacy risk:** What if personal information is misused?',
        '**Social risk:** What if others disapprove of the purchase?',
      ],
    },
    {
      id: 'm5-l2-s6-l2',
      type: 'list',
      style: 'bullet',
      items: [
        'Transparent pricing, clear terms, and clear return/refund policies.',
        'Genuine customer reviews and product demonstrations.',
        'Verified contact details, secure payments, reliable support, and consistent quality.',
      ],
    },
    {
      id: 'm5-l2-s6-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'blue',
      text: '**Trust is not created by saying "Trust us." It is built through consistent actions and reliable experiences.**',
    },

    // 07. Price Perception & Customer Value
    {
      id: 'm5-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Price Perception & Customer Value',
    },
    {
      id: 'm5-l2-s7-formula',
      type: 'formula',
      label: 'Perceived Value Equation',
      lines: [
        {
          label: 'Perceived Value',
          expression: "Customer's Perceived Benefits − Customer's Perceived Sacrifices (money, time, effort, risk)",
          tone: 'blue',
        },
      ],
    },
    {
      id: 'm5-l2-s7-p1',
      type: 'paragraph',
      text: 'Customers do not always pick the cheapest option—a ₹600/month tool that saves hours of work can beat a ₹300/month tool with limited features.',
    },
    {
      id: 'm5-l2-s7-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Price Anchoring:** Comparing an introductory ₹1,500 price against a ₹2,000 reference price makes it feel more affordable.',
        '**Price-Quality Perception:** Higher prices are sometimes associated with higher quality (though not automatically guaranteed).',
        '**Convenience Value:** Buyers pay more for faster delivery, easier access, better support or reduced effort.',
        '**Total Cost of Ownership:** Buyers weigh maintenance, subscriptions, training and future expenses beyond the sticker price.',
      ],
    },
    {
      id: 'm5-l2-s7-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'blue',
      text: '**Do not compete only by reducing prices.** Understand what customers value and build an offering that justifies its cost.',
    },

    // 08. Customer Experience & Repeat Purchasing
    {
      id: 'm5-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Customer Experience & Repeat Purchasing',
    },
    {
      id: 'm5-l2-s8-p1',
      type: 'paragraph',
      text: '**Customer Experience (CX)** is the total impression across discovery, website/store browsing, team communication, payment, delivery, product use, and support.',
    },
    {
      id: 'm5-l2-s8-cards',
      type: 'cards',
      items: [
        {
          title: 'Customer Satisfaction',
          description: 'How well the experience meets customer expectations (can still switch if a better option appears).',
        },
        {
          title: 'Customer Retention',
          description: "A business's ability to keep customers over time.",
        },
        {
          title: 'Customer Loyalty',
          description: 'A stronger preference and commitment to continue choosing the business.',
        },
      ],
    },
    {
      id: 'm5-l2-s8-p2',
      type: 'paragraph',
      text: 'Repeat customers generate recurring revenue, lower acquisition effort, refer others, share feedback, and clarify long-term needs.',
    },

    // 09. Real-World Business Applications
    {
      id: 'm5-l2-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Real-World Business Applications',
    },
    {
      id: 'm5-l2-s9-ex1',
      type: 'example',
      company: 'Apple',
      title: 'Case 01: Experience & Brand Perception',
      text: 'Apple builds a consistent experience around design, ecosystem integration, usability and brand identity—showing that customer perception extends beyond technical specifications.',
    },
    {
      id: 'm5-l2-s9-ex2',
      type: 'example',
      company: 'Amazon',
      title: 'Case 02: Convenience & Purchase Confidence',
      text: 'Product details, customer reviews, clear delivery options and a streamlined checkout reduce uncertainty and friction, making purchasing easier.',
    },
    {
      id: 'm5-l2-s9-ex3',
      type: 'example',
      company: 'Zomato',
      title: 'Case 03: Convenience & Customer Experience',
      text: 'Live order tracking, ratings and delivery updates make discovery and ordering effortless—showing customers value convenience and reduced effort as much as the food itself.',
    },

    // 10. The Founder's Customer Psychology Framework
    {
      id: 'm5-l2-s10-h',
      type: 'heading',
      level: 2,
      text: "10. The Founder's Customer Psychology Framework",
    },
    {
      id: 'm5-l2-s10-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Need:** What does the customer actually need?',
        '**Motivation:** Why does the customer want to solve this problem?',
        '**Perception:** How does the customer currently view the available solutions?',
        "**Influence:** Who or what affects the customer's decision?",
        '**Trust:** What concerns might prevent the customer from purchasing?',
        '**Value:** Why would the customer believe the price is worth paying?',
        '**Experience:** What would make the customer satisfied enough to return?',
      ],
    },

    // FOUNDER APPLICATION TASK
    {
      id: 'm5-l2-task-h',
      type: 'heading',
      level: 2,
      text: 'Founder Application Task — Customer Behaviour Observer',
    },
    {
      id: 'm5-l2-task-flow',
      type: 'flow',
      title: '4-Step Field Observation',
      steps: [
        {
          label: 'Step 01 — Observe (10–15 min)',
          detail:
            'Watch what attracts attention, what buyers explore, what questions they ask, and what sways decisions—without assuming motivation.',
        },
        {
          label: 'Step 02 — Understand',
          detail:
            'Voluntarily ask customers/staff what matters most, what builds trust, what causes hesitation, and why buyers return (no private data).',
        },
        {
          label: 'Step 03 — Analyse',
          detail:
            'Report business type, offerings, needs served, choice reasons, decision influencers, trust/hesitation drivers, and 1 improvement.',
        },
        {
          label: 'Step 04 — Founder Reflection',
          detail:
            'Complete: "If I owned this business, I would improve the customer experience by ___ because ___."',
        },
      ],
    },

    // KEY TAKEAWAYS
    {
      id: 'm5-l2-takeaway',
      type: 'takeaway',
      title: 'Key Takeaways',
      points: [
        'Customer psychology explains the thoughts, emotions and motivations behind purchasing decisions.',
        'Needs describe what customers require, while wants describe their preferred solutions.',
        'Perception, emotions, beliefs and attention influence how customers respond to products.',
        'The buying journey includes need recognition, information search, evaluation, purchase and post-purchase behaviour.',
        'Social proof, trust and perceived risk can influence purchase confidence.',
        'Customers evaluate price in relation to the benefits and sacrifices involved.',
        'A positive customer experience can encourage retention, repeat purchases and recommendations.',
      ],
    },

    // YOUR FOUNDER MINDSET
    {
      id: 'm5-l2-final-h',
      type: 'heading',
      level: 2,
      text: 'Your Founder Mindset',
    },
    {
      id: 'm5-l2-final-cmp',
      type: 'compare',
      leftTitle: 'Product-Focused Entrepreneur',
      leftTone: 'rose',
      leftItems: ['Asks: "What can I sell?"'],
      rightTitle: 'Customer-Focused Entrepreneur',
      rightTone: 'green',
      rightItems: ['Asks: "Why would someone choose to buy it, trust it and continue using it?"'],
    },
    {
      id: 'm5-l2-final-n1',
      type: 'note',
      label: 'Remember, Founder',
      variant: 'blue',
      text: "**You cannot understand customers only by looking at sales figures. You must understand the people behind those numbers.** I'm Satyajit Das, and I'll see you in the next Module at EPEEX.",
    },
  ],
};

export const MODULE_05_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision – Market Intelligence',
  description:
    'Revise all key concepts from Module 05: market research, competitors, customer needs & psychology, buying journey, trust, perceived value, and CX.',
  readingTime: 6,
  contentBlocks: [
    // Welcome
    {
      id: 'm5-sr-intro-h',
      type: 'heading',
      level: 2,
      text: 'Welcome to Smart Revision',
    },
    {
      id: 'm5-sr-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome to your Module 05 Smart Revision. In this module, you learned two important sides of business intelligence:",
    },
    {
      id: 'm5-sr-intro-cmp',
      type: 'compare',
      leftTitle: 'Market Intelligence',
      leftTone: 'blue',
      leftItems: ['Understanding the market, industry, competitors and opportunities.'],
      rightTitle: 'Customer Intelligence',
      rightTone: 'green',
      rightItems: ['Understanding customer needs, motivations and purchasing behaviour.'],
    },

    // 01
    {
      id: 'm5-sr-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Understand Your Market',
    },
    {
      id: 'm5-sr-s1-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Industry conditions and market trends.',
        'Customer segments and target markets.',
        'Direct and indirect competitors.',
        'Existing alternatives and market gaps.',
        'Market size through TAM, SAM and SOM.',
      ],
    },
    {
      id: 'm5-sr-s1-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: 'A market may look attractive, but research helps determine whether a genuine business opportunity exists.',
    },

    // 02
    {
      id: 'm5-sr-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Learn How to Conduct Market Research',
    },
    {
      id: 'm5-sr-s2-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Primary Research:** Collecting new information directly through interviews, surveys and observations.',
        '**Secondary Research:** Studying existing information from reports, publications, government sources and industry research.',
        '**Qualitative Research:** Explores opinions, experiences and motivations.',
        '**Quantitative Research:** Examines measurable information such as numbers, percentages and patterns.',
      ],
    },

    // 03
    {
      id: 'm5-sr-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Understand Your Competitors',
    },
    {
      id: 'm5-sr-s3-cards',
      type: 'cards',
      items: [
        {
          title: 'Direct Competitors',
          description: 'Offer similar products or services to similar customers.',
        },
        {
          title: 'Indirect Competitors',
          description: 'Offer different solutions to satisfy a similar need.',
        },
        {
          title: 'Substitute Solutions',
          description: 'Alternative ways customers can solve the same problem.',
        },
      ],
    },
    {
      id: 'm5-sr-s3-p1',
      type: 'paragraph',
      text: 'The objective is not simply to copy competitors—it is to identify gaps and discover where your business can create additional value.',
    },

    // 04
    {
      id: 'm5-sr-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Understand Customer Needs & Motivation',
    },
    {
      id: 'm5-sr-s4-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Need:** What a customer requires.',
        '**Want:** The preferred solution to satisfy that need.',
        '**Purchase Motivation:** The reason that encourages a customer to take action (functional, emotional and social motivations).',
      ],
    },

    // 05
    {
      id: 'm5-sr-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Understand Customer Psychology',
    },
    {
      id: 'm5-sr-s5-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Perception:** How customers interpret a product or brand.',
        '**Emotions:** How feelings influence decisions.',
        '**Beliefs:** What customers think is true.',
        '**Attention:** What attracts their interest.',
        "**Social Proof:** How other people's experiences influence decisions.",
      ],
    },

    // 06
    {
      id: 'm5-sr-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Understand the Customer Buying Journey',
    },
    {
      id: 'm5-sr-s6-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Need Recognition:** The customer identifies a requirement.',
        '**Information Search:** The customer looks for solutions.',
        '**Evaluation:** The customer compares available options.',
        '**Purchase Decision:** The customer selects and buys.',
        '**Post-Purchase Evaluation:** The customer judges the actual experience (influencing satisfaction, retention and referrals).',
      ],
    },

    // 07
    {
      id: 'm5-sr-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Build Trust & Communicate Value',
    },
    {
      id: 'm5-sr-s7-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Transparent pricing and clear policies.',
        'Genuine reviews and product demonstrations.',
        'Reliable support and consistent quality.',
      ],
    },
    {
      id: 'm5-sr-s7-p1',
      type: 'paragraph',
      text: '**Perceived Value** compares benefits received against money, time and effort sacrificed. A higher price can be acceptable when customers believe the additional value justifies it.',
    },

    // 08
    {
      id: 'm5-sr-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Create Better Customer Experiences',
    },
    {
      id: 'm5-sr-s8-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Easy discovery, product selection and simple purchasing.',
        'Reliable delivery, helpful support and consistent quality.',
        'Positive post-purchase experiences—connecting satisfaction, retention and loyalty.',
      ],
    },

    // 09
    {
      id: 'm5-sr-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Your Complete Market Intelligence Framework',
    },
    {
      id: 'm5-sr-s9-flow',
      type: 'flow',
      title: 'RESEARCH → UNDERSTAND → EVALUATE → CONNECT → IMPROVE',
      steps: [
        { label: '1. Research', detail: 'Study the industry, market size, trends and competitors.' },
        {
          label: '2. Understand',
          detail: 'Identify customer needs, motivations and behaviour.',
        },
        {
          label: '3. Evaluate',
          detail: 'Analyse alternatives, customer expectations and business opportunities.',
        },
        { label: '4. Connect', detail: 'Build trust and communicate meaningful value.' },
        {
          label: '5. Improve',
          detail: 'Use customer feedback and experience to improve the business.',
        },
      ],
    },

    // Founder Reflection
    {
      id: 'm5-sr-ref-h',
      type: 'heading',
      level: 2,
      text: 'Founder Reflection',
    },
    {
      id: 'm5-sr-ref-l1',
      type: 'list',
      style: 'numbered',
      items: [
        'What is the difference between primary and secondary research?',
        'Why should an entrepreneur analyse indirect competitors?',
        'How are customer needs different from customer wants?',
        'What are the five stages of the customer buying journey?',
        'Why can a customer choose a higher-priced product over a cheaper alternative?',
        'How can a business build trust with a first-time customer?',
      ],
    },

    // Module 05 Complete
    {
      id: 'm5-sr-final-h',
      type: 'heading',
      level: 2,
      text: 'Module 05 Complete',
    },
    {
      id: 'm5-sr-final-p1',
      type: 'paragraph',
      text: "You have now learned how to study a market and understand the people who participate in it. **Your next entrepreneurial step:** Stop looking at a business only from the seller's perspective—start understanding it from the customer's perspective.",
    },
    {
      id: 'm5-sr-final-n1',
      type: 'note',
      label: 'Remember, Founder',
      variant: 'blue',
      text: "**Market research tells you where the opportunity exists. Customer psychology helps you understand why people may choose it.** I'm Satyajit Das, and I'll see you in the next module at EPEEX.",
    },
  ],
};
