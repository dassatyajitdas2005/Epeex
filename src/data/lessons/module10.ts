import type { Lesson } from '@/types';

export const MODULE_10_LESSON_01: Partial<Lesson> = {
  title: 'Understanding the Competitive Landscape',
  description:
    'Map direct, indirect, and substitute competitors, analyse industry structure using Porter’s Five Forces, identify strategic groups, gather ethical competitor intelligence, and build a Competitive Comparison Matrix.',
  readingTime: 22,
  contentBlocks: [
    {
      id: 'm10-l1-obj',
      type: 'objectives',
      items: [
        'Explain what a competitive landscape is and why it matters.',
        'Identify direct, indirect, and substitute competitors.',
        'Understand the five competitive forces that influence an industry.',
        'Analyse competitive intensity and industry attractiveness.',
        'Identify strategic groups and competitive gaps within an industry.',
        'Collect and interpret competitor intelligence ethically.',
        'Prepare a structured Competitive Landscape Analysis.',
      ],
    },

    // Introduction
    {
      id: 'm10-l1-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm10-l1-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Let me start with a situation. Imagine you've developed a useful business idea. You've identified a real problem, spoken to potential customers, and designed a product that could solve it. But when you prepare to launch, you discover that several businesses are already solving the same problem—some have more money, some have stronger brands, some already have thousands of customers, and some are offering lower prices.",
    },
    {
      id: 'm10-l1-intro-p2',
      type: 'paragraph',
      text: "**Does that mean you should give up? Absolutely not.** But it does mean you need to understand the competitive environment before making your next move. One of the biggest mistakes founders make is assuming that competition means only businesses selling the same product. That's a very narrow way of thinking. Your actual competition may come from a completely different industry, a cheaper alternative, an existing customer habit, or even a solution that doesn't look like a business at all. In this lesson, we'll learn how to understand the competitive landscape before deciding how to compete.",
    },

    // 01. What Is a Competitive Landscape?
    {
      id: 'm10-l1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is a Competitive Landscape?',
    },
    {
      id: 'm10-l1-s1-p1',
      type: 'paragraph',
      text: '**Definition:** A competitive landscape is the overall environment in which a business competes, including existing competitors, potential entrants, substitute solutions, customers, suppliers, and other forces that influence its market position. In simple words, it helps you understand:',
    },
    {
      id: 'm10-l1-s1-list1',
      type: 'list',
      style: 'bullet',
      items: [
        'Who is competing for the same customers?',
        'What alternatives do customers already have?',
        'Why do customers choose one business over another?',
        'How difficult is it for a new business to enter?',
        'What external forces could affect profitability?',
        'Where might an opportunity exist?',
      ],
    },
    {
      id: 'm10-l1-s1-p2',
      type: 'paragraph',
      text: "Imagine you want to start an online education platform for business and entrepreneurship. Your competitors aren't limited to other entrepreneurship courses—your potential competition may include established online learning platforms, business schools and universities, independent business educators, YouTube educational channels, books and free learning resources, and people learning directly from experienced entrepreneurs. Not every competitor sells the same product, yet they all compete for the learner's time, attention, money, and willingness to learn.",
    },
    {
      id: 'm10-l1-s1-note',
      type: 'note',
      label: 'Key Principle',
      text: "**A founder must understand the customer's alternatives,** not just the businesses selling similar products.",
    },

    // 02. The Three Types of Competitors
    {
      id: 'm10-l1-s2-h',
      type: 'heading',
      level: 2,
      text: '02. The Three Types of Competitors',
    },
    {
      id: 'm10-l1-s2-h3-a',
      type: 'heading',
      level: 3,
      text: 'A. Direct Competitors',
    },
    {
      id: 'm10-l1-s2-pa',
      type: 'paragraph',
      text: 'Direct competitors offer similar products or services to the same target customers. Example: Imagine you launch a food delivery platform in India. Your direct competitors could include **Zomato** and **Swiggy**—both platforms connect customers with restaurants and compete for similar food-ordering occasions.',
    },
    {
      id: 'm10-l1-s2-h3-b',
      type: 'heading',
      level: 3,
      text: 'B. Indirect Competitors',
    },
    {
      id: 'm10-l1-s2-pb',
      type: 'paragraph',
      text: 'Indirect competitors offer different products or services but satisfy a similar customer need. For example, someone who wants to learn business management might choose an online business course, a university management programme, a business coaching service, or a professional training workshop. These offerings are different, yet they address a related learning need.',
    },
    {
      id: 'm10-l1-s2-h3-c',
      type: 'heading',
      level: 3,
      text: 'C. Substitute Competitors',
    },
    {
      id: 'm10-l1-s2-pc',
      type: 'paragraph',
      text: "Substitutes are alternative solutions that customers can use instead of your offering to achieve a similar outcome. For example, if you launch a paid business learning application, a potential customer might decide not to purchase it and instead watch free YouTube videos, read business books, learn from a mentor, or use free online resources. These alternatives can reduce demand for your product even if they aren't direct competitors.",
    },
    {
      id: 'm10-l1-s2-note',
      type: 'note',
      variant: 'amber',
      label: 'Founder Insight',
      text: "**Sometimes your biggest competitor isn't another company.** It's the customer's decision to continue doing things the old way.",
    },

    // 03. Porter's Five Forces Framework
    {
      id: 'm10-l1-s3-h',
      type: 'heading',
      level: 2,
      text: "03. Understand Competition Beyond Your Competitors — Porter's Five Forces",
    },
    {
      id: 'm10-l1-s3-p1',
      type: 'paragraph',
      text: 'Developed by Harvard Business School professor **Michael E. Porter** in his 1979 Harvard Business Review article *How Competitive Forces Shape Strategy*, this framework helps businesses understand the five forces that shape competition and influence industry profitability:',
    },
    {
      id: 'm10-l1-s3-h3-1',
      type: 'heading',
      level: 3,
      text: 'Force 1 — Competitive Rivalry',
    },
    {
      id: 'm10-l1-s3-p2',
      type: 'paragraph',
      text: 'Measures the intensity of competition among existing businesses: how many established competitors exist, whether they compete mainly through price, whether products are difficult to differentiate, whether the industry is growing or saturated, and how aggressively competitors fight for customers. **Example (Indian Food Delivery):** Zomato and Swiggy compete through delivery experience, restaurant partnerships, customer offers, platform convenience, and brand positioning. Strong rivalry puts pressure on pricing, marketing expenses, and profitability.',
    },
    {
      id: 'm10-l1-s3-h3-2',
      type: 'heading',
      level: 3,
      text: 'Force 2 — Threat of New Entrants',
    },
    {
      id: 'm10-l1-s3-p3',
      type: 'paragraph',
      text: "Measures how easily new businesses can enter an industry: initial investment required, licences or regulatory approvals, established brand recognition, access to distribution, and specialised technology or expertise. **Example (Telecommunications):** Entering telecom as a network operator requires substantial infrastructure investment, spectrum access, regulatory compliance, and operational capability, creating high barriers to entry—whereas launching a digital service using existing telecom infrastructure is much easier. **Founder Insight:** A market can look attractive, but if entering it requires resources you don't have, your business model may need to be different.",
    },
    {
      id: 'm10-l1-s3-h3-3',
      type: 'heading',
      level: 3,
      text: 'Force 3 — Bargaining Power of Suppliers',
    },
    {
      id: 'm10-l1-s3-p4',
      type: 'paragraph',
      text: 'Suppliers provide the resources, materials, technology, or services your business needs. Their bargaining power is stronger when only a few suppliers exist, their products are hard to replace, switching suppliers is expensive, your business depends heavily on one supplier, or suppliers can directly serve your customers. **Example (Smartphone Manufacturing):** Smartphone manufacturers depend on specialised components such as advanced processors and displays from a limited number of suppliers, exposing them to higher costs, delays, or supply disruptions.',
    },
    {
      id: 'm10-l1-s3-h3-4',
      type: 'heading',
      level: 3,
      text: 'Force 4 — Bargaining Power of Buyers',
    },
    {
      id: 'm10-l1-s3-p5',
      type: 'paragraph',
      text: 'Buyers are the customers who purchase your product or service. Their power is stronger when customers have many alternatives, switching is easy, products are largely similar, customers buy in large volumes, and customers are highly price-sensitive. **Example (Online Shopping):** Customers compare prices, delivery times, reviews, and specifications across platforms easily, forcing businesses to continuously improve value and customer experience.',
    },
    {
      id: 'm10-l1-s3-h3-5',
      type: 'heading',
      level: 3,
      text: 'Force 5 — Threat of Substitute Products or Services',
    },
    {
      id: 'm10-l1-s3-p6',
      type: 'paragraph',
      text: 'Measures the possibility that customers choose a different solution to satisfy the same need. **Example (Video Conferencing):** A business meeting can happen through Zoom, Microsoft Teams, Google Meet, a traditional in-person meeting, or a telephone call—different options that substitute for one another. Focus on what customers are actually trying to achieve, not just your product category.',
    },
    {
      id: 'm10-l1-s3-table',
      type: 'table',
      headers: ['Force', 'Main Question'],
      rows: [
        ['Competitive Rivalry', 'How aggressively do existing businesses compete?'],
        ['New Entrants', 'How easily can new competitors enter?'],
        ['Supplier Power', 'How much influence do suppliers have?'],
        ['Buyer Power', 'How much influence do customers have?'],
        ['Substitutes', 'What alternative solutions can replace the offering?'],
      ],
    },
    {
      id: 'm10-l1-s3-note',
      type: 'note',
      label: 'Remember',
      text: '**Strong competitive forces can put pressure on industry profitability.** Weaker forces may create a more attractive environment, although no industry is automatically profitable.',
    },

    // 04. Understanding Industry Attractiveness
    {
      id: 'm10-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Understanding Industry Attractiveness',
    },
    {
      id: 'm10-l1-s4-p1',
      type: 'paragraph',
      text: "A large market doesn't automatically mean a good business opportunity. An industry may have millions of potential customers but still be difficult to enter or operate profitably:",
    },
    {
      id: 'm10-l1-s4-compare',
      type: 'compare',
      leftTitle: 'Opportunity A — Generic Clothing Store',
      leftItems: [
        'Many established competitors.',
        'Customers can compare prices easily.',
        'Similar products are widely available.',
        'Strong competition for customer attention.',
      ],
      rightTitle: 'Opportunity B — Specialised Professional Clothing',
      rightItems: [
        'A more defined customer segment.',
        'Specific functional requirements.',
        'Potentially fewer specialised alternatives.',
        'An opportunity to develop expertise and customer relationships.',
      ],
    },
    {
      id: 'm10-l1-s4-p2',
      type: 'paragraph',
      text: "Opportunity B isn't automatically better—you still need to investigate demand, costs, purchasing behaviour, and competitive forces. **Market size tells you how much demand may exist. Competitive analysis helps you understand the conditions under which you might capture that demand.**",
    },

    // 05. Strategic Groups
    {
      id: 'm10-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Strategic Groups — Not Every Competitor Is the Same',
    },
    {
      id: 'm10-l1-s5-p1',
      type: 'paragraph',
      text: 'An industry can contain businesses that compete in different ways—called **strategic groups** (collections of businesses following similar competitive approaches). In the automobile industry, **Maruti Suzuki** has a strong mass-market passenger presence, **Mercedes-Benz** holds premium luxury positioning, and **Tesla** focuses on electric vehicles, software-oriented features, and a distinct technology-led brand. They do not compete in exactly the same way.',
    },
    {
      id: 'm10-l1-s5-list',
      type: 'list',
      style: 'numbered',
      items: [
        'Identify which competitors are actually closest to your business.',
        'Understand different pricing and positioning approaches.',
        'Discover underserved customer segments.',
        'Recognise where competitors are concentrated.',
        'Identify possible market gaps.',
      ],
    },
    {
      id: 'm10-l1-s5-note',
      type: 'note',
      variant: 'amber',
      label: 'Founder Insight',
      text: "**You don't always need to compete against the biggest company in an industry.** Sometimes a better opportunity exists in a segment that large companies are not serving effectively.",
    },

    // 06. Competitor Intelligence
    {
      id: 'm10-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Competitor Intelligence — Learn From the Market',
    },
    {
      id: 'm10-l1-s6-p1',
      type: 'paragraph',
      text: 'Competitive intelligence means systematically collecting and analysing **publicly available** information about competitors and the industry—not stealing confidential information, accessing private systems, or misleading employees. Study five areas:',
    },
    {
      id: 'm10-l1-s6-list1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Product or Service:** What they offer, which problems they solve, main features, and customer limitations.',
        '**Pricing:** Pricing structure (subscriptions vs one-time), additional charges, and value received.',
        '**Customer Experience:** Purchase ease, support responsiveness, public customer reviews, and frustrations.',
        '**Marketing & Branding:** Target audience, core message, channels used, and brand identity.',
        '**Business Operations:** Delivery methods, distribution channels, visible partnerships, and operational strengths.',
      ],
    },
    {
      id: 'm10-l1-s6-p2',
      type: 'paragraph',
      text: "Ethical sources include official websites, pricing pages, annual reports, investor presentations, public customer reviews (App Store, Google Play), company announcements, industry reports, public interviews/podcasts, and product demonstrations/free trials. Don't assume every online review is accurate—look for repeated patterns across independent sources.",
    },

    // 07. Build a Competitive Comparison Matrix
    {
      id: 'm10-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Build a Competitive Comparison Matrix',
    },
    {
      id: 'm10-l1-s7-table',
      type: 'table',
      headers: ['Evaluation Area (Hypothetical Competitors)', 'Competitor A', 'Competitor B', 'Competitor C'],
      rows: [
        ['Main offering', 'Video courses', 'Live classes', 'Learning app'],
        ['Pricing', 'Subscription', 'Per programme', 'Freemium'],
        ['Learning format', 'Recorded', 'Instructor-led', 'Reading + activities'],
        ['Main strength', 'Large library', 'Personal interaction', 'Mobile convenience'],
        ['Possible limitation', 'Less interaction', 'Fixed schedules', 'Limited personal guidance'],
      ],
    },
    {
      id: 'm10-l1-s7-p1',
      type: 'paragraph',
      text: 'This illustrative table helps spot patterns: one competitor is strong in content quantity, another in instructor interaction, another in convenience. Ask yourself: **Is there a customer need that these businesses are not addressing effectively?** Perhaps learners want practical exercises, structured progression, and affordable access without fixed schedules. Remember: a gap in a comparison table is only a **hypothesis**—you must validate whether customers actually care about it and are willing to pay for it.',
    },

    // 08. Real-World Strategic Thinking
    {
      id: 'm10-l1-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Real-World Strategic Thinking',
    },
    {
      id: 'm10-l1-s8-ex1',
      type: 'example',
      company: 'Netflix',
      title: 'Example 1 — Competing for Leisure Time',
      text: "Netflix operates in entertainment, but its competitive environment extends beyond other subscription streaming platforms to traditional television, YouTube, gaming, cinema, social media, and other leisure activities. Strategic lesson: understand the broader alternatives competing for customer attention.",
    },
    {
      id: 'm10-l1-s8-ex2',
      type: 'example',
      company: 'Amazon',
      title: 'Example 2 — Different Competitors Across Categories',
      text: 'Amazon operates across several markets and faces retailers, online marketplaces, specialised sellers, logistics providers, and alternative purchasing channels. Strategic lesson: a large business may face different competitors in different parts of its operations.',
    },
    {
      id: 'm10-l1-s8-ex3',
      type: 'example',
      company: 'SpaceX',
      title: 'Example 3 — Technology, Capital & Entry Barriers',
      text: 'SpaceX operates in the space launch industry, where competition is shaped by technical expertise, capital requirements, government contracts, infrastructure, reliability, and regulatory conditions. Strategic lesson: competition is not determined by marketing or pricing alone.',
    },

    // 09. Common Competitive Analysis Mistakes
    {
      id: 'm10-l1-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Common Competitive Analysis Mistakes',
    },
    {
      id: 'm10-l1-s9-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Mistake 1 — Studying Only Direct Competitors:** You may overlook substitutes and changing customer behaviour.',
        '**Mistake 2 — Assuming the Biggest Competitor Is Always the Biggest Threat:** A smaller specialised business may serve your target segment more effectively.',
        '**Mistake 3 — Copying Competitors Without Understanding Their Strategy:** A pricing model or feature that works for a large company may be financially unsuitable for a small startup.',
        '**Mistake 4 — Treating Online Reviews as Complete Evidence:** Reviews reveal patterns, but do not represent every customer.',
        '**Mistake 5 — Analysing Competitors Only Once:** Competitive conditions change as technology, regulations, customer preferences, and new entrants evolve.',
        '**Mistake 6 — Confusing a Market Gap With a Business Opportunity:** A gap matters only when a meaningful customer problem exists and a viable solution can be delivered.',
      ],
    },

    // 10. Competitive Landscape Analysis Framework
    {
      id: 'm10-l1-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Your Competitive Landscape Analysis Framework',
    },
    {
      id: 'm10-l1-s10-flow',
      type: 'flow',
      title: 'DEFINE → IDENTIFY → ANALYSE → GROUP → INVESTIGATE → COMPARE → DISCOVER → VALIDATE',
      steps: [
        { label: '1. Define the Market', detail: 'Clearly identify the industry, customer segment, geographical area, and problem.' },
        { label: '2. Identify Competitors', detail: 'List direct competitors, indirect competitors, and substitutes.' },
        { label: '3. Analyse Five Forces', detail: 'Study rivalry, new entrants, supplier power, buyer power, and substitutes.' },
        { label: '4. Identify Strategic Groups', detail: 'Understand how businesses position themselves and which customers they serve.' },
        { label: '5. Collect Intelligence', detail: 'Study products, pricing, customer experience, branding, and public data.' },
        { label: '6. Compare Competitors', detail: 'Prepare a comparison matrix to identify strengths, limitations, and differences.' },
        { label: '7. Identify Potential Gaps', detail: 'Find possible unmet needs or underserved customer segments.' },
        { label: '8. Validate Findings', detail: 'Speak with customers and verify whether gaps matter in real purchasing decisions.' },
      ],
    },

    // Founder's Fieldwork
    {
      id: 'm10-l1-fw-h',
      type: 'heading',
      level: 2,
      text: "Founder's Fieldwork — Your First Competitive Analysis",
    },
    {
      id: 'm10-l1-fw-p1',
      type: 'paragraph',
      text: 'Choose one real business idea (pharmacy delivery, online education, software agency, food delivery, clothing brand, or your own idea) and complete this assignment:',
    },
    {
      id: 'm10-l1-fw-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Part 1 — Identify the Competition:** Identify 3 direct competitors, 2 indirect competitors, and 2 substitute solutions.',
        "**Part 2 — Study the Industry:** Apply Porter's Five Forces and write a short explanation of how each force affects your idea.",
        '**Part 3 — Competitor Comparison:** Compare at least 3 competitors on main product/service, target customers, pricing, customer experience, key strengths, and limitations using public info only.',
        '**Part 4 — Find a Potential Gap:** Answer what existing competitors do well, what frustrations customers repeatedly mention, which needs appear underserved, and what a new business could test.',
        '**Part 5 — Your Strategic Observation:** Write a short paragraph answering: **If you entered this market tomorrow, what would you need to understand before investing your money?**',
      ],
    },

    // Final Word From Satyajit
    {
      id: 'm10-l1-final-h',
      type: 'heading',
      level: 2,
      text: 'Final Word From Satyajit',
    },
    {
      id: 'm10-l1-final-note',
      type: 'note',
      variant: 'amber',
      label: 'Final Word From Satyajit',
      text: '**Competition is not always a reason to avoid a market**—it often shows customers already recognise the problem and spend money to solve it. Understand why customers choose a competitor, what alternatives exist, and industry economics. **Your goal is not to know everything about your competitors. Your goal is to understand the market well enough to make better decisions than you would have made without that knowledge.** In Lesson 02, we’ll explore competitive advantage, differentiation, and market positioning. See you there, Founder!',
    },
  ],
  summary: [
    'A competitive landscape covers every alternative competing for your customer’s time, attention, and budget—not just businesses selling identical products.',
    'Always map Direct competitors, Indirect competitors, and Substitute solutions (including the customer’s habit of doing nothing).',
    'Porter’s Five Forces (Rivalry, New Entrants, Supplier Power, Buyer Power, Substitutes) reveal industry profitability and structural pressure.',
    'A large market size alone does not guarantee attractiveness—competitive intensity and entry barriers determine how much demand you can capture.',
    'Strategic groups help identify underserved segments where large incumbents are not competing effectively.',
    'Ethical competitor intelligence uses public sources (pricing, reviews, reports, demos) to spot patterns, never confidential or deceptive tactics.',
    'A gap in a Competitive Comparison Matrix is only a hypothesis until validated with real customers.',
  ],
  references: [],
};

