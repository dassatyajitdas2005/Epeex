import { Lesson } from '../../types';

export const MODULE_12_CONTENT: Partial<Lesson> = {
  title:
    'Marketing & Branding: The Art and Science of Creating Demand, Building Brands and Winning Customer Attention',
  contentBlocks: [
    {
      id: 'b12-0',
      type: 'objectives',
      items: [
        'Differentiate marketing, advertising, branding, and sales as connected business disciplines.',
        'Apply STP (Segmentation, Targeting, Positioning) and the 4Ps / 7Ps of the Marketing Mix.',
        "Build strong brands using Brand Identity vs Brand Image, PODs/POPs, Keller's CBBE Model, Brand Storytelling, and Brand Architecture.",
        "Understand buying psychology, customer touchpoints, and Kotler's Five A's customer path.",
        'Select Owned, Paid, Earned, and Shared media channels and design AIDA-driven campaigns.',
        'Evaluate marketing economics (CTR, Conversion Rate, CAC, ROAS, CLV), real brand case studies, and the EPEEX M.A.R.K.E.T. framework.',
      ],
    },
    {
      id: 'b12-1',
      type: 'heading',
      level: 2,
      text: 'Hello Founder!',
    },
    {
      id: 'b12-2',
      type: 'paragraph',
      text: 'Welcome back to EPEEX.',
    },
    {
      id: 'b12-3',
      type: 'paragraph',
      text: 'Let me begin with a question. Imagine two entrepreneurs.',
    },
    {
      id: 'b12-4',
      type: 'compare',
      leftTitle: 'Founder A',
      leftTone: 'rose',
      leftItems: [
        'Has developed an excellent product.',
        'It is affordable, reliable and genuinely solves a customer problem.',
        'But hardly anybody knows that the product exists.',
      ],
      rightTitle: 'Founder B',
      rightTone: 'green',
      rightItems: [
        'Has developed a product that is reasonably good.',
        'Understands the customer and communicates value effectively.',
        'Creates a strong brand and knows how to reach the right audience.',
      ],
    },
    {
      id: 'b12-5',
      type: 'paragraph',
      text: 'Who do you think has a better chance of building a successful business? Think about it. A business does not grow simply because its founder believes the product is excellent. It grows when the right customers recognise its value, trust the business and decide to purchase.',
    },
    {
      id: 'b12-6',
      type: 'note',
      label: 'GROWTH ENGINE',
      text: 'That is why I often say: **Marketing is one of the most powerful growth engines of a business.** But I want you to understand something: marketing cannot permanently compensate for a poor product, dishonest promises or bad customer experiences.',
    },
    {
      id: 'b12-7',
      type: 'paragraph',
      text: "Real marketing begins with customer value and continues through the entire customer relationship. In this module, I want you to develop the ability to think like a marketing strategist rather than simply a person who knows how to run advertisements. We will explore marketing strategy, customer psychology, positioning, branding, storytelling, distribution, digital marketing, marketing economics and brand building. Let's begin.",
    },

    {
      id: 'b12-8',
      type: 'heading',
      level: 2,
      text: 'PART 1 — UNDERSTANDING THE REAL MEANING OF MARKETING',
    },
    {
      id: 'b12-9',
      type: 'heading',
      level: 2,
      text: '1. Marketing Is Much Bigger Than Advertising',
    },
    {
      id: 'b12-10',
      type: 'paragraph',
      text: 'Founder, tell me honestly: When someone says marketing, what comes to your mind?',
    },
    {
      id: 'b12-11',
      type: 'chips',
      items: [
        'Instagram advertisements',
        'YouTube promotions',
        'Influencer marketing',
        'Posters and banners',
        'Discounts and offers',
        'Social media management',
      ],
    },
    {
      id: 'b12-12',
      type: 'paragraph',
      text: "These are marketing activities, but they are not the complete discipline. The American Marketing Association defines marketing around creating, communicating, delivering and exchanging offerings that provide value to customers and society. Let's translate that into business language: Marketing means understanding what people need, developing an offering that provides value, making people aware of it, making it accessible and building relationships that encourage them to choose your business.",
    },
    {
      id: 'b12-13',
      type: 'example',
      company: 'Small Café',
      title: 'Consider a simple example: A Small Café',
      text: 'Imagine you open a small café. Your marketing is not limited to uploading photographs of coffee. It also includes:\n• 1. Understanding who your customers are.\n• 2. Deciding what type of café experience you want to provide.\n• 3. Designing your menu.\n• 4. Choosing suitable prices.\n• 5. Selecting the right location.\n• 6. Creating a recognisable identity.\n• 7. Communicating your offering.\n• 8. Encouraging customers to return.\n• 9. Building a positive reputation.\n\nNotice how many business decisions are connected to marketing.',
    },
    {
      id: 'b12-14',
      type: 'note',
      label: 'MARKETING TRUTH',
      text: '**Marketing is not something you add after creating a product.** Marketing influences **what you create, who you create it for and how you deliver it**.',
    },

    {
      id: 'b12-15',
      type: 'heading',
      level: 2,
      text: '2. Marketing vs Advertising vs Branding vs Sales',
    },
    {
      id: 'b12-16',
      type: 'paragraph',
      text: "These four terms are frequently confused. Let's separate them.",
    },
    {
      id: 'b12-17',
      type: 'table',
      headers: ['Concept', 'Main purpose', 'Example'],
      rows: [
        [
          'Marketing',
          'Create and deliver customer value',
          'Developing a complete strategy to reach a target market',
        ],
        [
          'Advertising',
          'Pay to communicate a message',
          'Running a YouTube advertisement',
        ],
        [
          'Branding',
          'Build a recognisable identity and meaning',
          'Creating a distinctive identity that customers associate with trust',
        ],
        [
          'Sales',
          'Convert potential customers into buyers',
          'Helping a customer select and purchase a product',
        ],
      ],
    },
    {
      id: 'b12-18',
      type: 'paragraph',
      text: 'Think of them as connected disciplines. Marketing determines the broader customer and market approach. Branding influences how people recognise and perceive the business. Advertising communicates messages through paid media. Sales helps turn purchase opportunities into transactions. We will study Sales & Acquisition separately in Module 13. Here, our focus is the strategic marketing system that makes customer demand possible.',
    },

    {
      id: 'b12-19',
      type: 'heading',
      level: 2,
      text: '3. The Five Questions Every Marketing Strategy Must Answer',
    },
    {
      id: 'b12-20',
      type: 'paragraph',
      text: 'Before spending a single rupee on marketing, answer these questions:',
    },
    {
      id: 'b12-21',
      type: 'cards',
      items: [
        {
          title: '1. Who are we trying to reach?',
          description: 'You cannot effectively communicate with everyone at once.',
        },
        {
          title: '2. What problem or desire are we addressing?',
          description: 'People need a reason to pay attention.',
        },
        {
          title: '3. Why should they choose us?',
          description: 'Your value must be understandable and credible.',
        },
        {
          title: '4. Where can we reach them?',
          description: 'Different audiences use different channels.',
        },
        {
          title: '5. How will we know whether marketing is working?',
          description: 'Attention alone is not business success.',
        },
      ],
    },
    {
      id: 'b12-22',
      type: 'paragraph',
      text: 'Keep these five questions in mind throughout this module.',
    },

    {
      id: 'b12-23',
      type: 'heading',
      level: 2,
      text: 'PART 2 — THE STRATEGIC FOUNDATION OF MARKETING',
    },
    {
      id: 'b12-24',
      type: 'heading',
      level: 2,
      text: '4. STP: Segmentation, Targeting and Positioning',
    },
    {
      id: 'b12-25',
      type: 'paragraph',
      text: "Now we are entering one of the most important areas of marketing strategy. The STP framework is widely used in marketing management and is particularly useful when a business serves a broad market. STP stands for: Segmentation, Targeting, Positioning. Let's understand each part.",
    },
    {
      id: 'b12-26',
      type: 'heading',
      level: 3,
      text: 'A. Segmentation — Divide the Market',
    },
    {
      id: 'b12-27',
      type: 'paragraph',
      text: 'Imagine you are launching a fitness application. Your potential customers could include college students, working professionals, professional athletes, people interested in weight training, people interested in home workouts, and beginners who want simple exercise guidance. These groups have different needs, budgets, motivations and expectations. Segmentation means dividing a broad market into meaningful customer groups.',
    },
    {
      id: 'b12-28',
      type: 'cards',
      items: [
        {
          title: 'Demographic segmentation',
          description:
            'Based on characteristics such as age, income, occupation and family structure.',
        },
        {
          title: 'Geographic segmentation',
          description:
            'Based on location, region, city, climate or population density.',
        },
        {
          title: 'Psychographic segmentation',
          description:
            'Based on interests, lifestyle, attitudes, values and motivations.',
        },
        {
          title: 'Behavioural segmentation',
          description:
            'Based on purchasing habits, usage frequency, loyalty, benefits sought and buying behaviour.',
        },
      ],
    },
    {
      id: 'b12-29',
      type: 'paragraph',
      text: 'A business can use multiple segmentation methods together. For example, a fitness application might identify: "Working professionals aged 22–35 in urban India who prefer short home workouts." That is a more actionable segment than simply saying "everyone interested in fitness."',
    },
    {
      id: 'b12-30',
      type: 'heading',
      level: 3,
      text: 'B. Targeting — Choose Your Customer',
    },
    {
      id: 'b12-31',
      type: 'paragraph',
      text: 'Once you identify market segments, you must decide which ones your business will serve. Consider three possible segments:',
    },
    {
      id: 'b12-32',
      type: 'table',
      headers: ['Segment', 'Potential opportunity', 'Challenge'],
      rows: [
        ['College students', 'Large audience', 'Lower spending capacity'],
        [
          'Working professionals',
          'Interest in convenience',
          'Competitive market',
        ],
        ['Professional athletes', 'Specialised needs', 'Smaller market'],
      ],
    },
    {
      id: 'b12-33',
      type: 'list',
      style: 'bullet',
      items: [
        'Size and growth potential.',
        'Customer needs.',
        'Ability and willingness to pay.',
        'Competitive intensity.',
        'Accessibility.',
        'Fit with your business capabilities.',
      ],
    },
    {
      id: 'b12-34',
      type: 'note',
      label: 'TARGETING INSIGHT',
      text: 'Then select your target segment. **A focused business does not necessarily have a small ambition. It has a clear starting point.**',
    },
    {
      id: 'b12-35',
      type: 'heading',
      level: 3,
      text: "C. Positioning — Own a Meaningful Place in the Customer's Mind",
    },
    {
      id: 'b12-36',
      type: 'paragraph',
      text: 'This is where marketing becomes particularly interesting. Imagine three brands selling running shoes. One communicates: "Affordable everyday running shoes." Another communicates: "High-performance running technology." A third communicates: "Running shoes designed for everyday comfort." They may sell products in the same category, but they communicate different reasons to choose them. Positioning is the process of creating a clear, distinctive and meaningful place for a brand in the minds of its target customers.',
    },
    {
      id: 'b12-37',
      type: 'formula',
      label: 'POSITIONING STATEMENT STRUCTURE',
      lines: [
        {
          label: 'Structure',
          expression:
            '"For [target customer], our brand is [category or solution] that provides [main benefit], because [credible reason to believe]."',
          tone: 'blue',
        },
        {
          label: 'Example',
          expression:
            '"For busy working professionals, our learning platform provides practical business education in manageable learning sessions, because it combines structured lessons with real-world founder challenges."',
          tone: 'green',
        },
      ],
    },
    {
      id: 'b12-38',
      type: 'paragraph',
      text: 'This is an illustrative positioning statement, not a claim about a proven market position. Your strategic lesson: Do not ask only: "What product should we sell?" Also ask: "What should customers remember about us when they compare alternatives?" That question can influence your entire marketing strategy.',
    },

    {
      id: 'b12-39',
      type: 'heading',
      level: 2,
      text: 'PART 3 — THE MARKETING MIX',
    },
    {
      id: 'b12-40',
      type: 'heading',
      level: 2,
      text: '5. The 4Ps: Product, Price, Place and Promotion',
    },
    {
      id: 'b12-41',
      type: 'paragraph',
      text: "Founder, now let's move to one of the most recognised frameworks in marketing: The Marketing Mix. The traditional 4Ps framework helps translate marketing strategy into practical business decisions.",
    },
    {
      id: 'b12-42',
      type: 'heading',
      level: 3,
      text: 'P1 — Product',
    },
    {
      id: 'b12-43',
      type: 'paragraph',
      text: 'A product is not simply an object or service. It is an offering designed to provide value. For example, when someone buys a laptop, they are not purchasing only metal, plastic and electronic components. They may be purchasing: Productivity, Convenience, Entertainment, Professional capability, Reliability, Status or personal identity.',
    },
    {
      id: 'b12-44',
      type: 'cards',
      items: [
        {
          title: 'Core benefit',
          description: 'What fundamental need does it satisfy?',
        },
        {
          title: 'Actual product',
          description:
            'What features, quality, design and brand does the customer receive?',
        },
        {
          title: 'Augmented product',
          description:
            'What additional services support the offering, such as warranty, installation, customer support or training?',
        },
      ],
    },
    {
      id: 'b12-45',
      type: 'paragraph',
      text: 'A founder must understand all three.',
    },
    {
      id: 'b12-46',
      type: 'heading',
      level: 3,
      text: 'P2 — Price',
    },
    {
      id: 'b12-47',
      type: 'paragraph',
      text: 'Price is not merely a number. It influences customer expectations, perceived quality, affordability and profitability. Imagine two online courses: Course A costs ₹99, Course B costs ₹9,999. Does the expensive course automatically provide more value? No. Does the cheaper course automatically attract more customers? Not necessarily. Pricing must consider: Customer willingness to pay, Perceived value, Competitor alternatives, Cost structure, Positioning, and Business objectives.',
    },
    {
      id: 'b12-48',
      type: 'cards',
      items: [
        {
          title: 'Cost-plus pricing',
          description: 'Add a margin to the cost of providing the offering.',
        },
        {
          title: 'Value-based pricing',
          description:
            'Set prices according to the value customers perceive and are willing to pay for.',
        },
        {
          title: 'Competitive pricing',
          description:
            'Consider competitor prices while deciding your own.',
        },
        {
          title: 'Penetration pricing',
          description:
            'Introduce a relatively low price to encourage adoption in a market.',
        },
        {
          title: 'Premium pricing',
          description:
            'Charge a higher price supported by meaningful differentiation, experience or brand perception.',
        },
        {
          title: 'Freemium pricing',
          description:
            'Provide a basic version free and charge for additional features or services.',
        },
      ],
    },
    {
      id: 'b12-49',
      type: 'paragraph',
      text: 'Remember, discounts can attract attention, but excessive discounting can damage margins and train customers to wait for offers.',
    },
    {
      id: 'b12-50',
      type: 'heading',
      level: 3,
      text: 'P3 — Place',
    },
    {
      id: 'b12-51',
      type: 'paragraph',
      text: 'Place means how customers access your product or service. A good product with poor availability can lose customers.',
    },
    {
      id: 'b12-52',
      type: 'chips',
      label: 'Distribution channels:',
      items: [
        'Physical retail stores',
        'Company-owned websites',
        'E-commerce marketplaces',
        'Distributors',
        'Wholesalers',
        'Franchise networks',
        'Mobile applications',
        'Direct sales channels',
      ],
    },
    {
      id: 'b12-53',
      type: 'example',
      company: 'Nykaa',
      title: 'Think about Nykaa',
      text: 'Its business model combines digital discovery and commerce with physical retail experiences. Its annual reporting describes a business flywheel connecting content, consumer engagement, customer experience and transactions. This shows why distribution and customer experience are part of marketing rather than simply logistical decisions.',
    },
    {
      id: 'b12-54',
      type: 'heading',
      level: 3,
      text: 'P4 — Promotion',
    },
    {
      id: 'b12-55',
      type: 'paragraph',
      text: 'Promotion communicates the value of your offering. Its purpose is not simply to make noise. It is to reach the right audience with a relevant message through an appropriate channel.',
    },
    {
      id: 'b12-56',
      type: 'chips',
      label: 'Common promotional tools:',
      items: [
        'Advertising',
        'Public relations',
        'Content marketing',
        'Social media',
        'Influencer partnerships',
        'Email marketing',
        'Events',
        'Sales promotions',
        'Search marketing',
        'Direct communication',
      ],
    },
    {
      id: 'b12-57',
      type: 'paragraph',
      text: 'The most important question is not: "Which platform is popular?" It is: "Where does my target audience pay attention, and what kind of message will be useful to them?"',
    },
    {
      id: 'b12-58',
      type: 'heading',
      level: 3,
      text: 'What about the 7Ps?',
    },
    {
      id: 'b12-59',
      type: 'paragraph',
      text: 'For service businesses, the 4Ps are often extended to 7Ps. The additional elements are:',
    },
    {
      id: 'b12-60',
      type: 'cards',
      items: [
        {
          title: 'People',
          description:
            'Employees and other individuals involved in delivering the service.',
        },
        {
          title: 'Process',
          description:
            'The systems through which the service is delivered.',
        },
        {
          title: 'Physical Evidence',
          description:
            'Tangible signals that help customers evaluate an otherwise intangible service.',
        },
      ],
    },
    {
      id: 'b12-61',
      type: 'paragraph',
      text: 'For example, a pharmacy, hospital, coaching institute or software consultancy must pay attention to people, processes and the customer experience. A service business cannot build a strong brand through advertising alone if its actual service experience is poor.',
    },

    {
      id: 'b12-62',
      type: 'heading',
      level: 2,
      text: 'PART 4 — BRANDING: BUILDING AN IDENTITY THAT PEOPLE REMEMBER',
    },
    {
      id: 'b12-63',
      type: 'heading',
      level: 2,
      text: '6. What Is a Brand?',
    },
    {
      id: 'b12-64',
      type: 'paragraph',
      text: 'Now I want to ask you something. What comes to your mind when you hear these names? Apple, Nike, Google, Tata, LEGO. You probably recognise more than their logos. You may associate them with particular products, experiences, emotions, expectations and reputations. That is the power of branding.',
    },
    {
      id: 'b12-65',
      type: 'note',
      label: 'BRAND PRINCIPLE',
      text: 'A brand is more than a name, logo, colour or slogan. It is the **collection of associations, perceptions, expectations and experiences** that people connect with a business or offering. A product is what a company creates. **A brand is what people recognise, remember and associate with that offering.**',
    },
    {
      id: 'b12-66',
      type: 'paragraph',
      text: 'This does not mean branding can replace product quality. Strong brand perceptions must be supported by a credible customer experience.',
    },

    {
      id: 'b12-67',
      type: 'heading',
      level: 2,
      text: '7. Brand Identity vs Brand Image',
    },
    {
      id: 'b12-68',
      type: 'paragraph',
      text: 'These two terms are important.',
    },
    {
      id: 'b12-69',
      type: 'compare',
      leftTitle: 'Brand Identity (Intended)',
      leftTone: 'blue',
      leftItems: [
        'How a business intentionally wants to present itself.',
        'Includes: Brand name, Logo, Colours, Typography, Visual style, Brand voice, Values, Personality, Communication style.',
      ],
      rightTitle: 'Brand Image (Actual)',
      rightTone: 'rose',
      rightItems: [
        'How customers actually perceive the brand.',
        'Example: A company wants to be known as premium, reliable and customer-friendly, but customers experience delayed deliveries and poor support — its intended identity and actual image are different.',
      ],
    },
    {
      id: 'b12-70',
      type: 'paragraph',
      text: 'This is why branding is not just a graphic design exercise. It is a business-wide responsibility.',
    },

    {
      id: 'b12-71',
      type: 'heading',
      level: 2,
      text: '8. Brand Positioning and Differentiation',
    },
    {
      id: 'b12-72',
      type: 'paragraph',
      text: "Let's discuss an important branding challenge. Imagine ten companies sell similar products. Why should a customer remember one of them? A brand needs a meaningful reason to stand apart. Possible sources of differentiation include:",
    },
    {
      id: 'b12-73',
      type: 'chips',
      items: [
        'Product performance',
        'Customer experience',
        'Design',
        'Convenience',
        'Service quality',
        'Trust',
        'Expertise',
        'Community',
        'Price and value',
        'Brand personality',
      ],
    },
    {
      id: 'b12-74',
      type: 'paragraph',
      text: 'However, differentiation must matter to the customer. A company may have twenty unique features that customers do not care about. That does not create meaningful positioning.',
    },
    {
      id: 'b12-75',
      type: 'heading',
      level: 3,
      text: 'Points of Difference and Points of Parity',
    },
    {
      id: 'b12-76',
      type: 'paragraph',
      text: "Kevin Lane Keller's work on customer-based brand equity discusses the importance of brand associations and positioning. Two useful concepts are:",
    },
    {
      id: 'b12-77',
      type: 'compare',
      leftTitle: 'Points of Difference (PODs)',
      leftTone: 'green',
      leftItems: [
        'Benefits or associations that make a brand meaningfully distinctive.',
        'Example: A particularly simple user experience in an online banking service.',
      ],
      rightTitle: 'Points of Parity (POPs)',
      rightTone: 'blue',
      rightItems: [
        'Basic attributes or expectations that help a brand be considered a credible competitor in its category.',
        'Example: Security and reliable transactions as basic expectations.',
      ],
    },
    {
      id: 'b12-78',
      type: 'paragraph',
      text: 'A brand must be different in meaningful ways without failing to deliver the basic expectations of its category.',
    },

    {
      id: 'b12-79',
      type: 'heading',
      level: 2,
      text: '9. The CBBE Model — How Strong Brands Are Built',
    },
    {
      id: 'b12-80',
      type: 'paragraph',
      text: "Now let's study an important model developed by marketing professor Kevin Lane Keller. CBBE means Customer-Based Brand Equity. The central idea is that brand strength develops through the knowledge and associations customers have about a brand. Keller's model is commonly explained through four stages and six brand-building blocks.",
    },
    {
      id: 'b12-81',
      type: 'cards',
      items: [
        {
          title: 'Stage 1 — Brand Identity (Brand Salience)',
          description:
            'Do customers recognise and remember the brand? More importantly, do they remember it in situations where they might need its product?',
        },
        {
          title: 'Stage 2 — Brand Meaning (Performance & Imagery)',
          description:
            'Brand Performance: Does the product or service deliver what customers expect? Brand Imagery: What associations, lifestyle, values and personality do customers connect with the brand?',
        },
        {
          title: 'Stage 3 — Brand Response (Judgments & Feelings)',
          description:
            "Brand Judgments: What do customers think about the brand's quality, credibility and superiority? Brand Feelings: What emotional responses does the brand create?",
        },
        {
          title: 'Stage 4 — Brand Relationships (Brand Resonance)',
          description:
            'How strong is the relationship between customers and the brand? Do they demonstrate loyalty, engagement and a sense of connection?',
        },
      ],
    },
    {
      id: 'b12-82',
      type: 'flow',
      title: 'The progression can be understood as:',
      steps: [
        { label: 'Recognition' },
        { label: 'Meaning' },
        { label: 'Response' },
        { label: 'Relationship' },
      ],
    },
    {
      id: 'b12-83',
      type: 'paragraph',
      text: 'A practical example: Imagine a new skincare brand. First, customers recognise its name. Then they learn about its ingredients, product performance and intended audience. After trying it, they develop judgments about quality and trust. If the brand consistently delivers a positive experience, some customers may purchase repeatedly and recommend it. This is the kind of relationship strong brand management seeks to develop. **Important:** Brand awareness alone does not mean brand loyalty. Recognition is an early stage, not the final result.',
    },

    {
      id: 'b12-84',
      type: 'heading',
      level: 2,
      text: 'PART 5 — BRAND STRATEGY AND BRAND ARCHITECTURE',
    },
    {
      id: 'b12-85',
      type: 'heading',
      level: 2,
      text: '10. Brand Personality and Brand Voice',
    },
    {
      id: 'b12-86',
      type: 'paragraph',
      text: 'Founder, imagine two companies communicating the same message. Company A uses highly technical language. Company B uses simple, friendly and conversational language. Both may communicate the same product benefits, but customers can experience them differently. Brand personality gives a brand recognisable human-like characteristics:',
    },
    {
      id: 'b12-87',
      type: 'chips',
      items: [
        'Sophisticated',
        'Friendly',
        'Innovative',
        'Adventurous',
        'Reliable',
        'Bold',
        'Playful',
        'Professional',
      ],
    },
    {
      id: 'b12-88',
      type: 'paragraph',
      text: "Brand voice is the consistent way the business communicates. It influences website content, advertisements, social media captions, emails, customer support, product descriptions and public announcements. Your brand should sound recognisable across channels. But consistency does not mean repeating exactly the same sentence everywhere. The tone should adapt to the situation while preserving the brand's character.",
    },

    {
      id: 'b12-89',
      type: 'heading',
      level: 2,
      text: '11. Brand Storytelling',
    },
    {
      id: 'b12-90',
      type: 'paragraph',
      text: 'Why do some brand messages stay in our minds? Because people do not process every message as a list of product specifications. A meaningful story can help customers understand a problem, a purpose or a desired outcome. A useful brand story can follow this structure:',
    },
    {
      id: 'b12-91',
      type: 'list',
      style: 'numbered',
      items: [
        'The world or situation.',
        'The problem or unmet need.',
        'The belief that motivates the business.',
        'The solution being offered.',
        'The value or change customers can experience.',
      ],
    },
    {
      id: 'b12-92',
      type: 'compare',
      leftTitle: 'Weak communication (Education startup)',
      leftTone: 'rose',
      leftItems: ['"We provide online courses with videos and assignments."'],
      rightTitle: 'Stronger communication',
      rightTone: 'green',
      rightItems: [
        '"Many aspiring founders understand that they want to build a business, but struggle to connect business theory with real decisions. We created a practical learning experience that helps learners move from understanding concepts to applying them."',
      ],
    },
    {
      id: 'b12-93',
      type: 'note',
      label: 'STORYTELLING RULE',
      text: 'However, storytelling must remain truthful. Do not invent customer success stories, fake testimonials or exaggerated product claims. **Your brand story should explain why the business exists and why customers should care.**',
    },

    {
      id: 'b12-94',
      type: 'heading',
      level: 2,
      text: '12. Brand Architecture: One Brand or Multiple Brands?',
    },
    {
      id: 'b12-95',
      type: 'paragraph',
      text: 'Imagine you build a company that offers educational courses, business software, consulting and professional services. Should every product use the same brand name? Not always. Brand architecture describes how a company organises its corporate brand, product brands and sub-brands.',
    },
    {
      id: 'b12-96',
      type: 'cards',
      items: [
        {
          title: 'Branded House',
          description:
            'One main brand supports multiple products or services. Example: Google uses its corporate brand across products such as Google Maps and Google Drive.',
        },
        {
          title: 'House of Brands',
          description:
            'A parent company owns multiple brands that operate with distinct identities. Example: Procter & Gamble manages a portfolio of consumer brands.',
        },
        {
          title: 'Endorsed Brand',
          description:
            'A product or sub-brand has its own identity but receives support from a parent brand.',
        },
      ],
    },
    {
      id: 'b12-97',
      type: 'paragraph',
      text: 'A company must choose an architecture that makes sense for its customers, positioning, resources and long-term plans. Do not create ten brand names simply because it looks impressive. Every additional brand requires attention, investment and management.',
    },

    {
      id: 'b12-98',
      type: 'heading',
      level: 2,
      text: 'PART 6 — MARKETING PSYCHOLOGY AND CUSTOMER PERCEPTION',
    },
    {
      id: 'b12-99',
      type: 'heading',
      level: 2,
      text: '13. Why Do People Buy?',
    },
    {
      id: 'b12-100',
      type: 'paragraph',
      text: "Let's discuss a very important question. Do people always purchase products through purely logical calculations? No. Purchase decisions can involve functional needs, emotional motivations, social influences, habits, risk perceptions and financial considerations. Consider a customer purchasing a smartphone — they might evaluate battery life, camera quality, price, brand reputation, design, recommendations from friends, previous experience and after-sales support. Different customers assign different importance to these factors.",
    },
    {
      id: 'b12-101',
      type: 'cards',
      items: [
        {
          title: '1. Perceived Value',
          description:
            'Customers evaluate the benefits they expect to receive in relation to the money, time and effort they must invest.',
        },
        {
          title: '2. Social Proof',
          description:
            'People may use reviews, recommendations, testimonials and the experiences of others when evaluating unfamiliar products.',
        },
        {
          title: '3. Trust',
          description:
            'Trust reduces uncertainty, particularly when customers cannot fully evaluate a product before purchasing.',
        },
        {
          title: '4. Convenience',
          description:
            'Customers often prefer solutions that reduce unnecessary effort.',
        },
        {
          title: '5. Identity and Belonging',
          description:
            'Some products help people express their interests, preferences, lifestyle or group identity.',
        },
      ],
    },
    {
      id: 'b12-102',
      type: 'paragraph',
      text: 'These are useful principles for understanding behaviour. They should not be treated as universal laws that predict every purchase.',
    },

    {
      id: 'b12-103',
      type: 'heading',
      level: 2,
      text: '14. The Customer Journey and Marketing Touchpoints',
    },
    {
      id: 'b12-104',
      type: 'paragraph',
      text: 'A customer may interact with your business many times before purchasing. Imagine someone discovers a new skincare brand. Their journey might look like this:',
    },
    {
      id: 'b12-105',
      type: 'list',
      style: 'numbered',
      items: [
        'Sees an advertisement.',
        'Watches a product demonstration.',
        'Searches for reviews.',
        'Visits the website.',
        'Compares alternatives.',
        'Makes a purchase.',
        'Receives the product.',
        'Evaluates the experience.',
        'Purchases again or recommends the brand.',
      ],
    },
    {
      id: 'b12-106',
      type: 'paragraph',
      text: 'Each interaction is a touchpoint. A touchpoint is any interaction through which a customer experiences or learns about the brand. Marketing should create a consistent experience across these touchpoints. A company may have excellent advertisements but a confusing website. It may attract customers through influencers but provide poor post-purchase support. Such gaps can damage trust.',
    },
    {
      id: 'b12-107',
      type: 'note',
      label: 'JOURNEY TRUTH',
      text: '**The customer journey does not end when the payment is completed.**',
    },

    {
      id: 'b12-108',
      type: 'heading',
      level: 2,
      text: "15. The Five A's of the Customer Path",
    },
    {
      id: 'b12-109',
      type: 'paragraph',
      text: "Philip Kotler and his co-authors discuss the Five A's customer path in Marketing 4.0. The stages are:",
    },
    {
      id: 'b12-110',
      type: 'table',
      headers: ['Stage', 'Meaning', 'Marketing question'],
      rows: [
        ['Aware', 'Customer becomes aware', 'How will people discover us?'],
        ['Appeal', 'Brand attracts interest', 'What makes us relevant?'],
        ['Ask', 'Customer seeks information', 'Can people find credible answers?'],
        ['Act', 'Customer takes action', 'Is the purchase experience easy?'],
        [
          'Advocate',
          'Customer recommends the brand',
          'What creates genuine satisfaction and loyalty?',
        ],
      ],
    },
    {
      id: 'b12-111',
      type: 'paragraph',
      text: "Let's use an example. A person discovers a new laptop brand through a video, becomes interested in its features, compares reviews and prices, purchases the laptop, and after receiving good service and a reliable product, recommends it to a friend. This illustrates how marketing can influence the complete customer journey. But do not assume every customer follows these stages in a perfectly linear sequence. Real buying journeys can be more complex.",
    },

    {
      id: 'b12-112',
      type: 'heading',
      level: 2,
      text: 'PART 7 — MARKETING CHANNELS AND COMMUNICATION',
    },
    {
      id: 'b12-113',
      type: 'heading',
      level: 2,
      text: '16. Understanding the Marketing Channel Ecosystem',
    },
    {
      id: 'b12-114',
      type: 'paragraph',
      text: 'Now let\'s discuss where marketing happens. Many beginners believe marketing means choosing Instagram, posting every day and waiting for customers. That is not a strategy. Your channel selection must be based on your audience, business model, objectives and available resources.',
    },
    {
      id: 'b12-115',
      type: 'cards',
      items: [
        {
          title: 'A. Owned Media',
          description:
            'Channels controlled by the business: Website, Blog, Email database, Mobile application, Official social media accounts. Helps build a long-term communication asset.',
        },
        {
          title: 'B. Paid Media',
          description:
            'Channels where a business pays for distribution or visibility: Google Ads, YouTube Ads, Instagram Ads, Sponsored content, Paid influencer placements. Can reach people quickly, but visibility is not guaranteed to generate profitable results.',
        },
        {
          title: 'C. Earned Media',
          description:
            'Attention or coverage received through independent third parties or public discussion: Genuine customer recommendations, Media coverage, Organic reviews, Independent discussions, Public recognition.',
        },
        {
          title: 'D. Shared Media',
          description:
            'Content and conversations distributed through social communities and networks: Customer discussions, Community posts, Social sharing, User-generated content.',
        },
      ],
    },
    {
      id: 'b12-116',
      type: 'paragraph',
      text: 'These categories can overlap in practice. The important thing is to understand who controls the channel, who pays for distribution and who creates the conversation.',
    },

    {
      id: 'b12-117',
      type: 'heading',
      level: 2,
      text: '17. Digital Marketing: The Modern Growth Environment',
    },
    {
      id: 'b12-118',
      type: 'paragraph',
      text: "Digital marketing uses digital channels and technologies to reach, engage and serve customers. Let's understand its major areas.",
    },
    {
      id: 'b12-119',
      type: 'cards',
      items: [
        {
          title: 'Search Engine Optimisation (SEO)',
          description:
            'Improving website content and technical quality so relevant pages can be discovered through search engines.',
        },
        {
          title: 'Search Engine Marketing (SEM)',
          description:
            'Using paid search advertising to reach people searching for relevant products or information.',
        },
        {
          title: 'Social Media Marketing',
          description:
            'Building visibility, communication and community through social platforms.',
        },
        {
          title: 'Content Marketing',
          description:
            'Creating useful and relevant material that attracts and educates a defined audience (articles, videos, guides, case studies, educational posts, podcasts).',
        },
        {
          title: 'Email Marketing',
          description:
            'Communicating with people who have voluntarily subscribed or otherwise provided a valid basis for communication.',
        },
        {
          title: 'Influencer Marketing',
          description:
            'Working with creators or public personalities whose audiences may be relevant to the business.',
        },
        {
          title: 'Affiliate Marketing',
          description:
            'Rewarding partners for generating qualifying sales or other agreed actions.',
        },
        {
          title: 'Performance Marketing',
          description:
            'Using measurable campaigns and outcomes to evaluate marketing activity, often including paid acquisition.',
        },
      ],
    },
    {
      id: 'b12-120',
      type: 'paragraph',
      text: "A founder's warning: Do not select channels because everyone else is using them. A local industrial equipment company may benefit more from professional relationships, industry exhibitions and search visibility than from spending heavily on entertainment-focused social media. A student-focused learning platform may find educational videos, creator partnerships and search content more relevant. The channel must fit the customer and business.",
    },

    {
      id: 'b12-121',
      type: 'heading',
      level: 2,
      text: '18. Content Marketing: Give People a Reason to Pay Attention',
    },
    {
      id: 'b12-122',
      type: 'paragraph',
      text: 'One of the strongest ways to build a relationship with an audience is to consistently provide useful content. But content marketing is not simply publishing frequently. It means creating and distributing relevant material that helps attract and retain a clearly defined audience. Imagine you are building a business education platform. You could create short business explainers, founder interviews, market breakdowns, practical financial lessons, startup case studies, and business communication guides. Each piece of content should serve a purpose.',
    },
    {
      id: 'b12-123',
      type: 'cards',
      items: [
        {
          title: 'Educate',
          description: 'Explain something useful.',
        },
        {
          title: 'Demonstrate',
          description: 'Show how a solution works.',
        },
        {
          title: 'Build Trust',
          description:
            'Share evidence, expertise and genuine customer experiences.',
        },
        {
          title: 'Engage',
          description: 'Encourage meaningful discussion and participation.',
        },
      ],
    },
    {
      id: 'b12-124',
      type: 'paragraph',
      text: 'A brand should not make every piece of content a direct advertisement. If every post says "Buy now," the audience may stop finding the communication useful.',
    },
    {
      id: 'b12-125',
      type: 'table',
      headers: ['Content', 'Purpose'],
      rows: [
        ['Why startups fail', 'Educate'],
        ['How to calculate profit', 'Demonstrate'],
        [
          'Breakdown of an Indian business',
          'Build trust through useful analysis',
        ],
        ['Founder decision challenge', 'Encourage participation'],
      ],
    },
    {
      id: 'b12-126',
      type: 'paragraph',
      text: 'The objective is to build an audience that associates EPEEX with practical entrepreneurial learning.',
    },

    {
      id: 'b12-127',
      type: 'heading',
      level: 2,
      text: 'PART 8 — MARKETING CAMPAIGNS AND STRATEGY EXECUTION',
    },
    {
      id: 'b12-128',
      type: 'heading',
      level: 2,
      text: '19. How to Design a Marketing Campaign',
    },
    {
      id: 'b12-129',
      type: 'paragraph',
      text: "Now let's move from understanding marketing to planning an actual campaign. A marketing campaign is a coordinated set of activities designed to achieve a specific marketing objective within a defined period. A good campaign begins with a clear business goal.",
    },
    {
      id: 'b12-130',
      type: 'cards',
      items: [
        {
          title: 'Step 1 — Define the objective',
          description:
            'What do you want to achieve? (Increase awareness, Generate qualified enquiries, Introduce a new product, Encourage trial, Increase repeat purchases)',
        },
        {
          title: 'Step 2 — Identify the audience',
          description: 'Who should receive the message?',
        },
        {
          title: 'Step 3 — Define the core message',
          description: 'What should the audience understand or remember?',
        },
        {
          title: 'Step 4 — Select the channels',
          description: 'Where will the campaign reach the audience?',
        },
        {
          title: 'Step 5 — Decide the budget',
          description: 'How much can the business responsibly invest?',
        },
        {
          title: 'Step 6 — Create the campaign assets',
          description:
            'Videos, landing pages, advertisements, emails and other content.',
        },
        {
          title: 'Step 7 — Launch and monitor',
          description: 'Track performance against the original objective.',
        },
        {
          title: 'Step 8 — Learn and optimise',
          description: 'Identify what worked, what failed and what should change.',
        },
      ],
    },
    {
      id: 'b12-131',
      type: 'example',
      company: 'New Café Launch',
      title: 'Example: A new café launch',
      text: 'Imagine you are opening a café in a college area. Your objective is to attract local customers during the first month. Your plan might include:\n• A clear identity and menu.\n• Local search visibility.\n• Short videos showing the café experience.\n• A launch event.\n• Partnerships with nearby student communities.\n• A simple loyalty programme.\n• Feedback collection.\n\nThe campaign should not be judged only by views or likes. You should also examine visits, orders, customer feedback and repeat visits.',
    },

    {
      id: 'b12-132',
      type: 'heading',
      level: 2,
      text: '20. The AIDA Model: Capturing Attention and Moving Towards Action',
    },
    {
      id: 'b12-133',
      type: 'paragraph',
      text: 'The AIDA model is a classic communication framework. It stands for:',
    },
    {
      id: 'b12-134',
      type: 'cards',
      items: [
        {
          title: 'Attention',
          description:
            'Get the audience to notice the message. Example: "Still managing customer records in scattered spreadsheets?"',
        },
        {
          title: 'Interest',
          description:
            'Make the message relevant. Example: "Your team may be spending hours searching for customer information."',
        },
        {
          title: 'Desire',
          description:
            'Help the audience understand why the offering may be valuable. Example: "Bring customer records, follow-ups and team activity into one organised system."',
        },
        {
          title: 'Action',
          description:
            'Make the next step clear. Example: "Explore the product demonstration."',
        },
      ],
    },
    {
      id: 'b12-135',
      type: 'paragraph',
      text: 'Remember: the purpose is not to manipulate customers. It is to communicate a relevant solution clearly and honestly.',
    },

    {
      id: 'b12-136',
      type: 'heading',
      level: 2,
      text: 'PART 9 — MARKETING ANALYTICS AND BUSINESS ECONOMICS',
    },
    {
      id: 'b12-137',
      type: 'heading',
      level: 2,
      text: '21. Marketing Must Be Measurable',
    },
    {
      id: 'b12-138',
      type: 'paragraph',
      text: "Founder, imagine that you spend ₹50,000 on marketing. Your advertisement receives 100,000 impressions, 8,000 clicks, 400 enquiries, and 40 purchases. Is this campaign successful? We cannot decide from these numbers alone. We need to understand the objective, revenue, margins, customer quality, attribution and costs. Let's study the important metrics.",
    },
    {
      id: 'b12-139',
      type: 'formula',
      label: 'CORE MARKETING FORMULAS',
      lines: [
        {
          label: 'CTR',
          expression: 'CTR = (Clicks ÷ Impressions) × 100',
          tone: 'blue',
        },
        {
          label: 'Conversion Rate',
          expression: 'Conversion Rate = (Conversions ÷ Relevant Visitors) × 100',
          tone: 'blue',
        },
        {
          label: 'CAC',
          expression: 'CAC = Acquisition Costs ÷ New Customers Acquired',
          tone: 'green',
        },
        {
          label: 'ROAS',
          expression: 'ROAS = Attributed Revenue ÷ Advertising Spend',
          tone: 'white',
        },
      ],
    },
    {
      id: 'b12-140',
      type: 'list',
      style: 'bullet',
      items: [
        'Impressions: How many times an advertisement or piece of content was displayed.',
        "Reach: How many unique people were exposed to the content, subject to the platform's measurement method.",
        'Customer Acquisition Cost (CAC): The exact cost categories included should be stated. A narrow paid-ad CAC is not the same as a fully loaded acquisition cost.',
        'Return on Ad Spend (ROAS): ROAS is not profit. It does not automatically account for product costs, operating expenses or all other marketing costs.',
        'Customer Lifetime Value (CLV): An estimate of the economic value of a customer relationship over time. Its calculation depends on the business model, margins, customer retention and the chosen time horizon. Do not compare CLV and CAC unless both are calculated using compatible assumptions.',
      ],
    },

    {
      id: 'b12-141',
      type: 'heading',
      level: 2,
      text: '22. A Practical Marketing Calculation',
    },
    {
      id: 'b12-142',
      type: 'paragraph',
      text: "Let's use our hypothetical café. The business spends ₹20,000 on a local marketing campaign and generates 100 first-time customers.",
    },
    {
      id: 'b12-143',
      type: 'formula',
      label: 'CAFÉ CAC CALCULATION',
      lines: [
        {
          label: 'CAC',
          expression: 'CAC = 20,000 ÷ 100 = ₹200',
          tone: 'green',
        },
      ],
    },
    {
      id: 'b12-144',
      type: 'paragraph',
      text: 'Now suppose the average contribution after variable costs from each first purchase is ₹120. The business has spent ₹200 to acquire a customer whose first purchase contributes ₹120. The initial acquisition cost has not yet been recovered. However, customers may return. If the average customer makes several purchases over time, the relationship could become economically attractive. This is why marketing decisions should consider customer retention and contribution margin rather than just first-order revenue.',
    },
    {
      id: 'b12-145',
      type: 'note',
      label: 'ECONOMICS RULE',
      text: '**Marketing performance should ultimately connect to business performance.** A campaign that generates millions of views but no relevant customer interest may not be useful. A campaign with fewer views but highly qualified customers may create more business value.',
    },

    {
      id: 'b12-146',
      type: 'heading',
      level: 2,
      text: '23. Brand Marketing vs Performance Marketing',
    },
    {
      id: 'b12-147',
      type: 'paragraph',
      text: 'These two approaches are often treated as competitors. That is a mistake.',
    },
    {
      id: 'b12-148',
      type: 'compare',
      leftTitle: 'Brand Marketing',
      leftTone: 'blue',
      leftItems: [
        'Focuses on building: Awareness, Recognition, Associations, Trust, Preference, Long-term brand strength.',
      ],
      rightTitle: 'Performance Marketing',
      rightTone: 'green',
      rightItems: [
        'Focuses on measurable actions: Clicks, Enquiries, Sign-ups, Purchases, App installations.',
      ],
    },
    {
      id: 'b12-149',
      type: 'paragraph',
      text: "Consider a company that invests only in short-term conversion advertisements: it may generate purchases, but struggle to develop strong brand recognition. Another company invests only in brand awareness, but fails to make purchasing easy. Both approaches have weaknesses. Think of them as complementary. Brand activity helps establish long-term customer preference. Performance activity helps convert relevant demand into measurable action. Google's Modern Brand Measurement Playbook discusses the importance of evaluating both immediate marketing outcomes and longer-term brand effects. **Founder lesson:** Do not judge every marketing investment by the same short-term metric.",
    },

    {
      id: 'b12-150',
      type: 'heading',
      level: 2,
      text: 'PART 10 — REAL BUSINESS CASE STUDIES',
    },
    {
      id: 'b12-151',
      type: 'paragraph',
      text: "Now let's learn from actual businesses. I do not want you to memorise famous brand names. I want you to understand the marketing decisions behind them.",
    },
    {
      id: 'b12-152',
      type: 'example',
      company: 'Nike',
      title: '24. Case Study 1 — Nike: Selling More Than a Product',
      text: 'Nike is a global sportswear company whose business includes footwear, apparel, equipment and related services. Its marketing approach has historically connected products with sports, performance, athletes, culture and personal achievement.\n\nThink about the difference: A company could simply advertise, "Buy these running shoes. They are comfortable." A brand can also communicate a broader idea: "Push your limits. Challenge yourself. Keep moving." The product remains important, but the communication connects the offering with a larger customer motivation. Nike\'s corporate reporting describes a strategy involving innovative products, deep consumer connections and customer experiences through digital platforms and retail.\n\nWhat should you learn?\n• 1. A brand can communicate a larger purpose or aspiration.\n• 2. Product innovation must support the promise.\n• 3. Marketing should connect with the audience\'s interests.\n• 4. Digital and physical experiences can reinforce brand relationships.\n\nDo not copy Nike\'s advertising budget. Learn how the company connects product, identity, communication and customer experience.',
    },
    {
      id: 'b12-153',
      type: 'example',
      company: 'Nykaa',
      title: '25. Case Study 2 — Nykaa: Content, Commerce and Community',
      text: 'Nykaa was founded by Falguni Nayar and began as a digital-first beauty and personal care platform. One interesting element of its business development is the relationship between product discovery, educational content, online shopping and physical retail. Its company information describes its use of content, tutorials, communities, online platforms and physical beauty destinations.\n\nIts annual report presents a business flywheel connecting:\n• 1. Rich content and omnichannel presence.\n• 2. Consumer traffic and engagement.\n• 3. Improved experience and wider discovery.\n• 4. More transactions.\n\nWhy is this interesting? A customer may not know which skincare product is suitable for them. Useful educational content can help the customer understand products, create opportunities for discovery, convert interest into a convenient transaction, and encourage repeat purchases.\n\nWhat should you learn? Marketing can become part of the product experience. Instead of asking only how to advertise a product, ask: "How can we help customers discover, understand and confidently choose the right product?"',
    },
    {
      id: 'b12-154',
      type: 'example',
      company: 'Zomato',
      title:
        '26. Case Study 3 — Zomato: Building a Recognisable Consumer Experience',
      text: 'Zomato began as a restaurant discovery platform and evolved into a major food-tech business connecting customers, restaurants and delivery partners. The company\'s stated mission is "Better food for more people." Its public company information highlights customer experience, local understanding and the network of participants involved in its business.\n\nMarketing lessons:\n• 1. A clear customer proposition: The customer should understand what problem the service solves.\n• 2. Convenience as value: The experience of discovering and ordering food is central to the offering.\n• 3. Consistent digital touchpoints: The application, communications and customer interactions influence brand perception.\n• 4. Local relevance: Food preferences and restaurant availability differ across locations.\n\nFounder lesson: Marketing is not limited to communication. The experience delivered through the product itself can become a major part of brand perception.',
    },
    {
      id: 'b12-155',
      type: 'example',
      company: 'Fevicol',
      title: '27. Case Study 4 — Fevicol: Distinctive Communication',
      text: 'Fevicol, a brand associated with adhesives in India, is widely recognised for memorable advertising built around the idea of strong bonding. Its advertisements have often used humour and visual storytelling to make the product benefit memorable.\n\nWhat makes this interesting? The company is communicating a technical product benefit through a simple creative idea, using recognisable situations and memorable demonstrations rather than relying entirely on product specifications.\n\nWhat should you learn?\n• A clear message is often more powerful than a complicated one.\n• Creativity should reinforce the product\'s actual benefit.\n• Consistent communication can help customers remember a brand.\n• Advertising should create memory, not just temporary attention.\n\nThis is an illustrative marketing lesson, not a claim that every Fevicol campaign has had the same result.',
    },

    {
      id: 'b12-156',
      type: 'heading',
      level: 2,
      text: 'PART 11 — MARKETING MISTAKES AND ETHICAL RESPONSIBILITY',
    },
    {
      id: 'b12-157',
      type: 'heading',
      level: 2,
      text: '28. Ten Marketing Mistakes Founders Should Avoid',
    },
    {
      id: 'b12-158',
      type: 'paragraph',
      text: "Let's be practical. A founder can waste a significant amount of money by misunderstanding marketing.",
    },
    {
      id: 'b12-159',
      type: 'cards',
      items: [
        {
          title: '1. Marketing without customer understanding',
          description:
            'Promoting a product without understanding who actually needs it.',
        },
        {
          title: '2. Trying to target everybody',
          description: 'An unclear audience often leads to unclear messaging.',
        },
        {
          title: '3. Copying competitors',
          description:
            'Their strategy may depend on resources, positioning or customers that your business does not have.',
        },
        {
          title: '4. Confusing followers with customers',
          description:
            'A large social media following does not automatically mean commercial success.',
        },
        {
          title: '5. Depending entirely on discounts',
          description:
            'Constant discounting can damage margins and brand positioning.',
        },
        {
          title: '6. Ignoring product quality',
          description:
            'Strong advertising cannot permanently hide a poor experience.',
        },
        {
          title: '7. Choosing channels without a strategy',
          description:
            'A popular platform is not necessarily the right platform.',
        },
        {
          title: '8. Making unrealistic promises',
          description:
            'Exaggerated claims can damage customer trust and create legal or regulatory problems.',
        },
        {
          title: '9. Measuring only short-term results',
          description:
            'Brand strength and customer relationships may take time to develop.',
        },
        {
          title: '10. Ignoring existing customers',
          description:
            'Acquiring new customers while neglecting existing ones can undermine long-term growth.',
        },
      ],
    },

    {
      id: 'b12-160',
      type: 'heading',
      level: 2,
      text: '29. Ethical Marketing: Trust Is a Business Asset',
    },
    {
      id: 'b12-161',
      type: 'paragraph',
      text: 'Marketing gives businesses the ability to influence customer decisions. That creates responsibility. A professional marketer should:',
    },
    {
      id: 'b12-162',
      type: 'list',
      style: 'bullet',
      items: [
        'Communicate product claims honestly.',
        'Avoid fake testimonials and reviews.',
        'Respect customer privacy and consent.',
        'Avoid misleading pricing and hidden conditions.',
        'Disclose paid partnerships appropriately.',
        'Avoid exploiting vulnerable customers.',
        'Use accurate product demonstrations.',
        'Follow applicable advertising and consumer protection laws.',
      ],
    },
    {
      id: 'b12-163',
      type: 'paragraph',
      text: 'In India, businesses should pay particular attention to the applicable Consumer Protection Act, 2019, CCPA guidelines on misleading advertisements and endorsements, and the ASCI Code. For digital advertising and personal data, applicable privacy and platform requirements must also be considered.',
    },
    {
      id: 'b12-164',
      type: 'note',
      label: 'ETHICAL RULE',
      text: '**A brand should never promise something that its business cannot consistently deliver.**',
    },

    {
      id: 'b12-165',
      type: 'heading',
      level: 2,
      text: 'PART 12 — BUILD YOUR OWN MARKETING STRATEGY',
    },
    {
      id: 'b12-166',
      type: 'paragraph',
      text: "Now, Founder, we have studied marketing concepts, brand frameworks, company cases and performance metrics. Let's bring them together.",
    },
    {
      id: 'b12-167',
      type: 'heading',
      level: 2,
      text: '30. The EPEEX M.A.R.K.E.T. Framework',
    },
    {
      id: 'b12-168',
      type: 'paragraph',
      text: 'I want to introduce a practical framework for building a marketing strategy. This is an original EPEEX learning framework, inspired by established marketing management principles. It is not a separately validated academic model.',
    },
    {
      id: 'b12-169',
      type: 'cards',
      items: [
        {
          title: 'M — Market',
          description:
            'Understand the market, category and available opportunities.',
        },
        {
          title: 'A — Audience',
          description:
            'Identify your target customers and understand their needs.',
        },
        {
          title: 'R — Reason to Choose',
          description: 'Define your value proposition and differentiation.',
        },
        {
          title: 'K — Knowledge of Brand',
          description:
            'Decide the identity, positioning, personality and message you want to build.',
        },
        {
          title: 'E — Execution',
          description:
            'Select marketing channels, campaigns, resources and communication methods.',
        },
        {
          title: 'T — Tracking',
          description:
            'Measure performance, customer response and business outcomes.',
        },
      ],
    },
    {
      id: 'b12-170',
      type: 'flow',
      title: 'Remember the sequence:',
      steps: [
        { label: 'Market' },
        { label: 'Audience' },
        { label: 'Reason' },
        { label: 'Knowledge' },
        { label: 'Execution' },
        { label: 'Tracking' },
      ],
    },
    {
      id: 'b12-171',
      type: 'paragraph',
      text: 'Use it as a practical checklist, not a replacement for research or judgment.',
    },

    {
      id: 'b12-172',
      type: 'heading',
      level: 2,
      text: '31. Build a One-Page Marketing Strategy',
    },
    {
      id: 'b12-173',
      type: 'paragraph',
      text: 'Before launching any marketing campaign, complete this document.',
    },
    {
      id: 'b12-174',
      type: 'table',
      headers: ['Strategic area', 'Your decision'],
      rows: [
        ['Business name', 'What is your brand called?'],
        ['Product or service', 'What do you offer?'],
        ['Target audience', 'Who should choose you?'],
        ['Customer need', 'What problem or desire do you address?'],
        ['Value proposition', 'What meaningful value do you provide?'],
        ['Positioning', 'What should customers remember?'],
        ['Brand personality', 'How should your business communicate?'],
        ['Marketing channels', 'Where will you reach customers?'],
        ['Campaign objective', 'What result do you want?'],
        ['Budget', 'How much can you responsibly invest?'],
        ['KPIs', 'How will you measure performance?'],
      ],
    },
    {
      id: 'b12-175',
      type: 'paragraph',
      text: 'Do not treat this as a formality. This one-page document should help you make better marketing decisions.',
    },

    {
      id: 'b12-176',
      type: 'heading',
      level: 2,
      text: 'PART 13 — FOUNDER CHALLENGE: Build a Marketing & Brand Strategy for a Real Business',
    },
    {
      id: 'b12-177',
      type: 'callout',
      variant: 'application',
      title: 'Founder Challenge — Build a Marketing & Brand Strategy for a Real Business',
      text: 'Founder, this is your practical assignment. Do not create a fictional multinational corporation with an unlimited budget — choose a real business idea you could realistically develop (a local retail business, pharmacy/healthcare business, online education platform, clothing brand, digital service company, food business, or software startup).\n\n• Task 1 — Define Your Market: Identify the industry, market category and relevant customer segment.\n• Task 2 — Select Your Target Audience: Describe your ideal customer (demographics, location, interests, behaviour and needs).\n• Task 3 — Develop Your Positioning: Write one clear positioning statement explaining who you serve, what you offer, what makes you different, and why customers should believe you.\n• Task 4 — Create Your Brand Identity: Decide brand name, brand purpose, brand personality, brand voice, core message, and visual identity direction.\n• Task 5 — Develop Your Marketing Mix: Define Product, Price, Place, and Promotion (plus People, Process, and Physical Evidence for a service).\n• Task 6 — Build a 30-Day Marketing Campaign: Choose channels and plan campaign objective, audience, core message, content ideas, budget, expected outcome, and measurement method.\n• Task 7 — Define Your Marketing Metrics: Choose at least five relevant metrics (e.g., reach, website visits, qualified enquiries, conversion rate, CAC, repeat purchase rate, retention) connected to your actual objective.\n• Final Submission: Create a document titled "My First Marketing & Brand Strategy" connecting all decisions into one coherent business strategy.',
    },

    {
      id: 'b12-178',
      type: 'heading',
      level: 2,
      text: 'FINAL FOUNDER PERSPECTIVE',
    },
    {
      id: 'b12-179',
      type: 'paragraph',
      text: 'Founder, before we close this module, I want to leave you with a different way of looking at marketing. Think about this: You can build an excellent product and still fail to attract customers. You can spend thousands on advertising and still fail to build trust. You can become popular on social media and still struggle to generate revenue. And you can have a recognisable brand but lose customers because the actual experience does not match the promise.',
    },
    {
      id: 'b12-180',
      type: 'paragraph',
      text: 'That is why marketing requires more than creativity. It requires customer understanding, strategic thinking, communication, financial discipline, consistency and execution.',
    },
    {
      id: 'b12-181',
      type: 'note',
      label: 'FOUNDER TRUTH',
      text: 'I want you to remember one final thought: **A product gives customers something to buy. Marketing gives them a reason to notice it. A brand gives them something to remember. A consistent experience gives them a reason to return.** Your job as a founder is to build all four.',
    },
    {
      id: 'b12-182',
      type: 'paragraph',
      text: "You have now completed Module 12 — Marketing & Branding. In our next module, we will move from creating customer interest to understanding how businesses turn opportunities into actual purchases: **Module 13 — Sales & Acquisition.** I'll see you in the next module, Founder!",
    },
  ],
  summary: [
    'Marketing begins with customer value.',
    'Positioning gives customers a reason to remember you.',
    'Branding creates recognisable meaning and expectations.',
    'Marketing channels should match your audience.',
    'Great communication must be supported by a great experience.',
    'Marketing should be measured against business objectives.',
    'Trust is more valuable than misleading attention.',
  ],
  references: [],
};
