import type { Lesson } from '@/types';

export const MODULE_10_LESSON_01: Partial<Lesson> = {
  title: 'Understanding the Competitive Landscape',
  description:
    'Map direct, indirect, and substitute competitors, analyse industry structure using Porter’s Five Forces, identify strategic groups, gather ethical competitor intelligence, and build a Competitive Comparison Matrix.',
  readingTime: 18,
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
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Imagine you have developed a useful business idea, identified a real problem, spoken to potential customers and designed a product that could solve it. Then you prepare to launch and discover that several businesses are already solving the same problem—some with more money, stronger brands, thousands of customers or lower prices.",
    },
    {
      id: 'm10-l1-intro-p2',
      type: 'paragraph',
      text: '**Does that mean you should give up? Absolutely not.** But it does mean you need to understand the competitive environment before making your next move. One of the biggest mistakes founders make is assuming that competition means only businesses selling the same product. Your actual competition may come from a completely different industry, a cheaper alternative, an existing customer habit, or a solution that doesn’t look like a business at all.',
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
      text: '**Definition:** A competitive landscape is the overall environment in which a business competes—including existing competitors, potential entrants, substitute solutions, customers, suppliers and other forces that influence its market position.',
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
      text: 'For example, if you start an online entrepreneurship platform, your competitors are not limited to other courses—they include established learning platforms, business schools, independent educators, YouTube channels, books and mentors. They all compete for the learner’s time, attention, money and willingness to learn.',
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
      text: 'Direct competitors offer similar products or services to the same target customers. For example, an Indian food delivery platform competes directly with **Zomato** and **Swiggy** for similar food-ordering occasions.',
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
      text: 'Indirect competitors offer different products or services that satisfy a similar customer need. Someone wanting to learn business management might choose an online course, a university degree, a business coaching service or a professional workshop.',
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
      text: 'Substitutes are alternative solutions customers can use instead of your offering to achieve a similar outcome. Instead of buying a paid learning app, a customer might watch free YouTube videos, read business books, learn from a mentor or use free online resources.',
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
      text: 'Developed by Harvard Business School professor **Michael E. Porter** in his 1979 Harvard Business Review article *How Competitive Forces Shape Strategy*, this framework identifies five forces that shape competition and industry profitability:',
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
      text: 'Measures the intensity of competition among existing businesses: how many competitors exist, whether they compete mainly on price, differentiation, industry growth/saturation and aggressiveness. Example: Zomato and Swiggy compete on delivery experience, restaurant partnerships, offers, convenience and brand positioning—putting pressure on pricing, marketing costs and profitability.',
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
      text: 'Measures how easily new businesses can enter—shaped by initial capital, licences/regulatory approvals, established brand recognition, distribution access and specialised technology. Example: Entering telecom as a network operator requires massive infrastructure and spectrum investment, whereas launching a digital service on top of existing telecom networks is much easier.',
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
      text: 'Suppliers hold stronger power when few suppliers exist, inputs are hard to replace, switching is expensive or you depend heavily on one supplier. Example: Smartphone makers rely on specialised processors and displays from a limited number of suppliers, creating exposure to higher costs or supply disruptions.',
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
      text: 'Buyers hold stronger power when they have many alternatives, switching is easy, products are similar, purchase volumes are large or customers are price-sensitive. Example: Online shoppers easily compare prices, reviews and delivery times across platforms, forcing sellers to continuously improve value.',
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
      text: 'Measures the likelihood that customers choose a different solution to satisfy the same need. Example: A business meeting can happen via Zoom, Microsoft Teams, Google Meet, an in-person meeting or a phone call—different categories that substitute for one another.',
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
      text: 'A large market does not automatically mean a good business opportunity. An industry may have millions of customers yet remain hard to enter or operate profitably:',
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
        'More defined customer segment.',
        'Specific functional requirements.',
        'Potentially fewer specialised alternatives.',
        'Opportunity to build expertise and customer relationships.',
      ],
    },
    {
      id: 'm10-l1-s4-p2',
      type: 'paragraph',
      text: 'Opportunity B is not automatically better—you still must investigate demand, costs, buying behaviour and competitive forces. **Market size tells you how much demand may exist. Competitive analysis helps you understand the conditions under which you might capture that demand.**',
    },

    // 05. Strategic Groups — Not Every Competitor Is the Same
    {
      id: 'm10-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Strategic Groups — Not Every Competitor Is the Same',
    },
    {
      id: 'm10-l1-s5-p1',
      type: 'paragraph',
      text: '**Strategic groups** are collections of businesses within an industry that follow similar competitive approaches. In the automobile industry, **Maruti Suzuki** focuses on mass-market affordability, **Mercedes-Benz** on luxury positioning, and **Tesla** on electric vehicles and software-led branding—they do not compete in the exact same way.',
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

    // 06. Competitor Intelligence — Learn From the Market
    {
      id: 'm10-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Competitor Intelligence — Learn From the Market',
    },
    {
      id: 'm10-l1-s6-p1',
      type: 'paragraph',
      text: 'Competitive intelligence means systematically collecting and analysing **publicly available** information about competitors and the industry—not stealing confidential data or misleading employees. Study five areas:',
    },
    {
      id: 'm10-l1-s6-list1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Product or Service:** What they offer, problems solved, main features and limitations.',
        '**Pricing:** Pricing structure (subscriptions vs one-time), additional charges and value delivered.',
        '**Customer Experience:** Purchase ease, support responsiveness, public reviews and recurring frustrations.',
        '**Marketing & Branding:** Target audience, core message, channels used and brand identity.',
        '**Business Operations:** Delivery methods, distribution channels, visible partnerships and operational strengths.',
      ],
    },
    {
      id: 'm10-l1-s6-p2',
      type: 'paragraph',
      text: 'Ethical sources include official websites, pricing pages, annual reports, investor presentations, App Store/Google Play reviews, industry reports, public podcasts and free product demos. Look for repeated patterns across independent sources rather than trusting a single review.',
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
      headers: ['Evaluation Area (Illustrative)', 'Competitor A', 'Competitor B', 'Competitor C'],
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
      text: 'This illustrative table helps spot patterns: one competitor leads in content volume, another in live interaction, another in mobile convenience. Ask whether a customer need remains underserved—such as practical exercises, structured progression and affordable access without fixed schedules. Remember: a gap in a comparison table is only a **hypothesis** until validated with customers.',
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
      text: 'Netflix’s competitive environment extends beyond other streaming subscriptions to traditional TV, YouTube, gaming, cinema and social media. Lesson: understand all alternatives competing for customer attention.',
    },
    {
      id: 'm10-l1-s8-ex2',
      type: 'example',
      company: 'Amazon',
      title: 'Example 2 — Different Competitors Across Categories',
      text: 'Amazon competes across retail, online marketplaces, specialised sellers, logistics providers and alternative buying channels. Lesson: a multi-category business faces different competitors in different parts of its operations.',
    },
    {
      id: 'm10-l1-s8-ex3',
      type: 'example',
      company: 'SpaceX',
      title: 'Example 3 — Technology, Capital & Entry Barriers',
      text: 'In the space launch industry, competition is shaped by engineering expertise, capital requirements, government contracts, infrastructure, reliability and regulation—not marketing or pricing alone.',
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
        '**Mistake 1 — Studying Only Direct Competitors:** Overlooks substitutes and changing customer habits.',
        '**Mistake 2 — Assuming the Biggest Competitor Is the Biggest Threat:** Smaller specialists may serve your segment better.',
        '**Mistake 3 — Copying Competitors Blindly:** A pricing model that works for a giant may fail for a startup.',
        '**Mistake 4 — Treating Online Reviews as Complete Evidence:** Look for patterns, not isolated comments.',
        '**Mistake 5 — Analysing Competitors Only Once:** Technology, regulations and entrants constantly evolve.',
        '**Mistake 6 — Confusing a Market Gap With a Business Opportunity:** A gap only matters if a real customer problem and viable solution exist.',
      ],
    },

    // 10. Your Competitive Landscape Analysis Framework
    {
      id: 'm10-l1-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Your Competitive Landscape Analysis Framework',
    },
    {
      id: 'm10-l1-s10-flow',
      type: 'flow',
      title: 'Eight-Step Competitive Landscape Framework',
      steps: [
        { label: '1. Define', detail: 'Identify the industry, customer segment, geography and problem.' },
        { label: '2. Identify', detail: 'List direct competitors, indirect competitors and substitutes.' },
        { label: '3. Analyse', detail: 'Evaluate Porter’s Five Forces (rivalry, entry, suppliers, buyers, substitutes).' },
        { label: '4. Group', detail: 'Map strategic groups and which customers each group serves.' },
        { label: '5. Investigate', detail: 'Gather ethical public intelligence on products, pricing, UX and operations.' },
        { label: '6. Compare', detail: 'Build a Competitive Comparison Matrix to spot strengths and limitations.' },
        { label: '7. Discover', detail: 'Identify potential unmet needs or underserved customer segments.' },
        { label: '8. Validate', detail: 'Verify with real customers whether identified gaps affect purchasing decisions.' },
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
      text: 'Choose one real business idea (e.g., pharmacy delivery, online education, software agency, food delivery, clothing brand or your own idea) and complete this assignment:',
    },
    {
      id: 'm10-l1-fw-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Part 1 — Identify the Competition:** List 3 direct competitors, 2 indirect competitors and 2 substitute solutions.',
        '**Part 2 — Study the Industry:** Apply Porter’s Five Forces and explain how each force affects your idea.',
        '**Part 3 — Competitor Comparison:** Compare at least 3 competitors across offering, target customers, pricing, customer experience, key strengths and limitations using public facts only.',
        '**Part 4 — Find a Potential Gap:** Answer what competitors do well, what frustrations customers repeat, which needs are underserved and what a new business could test.',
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
      text: '**Competition is not always a reason to avoid a market**—it often shows customers already recognise the problem and spend money to solve it. **Your goal is not to know everything about your competitors. Your goal is to understand the market well enough to make better decisions than you would have made without that knowledge.** In Lesson 02, we’ll explore competitive advantage, differentiation and market positioning. See you there, Founder!',
    },
  ],
  references: [],
};