export const MODULE_10_LESSON_02: Partial<Lesson> = {
  title: 'Competitive Advantage & Market Positioning',
  description:
    'Master Porter’s Generic Strategies (Cost Leadership, Differentiation, Focus), Market Positioning, Value Chain, VRIO, Economic Moats, Blue Ocean ERRC thinking, and Strategic Trade-Offs.',
  readingTime: 24,
  contentBlocks: [
    {
      id: 'm10-l2-obj',
      type: 'objectives',
      items: [
        'Explain competitive advantage and distinguish it from temporary business success.',
        "Apply Porter's generic competitive strategies.",
        'Understand differentiation, cost leadership, and focus strategies.',
        'Develop a clear market positioning strategy.',
        "Analyse business activities using Porter's Value Chain.",
        'Evaluate internal strengths using the VRIO framework.',
        'Understand competitive moats and the limitations of imitation.',
        'Develop a practical Competitive Advantage & Positioning Strategy.',
      ],
    },

    // Introduction
    {
      id: 'm10-l2-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm10-l2-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Imagine two companies selling almost the same product to almost the same customers. One struggles to attract customers, constantly reduces prices, and spends heavily on advertising. The other has customers who actively prefer its product, recommend it to others, and sometimes willingly pay a higher price. **So why does one have a stronger position than the other?**",
    },
    {
      id: 'm10-l2-intro-p2',
      type: 'paragraph',
      text: "The answer often lies in competitive advantage. A successful business doesn't necessarily need to be the biggest, cheapest, or oldest company in its industry. It needs a meaningful reason for customers to choose it—and the capabilities to deliver that value consistently.",
    },

    // 01. What Is Competitive Advantage?
    {
      id: 'm10-l2-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is Competitive Advantage?',
    },
    {
      id: 'm10-l2-s1-p1',
      type: 'paragraph',
      text: "**Definition:** Competitive advantage is a business's ability to create greater customer value or operate at a more favourable cost than its competitors, allowing it to achieve stronger performance. It can come from better product quality, lower operating costs, strong brand recognition, superior customer experience, unique technology, faster delivery, strong distribution networks, specialised knowledge, customer relationships, or an efficient business model.",
    },
    {
      id: 'm10-l2-s1-p2',
      type: 'paragraph',
      text: 'Having a strength does not automatically mean you have a competitive advantage—if every competitor can build a similar website in a few days, it is not a lasting advantage. Think through three elements: **1. Customer Value** (how valuable is your offering?), **2. Delivery Cost** (how much does it cost to create and deliver?), and **3. Competitive Difference** (what makes your combination of value and cost different from competitors?).',
    },
    {
      id: 'm10-l2-s1-note',
      type: 'note',
      label: 'Core Principle',
      text: '**A strength becomes strategically important** when it helps you deliver customer value better than competitors and is difficult to replace or reproduce.',
    },

    // 02. Porter's Generic Competitive Strategies
    {
      id: 'm10-l2-s2-h',
      type: 'heading',
      level: 2,
      text: "02. Porter's Generic Competitive Strategies",
    },
    {
      id: 'm10-l2-s2-p1',
      type: 'paragraph',
      text: 'Michael E. Porter introduced three broad approaches businesses can use to compete: **Cost Leadership**, **Differentiation**, and **Focus**.',
    },
    {
      id: 'm10-l2-s2-h3-a',
      type: 'heading',
      level: 3,
      text: 'A. Cost Leadership Strategy',
    },
    {
      id: 'm10-l2-s2-pa',
      type: 'paragraph',
      text: "Cost leadership aims to achieve a lower operating cost than competitors while maintaining acceptable customer value and quality—through efficient operations, bulk purchasing, automation, economies of scale, strong supply-chain management, standardised processes, reduced wastage, and effective inventory management. **Walmart** built its position around operational efficiency, purchasing scale, supply-chain management, and everyday low prices. **Founder Lesson:** Understand your cost structure first—you cannot sustainably offer lower prices if every sale creates a financial loss.",
    },
    {
      id: 'm10-l2-s2-h3-b',
      type: 'heading',
      level: 3,
      text: 'B. Differentiation Strategy',
    },
    {
      id: 'm10-l2-s2-pb',
      type: 'paragraph',
      text: 'Differentiation offers distinctive value that customers recognise and consider meaningful—via product design, quality, reliability, technology, convenience, brand identity, customer service, customisation, or user experience. **Apple** differentiates through hardware-software integration, product design, ecosystem experiences, retail presence, and brand positioning. **Founder Lesson:** Being different is not enough; customers must care about the difference.',
    },
    {
      id: 'm10-l2-s2-h3-c',
      type: 'heading',
      level: 3,
      text: 'C. Focus Strategy (Cost Focus & Differentiation Focus)',
    },
    {
      id: 'm10-l2-s2-pc',
      type: 'paragraph',
      text: 'A focus strategy targets a specific customer segment, geographical area, industry, or specialised need instead of trying to serve everyone—either **Cost Focus** (narrow segment with lower cost) or **Differentiation Focus** (narrow segment with specialised value). **Rolls-Royce Motor Cars** focuses on bespoke ultra-luxury; similarly, a software company can specialise in inventory management for independent pharmacies rather than building generic software for every industry.',
    },
    {
      id: 'm10-l2-s2-table',
      type: 'table',
      headers: ['Strategy', 'Main Objective', 'Primary Advantage'],
      rows: [
        ['Cost Leadership', 'Operate at lower cost', 'Cost efficiency'],
        ['Differentiation', 'Deliver distinctive value', 'Customer preference'],
        ['Cost Focus', 'Serve a narrow segment efficiently', 'Specialised cost advantage'],
        ['Differentiation Focus', 'Serve a narrow segment distinctively', 'Specialised customer value'],
      ],
    },

    // 03. Market Positioning
    {
      id: 'm10-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Market Positioning — How Customers See Your Business',
    },
    {
      id: 'm10-l2-s3-p1',
      type: 'paragraph',
      text: '**Definition:** Market positioning is establishing a clear and distinctive place for a product or brand in the minds of target customers relative to competing alternatives. Broad associations: **Volvo** (safety), **Rolex** (luxury and prestige), **IKEA** (affordable functional furniture and self-assembly), and **FedEx** (reliable express delivery). Answer three questions:',
    },
    {
      id: 'm10-l2-s3-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Who are you serving?** You cannot create a meaningful position without understanding your target customer.',
        '**2. What value are you offering?** Identify the main customer benefit you want to be known for.',
        '**3. Why should customers believe you?** Back it with evidence—product performance, service quality, technology, expertise, or experience.',
      ],
    },
    {
      id: 'm10-l2-s3-p2',
      type: 'paragraph',
      text: 'Positioning is not just advertising: claiming "We provide the fastest customer support" while customers wait three days for a reply is an unsupported claim, not positioning. Your actual customer experience must match your promise.',
    },

    // 04. The Positioning Statement Framework
    {
      id: 'm10-l2-s4-h',
      type: 'heading',
      level: 2,
      text: '04. The Positioning Statement Framework',
    },
    {
      id: 'm10-l2-s4-note1',
      type: 'note',
      variant: 'amber',
      label: 'Positioning Statement Template',
      text: '**For [Target Customer], [Brand/Product] is a [Category] that provides [Main Benefit] because [Reason to Believe].**',
    },
    {
      id: 'm10-l2-s4-ex1',
      type: 'example',
      company: 'PharmaTrack (Illustrative)',
      title: 'Example 1 — Specialised Pharmacy Software',
      text: 'For independent pharmacy owners, PharmaTrack is an inventory management platform that helps improve stock visibility and reduce manual tracking because it provides pharmacy-focused inventory records, expiry monitoring, and reporting.',
    },
    {
      id: 'm10-l2-s4-ex2',
      type: 'example',
      company: 'EPEEX',
      title: 'Example 2 — Premium Business Education',
      text: 'For aspiring entrepreneurs, EPEEX is an entrepreneurship learning platform that helps learners understand business building through structured lessons and practical founder-oriented activities.',
    },
    {
      id: 'm10-l2-s4-p1',
      type: 'paragraph',
      text: 'Your positioning must be **Clear, Relevant, Distinctive, Credible, and Consistent**—avoid trying to communicate ten different promises at once.',
    },

    // 05. Porter's Value Chain
    {
      id: 'm10-l2-s5-h',
      type: 'heading',
      level: 2,
      text: "05. Porter's Value Chain — Where Does Your Advantage Come From?",
    },
    {
      id: 'm10-l2-s5-p1',
      type: 'paragraph',
      text: 'In *Competitive Advantage: Creating and Sustaining Superior Performance*, Michael Porter explained that a business is a connected system of **Primary** and **Support** activities:',
    },
    {
      id: 'm10-l2-s5-compare',
      type: 'compare',
      leftTitle: 'A. Primary Activities',
      leftItems: [
        '1. Inbound Logistics — Receiving, storing, and managing materials (e.g., pharma raw materials).',
        '2. Operations — Transforming inputs into finished products/services.',
        '3. Outbound Logistics — Storing and delivering finished products to distributors/customers.',
        '4. Marketing & Sales — Creating awareness, communicating value, and generating purchases.',
        '5. Service — After-sales support and resolving customer enquiries.',
      ],
      rightTitle: 'B. Support Activities',
      rightItems: [
        '1. Firm Infrastructure — Management, finance, planning, legal, and admin systems.',
        '2. Human Resource Management — Recruitment, training, and performance management.',
        '3. Technology Development — Research, software, automation, and process improvement.',
        '4. Procurement — Purchasing resources, materials, equipment, and services.',
      ],
    },
    {
      id: 'm10-l2-s5-note',
      type: 'note',
      label: 'Founder Insight',
      text: 'Competitive advantage comes from the **complete system of activities**, not only the product. Don’t ask only "How can I make my product better?"—ask **"How can I make the entire experience of discovering, purchasing, receiving, and using my product better?"**',
    },

    // 06. VRIO Framework
    {
      id: 'm10-l2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. VRIO Framework — Are Your Strengths Truly Strategic?',
    },
    {
      id: 'm10-l2-s6-p1',
      type: 'paragraph',
      text: 'The **VRIO** framework evaluates whether a resource or capability can become a lasting competitive advantage: **Value** (exploits opportunity/reduces threat), **Rarity** (controlled by few competitors), **Imitability** (hard or costly to copy), and **Organisation** (business is organised with trained staff and processes to use it).',
    },
    {
      id: 'm10-l2-s6-table',
      type: 'table',
      headers: ['VRIO Question', 'Illustrative Pharmacy Software Assessment'],
      rows: [
        ['Valuable?', 'Reduces inventory errors and manual work'],
        ['Rare?', 'Specialised pharmacy workflow expertise is uncommon among generic providers'],
        ['Difficult to imitate?', 'Integrated knowledge, reliable data, and customer relationships take time to develop'],
        ['Organised?', 'Company has trained employees, support systems, and development processes'],
      ],
    },
    {
      id: 'm10-l2-s6-p2',
      type: 'paragraph',
      text: 'If a resource satisfies all four tests, it may support a sustained competitive advantage—though VRIO is a strategic assessment, not a guarantee as customer needs and markets change.',
    },

    // 07. Competitive Moats
    {
      id: 'm10-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Competitive Moats — Protecting Your Advantage',
    },
    {
      id: 'm10-l2-s7-p1',
      type: 'paragraph',
      text: 'Popularised by **Warren Buffett**, an **economic moat** is a protective advantage that makes it difficult for competitors to take away customers or profits:',
    },
    {
      id: 'm10-l2-s7-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Brand Strength:** Customers trust and recognise the brand (e.g., Coca-Cola).',
        '**Network Effects:** A product becomes more valuable as more people use it (e.g., LinkedIn).',
        '**Switching Costs:** Time, money, or operational disruption when changing providers (e.g., integrated enterprise software).',
        '**Economies of Scale:** Large scale lowers average cost in purchasing and logistics.',
        '**Proprietary Technology & Expertise:** Unique tech, patents, or accumulated capabilities (e.g., advanced semiconductor manufacturing).',
        '**Distribution Advantages:** Established retail networks, partnerships, or logistics agreements.',
      ],
    },
    {
      id: 'm10-l2-s7-p2',
      type: 'paragraph',
      text: '**Important: A Moat Is Not Permanent.** Technology changes, customer preferences shift, regulations evolve, and new business models emerge—your job is to strengthen and renew your advantage.',
    },

    // 08. Blue Ocean Thinking
    {
      id: 'm10-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Blue Ocean Thinking — Compete Differently',
    },
    {
      id: 'm10-l2-s8-p1',
      type: 'paragraph',
      text: 'Developed by **W. Chan Kim and Renée Mauborgne**, Blue Ocean Strategy distinguishes **Red Oceans** (existing markets with established boundaries) from **Blue Oceans** (new or reconstructed market spaces). **Cirque du Soleil**, for example, combined theatre, artistic performance, music, and circus entertainment to appeal to a different audience.',
    },
    {
      id: 'm10-l2-s8-table',
      type: 'table',
      headers: ['ERRC Action', 'Core Question'],
      rows: [
        ['Eliminate', 'Which industry factors can be removed because customers no longer need them?'],
        ['Reduce', 'Which factors can be offered at a much lower level than the industry standard?'],
        ['Raise', 'Which factors should be improved significantly above the existing standard?'],
        ['Create', 'Which new factors can be introduced that the industry has not meaningfully offered?'],
      ],
    },

    // 09. Strategic Trade-Offs
    {
      id: 'm10-l2-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Strategic Trade-Offs — Why You Cannot Be Everything to Everyone',
    },
    {
      id: 'm10-l2-s9-p1',
      type: 'paragraph',
      text: '**Strategy requires choices.** A business cannot promise the lowest prices, highest quality, unlimited customisation, fastest delivery, and premium support simultaneously without operational conflict. A software company can choose **Approach A — Affordable Standardised Services** OR **Approach B — Premium Custom Solutions**; mixing unlimited customisation with standardised low prices creates operational strain.',
    },
    {
      id: 'm10-l2-s9-p2',
      type: 'paragraph',
      text: 'Also distinguish **Operational Effectiveness** (performing similar activities better, e.g., faster website delivery with better tools) from **Strategic Positioning** (choosing a distinctive way to compete, e.g., specialising exclusively in high-conversion websites for healthcare businesses).',
    },

    // 10. How to Build Your Competitive Advantage
    {
      id: 'm10-l2-s10-h',
      type: 'heading',
      level: 2,
      text: '10. How to Build Your Competitive Advantage',
    },
    {
      id: 'm10-l2-s10-flow',
      type: 'flow',
      title: 'CUSTOMER → VALUE → STRATEGY → STRENGTHS → ACTIVITIES → POSITIONING → DEFENSIBILITY → IMPROVEMENT',
      steps: [
        { label: '1. Customer', detail: 'Identify the specific segment, expectations, and buying behaviour.' },
        { label: '2. Value', detail: 'Define meaningful, evidence-backed value (avoid vague claims).' },
        { label: '3. Strategy', detail: 'Choose Cost Leadership, Differentiation, Cost Focus, or Differentiation Focus.' },
        { label: '4. Strengths', detail: 'List internal resources and capabilities supporting your strategy.' },
        { label: '5. Activities', detail: 'Analyse your Value Chain to raise value or lower operating cost.' },
        { label: '6. Positioning', detail: 'Test whether customers understand, value, and choose your position.' },
        { label: '7. Defensibility', detail: 'Build relationships, systems, knowledge, or tech hard to reproduce.' },
        { label: '8. Review', detail: 'Track customer behaviour, competitors, costs, and performance.' },
      ],
    },

    // 11. Common Mistakes
    {
      id: 'm10-l2-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Common Mistakes Founders Must Avoid',
    },
    {
      id: 'm10-l2-s11-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Mistake 1 — Competing Only on Price:** Lowering prices without a cost advantage damages profitability.',
        '**Mistake 2 — Differentiating Without Customer Demand:** A feature is not a competitive advantage if customers don’t care about it.',
        '**Mistake 3 — Trying to Serve Everyone:** An unclear target audience creates an unclear market position.',
        '**Mistake 4 — Copying Successful Companies:** Their strategy may depend on scale, brand recognition, and capabilities you do not yet possess.',
        '**Mistake 5 — Confusing Popularity With Defensibility:** Popularity alone does not protect a product from competitors.',
        '**Mistake 6 — Ignoring Internal Capabilities:** Strategy is realistic only when your people, resources, processes, and finances support it.',
        '**Mistake 7 — Treating Competitive Advantage as Permanent:** A business must continue learning, adapting, and improving.',
      ],
    },

    // Founder's Fieldwork
    {
      id: 'm10-l2-fw-h',
      type: 'heading',
      level: 2,
      text: "Founder's Fieldwork — Build Your Competitive Strategy",
    },
    {
      id: 'm10-l2-fw-p1',
      type: 'paragraph',
      text: 'Choose the same business idea you analysed in Lesson 01 and design a strategy for your own business:',
    },
    {
      id: 'm10-l2-fw-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Part 1 — Choose Your Competitive Strategy:** Select Cost Leadership, Differentiation, Cost Focus, or Differentiation Focus and explain why it fits.',
        '**Part 2 — Create Your Positioning Statement:** "For [Target Customer], [Business Name] is a [Category] that provides [Main Benefit] because [Reason to Believe]."',
        '**Part 3 — Identify Your Strategic Strengths:** List 5 resources or capabilities your business could develop.',
        '**Part 4 — Apply the VRIO Framework:** Evaluate your strongest resource honestly against Value, Rarity, Imitability, and Organisation.',
        '**Part 5 — Analyse Your Value Chain:** Identify at least 3 activities where you can improve customer value, reduce operating costs, or deliver a better experience.',
        '**Part 6 — Design Your Competitive Moat:** Answer what makes customers keep choosing you, what makes copying hard, and which capability to develop now.',
        '**Part 7 — The Founder Decision:** Write: **"We will compete by __________ for __________ customers because __________. We will build this advantage through __________."**',
      ],
    },

    // Final Word From Satyajit
    {
      id: 'm10-l2-final-h',
      type: 'heading',
      level: 2,
      text: 'Final Word From Satyajit',
    },
    {
      id: 'm10-l2-final-note',
      type: 'note',
      variant: 'amber',
      label: 'Final Word From Satyajit',
      text: "**You don't need to build another Apple, Amazon, or Tesla.** Understand what customers value, identify what your business can genuinely do well, and build around those strengths—never underestimate the power of focus. **Don't just ask how to beat your competitors. Ask how to build a business that customers have a genuine reason to choose.** Next up: Module 10 Smart Revision!",
    },
  ],
  summary: [
    'Competitive advantage comes from creating greater customer value or operating at a more favourable cost in ways competitors struggle to replicate.',
    'Porter’s Generic Strategies—Cost Leadership, Differentiation, Cost Focus, and Differentiation Focus—must align with operations, pricing, and resources.',
    'Strong market positioning defines who you serve, what primary benefit you offer, and why customers should believe you—backed by real experience.',
    'Porter’s Value Chain shows advantage can arise across Primary activities (logistics, operations, marketing, service) and Support activities (HR, tech, procurement).',
    'The VRIO framework tests whether a resource is Valuable, Rare, Inimitable, and Organised to support sustained advantage.',
    'Economic moats (brand, network effects, switching costs, scale, proprietary tech, distribution) protect profitability but must be continuously renewed.',
    'Blue Ocean ERRC thinking (Eliminate, Reduce, Raise, Create) and strategic trade-offs help you compete differently instead of trying to be everything to everyone.',
  ],
  references: [],
};

