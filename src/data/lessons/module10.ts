import { Lesson } from '../../types';

export const MODULE_10_CONTENT: Partial<Lesson> = {
  title:
    "Competitive Strategy: Don't Just Compete. Build an Advantage That Others Struggle to Copy.",
  contentBlocks: [
    {
      id: 'b10-1',
      type: 'objectives',
      items: [
        'Distinguish direct, indirect, and substitute competitors and understand what competitive advantage really means.',
        "Analyse industry forces using Michael Porter's Five Forces framework.",
        "Choose between Porter's Generic Strategies (Cost Leadership, Differentiation, Focus) and understand strategic trade-offs.",
        'Craft a clear Strategic Positioning statement and apply Blue Ocean Strategy (Four Actions & Strategy Canvas).',
        "Identify operational advantages inside Porter's Value Chain and build durable Economic Moats and Network Effects.",
        'Evaluate strategic capabilities with VRIO and learn from real-world case studies (D-Mart, Lijjat Papad, Southwest Airlines, Reliance Jio).',
        "Apply Richard Rumelt's Strategy Kernel, Playing to Win, Game Theory, Asymmetric Strategy, and the EPEEX A.D.V.A.N.T.A.G.E. framework.",
      ],
    },
    {
      id: 'b10-2',
      type: 'heading',
      level: 2,
      text: 'Welcome to a Higher Level of Business Thinking, Founder!',
    },
    {
      id: 'b10-3',
      type: 'paragraph',
      text: 'Let me begin with a situation.',
    },
    {
      id: 'b10-4',
      type: 'paragraph',
      text: 'Imagine you start a small company with five employees. You have limited money, limited brand recognition and almost no market presence.',
    },
    {
      id: 'b10-5',
      type: 'paragraph',
      text: 'Across the street, there is a company with:',
    },
    {
      id: 'b10-6',
      type: 'list',
      style: 'bullet',
      items: [
        '500 employees.',
        '20 years of industry experience.',
        'A large customer base.',
        'An established distribution network.',
        'A significant marketing budget.',
      ],
    },
    {
      id: 'b10-7',
      type: 'paragraph',
      text: 'How will you compete? Will you reduce your prices? Will you copy its products? Will you spend more on advertising? Will you hire more employees? Or will you find a completely different way to win?',
    },
    {
      id: 'b10-8',
      type: 'paragraph',
      text: 'This is where competitive strategy begins. A founder who understands only products and marketing may spend years trying to become better than competitors at everything. A founder who understands strategy asks a much more powerful question:',
    },
    {
      id: 'b10-9',
      type: 'note',
      label: 'STRATEGIC QUESTION',
      text: '**What can we do differently that creates meaningful value for customers and gives competitors a difficult position to challenge?**',
    },
    {
      id: 'b10-10',
      type: 'paragraph',
      text: "I'm Satyajit Das, and welcome to Module 10 of EPEEX.",
    },
    {
      id: 'b10-11',
      type: 'paragraph',
      text: "In our previous modules, we learned how to identify opportunities, understand customers, design business models, build lean businesses and develop products. Now we're going to understand how companies compete, why some companies consistently outperform others and how a small business can build an advantage without having the biggest budget.",
    },
    {
      id: 'b10-12',
      type: 'paragraph',
      text: "Our learning will draw from Michael Porter's *Competitive Strategy*, *Competitive Advantage*, Richard Rumelt's *Good Strategy/Bad Strategy*, Chan Kim and Renée Mauborgne's *Blue Ocean Strategy*, Roger Martin and A.G. Lafley's *Playing to Win*, and the strategic ideas in *7 Powers* by Hamilton Helmer.",
    },
    {
      id: 'b10-13',
      type: 'paragraph',
      text: 'This is not a module about copying famous companies. It is about learning how to think like the people who make the decisions that determine whether a company wins, survives or disappears.',
    },

    {
      id: 'b10-14',
      type: 'heading',
      level: 2,
      text: 'PART I — UNDERSTANDING THE GAME',
    },
    {
      id: 'b10-15',
      type: 'heading',
      level: 2,
      text: '1. Competition Is Not What Most Founders Think',
    },
    {
      id: 'b10-16',
      type: 'paragraph',
      text: "Let's take a simple example. Imagine there are three tea shops in the same locality.",
    },
    {
      id: 'b10-17',
      type: 'cards',
      items: [
        {
          title: 'Tea Shop A',
          description:
            'Sells tea at ₹10. Competes mainly on price. May attract price-sensitive customers.',
        },
        {
          title: 'Tea Shop B',
          description:
            'Sells tea at ₹15. Offers consistent taste, cleanliness and quick service. May attract students and office workers who value convenience and consistency.',
        },
        {
          title: 'Tea Shop C',
          description:
            'Sells tea at ₹30. Offers premium tea varieties, comfortable seating and a specialised experience. May attract customers who want a premium experience.',
        },
      ],
    },
    {
      id: 'b10-18',
      type: 'paragraph',
      text: 'All three sell tea. But they are not necessarily competing for exactly the same customer or providing the same value. The important lesson is that competition is not simply about selling the same category of product. It is about how customers compare available alternatives.',
    },
    {
      id: 'b10-19',
      type: 'heading',
      level: 3,
      text: 'Direct and Indirect Competition',
    },
    {
      id: 'b10-20',
      type: 'compare',
      leftTitle: 'Direct Competitors',
      leftTone: 'rose',
      leftItems: [
        'Businesses offering similar products or services to similar customers.',
        'Example: Two local pharmacies competing for customers in the same neighbourhood.',
      ],
      rightTitle: 'Indirect Competitors',
      rightTone: 'blue',
      rightItems: [
        'Businesses solving the same customer problem through different solutions.',
        'Example: A customer who wants to learn business skills could choose a paid online course, a book, YouTube, a mentor, a college programme, or an AI learning tool.',
        "These are different offerings, but they compete for the customer's time, attention and learning budget.",
      ],
    },
    {
      id: 'b10-21',
      type: 'note',
      label: 'STRATEGIC LESSON',
      text: 'Never analyse only the businesses that look like yours. Ask: **"Which alternatives could make my product unnecessary?"** That question often reveals more competition than a simple list of similar companies.',
    },

    {
      id: 'b10-22',
      type: 'heading',
      level: 2,
      text: '2. The Real Objective: Competitive Advantage',
    },
    {
      id: 'b10-23',
      type: 'paragraph',
      text: "A company has a competitive advantage when it can create superior value or achieve superior economic performance relative to relevant competitors in a way that can be sustained. Let's understand with a practical example. Imagine two online businesses selling similar products. Both charge ₹500.",
    },
    {
      id: 'b10-24',
      type: 'compare',
      leftTitle: 'Business A',
      leftTone: 'rose',
      leftItems: [
        'Spends ₹150 to acquire each customer.',
        'Has high delivery costs.',
        'Experiences frequent returns.',
        'Depends heavily on discounts.',
      ],
      rightTitle: 'Business B',
      rightTone: 'green',
      rightItems: [
        'Has a strong referral network.',
        'Acquires customers at a lower cost.',
        'Has efficient fulfilment.',
        'Receives more repeat purchases.',
      ],
    },
    {
      id: 'b10-25',
      type: 'paragraph',
      text: 'Even if both sell at the same price, Business B may have a stronger competitive position. Why? Because its system is more difficult to compete against economically.',
    },
    {
      id: 'b10-26',
      type: 'heading',
      level: 3,
      text: 'Five Sources of Competitive Advantage',
    },
    {
      id: 'b10-27',
      type: 'cards',
      items: [
        {
          title: '1. Cost Advantage',
          description:
            'You can provide comparable value at a lower cost because your operating system is more efficient.',
        },
        {
          title: '2. Differentiation Advantage',
          description:
            'Customers prefer your offering because it provides a distinctive benefit.',
        },
        {
          title: '3. Distribution Advantage',
          description:
            'You can reach customers more effectively than competitors.',
        },
        {
          title: '4. Trust and Brand Advantage',
          description:
            'Customers are more confident choosing your company.',
        },
        {
          title: '5. Capability Advantage',
          description:
            'Your organisation possesses skills, technology, processes or relationships that competitors find difficult to reproduce.',
        },
      ],
    },
    {
      id: 'b10-28',
      type: 'paragraph',
      text: 'These advantages can overlap. A strong company often develops several reinforcing advantages rather than depending on only one.',
    },

    {
      id: 'b10-29',
      type: 'heading',
      level: 2,
      text: "3. Michael Porter's Five Forces: Understand the Entire Competitive Battlefield",
    },
    {
      id: 'b10-30',
      type: 'paragraph',
      text: "Michael Porter's Five Forces is one of the most influential frameworks in competitive strategy. It helps analyse the forces that influence competition and the distribution of economic value within an industry. The five forces are: 1. Competitive rivalry. 2. Threat of new entrants. 3. Bargaining power of buyers. 4. Bargaining power of suppliers. 5. Threat of substitutes.",
    },
    {
      id: 'b10-31',
      type: 'heading',
      level: 3,
      text: 'Force 1 — Competitive Rivalry',
    },
    {
      id: 'b10-32',
      type: 'paragraph',
      text: 'How intensely do existing businesses compete? Imagine five companies selling similar products to the same customers. If customers can easily switch between them, and companies continuously reduce prices to attract buyers, competition may become intense.',
    },
    {
      id: 'b10-33',
      type: 'list',
      style: 'bullet',
      items: [
        'There are many competitors.',
        'Products are difficult to differentiate.',
        'Market growth is slow.',
        'Customers can switch easily.',
        'Companies have high fixed costs.',
        "Competitors repeatedly respond to each other's pricing.",
      ],
    },
    {
      id: 'b10-34',
      type: 'paragraph',
      text: '**Founder question:** What makes customers choose your business instead of the next available option?',
    },
    {
      id: 'b10-35',
      type: 'heading',
      level: 3,
      text: 'Force 2 — Threat of New Entrants',
    },
    {
      id: 'b10-36',
      type: 'paragraph',
      text: 'How easily can a new company enter your market? Imagine opening a small online clothing store. The initial barriers may be relatively low. You can source products, build a website and start selling. Now compare this with entering commercial aircraft manufacturing. The investment, engineering expertise, regulatory requirements, manufacturing capabilities and supplier relationships create much higher barriers.',
    },
    {
      id: 'b10-37',
      type: 'chips',
      label: 'Common barriers to entry include:',
      items: [
        'Capital requirements',
        'Regulatory requirements',
        'Brand trust',
        'Technology',
        'Distribution access',
        'Economies of scale',
        'Customer switching costs',
        'Established supplier relationships',
      ],
    },
    {
      id: 'b10-38',
      type: 'paragraph',
      text: 'A market with easy entry may attract new competitors whenever attractive profits appear.',
    },
    {
      id: 'b10-39',
      type: 'heading',
      level: 3,
      text: 'Force 3 — Bargaining Power of Buyers',
    },
    {
      id: 'b10-40',
      type: 'paragraph',
      text: 'How much power do customers have over price and terms? Imagine you sell a standard product that is available from 20 other suppliers. A large customer can compare prices and demand discounts. But imagine your product is highly specialised and difficult to replace. The customer may have fewer alternatives.',
    },
    {
      id: 'b10-41',
      type: 'list',
      style: 'bullet',
      items: [
        'Customers have many alternatives.',
        'Switching costs are low.',
        'Products are similar.',
        'Customers purchase in large quantities.',
        'Customers can produce the offering themselves.',
      ],
    },
    {
      id: 'b10-42',
      type: 'paragraph',
      text: '**Founder question:** If your largest customer leaves tomorrow, how much damage will your business experience?',
    },
    {
      id: 'b10-43',
      type: 'heading',
      level: 3,
      text: 'Force 4 — Bargaining Power of Suppliers',
    },
    {
      id: 'b10-44',
      type: 'paragraph',
      text: 'How much influence do suppliers have over your business? Imagine you manufacture a product that requires a specialised component. Only two suppliers can provide it. If one supplier increases prices or delays delivery, your business may face serious problems.',
    },
    {
      id: 'b10-45',
      type: 'list',
      style: 'bullet',
      items: [
        'There are few alternative suppliers.',
        'The supplied input is specialised.',
        'Switching suppliers is expensive.',
        'The supplier can sell directly to your customers.',
        'Your company depends heavily on one supplier.',
      ],
    },
    {
      id: 'b10-46',
      type: 'paragraph',
      text: '**Founder question:** Does your business control its critical inputs, or does another organisation control an essential part of your success?',
    },
    {
      id: 'b10-47',
      type: 'heading',
      level: 3,
      text: 'Force 5 — Threat of Substitutes',
    },
    {
      id: 'b10-48',
      type: 'paragraph',
      text: 'This is one of the most overlooked competitive forces. A substitute is a different product or service that satisfies a similar customer need.',
    },
    {
      id: 'b10-49',
      type: 'table',
      headers: ['Customer need', 'Possible alternatives'],
      rows: [
        ['Travel locally', 'Bus, metro, taxi, bicycle'],
        ['Learn a skill', 'Course, book, mentor, free video'],
        ['Transfer money', 'Bank transfer, UPI, cash'],
        ['Communicate', 'Email, messaging, phone call'],
        ['Buy food', 'Restaurant, home cooking, delivery'],
      ],
    },
    {
      id: 'b10-50',
      type: 'paragraph',
      text: "Your competitor may not be another company selling the same product. It may be an entirely different way of solving the customer's problem.",
    },
    {
      id: 'b10-51',
      type: 'heading',
      level: 3,
      text: 'The Five Forces: Strategic Interpretation',
    },
    {
      id: 'b10-52',
      type: 'table',
      headers: ['Force', 'What you should investigate'],
      rows: [
        ['Rivalry', 'How intense is competition?'],
        ['New entrants', 'How easily can others enter?'],
        ['Buyer power', 'How much control do customers have?'],
        ['Supplier power', 'How much control do suppliers have?'],
        ['Substitutes', 'What other solutions can replace yours?'],
      ],
    },
    {
      id: 'b10-53',
      type: 'note',
      label: 'FIVE FORCES PRINCIPLE',
      text: '**Important:** Five Forces is not a simple scoring game. The purpose is to understand **why competition affects profitability** and **how your strategic position can respond to those pressures**.',
    },

    {
      id: 'b10-54',
      type: 'heading',
      level: 2,
      text: 'PART II — CHOOSING HOW TO WIN',
    },
    {
      id: 'b10-55',
      type: 'heading',
      level: 2,
      text: "4. Porter's Generic Strategies: You Cannot Win Every Battle",
    },
    {
      id: 'b10-56',
      type: 'paragraph',
      text: 'Michael Porter identified three broad competitive strategies: 1. Cost leadership. 2. Differentiation. 3. Focus. These describe different ways of establishing a competitive position.',
    },
    {
      id: 'b10-57',
      type: 'heading',
      level: 3,
      text: 'A. Cost Leadership',
    },
    {
      id: 'b10-58',
      type: 'paragraph',
      text: 'The company aims to operate at a lower cost than competitors while serving a broad market. It does not necessarily mean selling the cheapest product at any cost. It means developing an operating system that enables competitive pricing and attractive economics.',
    },
    {
      id: 'b10-59',
      type: 'example',
      company: 'D-Mart',
      title: 'Example: D-Mart',
      text: 'D-Mart is an important Indian example. Its annual reporting describes an Everyday Low Cost / Everyday Low Price approach. Rather than depending only on temporary discounts, its strategy emphasises procurement and operational efficiency to offer everyday value.\n\nThink about what this means strategically. A retailer cannot simply announce low prices. It needs:\n• Efficient procurement.\n• Strong supplier relationships.\n• Cost discipline.\n• Inventory management.\n• Suitable store locations.\n• Operational consistency.\n\nThe low-price promise must be supported by the entire business system.',
    },
    {
      id: 'b10-60',
      type: 'note',
      label: 'PRICING REALITY',
      text: '**Lesson:** A price advantage without a **cost advantage** can become a **financial problem**.',
    },
    {
      id: 'b10-61',
      type: 'heading',
      level: 3,
      text: 'B. Differentiation',
    },
    {
      id: 'b10-62',
      type: 'paragraph',
      text: 'A company offers something customers perceive as meaningfully different and valuable. Differentiation can come from:',
    },
    {
      id: 'b10-63',
      type: 'chips',
      items: [
        'Product quality',
        'Design',
        'Reliability',
        'Brand identity',
        'Customer experience',
        'Technology',
        'Distribution',
        'Specialised expertise',
        'Service quality',
      ],
    },
    {
      id: 'b10-64',
      type: 'example',
      company: 'Dyson',
      title: 'Example: Dyson',
      text: 'Dyson built its product identity around engineering, design and product performance. The strategic point is not simply that its products look different. It is that the company attempts to make specific product capabilities central to its customer proposition. A customer may choose a product because of the value of those differences, even when cheaper alternatives exist.',
    },
    {
      id: 'b10-65',
      type: 'heading',
      level: 3,
      text: 'C. Focus Strategy',
    },
    {
      id: 'b10-66',
      type: 'paragraph',
      text: 'A company concentrates on a narrower customer segment or market rather than trying to serve everyone. There are two broad approaches: Cost focus and Differentiation focus. Imagine a company selling software exclusively to independent dental clinics. Instead of developing a general business platform for every industry, it specialises in the workflows of dental practices. This narrow focus may help the company understand a specific customer group more deeply.',
    },
    {
      id: 'b10-67',
      type: 'heading',
      level: 3,
      text: 'The Three Strategies Compared',
    },
    {
      id: 'b10-68',
      type: 'table',
      headers: ['Strategy', 'Main question'],
      rows: [
        ['Cost leadership', 'How can we operate more efficiently?'],
        ['Differentiation', 'Why should customers prefer our offering?'],
        ['Focus', 'Which specific market can we serve exceptionally well?'],
      ],
    },
    {
      id: 'b10-69',
      type: 'heading',
      level: 3,
      text: 'A Warning About Being Everything',
    },
    {
      id: 'b10-70',
      type: 'paragraph',
      text: 'A business that promises the lowest price, highest quality, fastest delivery, maximum customisation and premium service may find it difficult to support every promise simultaneously. Strategy requires choices. You must understand what you will prioritise and what you will deliberately not prioritise.',
    },

    {
      id: 'b10-71',
      type: 'heading',
      level: 2,
      text: '5. Strategy Is About What You Choose NOT to Do',
    },
    {
      id: 'b10-72',
      type: 'paragraph',
      text: "This is one of the most important lessons from Michael Porter's work. Many founders believe strategy means making a long list of things they want to accomplish. But a strategy also defines what the company will not do.",
    },
    {
      id: 'b10-73',
      type: 'paragraph',
      text: 'Imagine you operate a small software company. You could offer: Website development, Mobile applications, Graphic design, Video editing, Digital marketing, Accounting software, ERP implementation, IT consulting. Sounds attractive. But if you have a small team, offering everything may reduce your ability to become excellent at anything.',
    },
    {
      id: 'b10-74',
      type: 'paragraph',
      text: 'Now imagine you focus on building digital systems for small healthcare businesses. You develop specialised knowledge, reusable components, relevant workflows and a strong understanding of those customers. Your market becomes narrower, but your expertise becomes deeper.',
    },
    {
      id: 'b10-75',
      type: 'heading',
      level: 3,
      text: 'Strategic Trade-Offs',
    },
    {
      id: 'b10-76',
      type: 'paragraph',
      text: 'A trade-off means choosing one direction while accepting that you cannot maximise every competing objective.',
    },
    {
      id: 'b10-77',
      type: 'list',
      style: 'bullet',
      items: [
        'Premium quality versus lowest possible price.',
        'High customisation versus standardised delivery.',
        'Fast expansion versus careful operational control.',
        'Broad market coverage versus specialised expertise.',
        'Free services versus paid premium support.',
      ],
    },
    {
      id: 'b10-78',
      type: 'paragraph',
      text: 'A trade-off is not necessarily a weakness. It can protect your competitive position.',
    },
    {
      id: 'b10-79',
      type: 'note',
      label: 'FOUNDER QUESTION',
      text: 'What will your business **deliberately refuse to do** so that it can become **exceptionally good at what matters most**?',
    },

    {
      id: 'b10-80',
      type: 'heading',
      level: 2,
      text: "6. Strategic Positioning: Own a Distinct Place in the Customer's Mind",
    },
    {
      id: 'b10-81',
      type: 'paragraph',
      text: 'Positioning is about establishing a distinctive and meaningful place for your business relative to available alternatives. Imagine three accounting software companies: Company A positions itself for large enterprises, Company B focuses on freelancers and independent professionals, and Company C specialises in small manufacturing businesses. All three may provide accounting software, but they are positioned differently.',
    },
    {
      id: 'b10-82',
      type: 'formula',
      label: 'THE POSITIONING STATEMENT',
      lines: [
        {
          label: 'Structure',
          expression:
            '"For [target customer], our company provides [distinctive value] because [reason to believe]."',
          tone: 'blue',
        },
        {
          label: 'Example',
          expression:
            '"For independent retail stores, our platform provides simple inventory visibility because it is designed around everyday stock-management workflows."',
          tone: 'green',
        },
      ],
    },
    {
      id: 'b10-83',
      type: 'paragraph',
      text: 'This is not a slogan. It is a strategic statement that should influence product design, pricing, sales, customer support and operations.',
    },
    {
      id: 'b10-84',
      type: 'list',
      style: 'numbered',
      items: [
        'Who exactly are we serving?',
        'Which problem or need are we prioritising?',
        'What makes our approach distinctive?',
        'Why should customers believe our promise?',
      ],
    },
    {
      id: 'b10-85',
      type: 'paragraph',
      text: 'If you cannot answer these questions clearly, your market position may be too vague.',
    },

    {
      id: 'b10-86',
      type: 'heading',
      level: 2,
      text: 'PART III — THINK BEYOND EXISTING COMPETITION',
    },
    {
      id: 'b10-87',
      type: 'heading',
      level: 2,
      text: '7. Blue Ocean Strategy: Stop Fighting in the Same Market',
    },
    {
      id: 'b10-88',
      type: 'paragraph',
      text: "Now let's move into a more advanced strategic perspective. Chan Kim and Renée Mauborgne introduced Blue Ocean Strategy. The central idea is that instead of competing directly within established market boundaries, companies can create new demand by changing the value offered to customers.",
    },
    {
      id: 'b10-89',
      type: 'compare',
      leftTitle: 'Red Ocean',
      leftTone: 'rose',
      leftItems: [
        'An existing market where companies compete for customers within established industry boundaries.',
      ],
      rightTitle: 'Blue Ocean',
      rightTone: 'blue',
      rightItems: [
        'A market space where a company creates new demand and makes traditional competition less relevant.',
      ],
    },
    {
      id: 'b10-90',
      type: 'example',
      company: 'Cirque du Soleil',
      title: 'A Simple Example: Cirque du Soleil',
      text: 'Traditional circuses often competed through animal performances, star performers, multiple acts, large travelling shows and family entertainment.\n\nCirque du Soleil redesigned the experience. It combined elements of theatre, music, artistic performance and circus entertainment. It did not simply try to become a better traditional circus. It created a different entertainment experience and attracted a different audience. The lesson is that strategic innovation can change the basis of competition.',
    },
    {
      id: 'b10-91',
      type: 'heading',
      level: 3,
      text: 'The Four Actions Framework',
    },
    {
      id: 'b10-92',
      type: 'cards',
      items: [
        {
          title: '1. Eliminate',
          description:
            'Which industry factors can be removed because customers no longer value them enough?',
        },
        {
          title: '2. Reduce',
          description:
            "Which factors can be reduced below the industry's standard?",
        },
        {
          title: '3. Raise',
          description:
            'Which factors should be raised well above the standard?',
        },
        {
          title: '4. Create',
          description:
            'Which new factors can be introduced that the industry has not offered?',
        },
      ],
    },
    {
      id: 'b10-93',
      type: 'example',
      company: 'Local Coaching Centre',
      title: 'Example: A Local Coaching Centre',
      text: 'Imagine traditional coaching centres compete through large classrooms, printed notes, long lectures, fixed schedules and large batches. A new education business could rethink the experience:\n• Eliminate: Unnecessary administrative complexity.\n• Reduce: Long, repetitive explanations.\n• Raise: Practical application and personalised feedback.\n• Create: Real business projects, founder simulations and structured progress tracking.\n\nThis does not automatically guarantee a successful business, but it gives the founder a different strategic direction to test.',
    },
    {
      id: 'b10-94',
      type: 'paragraph',
      text: 'Blue Ocean does not mean no competition forever. If your new approach becomes attractive, other companies may copy it. The challenge is to continue improving the value proposition and build capabilities that make the new position difficult to imitate.',
    },

    {
      id: 'b10-95',
      type: 'heading',
      level: 2,
      text: '8. The Strategy Canvas: Visualise How You Compete',
    },
    {
      id: 'b10-96',
      type: 'paragraph',
      text: 'A strategy canvas is a tool from Blue Ocean Strategy. It helps compare competing offerings across the factors customers value. Imagine three local fitness centres competing on monthly price, equipment quality, trainer support, flexible timings, personalisation and community experience.',
    },
    {
      id: 'b10-97',
      type: 'table',
      headers: ['Competitive factor', 'Gym A', 'Gym B', 'New concept'],
      rows: [
        ['Price', 'High', 'Medium', 'Medium'],
        ['Equipment', 'High', 'Medium', 'Low'],
        ['Trainer support', 'Medium', 'High', 'High'],
        ['Flexible timings', 'Low', 'Medium', 'High'],
        ['Personalisation', 'Low', 'Medium', 'High'],
        ['Community', 'Low', 'Low', 'High'],
      ],
    },
    {
      id: 'b10-98',
      type: 'paragraph',
      text: 'These ratings are illustrative, not research findings. The new concept is not trying to outperform every competitor on every dimension. It is choosing a different combination of value. A proper strategy canvas visualises these factors as competing value curves, helping identify where an offering is genuinely different.',
    },
    {
      id: 'b10-99',
      type: 'paragraph',
      text: '**Founder Exercise:** Choose five factors that matter to your target customer. Compare your business with three alternatives. Then ask: "Are we genuinely different, or are we simply offering the same things with a different logo?"',
    },

    {
      id: 'b10-100',
      type: 'heading',
      level: 2,
      text: '9. The Value Chain: Find Advantage Inside Your Operations',
    },
    {
      id: 'b10-101',
      type: 'paragraph',
      text: 'Competitive advantage does not come only from advertising, product features or pricing. It can come from how the entire organisation performs its activities. Michael Porter introduced the Value Chain framework to examine how business activities contribute to value and cost.',
    },
    {
      id: 'b10-102',
      type: 'heading',
      level: 3,
      text: 'Primary Activities',
    },
    {
      id: 'b10-103',
      type: 'cards',
      items: [
        {
          title: '1. Inbound Logistics',
          description: 'Receiving and storing inputs.',
        },
        {
          title: '2. Operations',
          description: 'Converting inputs into products or services.',
        },
        {
          title: '3. Outbound Logistics',
          description: 'Delivering products or services to customers.',
        },
        {
          title: '4. Marketing and Sales',
          description: 'Communicating value and generating purchases.',
        },
        {
          title: '5. Service',
          description: 'Supporting customers after purchase.',
        },
      ],
    },
    {
      id: 'b10-104',
      type: 'chips',
      label: 'Support Activities',
      items: [
        'Firm infrastructure',
        'Human resource management',
        'Technology development',
        'Procurement',
      ],
    },
    {
      id: 'b10-105',
      type: 'example',
      company: 'Small Bakery',
      title: 'Example: A Small Bakery',
      text: 'Imagine two bakeries sell similar cakes.\n\nBakery A buys ingredients from multiple suppliers without consistent standards, produces without demand planning, experiences high wastage and delivers late.\n\nBakery B standardises recipes, plans production based on order patterns, maintains supplier quality, organises delivery routes and collects customer feedback.\n\nBoth may sell similar cakes, but Bakery B may develop a stronger operating system. Its advantage is not one single feature — it is the fit between its activities.',
    },
    {
      id: 'b10-106',
      type: 'paragraph',
      text: '**Strategic Lesson:** Look for opportunities to improve the whole chain, not just one department. A better procurement system may improve product cost. A better production process may improve quality. A better delivery system may improve customer retention. A better service process may strengthen trust. Competitive advantage often emerges from how activities reinforce one another.',
    },

    {
      id: 'b10-107',
      type: 'heading',
      level: 2,
      text: 'PART IV — BUILDING AN ADVANTAGE THAT LASTS',
    },
    {
      id: 'b10-108',
      type: 'heading',
      level: 2,
      text: '10. The Economic Moat: Why Is It Difficult for Competitors to Copy You?',
    },
    {
      id: 'b10-109',
      type: 'paragraph',
      text: 'Warren Buffett popularised the idea of an economic moat: a durable advantage that helps protect a business from competitive attacks. Think about a castle. A castle needs protection around it. A business also needs advantages that make it difficult for competitors to take away its customers and profits. But a beautiful logo is not automatically a moat. A discount is not automatically a moat. A temporary trend is not automatically a moat.',
    },
    {
      id: 'b10-110',
      type: 'heading',
      level: 3,
      text: 'Seven Sources of Competitive Moat',
    },
    {
      id: 'b10-111',
      type: 'cards',
      items: [
        {
          title: '1. Brand',
          description:
            'Customers trust and recognise the company. Example: A customer may prefer an established brand because of confidence in quality and reliability.',
        },
        {
          title: '2. Network Effects',
          description:
            'The product becomes more valuable as more relevant users participate. Example: A marketplace can become more useful when it has more active buyers and sellers.',
        },
        {
          title: '3. Switching Costs',
          description:
            'Customers face meaningful time, money, effort or operational disruption when changing providers. Example: A business using deeply integrated enterprise software may find switching complicated.',
        },
        {
          title: '4. Cost Advantages',
          description:
            'A company has a structural cost advantage that competitors struggle to replicate.',
        },
        {
          title: '5. Efficient Scale',
          description:
            'A market may support only a limited number of economically viable competitors at a particular scale.',
        },
        {
          title: '6. Intangible Assets',
          description:
            'Patents, licences, proprietary technology, trademarks or other protected assets can create advantages.',
        },
        {
          title: '7. Process Power',
          description:
            'An organisation develops a complex operating capability that becomes difficult to copy.',
        },
      ],
    },
    {
      id: 'b10-112',
      type: 'paragraph',
      text: "These categories are informed by Hamilton Helmer's *7 Powers*, alongside broader competitive-strategy literature. They are useful ways to analyse durable advantage, not a guarantee that a company has an invincible moat.",
    },
    {
      id: 'b10-113',
      type: 'list',
      style: 'numbered',
      items: [
        'What makes customers stay?',
        'What makes competitors struggle?',
        'Does the advantage become stronger with scale or experience?',
        'Can another company reproduce it quickly?',
        'Does the advantage translate into better economics?',
      ],
    },
    {
      id: 'b10-114',
      type: 'paragraph',
      text: 'If the answer to the last two questions is weak, you may have a temporary advantage rather than a durable one.',
    },

    {
      id: 'b10-115',
      type: 'heading',
      level: 2,
      text: '11. Network Effects: When Growth Can Strengthen the Product',
    },
    {
      id: 'b10-116',
      type: 'paragraph',
      text: "Let's understand network effects in more detail. Imagine you create a marketplace for local tutors. At the beginning: five tutors and ten students — the platform may have limited value. Now imagine it grows to 500 tutors and 5,000 students. Students may have more choices, and tutors may have more opportunities to find students. The platform can become more useful as participation grows.",
    },
    {
      id: 'b10-117',
      type: 'heading',
      level: 3,
      text: 'Types of Network Effects',
    },
    {
      id: 'b10-118',
      type: 'cards',
      items: [
        {
          title: 'Direct Network Effects',
          description:
            'More users of the same type can increase value for other users. Example: Communication platforms where connecting with more relevant people can make the service more useful.',
        },
        {
          title: 'Indirect Network Effects',
          description:
            'Growth in one user group benefits another group. Example: More sellers may attract more buyers, and more buyers may attract more sellers.',
        },
        {
          title: 'Data Network Effects',
          description:
            'In certain products, additional usage can generate data that improves the service. However, this advantage depends on data quality, privacy, consent, governance and whether the learning genuinely improves the product.',
        },
      ],
    },
    {
      id: 'b10-119',
      type: 'heading',
      level: 3,
      text: 'The Cold Start Problem',
    },
    {
      id: 'b10-120',
      type: 'paragraph',
      text: 'A new marketplace faces a major challenge: Why will sellers join when there are no buyers? Why will buyers join when there are no sellers? A founder must solve this initial coordination problem.',
    },
    {
      id: 'b10-121',
      type: 'list',
      style: 'bullet',
      items: [
        'Start in one small geography.',
        'Focus on one specific category.',
        'Recruit supply before demand.',
        'Manually create the first successful transactions.',
        'Build a strong initial community.',
      ],
    },
    {
      id: 'b10-122',
      type: 'note',
      label: 'NETWORK RULE',
      text: '**Important:** More users do not always create more value. **Poor-quality users, spam, fraud and low-quality supply** can damage a network.',
    },

    {
      id: 'b10-123',
      type: 'heading',
      level: 2,
      text: '12. Strategic Capabilities: Develop Skills Competitors Cannot Easily Replicate',
    },
    {
      id: 'b10-124',
      type: 'paragraph',
      text: "A company's advantage can come from what it knows how to do exceptionally well. Imagine two logistics companies. Both use similar vehicles and software. But one has developed better route planning, stronger local relationships, more reliable delivery processes, better demand forecasting and faster issue resolution. These capabilities can reinforce each other.",
    },
    {
      id: 'b10-125',
      type: 'heading',
      level: 3,
      text: 'The VRIO Framework',
    },
    {
      id: 'b10-126',
      type: 'paragraph',
      text: "The VRIO framework is commonly associated with Jay Barney's resource-based view of competitive advantage. It evaluates resources and capabilities through four questions.",
    },
    {
      id: 'b10-127',
      type: 'cards',
      items: [
        {
          title: 'V — Valuable',
          description:
            'Does the capability help exploit an opportunity or reduce a threat?',
        },
        {
          title: 'R — Rare',
          description: 'Do relatively few competitors possess it?',
        },
        {
          title: 'I — Inimitable',
          description:
            'Is it difficult or costly for competitors to copy?',
        },
        {
          title: 'O — Organised',
          description:
            'Is the company organised to actually use the capability?',
        },
      ],
    },
    {
      id: 'b10-128',
      type: 'paragraph',
      text: 'Example: A specialised healthcare software company with deep understanding of clinic workflows, specialised implementation knowledge, strong relationships with healthcare professionals, and reliable software and support processes may be more difficult to reproduce than a basic software interface. But owning a resource is not enough — the organisation must use it effectively.',
    },
    {
      id: 'b10-129',
      type: 'note',
      label: 'FOUNDER INSIGHT',
      text: "Don't only ask what product you are building. Ask **what unique organisational capabilities you are developing while building it**. Your long-term advantage may be hidden inside the way your team learns and operates.",
    },

    {
      id: 'b10-130',
      type: 'heading',
      level: 2,
      text: 'PART V — STRATEGY IN THE REAL WORLD',
    },
    {
      id: 'b10-131',
      type: 'heading',
      level: 2,
      text: '13. Indian Business Case Studies: Different Ways to Win',
    },
    {
      id: 'b10-132',
      type: 'paragraph',
      text: "Let's study companies that demonstrate different forms of competitive strategy.",
    },
    {
      id: 'b10-133',
      type: 'example',
      company: 'D-Mart',
      title: 'Case Study A — D-Mart: Win Through Operational Discipline',
      text: "D-Mart's retail strategy is associated with Everyday Low Cost and Everyday Low Price. Its annual reporting explains how procurement and operational efficiency support its value-retailing approach. The important strategic insight is that low prices need an operating system behind them.\n\nConsider the activities: supplier relationships, product assortment, procurement, store operations, cost control and customer value. The company cannot rely on discounts alone.\n\nStrategic takeaway: A competitive position becomes powerful when the organisation's activities support the same promise.",
    },
    {
      id: 'b10-134',
      type: 'example',
      company: 'Lijjat Papad',
      title:
        'Case Study B — Lijjat Papad: A Small Beginning with a Distinct Organisational Model',
      text: 'Lijjat began in 1959 with seven women and a borrowed ₹80. Its official history describes its development as a women-led organisation focused on self-employment and quality production. The World Intellectual Property Organization has also documented its cooperative model and development.\n\nIts competitive strength was not based on a large advertising budget or advanced technology. It developed around a recognisable product, quality standards, a member-based organisation, distributed production, centralised quality and procurement practices, and a strong identity.\n\nThis is an extraordinary example because it demonstrates that competitive advantage can come from organisational design.\n\nStrategic takeaway: Your business structure and capabilities can become part of your differentiation.',
    },
    {
      id: 'b10-135',
      type: 'example',
      company: 'Southwest Airlines',
      title:
        'Case Study C — Southwest Airlines: Choosing a Different Operating System',
      text: "Southwest Airlines is widely studied for its focused low-cost operating model. Its historical strategy included choices around point-to-point service, operational simplicity, aircraft utilisation and a focused service proposition.\n\nThe lesson is not that every airline should copy Southwest. It is that an organisation's activities must support its chosen position. A company cannot simply announce that it is a low-cost airline while maintaining an operating system that creates high costs.\n\nStrategic takeaway: Strategy is a coordinated system of choices, not a slogan.",
    },
    {
      id: 'b10-136',
      type: 'example',
      company: 'Reliance Jio',
      title: 'Case Study D — Reliance Jio: Competing by Changing Market Economics',
      text: "Jio's entry into Indian telecommunications significantly changed the competitive environment. Its launch strategy brought aggressive pricing, digital services and large-scale network investment into the market. The strategic lesson is that a new entrant can change how an industry competes by combining infrastructure, pricing, technology and scale.\n\nHowever, aggressive pricing alone does not guarantee durable success. A business must build sustainable economics, service quality and customer value.\n\nStrategic takeaway: Sometimes competition changes not because a company copies existing players, but because it changes the basis on which the market competes.",
    },
    {
      id: 'b10-137',
      type: 'example',
      company: 'Local Diagnostic Centre',
      title: 'Case Study E — A Local Diagnostic Centre',
      text: 'Imagine two diagnostic centres in a small city. Centre A competes mainly on low prices. Centre B focuses on transparent reports, timely delivery, clear communication, home sample collection and reliable customer support. Centre B may attract customers who value reliability and convenience. It does not necessarily need to become the cheapest provider.\n\nStrategic takeaway: A small business can compete by understanding a particular customer need better than larger competitors.',
    },

    {
      id: 'b10-138',
      type: 'heading',
      level: 2,
      text: 'PART VI — THINK LIKE A STRATEGIST',
    },
    {
      id: 'b10-139',
      type: 'heading',
      level: 2,
      text: '14. Richard Rumelt: Good Strategy Is Not a Fancy Presentation',
    },
    {
      id: 'b10-140',
      type: 'paragraph',
      text: "Let's study an important idea from *Good Strategy/Bad Strategy* by Richard Rumelt. Many organisations create documents containing big ambitions, revenue targets, expansion plans, market leadership statements and motivational language. But these are not automatically strategies. Rumelt explains a useful three-part structure called the Strategy Kernel.",
    },
    {
      id: 'b10-141',
      type: 'cards',
      items: [
        {
          title: '1. Diagnosis',
          description:
            'What is the actual challenge? A good diagnosis identifies the central obstacle rather than listing every problem. Example: "Our small retail software business is losing customers because store owners find the setup process too complicated."',
        },
        {
          title: '2. Guiding Policy',
          description:
            'What overall approach will address the challenge? Example: "Focus on making the product exceptionally simple for independent retailers before expanding into advanced enterprise features."',
        },
        {
          title: '3. Coherent Actions',
          description:
            'What connected actions will execute the policy? Example: Simplify registration, reduce setup requirements, improve onboarding, provide guided product demonstrations, remove low-value features, and measure activation and retention.',
        },
      ],
    },
    {
      id: 'b10-142',
      type: 'paragraph',
      text: 'Notice how the actions support the same policy. That is the difference between a list of activities and a coherent strategy.',
    },
    {
      id: 'b10-143',
      type: 'table',
      headers: ['Bad strategy', 'Good strategy'],
      rows: [
        ['We want to be number one', 'We will serve a specific segment better'],
        ['Increase sales', 'Identify the main obstacle to sales'],
        ['Improve everything', 'Focus on the critical challenge'],
        ['Expand everywhere', 'Enter markets where our capabilities fit'],
        [
          'Become innovative',
          'Develop a specific capability that creates value',
        ],
      ],
    },
    {
      id: 'b10-144',
      type: 'note',
      label: 'STRATEGY LESSON',
      text: '**Founder lesson:** Strategy should explain **what you will do**, **why it matters** and **how your actions work together**.',
    },

    {
      id: 'b10-145',
      type: 'heading',
      level: 2,
      text: '15. Playing to Win: Five Strategic Choices',
    },
    {
      id: 'b10-146',
      type: 'paragraph',
      text: 'Roger Martin and A.G. Lafley developed the Strategy Choice Cascade in *Playing to Win*. It provides a practical way to turn ambition into strategic decisions.',
    },
    {
      id: 'b10-147',
      type: 'cards',
      items: [
        {
          title: 'Choice 1 — What Is Our Winning Aspiration?',
          description:
            'What does winning mean for your organisation? It should go beyond a generic statement like "become the best company." Example: "Become the most trusted inventory platform for independent pharmacies in our chosen markets."',
        },
        {
          title: 'Choice 2 — Where Will We Play?',
          description:
            'Choose customer segments, geography, product categories, distribution channels and market segments. You cannot serve every market equally well.',
        },
        {
          title: 'Choice 3 — How Will We Win?',
          description:
            'What is your competitive advantage? Examples: Easier implementation, better local support, specialised industry knowledge, lower total cost, more reliable service.',
        },
        {
          title: 'Choice 4 — What Capabilities Must We Have?',
          description:
            'Identify the capabilities necessary to deliver your strategy. Examples: Product development, customer onboarding, data management, sales execution, industry expertise.',
        },
        {
          title: 'Choice 5 — What Management Systems Are Required?',
          description:
            'How will you monitor whether the strategy is working? Examples: Customer retention, product adoption, service quality, cost performance, sales conversion, strategic review meetings.',
        },
      ],
    },
    {
      id: 'b10-148',
      type: 'paragraph',
      text: 'Understand the Cascade: The five choices are connected. If you change where you play, you may need to change how you win, which capabilities you need and how you measure performance. Strategy is a system of interdependent decisions.',
    },

    {
      id: 'b10-149',
      type: 'heading',
      level: 2,
      text: "PART VII — THE COMPETITOR'S MIND",
    },
    {
      id: 'b10-150',
      type: 'heading',
      level: 2,
      text: '16. Game Theory: Your Competitors Also Make Decisions',
    },
    {
      id: 'b10-151',
      type: 'paragraph',
      text: "Now we are entering a more advanced area. Game theory studies situations where the outcome of one participant's decision depends partly on the decisions of others. In business, your competitor does not simply sit still while you execute your plan. They may reduce prices, launch a new product, improve distribution, increase advertising, enter your target segment or form partnerships. Your strategy must consider how others may respond.",
    },
    {
      id: 'b10-152',
      type: 'compare',
      leftTitle: 'The Price War (Escalation)',
      leftTone: 'rose',
      leftItems: [
        'Provider A reduces its monthly price.',
        'Provider B responds by reducing its price further.',
        'Provider A reduces again.',
        'Both companies may attract customers temporarily but damage their profitability.',
      ],
      rightTitle: 'A Better Strategic Response',
      rightTone: 'green',
      rightItems: [
        'Improve service reliability.',
        'Offer faster complaint resolution.',
        'Target customers who value consistent service.',
        'Introduce transparent service packages and build long-term customer relationships.',
      ],
    },
    {
      id: 'b10-153',
      type: 'list',
      style: 'numbered',
      items: [
        'What will competitors do if we reduce prices?',
        'How might customers respond?',
        'What happens if the competitor copies our feature?',
        'Could our action trigger a price war?',
        'Is there a response that strengthens our position instead of simply reacting?',
      ],
    },
    {
      id: 'b10-154',
      type: 'note',
      label: 'COMPETITOR INSIGHT',
      text: "**Founder insight:** A competitor's move is **not automatically an instruction for you to copy it**.",
    },

    {
      id: 'b10-155',
      type: 'heading',
      level: 2,
      text: '17. Competitor Analysis: Study Them Like a Consultant',
    },
    {
      id: 'b10-156',
      type: 'paragraph',
      text: 'A founder should understand competitors without becoming obsessed with them. Create a competitor intelligence sheet. For each major competitor, investigate:',
    },
    {
      id: 'b10-157',
      type: 'cards',
      items: [
        {
          title: 'Customer & Positioning',
          description:
            'Who do they serve and which customers do they ignore? What do they promise and why do customers choose them?',
        },
        {
          title: 'Product & Pricing',
          description:
            'What do they offer, what are their strongest features, and where do customers experience difficulty? How do they charge (discounts, premium pricing, bundles)?',
        },
        {
          title: 'Distribution & Capabilities',
          description:
            'How do they reach customers (direct sales, retail partners, digital channels)? What do they appear to do particularly well?',
        },
        {
          title: 'Weaknesses',
          description:
            'Where are there unmet customer needs? What complaints appear repeatedly? What does their operating model make difficult?',
        },
      ],
    },
    {
      id: 'b10-158',
      type: 'paragraph',
      text: 'Never confuse a weakness with an opportunity: A competitor may have poor customer service, but improving customer service alone may not create a profitable business. You must ask whether enough customers care about that problem and whether you can solve it economically.',
    },
    {
      id: 'b10-159',
      type: 'compare',
      leftTitle: 'Ethical Intelligence (Use)',
      leftTone: 'green',
      leftItems: [
        'Public product information',
        'Official websites and annual reports',
        'Public pricing and customer reviews',
        'Published interviews and publicly available market information',
      ],
      rightTitle: 'Unethical Boundaries (Do Not Use)',
      rightTone: 'rose',
      rightItems: [
        'Stolen confidential documents',
        'Deceptive impersonation',
        'Unauthorised access',
        'Misappropriated trade secrets',
      ],
    },

    {
      id: 'b10-160',
      type: 'heading',
      level: 2,
      text: '18. The Strategic Attack: How a Small Business Can Challenge a Large One',
    },
    {
      id: 'b10-161',
      type: 'paragraph',
      text: 'Imagine a large company dominates the market. Should you attack its strongest area? Usually, that is a dangerous starting point. A small company may have limited resources, so it must choose its competitive battles carefully.',
    },
    {
      id: 'b10-162',
      type: 'cards',
      items: [
        {
          title: '1. Serve an Underserved Segment',
          description:
            'Large companies may prioritise major customer groups. You can investigate smaller or specialised groups that are not receiving sufficient attention.',
        },
        {
          title: '2. Simplify the Experience',
          description:
            'Established businesses may have complicated processes. A smaller company can focus on a smoother experience.',
        },
        {
          title: '3. Build Local Expertise',
          description:
            'You may understand one city, industry or customer segment better than a national competitor.',
        },
        {
          title: '4. Use a Different Distribution Channel',
          description:
            'A competitor may depend heavily on physical stores, while you may reach customers through a direct digital channel.',
        },
        {
          title: '5. Build a Focused Capability',
          description:
            'You can become exceptionally good at one specific activity before expanding.',
        },
      ],
    },
    {
      id: 'b10-163',
      type: 'paragraph',
      text: 'The Asymmetric Strategy Principle: You do not need to match a larger competitor in every area. You need to find a battlefield where your capabilities matter more than their size. For example, a small company may not compete with a large enterprise software provider across every feature, but it could build a highly specialised tool for one underserved industry. The goal is to create a position where the larger competitor’s broad approach is not necessarily the best response.',
    },

    {
      id: 'b10-164',
      type: 'heading',
      level: 2,
      text: 'PART VIII — BUILD YOUR OWN STRATEGY',
    },
    {
      id: 'b10-165',
      type: 'heading',
      level: 2,
      text: '19. The EPEEX Original Framework — A.D.V.A.N.T.A.G.E.',
    },
    {
      id: 'b10-166',
      type: 'paragraph',
      text: 'This is an original EPEEX learning framework created to help founders translate competitive analysis into a practical strategic position. It is not a recognised external academic framework.',
    },
    {
      id: 'b10-167',
      type: 'cards',
      items: [
        {
          title: 'A — Analyse the Battlefield',
          description:
            'Understand competitors, customers, substitutes and industry forces.',
        },
        {
          title: 'D — Define Your Position',
          description:
            'Decide which customers you will serve and what distinctive value you will offer.',
        },
        {
          title: 'V — Value the Difference',
          description:
            'Identify what customers genuinely value and what makes your offering different.',
        },
        {
          title: 'A — Assess Your Capabilities',
          description:
            'Understand what your organisation can do better or more efficiently.',
        },
        {
          title: 'N — Name Your Trade-Offs',
          description:
            'Decide what you will not do so that your strategy remains focused.',
        },
        {
          title: 'T — Think About Competitor Responses',
          description:
            'Anticipate how competitors may react to your decisions.',
        },
        {
          title: 'A — Accumulate Advantages',
          description:
            'Develop capabilities, relationships, trust and processes that strengthen your position.',
        },
        {
          title: 'G — Generate Coherent Actions',
          description:
            'Convert your strategy into coordinated decisions and execution.',
        },
        {
          title: 'E — Evaluate and Evolve',
          description:
            'Measure performance and adapt when the competitive environment changes.',
        },
      ],
    },
    {
      id: 'b10-168',
      type: 'paragraph',
      text: 'Use this framework to analyse both small businesses and large companies.',
    },

    {
      id: 'b10-169',
      type: 'heading',
      level: 2,
      text: "PART IX — THE FOUNDER'S STRATEGY WAR ROOM",
    },
    {
      id: 'b10-170',
      type: 'heading',
      level: 2,
      text: '20. Founder Challenge — Build a Competitive Strategy',
    },
    {
      id: 'b10-171',
      type: 'callout',
      variant: 'application',
      title: 'Founder Challenge — Build a Competitive Strategy',
      text: 'Now we move from learning to strategic decision-making. Choose one real business idea (a software startup, pharmacy technology company, local retail business, education platform, food brand, digital agency, or manufacturing business) and develop a complete Competitive Strategy Report.\n\n• Mission 1 — Define Your Battlefield: Write 1. What industry are you entering? 2. Which specific customers will you serve? 3. What problem are you solving? 4. What alternatives already exist?\n• Mission 2 — Analyse Five Forces: Evaluate competitive rivalry, threat of new entrants, buyer power, supplier power, and threat of substitutes, with evidence for each.\n• Mission 3 — Identify Your Strategic Position: Choose Cost leadership, Differentiation, Cost focus, or Differentiation focus, and explain why it fits your resources and target customers.\n• Mission 4 — Build a Blue Ocean Opportunity: Use Eliminate, Reduce, Raise, and Create to identify at least one meaningful opportunity in each category.\n• Mission 5 — Identify Your Moat: Choose the advantage you want to develop (brand trust, distribution, network effects, switching costs, cost advantage, specialised capability, or intellectual property) and explain how you will build it over time.\n• Mission 6 — Anticipate Competitor Responses: If your strongest competitor reduces prices, copies your offering, increases advertising, enters your segment, or forms partnerships, prepare a response that does not blindly copy them.\n• Mission 7 — Write Your Strategy Kernel: Use Richard Rumelt\'s structure — Diagnosis (central challenge), Guiding Policy (overall approach), and Coherent Actions (five connected actions).\n• Mission 8 — Define Your Winning Aspiration: Complete "We choose to compete in...", "We will win by...", "We will deliberately not compete on...", "Our long-term advantage will come from...", and "Our customers should choose us because...".\n• Final Strategic Challenge: Imagine a large competitor copies your product, reduces its price and spends ten times more on advertising. What remains that makes your business worth choosing? Identify a real advantage — not simply "better quality" or "better customer service".',
    },

    {
      id: 'b10-172',
      type: 'heading',
      level: 2,
      text: 'A Final Message from Me',
    },
    {
      id: 'b10-173',
      type: 'paragraph',
      text: 'Founder, I want you to understand something. The world does not reward a company simply because it works hard. Many companies work hard and still disappear. Many founders have good products and still lose customers. Many businesses generate impressive revenue but fail to establish a durable competitive position. Why? Because effort alone is not strategy.',
    },
    {
      id: 'b10-174',
      type: 'paragraph',
      text: "You must understand where to compete, whom to serve, what value to create, which capabilities to develop and which battles are not worth fighting. Don't spend your entire entrepreneurial journey trying to become a copy of an established company. Find something meaningful that customers value. Build a system around it. Develop an advantage. Protect that advantage through continuous improvement.",
    },
    {
      id: 'b10-175',
      type: 'note',
      label: 'STRATEGIST TRUTH',
      text: 'And remember: **A strong competitor tries to beat others at their game. A great strategist understands how to choose a game in which their own strengths matter most.**',
    },
    {
      id: 'b10-176',
      type: 'paragraph',
      text: "I'll see you in the next module, Founder!",
    },
  ],
  summary: [
    'Competition includes direct rivals, indirect alternatives, new entrants, suppliers and customers.',
    'Competitive advantage comes from creating distinctive value or achieving superior economics.',
    "Porter's Five Forces helps explain the structure of industry competition.",
    'Cost leadership, differentiation and focus are different strategic positions.',
    'Strategy requires trade-offs and clarity about what not to do.',
    'Blue Ocean Strategy encourages companies to rethink established market boundaries.',
    'The Value Chain reveals how internal activities can reinforce competitive advantage.',
    'An economic moat is a durable advantage, not merely a temporary marketing success.',
    'VRIO helps evaluate whether resources and capabilities can support competitive advantage.',
    'Network effects can strengthen a platform, but they must create real value.',
    'Game theory helps founders anticipate competitor reactions.',
    'Good strategy requires diagnosis, a guiding policy and coherent actions.',
    'Strategy is a connected system of choices, not a collection of ambitious statements.',
  ],
  references: [],
};