export const MODULE_10_LESSON_02: Partial<Lesson> = {
  title: 'Competitive Advantage & Market Positioning',
  description:
    'Master Porter’s Generic Strategies (Cost Leadership, Differentiation, Focus), Market Positioning, Value Chain, VRIO, Economic Moats, Blue Ocean ERRC thinking, and Strategic Trade-Offs.',
  readingTime: 20,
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
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Imagine two companies selling almost the same product to almost the same customers. One struggles, constantly cuts prices and spends heavily on ads. The other has customers who actively prefer it, recommend it and willingly pay a higher price. **So why does one have a stronger position than the other?**",
    },
    {
      id: 'm10-l2-intro-p2',
      type: 'paragraph',
      text: 'The answer often lies in **competitive advantage**. A successful business does not necessarily need to be the biggest, cheapest or oldest company in its industry—it needs a meaningful reason for customers to choose it and the capabilities to deliver that value consistently.',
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
      text: '**Definition:** Competitive advantage is a business’s ability to create greater customer value or operate at a more favourable cost than its competitors, allowing it to achieve stronger performance. It can come from better quality, lower operating costs, brand recognition, superior UX, unique technology, faster delivery, distribution networks, specialised knowledge, customer relationships or an efficient business model.',
    },
    {
      id: 'm10-l2-s1-p2',
      type: 'paragraph',
      text: 'Having a strength does not automatically mean you have a competitive advantage. If every competitor can build a similar website in a few days, it is not a lasting advantage. Think through three elements: **Customer Value** (how valuable is your offering?), **Delivery Cost** (what does it cost to deliver?), and **Competitive Difference** (what makes your value-cost combination different?).',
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
      text: 'Michael E. Porter introduced three broad approaches businesses can use to compete: **Cost Leadership**, **Differentiation**, and **Focus** (Cost Focus or Differentiation Focus).',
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
      text: 'Achieving a lower operating cost than competitors while maintaining acceptable customer value and quality—through efficient operations, bulk purchasing, automation, economies of scale, strong supply-chain management, standardised processes and reduced wastage. **Walmart** built its position around operational efficiency, purchasing scale and everyday low prices. **Founder Lesson:** Understand your cost structure first—you cannot offer lower prices sustainably if every sale creates a loss.',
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
      text: 'Offering distinctive value that customers recognise and consider meaningful—via design, quality, reliability, technology, convenience, brand identity, service, customisation or UX. **Apple** differentiates through hardware-software integration, design, ecosystem experiences and retail presence. **Founder Lesson:** Being different is not enough; customers must care about the difference.',
    },
    {
      id: 'm10-l2-s2-h3-c',
      type: 'heading',
      level: 3,
      text: 'C. Focus Strategy',
    },
    {
      id: 'm10-l2-s2-pc',
      type: 'paragraph',
      text: 'Targeting a specific customer segment, geography, industry or specialised need instead of serving everyone—either **Cost Focus** (narrow segment with lower cost) or **Differentiation Focus** (narrow segment with specialised value). **Rolls-Royce Motor Cars** focuses on bespoke ultra-luxury; similarly, a software startup can specialise in inventory software for independent pharmacies rather than generic software for every industry.',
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

    // 03. Market Positioning — How Customers See Your Business
    {
      id: 'm10-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Market Positioning — How Customers See Your Business',
    },
    {
      id: 'm10-l2-s3-p1',
      type: 'paragraph',
      text: '**Definition:** Market positioning is establishing a clear and distinctive place for a product or brand in the minds of target customers relative to competing alternatives. Broad examples: **Volvo** (safety), **Rolex** (luxury and prestige), **IKEA** (affordable functional furniture), and **FedEx** (reliable express delivery).',
    },
    {
      id: 'm10-l2-s3-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Who are you serving?** Define your target customer clearly.',
        '**What value are you offering?** Identify the main benefit you want to be known for.',
        '**Why should customers believe you?** Back it with evidence—performance, service, technology or experience.',
      ],
    },
    {
      id: 'm10-l2-s3-p2',
      type: 'paragraph',
      text: 'Positioning is not just advertising: claiming "fastest support" while customers wait three days is an unsupported claim, not positioning. Your actual experience must match your promise.',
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
      label: 'Positioning Template',
      text: '**For [Target Customer], [Brand/Product] is a [Category] that provides [Main Benefit] because [Reason to Believe].**',
    },
    {
      id: 'm10-l2-s4-ex1',
      type: 'example',
      company: 'PharmaTrack (Illustrative)',
      title: 'Example 1 — Specialised Pharmacy Software',
      text: 'For independent pharmacy owners, PharmaTrack is an inventory management platform that helps improve stock visibility and reduce manual tracking because it provides pharmacy-focused inventory records, expiry monitoring and reporting.',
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
      text: 'Your positioning must be **Clear, Relevant, Distinctive, Credible and Consistent**—avoid promising ten things at once.',
    },

    // 05. Porter's Value Chain — Where Does Your Advantage Come From?
    {
      id: 'm10-l2-s5-h',
      type: 'heading',
      level: 2,
      text: "05. Porter's Value Chain — Where Does Your Advantage Come From?",
    },
    {
      id: 'm10-l2-s5-p1',
      type: 'paragraph',
      text: 'In *Competitive Advantage: Creating and Sustaining Superior Performance*, Michael Porter explained that a business is a connected system of activities grouped into **Primary** and **Support** activities:',
    },
    {
      id: 'm10-l2-s5-compare',
      type: 'compare',
      leftTitle: 'A. Primary Activities',
      leftItems: [
        '1. Inbound Logistics — Receiving, storing and managing raw materials/inputs.',
        '2. Operations — Transforming inputs into finished products or services.',
        '3. Outbound Logistics — Storing and delivering finished products to customers.',
        '4. Marketing & Sales — Creating awareness, communicating value and generating sales.',
        '5. Service — After-sales support and resolving customer enquiries.',
      ],
      rightTitle: 'B. Support Activities',
      rightItems: [
        '1. Firm Infrastructure — Management, finance, planning, legal and admin systems.',
        '2. Human Resource Management — Recruitment, training and performance management.',
        '3. Technology Development — R&D, software, automation and process improvement.',
        '4. Procurement — Purchasing materials, equipment and services.',
      ],
    },
    {
      id: 'm10-l2-s5-note',
      type: 'note',
      label: 'Founder Insight',
      text: 'Competitive advantage comes from the **complete system of activities**, not only the product. Don’t just ask "How can I make my product better?"—ask **"How can I make the entire experience of discovering, purchasing, receiving and using my product better?"**',
    },

    // 06. VRIO Framework — Are Your Strengths Truly Strategic?
    {
      id: 'm10-l2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. VRIO Framework — Are Your Strengths Truly Strategic?',
    },
    {
      id: 'm10-l2-s6-p1',
      type: 'paragraph',
      text: 'The **VRIO** framework tests whether a resource or capability can support a sustained competitive advantage across four questions: **Value**, **Rarity**, **Imitability**, and **Organisation**.',
    },
    {
      id: 'm10-l2-s6-table',
      type: 'table',
      headers: ['VRIO Question', 'Illustrative Pharmacy Software Assessment'],
      rows: [
        ['Valuable?', 'Reduces inventory errors and manual work'],
        ['Rare?', 'Specialised pharmacy workflow expertise is uncommon among generic providers'],
        ['Difficult to imitate?', 'Integrated knowledge, reliable data and customer relationships take time to build'],
        ['Organised?', 'Company has trained employees, support systems and development processes'],
      ],
    },
    {
      id: 'm10-l2-s6-p2',
      type: 'paragraph',
      text: 'If a resource satisfies all four tests, it may support a sustained competitive advantage—though VRIO is a strategic assessment, not a permanent guarantee as markets evolve.',
    },

    // 07. Competitive Moats — Protecting Your Advantage
    {
      id: 'm10-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Competitive Moats — Protecting Your Advantage',
    },
    {
      id: 'm10-l2-s7-p1',
      type: 'paragraph',
      text: 'Popularised by **Warren Buffett**, an **economic moat** is a protective advantage that makes it hard for competitors to take away your customers or profits:',
    },
    {
      id: 'm10-l2-s7-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Brand Strength:** Customers trust and recognise the brand (e.g., Coca-Cola).',
        '**Network Effects:** The product becomes more valuable as more users join (e.g., LinkedIn).',
        '**Switching Costs:** Time, money or operational disruption required to switch providers (e.g., deeply integrated enterprise software).',
        '**Economies of Scale:** Large scale lowers average cost in purchasing and logistics.',
        '**Proprietary Technology & Expertise:** Unique tech, patents or specialised capabilities (e.g., advanced semiconductor manufacturing).',
        '**Distribution Advantages:** Established retail networks, partnerships or logistics access.',
      ],
    },
    {
      id: 'm10-l2-s7-p2',
      type: 'paragraph',
      text: '**Important:** A moat is not permanent. Technology, regulations and customer preferences evolve—a founder must continuously strengthen and renew the advantage.',
    },

    // 08. Blue Ocean Thinking — Compete Differently
    {
      id: 'm10-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Blue Ocean Thinking — Compete Differently',
    },
    {
      id: 'm10-l2-s8-p1',
      type: 'paragraph',
      text: 'Developed by **W. Chan Kim and Renée Mauborgne**, Blue Ocean Strategy distinguishes **Red Oceans** (existing markets with intense head-to-head competition) from **Blue Oceans** (new or reconstructed market spaces where businesses create a different combination of value and demand). **Cirque du Soleil**, for example, combined theatre, music and artistic performance with circus entertainment to appeal to a new audience.',
    },
    {
      id: 'm10-l2-s8-table',
      type: 'table',
      headers: ['ERRC Action', 'Core Question'],
      rows: [
        ['Eliminate', 'Which industry factors can be removed because customers no longer need them?'],
        ['Reduce', 'Which factors can be offered well below the industry standard?'],
        ['Raise', 'Which factors should be improved significantly above the existing standard?'],
        ['Create', 'Which new factors can be introduced that the industry has not offered?'],
      ],
    },

    // 09. Strategic Trade-Offs — Why You Cannot Be Everything to Everyone
    {
      id: 'm10-l2-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Strategic Trade-Offs — Why You Cannot Be Everything to Everyone',
    },
    {
      id: 'm10-l2-s9-p1',
      type: 'paragraph',
      text: '**Strategy requires choices.** A business cannot promise the lowest price, highest quality, unlimited customisation and fastest delivery simultaneously without operational conflict. A software agency can choose **Affordable Standardised Services** (standard packages, lower complexity, competitive pricing) OR **Premium Custom Solutions** (tailored projects, dedicated consultation, higher pricing)—mixing both creates operational strain.',
    },
    {
      id: 'm10-l2-s9-p2',
      type: 'paragraph',
      text: 'Also distinguish **Operational Effectiveness** (performing similar activities better, e.g., faster website delivery via better tools) from **Strategic Positioning** (competing differently via a distinct activity mix, e.g., specialising exclusively in high-conversion healthcare websites).',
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
      title: 'Eight-Step Competitive Advantage Framework',
      steps: [
        { label: '1. Customer', detail: 'Identify the specific segment, problems, expectations and buying behaviour.' },
        { label: '2. Value', detail: 'Define meaningful, evidence-backed value (avoid vague claims like "best quality").' },
        { label: '3. Strategy', detail: 'Choose Cost Leadership, Differentiation, Cost Focus or Differentiation Focus.' },
        { label: '4. Strengths', detail: 'List internal resources and capabilities supporting your strategy.' },
        { label: '5. Activities', detail: 'Analyse your Value Chain to find where to raise value or cut waste.' },
        { label: '6. Positioning', detail: 'Test whether customers understand, value and choose your position.' },
        { label: '7. Defensibility', detail: 'Build relationships, systems, knowledge or tech that are hard to copy.' },
        { label: '8. Improvement', detail: 'Track customer behaviour, competitors, costs and performance continuously.' },
      ],
    },

    // 11. Common Mistakes Founders Must Avoid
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
        '**Mistake 1 — Competing Only on Price:** Cutting prices without a cost advantage destroys profitability.',
        '**Mistake 2 — Differentiating Without Customer Demand:** A feature is not an advantage if customers don’t care.',
        '**Mistake 3 — Trying to Serve Everyone:** An unclear audience creates an unclear market position.',
        '**Mistake 4 — Copying Successful Companies:** Their strategy may depend on scale and resources you don’t yet have.',
        '**Mistake 5 — Confusing Popularity With Defensibility:** Popularity alone does not protect against competitors.',
        '**Mistake 6 — Ignoring Internal Capabilities:** Strategy must match your team, processes and finances.',
        '**Mistake 7 — Treating Competitive Advantage as Permanent:** Keep learning, adapting and improving.',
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
      text: 'Using the same business idea you analysed in Lesson 01, design a competitive strategy for your own business:',
    },
    {
      id: 'm10-l2-fw-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Part 1 — Choose Your Competitive Strategy:** Pick Cost Leadership, Differentiation, Cost Focus or Differentiation Focus and explain why it fits.',
        '**Part 2 — Create Your Positioning Statement:** Complete: "For [Target Customer], [Business Name] is a [Category] that provides [Main Benefit] because [Reason to Believe]."',
        '**Part 3 — Identify Your Strategic Strengths:** List 5 resources or capabilities your business could develop.',
        '**Part 4 — Apply the VRIO Framework:** Test your strongest resource honestly against Value, Rarity, Imitability and Organisation.',
        '**Part 5 — Analyse Your Value Chain:** Identify at least 3 activities where you can improve value, cut costs or elevate experience.',
        '**Part 6 — Design Your Competitive Moat:** Answer what keeps customers returning, what is hard for competitors to copy, and which capability to build first.',
        '**Part 7 — The Founder Decision:** Complete: **"We will compete by __________ for __________ customers because __________. We will build this advantage through __________."**',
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
      text: "**You don't need to build another Apple, Amazon or Tesla.** Understand what customers value, identify what your business can genuinely do well, and build around those strengths—never underestimate the power of focus. **Don't just ask how to beat your competitors. Ask how to build a business that customers have a genuine reason to choose.** Next up: Module 10 Smart Revision!",
    },
  ],
  references: [],
};