export const MODULE_10_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision: Competitive Strategy',
  description:
    'Synthesise Module 10: competitive landscape, Porter’s Five Forces, generic strategies, positioning, Value Chain, VRIO, economic moats, Blue Ocean ERRC, and strategic trade-offs.',
  readingTime: 10,
  contentBlocks: [
    // Welcome
    {
      id: 'm10-sr-intro-h',
      type: 'heading',
      level: 2,
      text: 'Welcome to Module 10 Smart Revision',
    },
    {
      id: 'm10-sr-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome to your Module 10 Smart Revision.** In this module, we explored an important question: **How can a business compete successfully and give customers a genuine reason to choose it?** Understanding competition is not about copying other companies—it is about understanding the market, recognising your strengths, and developing a clear strategy. Let's revise what you've learned.",
    },

    // 01. Understanding the Competitive Landscape
    {
      id: 'm10-sr-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Understanding the Competitive Landscape',
    },
    {
      id: 'm10-sr-s1-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Direct Competitors:** Businesses offering similar products or services to the same customers.',
        '**Indirect Competitors:** Businesses offering different solutions that satisfy similar customer needs.',
        '**Substitute Competitors:** Alternative ways customers can achieve the same outcome.',
      ],
    },
    {
      id: 'm10-sr-s1-note',
      type: 'note',
      label: 'Key Learning',
      text: '**Your biggest competitor may not sell the same product.** It may offer a different solution to the same customer problem.',
    },

    // 02. Porter's Five Forces
    {
      id: 'm10-sr-s2-h',
      type: 'heading',
      level: 2,
      text: "02. Porter's Five Forces",
    },
    {
      id: 'm10-sr-s2-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Competitive Rivalry:** How intensely existing businesses compete.',
        '**Threat of New Entrants:** How easily new competitors can enter.',
        '**Supplier Power:** How much influence suppliers have.',
        '**Buyer Power:** How much influence customers have.',
        '**Threat of Substitutes:** How easily customers can choose alternative solutions.',
      ],
    },
    {
      id: 'm10-sr-s2-p1',
      type: 'paragraph',
      text: '**Key Learning:** Before entering an industry, understand the forces that can influence its profitability.',
    },

    // 03. Competitor Intelligence
    {
      id: 'm10-sr-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Competitor Intelligence',
    },
    {
      id: 'm10-sr-s3-list',
      type: 'list',
      style: 'bullet',
      items: [
        'Products and services.',
        'Pricing strategies.',
        'Customer experience.',
        'Marketing and branding.',
        'Distribution and operations.',
        'Customer reviews and market reputation.',
      ],
    },
    {
      id: 'm10-sr-s3-p1',
      type: 'paragraph',
      text: '**Key Learning:** Study competitors to understand the market, not simply to copy their decisions.',
    },

    // 04. Competitive Advantage
    {
      id: 'm10-sr-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Competitive Advantage',
    },
    {
      id: 'm10-sr-s4-p1',
      type: 'paragraph',
      text: 'Competitive advantage is the ability to create greater customer value or operate at a more favourable cost than competitors—from technology, brand strength, operational efficiency, customer relationships, product quality, distribution, or specialised knowledge. **Key Learning:** A business needs more than a good product; it needs a meaningful reason to be preferred.',
    },

    // 05. Porter's Generic Competitive Strategies
    {
      id: 'm10-sr-s5-h',
      type: 'heading',
      level: 2,
      text: "05. Porter's Generic Competitive Strategies",
    },
    {
      id: 'm10-sr-s5-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Cost Leadership:** Developing a lower-cost operating structure.',
        '**Differentiation:** Offering distinctive value customers recognise.',
        '**Cost Focus:** Serving a specific segment efficiently.',
        '**Differentiation Focus:** Serving a specific segment with specialised value.',
      ],
    },
    {
      id: 'm10-sr-s5-p1',
      type: 'paragraph',
      text: '**Key Learning:** Choose a competitive direction that matches your customers, resources, and capabilities.',
    },

    // 06. Market Positioning
    {
      id: 'm10-sr-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Market Positioning',
    },
    {
      id: 'm10-sr-s6-p1',
      type: 'paragraph',
      text: 'Market positioning is about establishing a clear and distinctive place in customers’ minds—answering who you serve, what value you offer, and why customers should believe your promise. **Positioning Statement:** *"For [Target Customer], [Business Name] is a [Category] that provides [Main Benefit] because [Reason to Believe]."* **Key Learning:** Your market position must be supported by the actual customer experience, not just advertising.',
    },

    // 07. Porter's Value Chain
    {
      id: 'm10-sr-s7-h',
      type: 'heading',
      level: 2,
      text: "07. Porter's Value Chain",
    },
    {
      id: 'm10-sr-s7-compare',
      type: 'compare',
      leftTitle: 'Primary Activities',
      leftItems: [
        'Inbound Logistics',
        'Operations',
        'Outbound Logistics',
        'Marketing and Sales',
        'Service',
      ],
      rightTitle: 'Support Activities',
      rightItems: [
        'Firm Infrastructure',
        'Human Resource Management',
        'Technology Development',
        'Procurement',
      ],
    },
    {
      id: 'm10-sr-s7-p1',
      type: 'paragraph',
      text: '**Key Learning:** Competitive advantage can come from improving the entire business system, not just the final product.',
    },

    // 08. VRIO Framework
    {
      id: 'm10-sr-s8-h',
      type: 'heading',
      level: 2,
      text: '08. VRIO Framework',
    },
    {
      id: 'm10-sr-s8-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**V — Value:** Does it create value or address a business challenge?',
        '**R — Rarity:** Is it controlled by relatively few competitors?',
        '**I — Imitability:** Is it difficult or expensive to copy?',
        '**O — Organisation:** Can the business use it effectively?',
      ],
    },
    {
      id: 'm10-sr-s8-p1',
      type: 'paragraph',
      text: '**Key Learning:** A resource becomes strategically powerful when the business can create value from it and competitors cannot easily reproduce it.',
    },

    // 09. Competitive Moats
    {
      id: 'm10-sr-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Competitive Moats',
    },
    {
      id: 'm10-sr-s9-list',
      type: 'list',
      style: 'bullet',
      items: [
        'Brand strength.',
        'Network effects.',
        'Switching costs.',
        'Economies of scale.',
        'Proprietary technology.',
        'Distribution advantages.',
      ],
    },
    {
      id: 'm10-sr-s9-p1',
      type: 'paragraph',
      text: '**Key Learning:** Build capabilities that strengthen your business over time. Remember that no competitive moat is guaranteed to last forever.',
    },

    // 10. Blue Ocean Strategy
    {
      id: 'm10-sr-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Blue Ocean Strategy',
    },
    {
      id: 'm10-sr-s10-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Eliminate:** What can be removed?',
        '**Reduce:** What can be offered less?',
        '**Raise:** What should be improved?',
        '**Create:** What new value can be introduced?',
      ],
    },
    {
      id: 'm10-sr-s10-p1',
      type: 'paragraph',
      text: '**Key Learning:** Instead of competing in exactly the same way as everyone else, explore whether you can create a different customer experience.',
    },

    // 11. Strategic Trade-Offs
    {
      id: 'm10-sr-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Strategic Trade-Offs',
    },
    {
      id: 'm10-sr-s11-p1',
      type: 'paragraph',
      text: 'A business cannot always offer the lowest price, highest customisation, fastest delivery, and most premium service simultaneously. Strategy requires choices. Distinguish **Operational Effectiveness** (performing similar activities better) from **Strategic Positioning** (choosing a distinctive way to compete). **Key Learning:** Your business operations, pricing, people, and resources must support the strategy you choose.',
    },

    // Your Competitive Strategy Framework
    {
      id: 'm10-sr-fw-h',
      type: 'heading',
      level: 2,
      text: 'Your Competitive Strategy Framework',
    },
    {
      id: 'm10-sr-fw-flow',
      type: 'flow',
      title: 'DEFINE → IDENTIFY → ANALYSE → COMPARE → DIFFERENTIATE → POSITION → BUILD → IMPROVE',
      steps: [
        { label: '1. Define', detail: 'Define the market.' },
        { label: '2. Identify', detail: 'Identify competitors and alternatives.' },
        { label: '3. Analyse', detail: 'Analyse industry forces.' },
        { label: '4. Compare', detail: 'Compare competing businesses.' },
        { label: '5. Differentiate', detail: 'Identify your potential advantage.' },
        { label: '6. Position', detail: 'Establish market positioning.' },
        { label: '7. Build', detail: 'Build capabilities that support your advantage.' },
        { label: '8. Improve', detail: 'Continuously improve your strategy.' },
      ],
    },

    // Founder Reflection
    {
      id: 'm10-sr-ref-h',
      type: 'heading',
      level: 2,
      text: 'Founder Reflection',
    },
    {
      id: 'm10-sr-ref-list',
      type: 'list',
      style: 'numbered',
      items: [
        'Who are the direct, indirect, and substitute competitors of your chosen business idea?',
        "Which of Porter's Five Forces could create the greatest challenge?",
        'Which competitive strategy would you choose, and why?',
        'What is one resource or capability that could become your competitive advantage?',
        'How would you explain to a customer why they should choose your business?',
      ],
    },

    // Closing Milestone Message
    {
      id: 'm10-sr-msg-h',
      type: 'heading',
      level: 2,
      text: 'A Personal Message From Satyajit',
    },
    {
      id: 'm10-sr-msg-p1',
      type: 'paragraph',
      text: "Founder, look at how far you've come. You started by understanding the entrepreneurial mindset, then business fundamentals, opportunity discovery, innovation, market intelligence, customer discovery, business models, lean design, and product development. Now you've learned how businesses analyse competition and build a strategic position. Remember: a framework cannot replace customer conversations, a positioning statement cannot replace product quality, and a competitive advantage cannot survive without continuous improvement.",
    },
    {
      id: 'm10-sr-msg-note',
      type: 'note',
      label: 'Congratulations · Module 10 Complete',
      text: '**Think strategically. Build deliberately. Execute consistently.** Congratulations on completing Module 10, Founder. See you in the next module!',
    },
  ],
  references: [],
};