export const MODULE_10_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision: Competitive Strategy',
  description:
    'Synthesise Module 10: competitive landscape, Porter’s Five Forces, generic strategies, positioning, Value Chain, VRIO, economic moats, Blue Ocean ERRC, and strategic trade-offs.',
  readingTime: 9,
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
      text: "**Hi Founder! I'm Satyajit Das, and welcome to your Module 10 Smart Revision.** In this module, we explored: **How can a business compete successfully and give customers a genuine reason to choose it?** Understanding competition is not about copying other companies—it is about understanding the market, recognising your strengths and developing a clear strategy.",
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
        '**Direct Competitors:** Similar products or services to the same customers.',
        '**Indirect Competitors:** Different solutions that satisfy similar customer needs.',
        '**Substitute Competitors:** Alternative ways customers achieve the same outcome.',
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
      text: 'Competitive advantage is the ability to create greater customer value or operate at a more favourable cost than competitors—through technology, brand strength, operational efficiency, customer relationships, product quality, distribution or specialised knowledge. **Key Learning:** A business needs more than a good product; it needs a meaningful reason to be preferred.',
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
      text: 'Market positioning answers who you serve, what value you offer and why customers should believe you. **Positioning Statement:** *"For [Target Customer], [Business Name] is a [Category] that provides [Main Benefit] because [Reason to Believe]."* **Key Learning:** Position must be backed by actual customer experience, not just advertising.',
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
        'Brand strength',
        'Network effects',
        'Switching costs',
        'Economies of scale',
        'Proprietary technology',
        'Distribution advantages',
      ],
    },
    {
      id: 'm10-sr-s9-p1',
      type: 'paragraph',
      text: '**Key Learning:** Build capabilities that strengthen over time—and remember no moat is guaranteed to last forever.',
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
      text: 'A business cannot offer the lowest price, highest customisation, fastest delivery and most premium service simultaneously—strategy requires choices. Distinguish **Operational Effectiveness** (performing similar activities better) from **Strategic Positioning** (choosing a distinctive way to compete).',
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
      text: 'Founder, look at how far you’ve come—from entrepreneurial mindset, fundamentals, opportunity discovery, innovation, market intelligence, customer discovery, business models, lean design and product development, to competitive strategy. You are developing the ability to think through real business decisions. Remember: a framework cannot replace customer conversations, positioning cannot replace product quality, and advantage cannot survive without continuous improvement.',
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
