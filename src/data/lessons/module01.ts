import type { Chapter, Lesson } from '@/types';
import { createChapter } from '../curriculumHelpers';

export const MODULE_01_CHAPTERS: Chapter[] = [
  createChapter({
    chapterId: 'ch-01-01',
    moduleId: 'mod-01',
    title: 'Overview of a Business',
    description:
      'Six core foundations explaining what a business is, types of businesses, business environments, value creation, modern trends, and business management.',
    order: 1,
  }),
];

export const MODULE_01_LESSONS: Lesson[] = [
  // Lesson 1: What is a Business? (Full structured study notes, boxes, tables, flows, checklist, summary & quiz)
  {
    lessonId: 'les-01-01',
    moduleId: 'mod-01',
    chapterId: 'ch-01-01',
    title: 'What is a Business?',
    slug: 'what-is-a-business',
    description:
      'Understand the meaning, purpose, characteristics, and value-exchange nature of a business.',
    readingTime: 14,
    order: 1,
    status: 'published',
    accessTier: 'free',
    createdAt: '2026-01-15T00:00:00.000Z',
    updatedAt: '2026-01-15T00:00:00.000Z',
    contentBlocks: [
      {
        id: 'l1-obj',
        type: 'objectives',
        items: [
          'Define what a business is.',
          'Understand why businesses exist.',
          'Identify the main activities involved in business.',
          'Understand the difference between goods and services.',
          'Recognise business activities in everyday life.',
          'Understand how businesses exchange value with customers.',
        ],
      },
      {
        id: 'l1-def-h',
        type: 'heading',
        level: 2,
        text: 'Definition — What Is a Business?',
      },
      {
        id: 'l1-def-p1',
        type: 'paragraph',
        text: 'A **business** is an organisation or an organised economic activity (activity related to earning money or creating economic value) that provides goods and/or services to customers in exchange for money or other agreed value.',
      },
      {
        id: 'l1-def-note',
        type: 'note',
        label: 'In Simple Words',
        text: '**A business is an activity in which people provide products or services that others need or want, usually in exchange for money.**',
      },
      {
        id: 'l1-def-list',
        type: 'list',
        style: 'bullet',
        items: [
          'A **grocery shop** sells food and household products.',
          'A **restaurant** prepares and sells food.',
          'A **pharmacy** sells medicines and healthcare products.',
          'A **software company** develops applications for customers.',
          'An **online store** sells products through the internet.',
        ],
      },
      {
        id: 'l1-def-imp',
        type: 'note',
        variant: 'amber',
        label: 'Important',
        text: 'A business does not always need a physical shop, office or factory. It can also operate online or from a small workplace.',
      },
      {
        id: 'l1-mean-h',
        type: 'heading',
        level: 2,
        text: 'Understanding the Meaning of Business',
      },
      {
        id: 'l1-mean-p',
        type: 'paragraph',
        text: 'The word business can be understood in two connected ways:',
      },
      {
        id: 'l1-mean-h3a',
        type: 'heading',
        level: 3,
        text: 'A. Business as an Organisation',
      },
      {
        id: 'l1-mean-p2',
        type: 'paragraph',
        text: 'An **organisation** (a group of people working together for a purpose) brings together people and resources to carry out business activities. For example, a mobile phone manufacturing company brings together:',
      },
      {
        id: 'l1-mean-list',
        type: 'list',
        style: 'bullet',
        items: [
          'Employees who manufacture products',
          'Engineers who develop technology',
          'Managers who coordinate work',
          'Salespeople who sell products',
          'Customers who purchase the phones',
        ],
      },
      {
        id: 'l1-mean-h3b',
        type: 'heading',
        level: 3,
        text: 'B. Business as an Activity',
      },
      {
        id: 'l1-mean-p3',
        type: 'paragraph',
        text: 'Business also refers to the activities people perform to produce, purchase and sell goods or provide services. For example, purchasing vegetables from a wholesale market and selling them regularly through a shop.',
      },
      {
        id: 'l1-mean-rem',
        type: 'note',
        label: 'Remember',
        text: 'Business can refer to both the **organisation** and the **economic activities** carried out by it.',
      },
      {
        id: 'l1-why-h',
        type: 'heading',
        level: 2,
        text: 'Why Does a Business Exist?',
      },
      {
        id: 'l1-why-h3a',
        type: 'heading',
        level: 3,
        text: '1. Satisfying Human Needs and Wants',
      },
      {
        id: 'l1-why-list',
        type: 'list',
        style: 'bullet',
        items: [
          'Food to eat & clothes to wear',
          'Transportation to travel',
          'Healthcare when people are ill',
          'Internet services to communicate',
        ],
      },
      {
        id: 'l1-why-nw',
        type: 'note',
        label: 'Need vs. Want',
        text: '**Need:** Something essential for a person (e.g., food, basic clothing, shelter). **Want:** Something a person desires but may not necessarily need to survive (e.g., a premium smartphone or luxury watch).',
      },
      {
        id: 'l1-why-h3b',
        type: 'heading',
        level: 3,
        text: '2. Earning Income, Employment & Economy',
      },
      {
        id: 'l1-why-table',
        type: 'table',
        headers: ['Purpose', 'How It Helps'],
        rows: [
          ['Earning Income', 'Money from sales helps pay expenses and keep operations running.'],
          [
            'Creating Employment',
            'Companies hire engineers, accountants, operators, sales staff, managers, and delivery workers.',
          ],
          [
            'Economic Activity',
            'Production and distribution keep money, jobs, and goods flowing across an economy.',
          ],
        ],
      },
      {
        id: 'l1-prov-h',
        type: 'heading',
        level: 2,
        text: 'What Does a Business Provide? (Goods vs. Services)',
      },
      {
        id: 'l1-prov-p',
        type: 'paragraph',
        text: '**Goods** are physical, **tangible** products (mobile phones, books, clothes, furniture, medicines, food) that can be touched and stored. **Services** are **intangible** activities or benefits (banking, transportation, healthcare, education, software development, internet) that cannot be physically touched.',
      },
      {
        id: 'l1-prov-table',
        type: 'table',
        headers: ['Feature', 'Goods', 'Services'],
        rows: [
          ['Nature', 'Physical products (Tangible)', 'Activities or benefits (Intangible)'],
          ['Touch', 'Can usually be touched', 'Cannot be physically touched'],
          ['Storage', 'Can often be stored', 'Usually cannot be stored for later use'],
          ['Example', 'A mobile phone', 'Mobile repair'],
        ],
      },
      {
        id: 'l1-prov-note',
        type: 'note',
        variant: 'amber',
        label: 'Hybrid Offerings',
        text: '**Important:** Some businesses provide **both** goods and services — for example, a mobile phone store sells smartphones (goods) and also provides repair or setup services.',
      },
      {
        id: 'l1-act-h',
        type: 'heading',
        level: 2,
        text: 'How Does a Business Activity Take Place?',
      },
      {
        id: 'l1-act-flow',
        type: 'flow',
        title: 'Core Business Activity Flow',
        steps: [
          {
            label: 'Buying or Acquiring',
            detail: 'Obtain raw materials or finished products (e.g., a bakery buys flour, sugar, and butter).',
          },
          {
            label: 'Producing or Preparing',
            detail: 'Transform inputs into useful products or services (e.g., baking bread and cakes).',
          },
          {
            label: 'Selling or Providing',
            detail: 'Deliver finished offerings to buyers in exchange for money or agreed value.',
          },
        ],
      },
      {
        id: 'l1-act-p',
        type: 'paragraph',
        text: 'Not every business performs all three activities itself. A retailer, for example, purchases finished products from manufacturers and sells them directly to customers.',
      },
      {
        id: 'l1-char-h',
        type: 'heading',
        level: 2,
        text: 'What Makes an Activity a Business?',
      },
      {
        id: 'l1-char-table',
        type: 'table',
        headers: ['Characteristic', 'Meaning & Example'],
        rows: [
          [
            '1. Economic Activity',
            'Performed to earn income or create economic value (e.g., running a grocery shop for a living).',
          ],
          [
            '2. Exchange of Value',
            'Providing goods or services in return for money or agreed value (e.g., paying ₹50 for a product).',
          ],
          [
            '3. Regularity',
            'Carried out repeatedly over time. Selling one old personal phone once is NOT a business; buying and selling regularly IS.',
          ],
          [
            '4. Uncertainty of Returns',
            'No guaranteed fixed return—sales and profits fluctuate (e.g., higher restaurant sales on weekends); profit or loss is possible.',
          ],
        ],
      },
      {
        id: 'l1-val-h',
        type: 'heading',
        level: 2,
        text: 'How Does a Business Exchange Value?',
      },
      {
        id: 'l1-val-flow',
        type: 'flow',
        title: 'Pharmacy Value Exchange Example',
        steps: [
          { label: '1. Customer Need', detail: 'You need a specific medicine.' },
          { label: '2. Availability', detail: 'The pharmacy stocks and offers it.' },
          { label: '3. Payment & Delivery', detail: 'You pay the price and receive the medicine.' },
          { label: '4. Mutual Value', detail: 'You get relief/value; the pharmacy earns revenue.' },
        ],
      },
      {
        id: 'l1-val-formula',
        type: 'formula',
        label: 'REVENUE & PROFIT FORMULA',
        lines: [
          { label: 'Revenue =', expression: 'Total Money Earned from Sales', tone: 'blue' },
          { label: 'Profit =', expression: 'Revenue − Total Business Expenses', tone: 'green' },
        ],
      },
      {
        id: 'l1-val-note',
        type: 'note',
        label: 'Revenue vs. Value',
        text: '**Revenue** is the total money earned from business sales before deducting expenses. **Value** is the usefulness or benefit a customer receives when a need is solved.',
      },
      {
        id: 'l1-prof-h',
        type: 'heading',
        level: 2,
        text: 'Profit vs. Nonprofit Organisations & Business Locations',
      },
      {
        id: 'l1-prof-p',
        type: 'paragraph',
        text: 'Most commercial businesses aim to earn **profit** (revenue remaining after deducting expenses). However, **nonprofit organisations** (such as educational charities) do not distribute surplus to private owners; they reinvest donations and surplus back into their social mission.',
      },
      {
        id: 'l1-loc-table',
        type: 'table',
        headers: ['Operating Setting', 'Examples'],
        rows: [
          ['Physical Location', 'Grocery shops, restaurants, pharmacies, factories'],
          ['Online / Digital', 'Online shopping stores, software companies, digital services'],
          ['Roadside / Local', 'Tea stalls, vegetable vendors, street-food carts'],
        ],
      },
      {
        id: 'l1-ex',
        type: 'example',
        company: 'Apple · Walmart · Local Pharmacy',
        title: 'What unites global corporations and neighborhood shops?',
        text: 'Apple develops and sells devices (iPhones, Macs) plus digital services. Walmart operates physical retail stores and online shopping. A local pharmacy buys medicines from suppliers and sells them regularly to nearby families. All three organise resources to deliver goods/services and receive value in exchange.',
        source: 'Public company overviews (Apple, Walmart)',
      },
      {
        id: 'l1-prac-h',
        type: 'heading',
        level: 2,
        text: 'Practical Situation — Starting a Small Notebook Business',
      },
      {
        id: 'l1-prac-p',
        type: 'paragraph',
        text: 'Imagine you notice college students constantly need notebooks and decide to buy from a wholesaler and sell near campus:',
      },
      {
        id: 'l1-prac-flow',
        type: 'flow',
        title: '5-Step Practical Execution',
        steps: [
          { label: 'Identify Need', detail: 'Students need study notebooks.' },
          { label: 'Arrange Stock', detail: 'Buy bulk notebooks from a wholesaler.' },
          { label: 'Make Available', detail: 'Display notebooks cleanly in your shop.' },
          { label: 'Sell & Collect', detail: 'Students buy and pay; sales become your revenue.' },
        ],
      },
      {
        id: 'l1-prac-note',
        type: 'note',
        variant: 'amber',
        label: 'Key Observation',
        text: 'Notice that you did **not** manufacture the notebooks—purchasing finished products and making them conveniently available to buyers is also a real business activity.',
      },
      {
        id: 'l1-vocab-h',
        type: 'heading',
        level: 2,
        text: 'Important Business Vocabulary (Study Table)',
      },
      {
        id: 'l1-vocab-table',
        type: 'table',
        headers: ['Word', 'Simple Meaning'],
        rows: [
          ['Business', 'Organised commercial activity'],
          ['Organisation', 'People working together for a purpose'],
          ['Economic activity', 'Activity related to earning income or creating economic value'],
          ['Commercial', 'Related to buying and selling'],
          ['Entity', 'An individual or organisation considered as a separate unit'],
          ['Goods', 'Physical products'],
          ['Services', 'Activities or benefits provided'],
          ['Tangible', 'Something that can be physically touched'],
          ['Intangible', 'Something that cannot be physically touched'],
          ['Customer', 'A person or organisation that buys something'],
          ['Supplier', 'A person or business that provides products or materials'],
          ['Acquiring', 'Getting or obtaining something'],
          ['Revenue', 'Money received from sales before deducting expenses'],
          ['Profit', 'Revenue remaining after expenses'],
          ['Uncertainty', 'Not knowing exactly what will happen'],
          ['Regularity', 'Repeated or consistent activity'],
          ['Wholesaler', 'A seller who supplies products in larger quantities'],
        ],
      },
      {
        id: 'l1-checklist',
        type: 'checklist',
        title: 'Lesson Completion Checklist',
        items: [
          'Explain what a business means.',
          'Differentiate between goods and services.',
          'Explain why businesses exist.',
          'Identify common business activities (Buying → Producing/Preparing → Selling).',
          'Explain how a business exchanges value with customers.',
          'Identify examples of business activities in everyday life.',
        ],
      },
    ],
    summary: [
      'A business is an organisation or organised economic activity that provides goods or services.',
      'Businesses satisfy customer needs (essential) and wants (desired).',
      'Goods are physical, tangible products, while services are intangible activities or benefits.',
      'Business activities commonly follow Buying → Producing or Preparing → Selling.',
      'Businesses carry out activities regularly and face uncertainty of returns.',
      'Businesses receive money (revenue) or other agreed value in exchange for their offerings.',
      'Business activities can operate in physical shops, online platforms, or local stalls.',
      'Commercial businesses aim for profit, while nonprofit organisations reinvest surplus into social missions.',
    ],
    quiz: [
      {
        id: 'q-01-01-1',
        question: 'What is a business?',
        options: [
          'An activity performed only for entertainment.',
          'An organisation or economic activity that provides goods or services.',
          'An activity that only involves manufacturing.',
          'An activity that does not involve customers.',
        ],
        correctIndex: 1,
        explanation:
          'A business is an organisation or organised economic activity that provides goods and/or services in exchange for value.',
      },
      {
        id: 'q-01-01-2',
        question: 'Which of the following is a service?',
        options: ['A notebook.', 'A mobile phone.', 'Transportation.', 'A chair.'],
        correctIndex: 2,
        explanation:
          'Transportation is an intangible activity/benefit (a service), whereas notebooks, phones, and chairs are physical goods.',
      },
      {
        id: 'q-01-01-3',
        question: 'What does tangible mean?',
        options: [
          'Something that can be physically touched.',
          'Something that cannot be seen.',
          'Something related to money.',
          'Something that happens regularly.',
        ],
        correctIndex: 0,
        explanation:
          'Tangible refers to physical items you can see and touch, such as books, clothes, or phones.',
      },
      {
        id: 'q-01-01-4',
        question: 'A person sells their old personal laptop once. Does this normally make them a business owner?',
        options: [
          'Yes, every sale is a business.',
          'No, a one-time personal sale is not normally a business activity.',
          'Yes, because they receive money.',
          'No, because laptops cannot be sold.',
        ],
        correctIndex: 1,
        explanation:
          'Regularity is a core feature of business; a single personal resale is not a regular commercial business.',
      },
      {
        id: 'q-01-01-5',
        question: 'Which sequence represents a common business activity?',
        options: [
          'Selling → Buying → Ignoring customers.',
          'Buying → Producing or Preparing → Selling.',
          'Spending → Borrowing → Closing.',
          'Advertising → Hiring → Stopping.',
        ],
        correctIndex: 1,
        explanation:
          'Businesses acquire inputs/products, prepare or produce offerings, and sell them to customers.',
      },
      {
        id: 'q-01-01-6',
        question: 'What is revenue?',
        options: [
          'Money spent on business expenses.',
          'Money received from business sales before deducting expenses.',
          'The total number of employees.',
          'The physical products owned by a business.',
        ],
        correctIndex: 1,
        explanation:
          'Revenue is total sales money received before expenses are deducted; profit is what remains after expenses.',
      },
      {
        id: 'q-01-01-7',
        question: 'Can a business operate online?',
        options: [
          'No, businesses need physical shops.',
          'Yes, business activities can take place online.',
          'Only large companies can operate online.',
          'Only service businesses can operate online.',
        ],
        correctIndex: 1,
        explanation:
          'Online stores, software companies, and digital service providers all operate valid businesses without physical storefronts.',
      },
    ],
    references: [],
  },

  // Lesson 2: Types of Business
  {
    lessonId: 'les-01-02',
    moduleId: 'mod-01',
    chapterId: 'ch-01-01',
    title: 'Types of Business',
    slug: 'types-of-business',
    description:
      'Understand the common types of businesses, how they operate, ownership structures, and what makes them different.',
    readingTime: 11,
    order: 2,
    status: 'published',
    accessTier: 'free',
    createdAt: '2026-01-15T00:00:00.000Z',
    updatedAt: '2026-01-15T00:00:00.000Z',
    contentBlocks: [
      {
        id: 'l2-obj',
        type: 'objectives',
        items: [
          'Identify common types of businesses.',
          'Understand how different businesses operate.',
          'Recognise the advantages and challenges of different business types.',
          'Understand basic business ownership structures.',
        ],
      },
      {
        id: 'l2-intro-h',
        type: 'heading',
        level: 2,
        text: 'What Are Types of Business?',
      },
      {
        id: 'l2-intro-p',
        type: 'paragraph',
        text: 'Businesses can be classified into different types based on **what they sell**, **how they operate**, and **who owns them**:',
      },
      {
        id: 'l2-intro-list',
        type: 'list',
        style: 'bullet',
        items: [
          'A **restaurant** provides food and hospitality services.',
          'A **clothing store** sells physical products.',
          'A **software company** sells digital products or services.',
          "A **franchise** operates using an established company's brand and business model.",
        ],
      },
      {
        id: 'l2-intro-note',
        type: 'note',
        label: 'Why It Matters',
        text: 'Understanding these types helps entrepreneurs choose a suitable business model.',
      },
      {
        id: 'l2-act-h',
        type: 'heading',
        level: 2,
        text: 'Business Types Based on Their Activities',
      },
      {
        id: 'l2-act-1',
        type: 'heading',
        level: 3,
        text: '3.1 Service-Based Business',
      },
      {
        id: 'l2-act-1p',
        type: 'paragraph',
        text: 'Provides skills, knowledge or services instead of mainly selling physical products (e.g., consulting, salons, repair services, transportation, hotels and restaurants).',
      },
      {
        id: 'l2-act-1t',
        type: 'table',
        headers: ['Advantages', 'Challenges'],
        rows: [
          ['Often requires lower starting investment', 'Income may depend on time and expertise'],
          ['Direct interaction with customers', 'Revenue can fluctuate'],
          ['Flexible operations', 'Some services require licences or qualifications'],
        ],
      },
      {
        id: 'l2-act-2',
        type: 'heading',
        level: 3,
        text: '3.2 Product-Based Business',
      },
      {
        id: 'l2-act-2p',
        type: 'paragraph',
        text: 'Sells physical or digital products to customers (e.g., clothing stores, electronics shops, manufacturing companies, online stores, digital product sellers).',
      },
      {
        id: 'l2-act-2t',
        type: 'table',
        headers: ['Advantages', 'Challenges'],
        rows: [
          ['Products can be sold to many customers', 'Inventory (products kept in stock) costs'],
          ['Opportunities to build a recognised brand', 'Storage and delivery requirements'],
          ['Potential to expand into new markets', 'Competition and supply-chain problems'],
        ],
      },
      {
        id: 'l2-act-3',
        type: 'heading',
        level: 3,
        text: '3.3 Online and Digital Business',
      },
      {
        id: 'l2-act-3p',
        type: 'paragraph',
        text: 'Mainly operates through the internet using websites, applications or digital platforms (e.g., **SaaS**, e-commerce, blogging, affiliate marketing, **dropshipping**).',
      },
      {
        id: 'l2-act-3t',
        type: 'table',
        headers: ['Advantages', 'Challenges'],
        rows: [
          ['Can reach customers across different locations', 'Strong online competition'],
          ['Often requires less physical infrastructure', 'Cybersecurity (system and data protection) risks'],
          ['Digital operations can be scaled more easily', 'Requires effective digital marketing'],
        ],
      },
      {
        id: 'l2-act-4',
        type: 'heading',
        level: 3,
        text: '3.4 Brick-and-Mortar Business',
      },
      {
        id: 'l2-act-4p',
        type: 'paragraph',
        text: 'Operates from a physical location where customers visit to buy products or services (e.g., grocery stores, restaurants, gyms, pharmacies, coffee shops).',
      },
      {
        id: 'l2-act-4t',
        type: 'table',
        headers: ['Advantages', 'Challenges'],
        rows: [
          ['Face-to-face customer interaction', 'Rent and maintenance expenses'],
          ['Physical product experience', 'Limited reach to nearby customers'],
          ['Local visibility and customer relationships', 'Daily operating costs'],
        ],
      },
      {
        id: 'l2-act-5',
        type: 'heading',
        level: 3,
        text: '3.5 Franchise Business',
      },
      {
        id: 'l2-act-5p',
        type: 'paragraph',
        text: 'A business arrangement in which a **franchisor** allows a **franchisee** to operate using its brand, products and business model in exchange for fees (e.g., McDonald’s, Domino’s, Baskin-Robbins, Anytime Fitness).',
      },
      {
        id: 'l2-act-5t',
        type: 'table',
        headers: ['Advantages', 'Challenges'],
        rows: [
          ['Established brand recognition', 'Initial franchise fees'],
          ['Existing proven business model', 'Regular royalty payments to the franchisor'],
          ['Training and operational support may be provided', 'Limited freedom to make independent decisions'],
        ],
      },
      {
        id: 'l2-act-6',
        type: 'heading',
        level: 3,
        text: '3.6 Subscription-Based Business',
      },
      {
        id: 'l2-act-6p',
        type: 'paragraph',
        text: 'Charges customers regularly to access a product or service (e.g., Netflix, Spotify, Adobe, Microsoft 365, subscription boxes).',
      },
      {
        id: 'l2-act-6t',
        type: 'table',
        headers: ['Advantages', 'Challenges'],
        rows: [
          ['Recurring revenue (repeated income)', 'Customers may cancel subscriptions'],
          ['Long-term customer relationships', 'Continuous improvement is necessary'],
          ['Easier revenue planning when active', 'Customer retention is critical'],
        ],
      },
      {
        id: 'l2-own-h',
        type: 'heading',
        level: 2,
        text: 'Business Types Based on Ownership & Legal Structure',
      },
      {
        id: 'l2-own-h3a',
        type: 'heading',
        level: 3,
        text: '4.1 Sole Proprietorship',
      },
      {
        id: 'l2-own-p1',
        type: 'paragraph',
        text: 'Owned and controlled by **one individual** (e.g., small grocery shop, local salon, individual freelancer). Easy to start with complete control and simple management, though the owner may face **unlimited liability**, limited funds, and heavy dependence on one person.',
      },
      {
        id: 'l2-own-h3b',
        type: 'heading',
        level: 3,
        text: '4.2 Partnership',
      },
      {
        id: 'l2-own-p2',
        type: 'paragraph',
        text: 'Owned by **two or more people** sharing responsibilities, skills, investments, and profits (e.g., two friends launching a marketing agency). Common forms include **General Partnership**, **Limited Partnership**, and **Limited Liability Partnership (LLP)** (subject to applicable law). Challenges include partner disagreements, shared profits, and liability rules.',
      },
      {
        id: 'l2-own-h3c',
        type: 'heading',
        level: 3,
        text: '4.3 Limited Liability Company (LLC) & 4.4 Corporation',
      },
      {
        id: 'l2-own-p3',
        type: 'paragraph',
        text: 'An **LLC** combines partnership flexibility with limited liability protection for one or more owners where available. A **Corporation** (e.g., Apple, Microsoft) is a **separate legal entity** recognised by law as distinct from its owners—it can own assets, sign contracts, divide ownership into shares, provide limited liability, and continue independently of ownership changes.',
      },
      {
        id: 'l2-own-h3d',
        type: 'heading',
        level: 3,
        text: '4.5 Cooperative Business & 4.6 Nonprofit Organisation',
      },
      {
        id: 'l2-own-p4',
        type: 'paragraph',
        text: 'A **Cooperative** (agricultural, dairy, or consumer cooperatives) is owned and operated by its members for mutual benefit—offering shared decision-making and member focus, though decisions and fundraising can take longer. A **Nonprofit Organisation** (charitable or educational foundations) pursues a social or community mission using donations and grants, reinvesting surplus into its mission rather than distributing private profit.',
      },
      {
        id: 'l2-own-note',
        type: 'note',
        variant: 'amber',
        label: 'Important Jurisdiction Note',
        text: 'LLC, C Corporation and S Corporation are structures used in the United States. Business registration and legal structures differ by country. This lesson introduces general concepts; Indian legal structures and their requirements should be studied under relevant Indian business laws.',
      },
      {
        id: 'l2-comp-h',
        type: 'heading',
        level: 2,
        text: 'Quick Comparison of Business Types',
      },
      {
        id: 'l2-comp-table',
        type: 'table',
        headers: ['Business Type', 'Main Purpose or Method', 'Example'],
        rows: [
          ['Service-based', 'Provides services', 'Salon'],
          ['Product-based', 'Sells products', 'Clothing store'],
          ['Online and digital', 'Operates through the internet', 'SaaS company'],
          ['Brick-and-mortar', 'Operates from a physical location', 'Pharmacy'],
          ['Franchise', 'Uses an established brand and model', "Domino's outlet"],
          ['Subscription-based', 'Charges recurring fees', 'Netflix'],
          ['Sole proprietorship', 'One owner', 'Small grocery shop'],
          ['Partnership', 'Two or more owners', 'Marketing agency'],
          ['LLC', 'Separate legal structure with liability protection', 'US-based LLC'],
          ['Corporation', 'Separate legal entity', 'Apple'],
          ['Cooperative', 'Member-owned organisation', 'Dairy cooperative'],
          ['Nonprofit', 'Serves a social or charitable mission', 'Charitable foundation'],
        ],
      },
      {
        id: 'l2-sub-formula',
        type: 'formula',
        label: 'SUBSCRIPTION RECURRING REVENUE',
        lines: [
          { label: 'Monthly Revenue =', expression: 'Active Subscribers × Monthly Fee', tone: 'blue' },
          { label: 'Example:', expression: '200 Customers × ₹99 = ₹19,800 / month', tone: 'green' },
        ],
      },
      {
        id: 'l2-comp-note',
        type: 'note',
        label: 'Remember',
        text: 'These categories are not always separate. One business can belong to multiple categories—for example, a **pharmacy** can be product-based, brick-and-mortar, and also operate an online store.',
      },
      {
        id: 'l2-choose-h',
        type: 'heading',
        level: 2,
        text: 'How to Choose a Suitable Business Type?',
      },
      {
        id: 'l2-choose-p',
        type: 'paragraph',
        text: 'Before starting a business, evaluate these six factors based on your idea, resources, and long-term goals:',
      },
      {
        id: 'l2-choose-list',
        type: 'list',
        style: 'numbered',
        items: [
          '**Product or Service:** What will you offer to customers?',
          '**Investment:** How much money is required to start?',
          '**Ownership:** Will you work alone or with partners?',
          '**Market:** Who are your potential customers?',
          '**Risk:** What financial and operational risks may arise?',
          '**Growth:** Can the business expand in the future?',
        ],
      },
      {
        id: 'l2-vocab-h',
        type: 'heading',
        level: 2,
        text: 'Important Business Vocabulary',
      },
      {
        id: 'l2-vocab-table',
        type: 'table',
        headers: ['Word', 'Simple Meaning'],
        rows: [
          ['Franchise', "Permission to operate using another company's brand and model"],
          ['Franchisor', 'Company that provides franchise rights'],
          ['Franchisee', 'Person who operates a franchise'],
          ['Subscription', 'Regular payment for continued access'],
          ['Recurring Revenue', 'Income received repeatedly'],
          ['Inventory', 'Products kept in stock'],
          ['Scalability', 'Ability to grow a business'],
          ['Liability', 'Legal or financial responsibility'],
          ['Corporation', 'Business recognised as a separate legal entity'],
          ['Cooperative', 'Organisation owned by its members'],
          ['Nonprofit', 'Organisation focused on a mission rather than private profit'],
          ['Royalty', 'Payment made for using a brand or business system'],
          ['Retention', 'Keeping existing customers'],
          ['Dropshipping', 'Selling products without storing them yourself'],
        ],
      },
      {
        id: 'l2-checklist',
        type: 'checklist',
        title: 'Lesson Completion Checklist',
        items: [
          'I can identify different types of businesses.',
          'I understand the difference between product-based and service-based businesses.',
          'I understand online, physical, franchise and subscription business models.',
          'I can explain basic ownership structures.',
          'I can identify the advantages and challenges of different business types.',
        ],
      },
    ],
    summary: [
      'Businesses can be classified according to their activities and ownership.',
      'Service-based businesses provide services, while product-based businesses sell products.',
      'Online businesses operate mainly through digital platforms.',
      'Brick-and-mortar businesses operate from physical locations.',
      "Franchises use an established company's brand and business model.",
      'Subscription businesses generate recurring income.',
      'Sole proprietorships have one owner, while partnerships have two or more.',
      'Corporations and LLCs are separate legal structures.',
      'Cooperatives are owned by their members.',
      'Nonprofit organisations focus on social or charitable objectives.',
    ],
    quiz: [
      {
        id: 'q-01-02-1',
        question: 'Which business mainly provides skills or services?',
        options: [
          'Product-based business',
          'Service-based business',
          'Manufacturing business',
          'Retail inventory',
        ],
        correctIndex: 1,
        explanation:
          'Service-based businesses provide skills, knowledge, or services instead of mainly selling physical goods.',
      },
      {
        id: 'q-01-02-2',
        question: 'Which is an example of an online business?',
        options: [
          'A roadside tea stall',
          'A local grocery shop',
          'An e-commerce store',
          'A physical gym',
        ],
        correctIndex: 2,
        explanation:
          'An e-commerce store operates over the internet via websites or apps.',
      },
      {
        id: 'q-01-02-3',
        question: 'What is a franchise?',
        options: [
          'A business owned by the government',
          "A business operating using another company's brand and model",
          'A business without customers',
          'A nonprofit organisation',
        ],
        correctIndex: 1,
        explanation:
          'In a franchise, a franchisor grants a franchisee permission to use its brand, products, and business model.',
      },
      {
        id: 'q-01-02-4',
        question: 'Which business model charges customers regularly?',
        options: [
          'Subscription-based',
          'Sole proprietorship',
          'Cooperative',
          'Brick-and-mortar',
        ],
        correctIndex: 0,
        explanation:
          'Subscription-based businesses charge recurring monthly or annual fees for continued access.',
      },
      {
        id: 'q-01-02-5',
        question: 'Who owns a sole proprietorship?',
        options: [
          'Two or more people',
          'Government',
          'One individual',
          'Shareholders',
        ],
        correctIndex: 2,
        explanation:
          'A sole proprietorship is owned and controlled by one individual.',
      },
      {
        id: 'q-01-02-6',
        question: 'What is a cooperative?',
        options: [
          'A business owned by its members',
          'A business owned by one person only',
          'A business that operates only online',
          'A business that sells subscriptions',
        ],
        correctIndex: 0,
        explanation:
          'Cooperatives are owned and operated by their members (such as producers, workers, or consumers) for mutual benefit.',
      },
      {
        id: 'q-01-02-7',
        question: 'What is the main purpose of a nonprofit organisation?',
        options: [
          'Distributing profits to private owners',
          'Achieving a social or charitable objective',
          'Selling only physical products',
          'Operating as a franchise',
        ],
        correctIndex: 1,
        explanation:
          'Nonprofit organisations pursue social, charitable, or educational missions rather than distributing profits to private owners.',
      },
    ],
    references: [],
  },

  // Lesson 3: Business Environment
  {
    lessonId: 'les-01-03',
    moduleId: 'mod-01',
    chapterId: 'ch-01-01',
    title: 'Business Environment',
    slug: 'business-environment',
    description:
      'Understand the business environment and how external factors influence business decisions and operations.',
    readingTime: 11,
    order: 3,
    status: 'published',
    accessTier: 'free',
    createdAt: '2026-01-15T00:00:00.000Z',
    updatedAt: '2026-01-15T00:00:00.000Z',
    contentBlocks: [
      {
        id: 'l3-obj',
        type: 'objectives',
        items: [
          'Explain the meaning of business environment.',
          'Identify its five major factors.',
          'Understand the social environment and its components.',
          'Recognise how external changes affect businesses.',
        ],
      },
      {
        id: 'l3-def-h',
        type: 'heading',
        level: 2,
        text: 'What Is a Business Environment?',
      },
      {
        id: 'l3-def-p1',
        type: 'paragraph',
        text: 'A **business environment** refers to all the external factors and conditions that influence how a business operates, makes decisions and grows.',
      },
      {
        id: 'l3-def-note',
        type: 'note',
        label: 'In Simple Words',
        text: 'Business environment means everything outside a business that can affect its activities and success.',
      },
      {
        id: 'l3-def-chips',
        type: 'chips',
        label: 'What can affect a smartphone company:',
        items: [
          'Customer preferences',
          'Government regulations',
          'Purchasing power',
          'New technology',
          'Government policies',
        ],
      },
      {
        id: 'l3-def-imp',
        type: 'note',
        variant: 'amber',
        label: 'Important',
        text: 'A business cannot completely control its external environment, but it can study changes and adapt its decisions.',
      },
      {
        id: 'l3-fac-h',
        type: 'heading',
        level: 2,
        text: 'Major Factors of the Business Environment',
      },
      {
        id: 'l3-fac-p',
        type: 'paragraph',
        text: 'The business environment can be understood through **five major factors**:',
      },
      {
        id: 'l3-fac-cards',
        type: 'cards',
        items: [
          {
            title: 'Social Environment',
            description: 'People, culture, values, lifestyles and social conditions that shape what buyers need and prefer.',
            highlight: 'Demographics, Income Levels, Tradition & Culture, Consumption Patterns',
          },
          {
            title: 'Legal Environment',
            description: 'Laws, rules and regulations businesses must follow to operate responsibly.',
            highlight: 'Consumer protection, Labour laws, Tax rules, Registration, Product safety',
          },
          {
            title: 'Economic Environment',
            description: 'Economic conditions that influence business costs, pricing and customer spending.',
            highlight: 'Inflation, Interest rates, Income levels, Employment, Economic growth',
          },
          {
            title: 'Technical Environment',
            description: 'Technological developments and innovations shaping production, sales and delivery.',
            highlight: 'AI, Automation, E-commerce, Digital payments, Cloud computing',
          },
          {
            title: 'Political Environment',
            description: 'Government decisions, trade rules and political stability affecting industry support.',
            highlight: 'Government policies, Trade rules, Political stability, Import/Export rules',
          },
        ],
      },
      {
        id: 'l3-soc-h',
        type: 'heading',
        level: 2,
        text: 'Social Environment — Deep Dive',
      },
      {
        id: 'l3-soc-p',
        type: 'paragraph',
        text: 'Businesses study society to understand what people need, prefer and purchase across four main components:',
      },
      {
        id: 'l3-soc-chips',
        type: 'chips',
        label: 'Demographics Components',
        items: ['Community', 'Age', 'Gender', 'Education', 'Occupation', 'Rural vs Urban'],
      },
      {
        id: 'l3-soc-table',
        type: 'table',
        headers: ['Component', 'Meaning & Business Example'],
        rows: [
          [
            'A. Demographics',
            'Population characteristics (age, education, occupation, rural/urban). Example: An educational product company targets students and young adults.',
          ],
          [
            'B. Income Levels',
            'How much people earn and their purchasing power. Example: Offering affordable products for lower-income buyers and premium options for higher-income buyers.',
          ],
          [
            'C. Tradition & Culture',
            'Beliefs, customs, values and practices. Example: Clothing and food brands launch special festival offers during Diwali and Durga Puja.',
          ],
          [
            'D. Consumption Patterns',
            'How people buy, use and spend money. Example: Rising online shopping demand encourages retailers to launch websites and mobile apps.',
          ],
        ],
      },
      {
        id: 'l3-soc-note',
        type: 'note',
        label: 'Why It Matters',
        text: 'Understanding society helps businesses select suitable products, prices and marketing strategies.',
      },
      {
        id: 'l3-other-h',
        type: 'heading',
        level: 2,
        text: 'Legal, Economic, Technical & Political Factors',
      },
      {
        id: 'l3-other-table',
        type: 'table',
        headers: ['Environment', 'Key Elements & Business Example', 'Why It Matters'],
        rows: [
          [
            'Legal',
            'Consumer, labour, tax, registration & safety laws. Example: Food companies must follow food safety regulations before selling.',
            'Helps avoid legal problems and operate responsibly.',
          ],
          [
            'Economic',
            'Inflation, interest rates, income, employment & growth. Example: Inflation raises raw material costs for manufacturers.',
            'Directly influences costs, prices, demand and profits.',
          ],
          [
            'Technical',
            'AI, automation, e-commerce, digital payments, cloud & modern machines. Example: Shops add digital payments and online ordering.',
            'Improves efficiency, cuts costs and unlocks new opportunities.',
          ],
          [
            'Political',
            'Government policies, trade & import/export rules, stability. Example: EV-friendly policies boost EV makers and charging stations.',
            'Shapes business costs, investment and future plans.',
          ],
        ],
      },
      {
        id: 'l3-econ-formula',
        type: 'formula',
        label: 'ECONOMIC IMPACT ON BUSINESS',
        lines: [
          { label: 'Inflation ↑', expression: '→ Raw Material & Production Costs ↑', tone: 'blue' },
          { label: 'Purchasing Power =', expression: 'Ability to Buy Goods & Services', tone: 'green' },
        ],
      },
      {
        id: 'l3-prac-h',
        type: 'heading',
        level: 2,
        text: 'Practical Example — Clothing Business in India',
      },
      {
        id: 'l3-prac-p',
        type: 'paragraph',
        text: 'Imagine you own a clothing business in India. Several external environments affect you at the same time:',
      },
      {
        id: 'l3-prac-table',
        type: 'table',
        headers: ['Environment', 'Possible Business Impact'],
        rows: [
          ['Social', 'Customers prefer different styles and clothing based on age, culture and lifestyle.'],
          ['Legal', 'You must follow applicable business and consumer laws.'],
          ['Economic', 'Inflation may increase the cost of fabrics and production.'],
          ['Technical', 'Online stores and digital payments can improve sales.'],
          ['Political', 'Changes in import duties or government policies may affect costs.'],
        ],
      },
      {
        id: 'l3-why-h',
        type: 'heading',
        level: 2,
        text: 'Why Is Understanding the Business Environment Important?',
      },
      {
        id: 'l3-why-compare',
        type: 'compare',
        leftTitle: 'Opportunities (Growth Drivers)',
        leftTone: 'green',
        leftItems: [
          'Favourable situations a business can use for growth',
          'Discover new customer needs and market possibilities',
          'Adopt new technology (digital payments, online stores)',
          'Respond fast to changing preferences and stay competitive',
        ],
        rightTitle: 'Threats (Risks & Challenges)',
        rightTone: 'rose',
        rightItems: [
          'External conditions that may create difficulties',
          'Rising inflation increasing raw material costs',
          'Sudden policy or import duty changes',
          'Failing to adapt when competitors modernize',
        ],
      },
      {
        id: 'l3-why-list',
        type: 'list',
        style: 'numbered',
        items: [
          '**Identify Opportunities** – Discover new customer needs and market possibilities.',
          '**Recognise Threats** – Understand possible risks and challenges.',
          '**Make Better Decisions** – Choose suitable business strategies.',
          '**Adapt to Changes** – Respond to changing technology and customer preferences.',
          '**Stay Competitive** – Improve products and services to compete in the market.',
        ],
      },
      {
        id: 'l3-vocab-h',
        type: 'heading',
        level: 2,
        text: 'Important Business Vocabulary',
      },
      {
        id: 'l3-vocab-table',
        type: 'table',
        headers: ['Word', 'Simple Meaning'],
        rows: [
          ['Business Environment', 'External factors affecting a business'],
          ['Demographics', 'Characteristics of a population'],
          ['Purchasing Power', 'Ability to buy goods and services'],
          ['Consumption Patterns', 'How people buy and use products'],
          ['Inflation', 'General increase in prices'],
          ['Interest Rate', 'Cost of borrowing money'],
          ['Regulation', 'An official rule'],
          ['Innovation', 'Introducing a new idea or method'],
          ['Automation', 'Using technology to perform tasks'],
          ['Efficiency', 'Achieving results with less time or resources'],
          ['Opportunity', 'A possibility for growth'],
          ['Threat', 'Something that may create risk or difficulty'],
        ],
      },
      {
        id: 'l3-checklist',
        type: 'checklist',
        title: 'Lesson Completion Checklist',
        items: [
          'I can explain the meaning of business environment.',
          'I can identify its five major factors.',
          'I understand the components of social environment.',
          'I can explain how legal, economic, technical and political factors affect businesses.',
          'I can identify business opportunities and threats.',
        ],
      },
    ],
    summary: [
      'Business environment includes external factors that influence a business.',
      'The five major factors are social, legal, economic, technical and political.',
      'Social environment includes demographics, income levels, tradition and culture, and consumption patterns.',
      'Legal environment deals with laws and regulations.',
      'Economic environment influences income, prices, costs and demand.',
      'Technical environment includes technology and innovation.',
      'Political environment includes government policies and political conditions.',
      'Businesses study their environment to identify opportunities and prepare for challenges.',
    ],
    quiz: [
      {
        id: 'q-01-03-1',
        question: 'What is a business environment?',
        options: [
          'Only the employees of a company.',
          'External factors that influence a business.',
          "Only the company's products.",
          "Only the business owner's decisions.",
        ],
        correctIndex: 1,
        explanation:
          'Business environment refers to all external factors and conditions outside a business that influence its operations and success.',
      },
      {
        id: 'q-01-03-2',
        question: 'Which factor includes age, education and occupation?',
        options: [
          'Economic environment.',
          'Legal environment.',
          'Social environment.',
          'Technical environment.',
        ],
        correctIndex: 2,
        explanation:
          'Demographics—such as age, gender, education, and occupation—are key components of the social environment.',
      },
      {
        id: 'q-01-03-3',
        question: 'What does purchasing power mean?',
        options: [
          'Ability to buy goods and services.',
          'Ability to manufacture products.',
          'Ability to hire employees.',
          'Ability to create laws.',
        ],
        correctIndex: 0,
        explanation:
          'Purchasing power is the financial ability of customers to buy goods and services, influenced by income levels and prices.',
      },
      {
        id: 'q-01-03-4',
        question: 'Which environment includes inflation and interest rates?',
        options: ['Social.', 'Economic.', 'Political.', 'Technical.'],
        correctIndex: 1,
        explanation:
          'Inflation, interest rates, income levels, employment, and economic growth are part of the economic environment.',
      },
      {
        id: 'q-01-03-5',
        question: 'Which is an example of the technical environment?',
        options: [
          'Festival traditions.',
          'Government elections.',
          'Digital payment technology.',
          'Customer age.',
        ],
        correctIndex: 2,
        explanation:
          'Digital payments, AI, automation, cloud computing, and e-commerce belong to the technical environment.',
      },
      {
        id: 'q-01-03-6',
        question: 'Which environment includes government policies?',
        options: ['Political.', 'Social.', 'Technical.', 'Economic.'],
        correctIndex: 0,
        explanation:
          'Government policies, trade rules, and political stability form the political environment.',
      },
      {
        id: 'q-01-03-7',
        question: 'Consumption patterns refer to:',
        options: [
          'How businesses hire employees.',
          'How people buy and use products.',
          'How governments make laws.',
          'How factories manufacture goods.',
        ],
        correctIndex: 1,
        explanation:
          'Consumption patterns describe the way customers buy, use, and spend money on goods and services.',
      },
    ],
    references: [],
  },

  // Lesson 4: Business Value Creation
  {
    lessonId: 'les-01-04',
    moduleId: 'mod-01',
    chapterId: 'ch-01-01',
    title: 'Business Value Creation',
    slug: 'business-value-creation',
    description:
      'Understand how businesses create value for customers through different activities and how these activities contribute to profit.',
    readingTime: 11,
    order: 4,
    status: 'published',
    accessTier: 'free',
    createdAt: '2026-01-15T00:00:00.000Z',
    updatedAt: '2026-01-15T00:00:00.000Z',
    contentBlocks: [
      {
        id: 'l4-obj',
        type: 'objectives',
        items: [
          'Understand the meaning of business value creation.',
          "Explain Michael Porter's Value Chain Model.",
          'Identify primary and support activities.',
          'Understand how businesses create customer value.',
          'Explain the relationship between value, cost and margin.',
        ],
      },
      {
        id: 'l4-def-h',
        type: 'heading',
        level: 2,
        text: 'What Is Business Value Creation?',
      },
      {
        id: 'l4-def-p1',
        type: 'paragraph',
        text: '**Business value creation** means providing products or services that offer benefits to customers and satisfy their needs or solve their problems.',
      },
      {
        id: 'l4-def-note',
        type: 'note',
        label: 'In Simple Words',
        text: 'A business creates value when customers receive something useful that they are willing to pay for.',
      },
      {
        id: 'l4-def-chips',
        type: 'chips',
        label: 'Example — What a smartphone gives you:',
        items: [
          'Device for communication',
          'Camera for photography',
          'Internet access',
          'Entertainment & productivity',
        ],
      },
      {
        id: 'l4-def-cv',
        type: 'note',
        variant: 'amber',
        label: 'Customer Value',
        text: 'The usefulness or benefits a customer receives from a product or service.',
      },
      {
        id: 'l4-vc-h',
        type: 'heading',
        level: 2,
        text: 'Understanding the Value Chain Model',
      },
      {
        id: 'l4-vc-p',
        type: 'paragraph',
        text: 'The **Value Chain Model** was introduced by **Michael Porter**, a professor and business strategist. It explains how different activities within a business work together to create value for customers.',
      },
      {
        id: 'l4-vc-flow',
        type: 'flow',
        title: 'Two Connected Categories',
        steps: [
          {
            label: '1. Primary Activities',
            detail: 'Directly create, sell, and deliver products or services to customers.',
          },
          {
            label: '2. Support Activities',
            detail: 'Provide systems, people, technology, and purchasing to enable primary work.',
          },
        ],
      },
      {
        id: 'l4-pri-h',
        type: 'heading',
        level: 2,
        text: 'Primary Activities (5 Core Steps)',
      },
      {
        id: 'l4-pri-p',
        type: 'paragraph',
        text: 'Primary activities are the main activities directly involved in creating, selling and delivering a product or service to customers:',
      },
      {
        id: 'l4-pri-cards',
        type: 'cards',
        items: [
          {
            title: 'Inbound Logistics',
            description:
              'Receiving, storing and managing materials or products required (quality checks, inventory, supplier coordination). Example: A bakery receives flour, sugar and ingredients from suppliers.',
            highlight: 'Receiving, Quality Check, Inventory Storage',
          },
          {
            title: 'Operations',
            description:
              'Converting raw materials or resources into finished products or preparing services (manufacturing, assembly, packaging, QA, maintenance). Example: A bakery prepares bread and cakes.',
            highlight: 'Manufacturing, Packaging, Quality Control',
          },
          {
            title: 'Outbound Logistics',
            description:
              'Storing, handling and delivering finished products to customers or distribution points (order processing, dispatch, delivery). Example: A bakery packs finished cakes and delivers them to retail shops.',
            highlight: 'Order Processing, Dispatch, Delivery',
          },
          {
            title: 'Marketing and Sales',
            description:
              'Attracting customers, promoting offerings and generating sales (advertising, market research, customer communication). Example: A bakery promotes on Instagram and offers discounts.',
            highlight: 'Advertising, Research, Sales',
          },
          {
            title: 'Service',
            description:
              'Providing support during or after purchase (maintenance, warranty, repairs, training, assistance). Example: A smartphone company offers repair and warranty support after purchase.',
            highlight: 'Warranty, Repairs, Customer Assistance',
          },
        ],
      },
      {
        id: 'l4-sup-h',
        type: 'heading',
        level: 2,
        text: 'Support Activities (4 Enabling Pillars)',
      },
      {
        id: 'l4-sup-p',
        type: 'paragraph',
        text: 'Support activities help primary activities operate effectively by providing resources, systems and services:',
      },
      {
        id: 'l4-sup-cards',
        type: 'cards',
        items: [
          {
            title: 'Firm Infrastructure',
            description:
              'Administrative and management activities (general management, accounting, finance, legal, planning). Example: Maintaining financial records and managing budgets.',
            highlight: 'Management, Finance, Accounting, Legal',
          },
          {
            title: 'Human Resource Management (HRM)',
            description:
              'Recruiting, training, paying and developing employees. Example: Hiring skilled staff and training them to perform effectively.',
            highlight: 'Recruitment, Training, Workforce Planning',
          },
          {
            title: 'Technology Development',
            description:
              'Using research, design and innovation to improve products and processes (R&D, software, process upgrades). Example: Improving smartphone cameras and battery life.',
            highlight: 'R&D, Product Design, Process Improvement',
          },
          {
            title: 'Procurement',
            description:
              'Purchasing materials, equipment and services needed to operate (supplier selection, price negotiation, machinery). Example: A bakery buying flour, ovens and packaging.',
            highlight: 'Sourcing, Price Negotiation, Supplier Relations',
          },
        ],
      },
      {
        id: 'l4-comp-h',
        type: 'heading',
        level: 2,
        text: 'Primary Activities vs Support Activities',
      },
      {
        id: 'l4-comp-box',
        type: 'compare',
        leftTitle: 'Primary Activities',
        leftTone: 'blue',
        leftItems: [
          'Directly involved in creating and delivering products or services',
          'Focus on production, delivery, sales and service',
          'Example: Manufacturing a product',
        ],
        rightTitle: 'Support Activities',
        rightTone: 'green',
        rightItems: [
          'Help primary activities work effectively',
          'Focus on management, employees, technology and purchasing',
          'Example: Training employees',
        ],
      },
      {
        id: 'l4-comp-note',
        type: 'note',
        label: 'Remember',
        text: 'Primary activities create and deliver the offering, while support activities help make those activities possible and effective.',
      },
      {
        id: 'l4-mar-h',
        type: 'heading',
        level: 2,
        text: 'Understanding Margin in the Value Chain',
      },
      {
        id: 'l4-mar-p',
        type: 'paragraph',
        text: "In Porter's Value Chain Model, **margin** represents the difference between the total value created for customers and the total cost of performing the business activities.",
      },
      {
        id: 'l4-mar-formula',
        type: 'formula',
        label: 'VALUE CHAIN MARGIN FORMULA',
        lines: [
          { label: 'Margin =', expression: 'Total Value Created − Total Cost of Activities', tone: 'blue' },
          { label: 'Example:', expression: '₹1,000 − ₹700 = ₹300', tone: 'green' },
        ],
      },
      {
        id: 'l4-mar-table',
        type: 'table',
        headers: ['Particulars', 'Amount'],
        rows: [
          ['Value received from customers', '₹1,000'],
          ['Total cost of business activities', '₹700'],
          ['Margin', '₹300'],
        ],
      },
      {
        id: 'l4-mar-imp',
        type: 'note',
        variant: 'amber',
        label: 'Important',
        text: 'Margin in the Value Chain Model is not exactly the same as accounting profit. It represents the value created beyond the cost of performing the activities.',
      },
      {
        id: 'l4-bak-h',
        type: 'heading',
        level: 2,
        text: 'Practical Example — A Bakery Business',
      },
      {
        id: 'l4-bak-p',
        type: 'paragraph',
        text: 'See how all nine Value Chain activities work together inside a bakery that produces and sells cakes:',
      },
      {
        id: 'l4-bak-table',
        type: 'table',
        headers: ['Activity', 'What the Bakery Does'],
        rows: [
          ['Inbound Logistics', 'Receives flour, sugar, milk and other ingredients.'],
          ['Operations', 'Prepares, bakes and packages cakes.'],
          ['Outbound Logistics', 'Stores and delivers cakes to customers.'],
          ['Marketing and Sales', 'Advertises cakes and accepts customer orders.'],
          ['Service', 'Handles customer complaints and provides support.'],
          ['Firm Infrastructure', 'Manages accounts, finance and business planning.'],
          ['Human Resource Management', 'Hires and trains bakers and other staff.'],
          ['Technology Development', 'Improves recipes and baking processes.'],
          ['Procurement', 'Purchases ingredients, ovens and packaging materials.'],
        ],
      },
      {
        id: 'l4-bak-note',
        type: 'note',
        label: 'The Result',
        text: 'When a business manages these activities effectively, it can improve customer value, control costs and increase its margin.',
      },
      {
        id: 'l4-why-h',
        type: 'heading',
        level: 2,
        text: 'Why Is Value Creation Important?',
      },
      {
        id: 'l4-why-list',
        type: 'list',
        style: 'numbered',
        items: [
          '**Satisfy Customers:** Provide products and services that solve customer problems.',
          '**Improve Quality:** Make products and services more useful and reliable.',
          '**Control Costs:** Reduce unnecessary expenses in business activities.',
          '**Build Competitive Advantage:** Offer something better or different from competitors.',
          '**Increase Profitability:** Create more value while managing costs effectively.',
        ],
      },
      {
        id: 'l4-why-ca',
        type: 'note',
        variant: 'amber',
        label: 'Competitive Advantage',
        text: 'A benefit that helps a business perform better than its competitors.',
      },
      {
        id: 'l4-vocab-h',
        type: 'heading',
        level: 2,
        text: 'Important Business Vocabulary',
      },
      {
        id: 'l4-vocab-table',
        type: 'table',
        headers: ['Word', 'Simple Meaning'],
        rows: [
          ['Value Creation', 'Providing useful benefits to customers'],
          ['Value Chain', 'Activities that work together to create value'],
          ['Primary Activities', 'Main activities involved in creating and delivering products'],
          ['Support Activities', 'Activities that help primary activities'],
          ['Inbound Logistics', 'Receiving and storing materials'],
          ['Operations', 'Converting materials into finished products'],
          ['Outbound Logistics', 'Delivering finished products'],
          ['Procurement', 'Purchasing required materials and services'],
          ['Infrastructure', 'Basic systems and resources needed to operate'],
          ['Human Resources', 'People working in an organisation'],
          ['Innovation', 'Introducing new ideas or improvements'],
          ['Margin', 'Value created minus the cost of activities'],
          ['Competitive Advantage', 'Benefit over competitors'],
        ],
      },
      {
        id: 'l4-checklist',
        type: 'checklist',
        title: 'Lesson Completion Checklist',
        items: [
          'I understand the meaning of business value creation.',
          "I can explain Michael Porter's Value Chain Model.",
          'I can identify all five primary activities.',
          'I can identify all four support activities.',
          'I understand the difference between primary and support activities.',
          'I can explain margin with an example.',
        ],
      },
    ],
    summary: [
      'Business value creation means providing useful benefits to customers.',
      'Michael Porter introduced the Value Chain Model.',
      'The model divides business activities into primary and support activities.',
      'There are five primary activities: Inbound Logistics, Operations, Outbound Logistics, Marketing and Sales, and Service.',
      'There are four support activities: Firm Infrastructure, Human Resource Management, Technology Development and Procurement.',
      'Primary and support activities work together to create value.',
      'Margin represents the value created beyond the cost of business activities.',
      'Effective value creation can improve customer satisfaction and competitive advantage.',
    ],
    quiz: [
      {
        id: 'q-01-04-1',
        question: 'Who introduced the Value Chain Model?',
        options: ['Adam Smith', 'Michael Porter', 'Peter Drucker', 'Bill Gates'],
        correctIndex: 1,
        explanation:
          'Michael Porter introduced the Value Chain Model to explain how business activities combine to create customer value and margin.',
      },
      {
        id: 'q-01-04-2',
        question: "How many primary activities are included in Porter's Value Chain Model?",
        options: ['Three', 'Four', 'Five', 'Six'],
        correctIndex: 2,
        explanation:
          'There are five primary activities: Inbound Logistics, Operations, Outbound Logistics, Marketing & Sales, and Service.',
      },
      {
        id: 'q-01-04-3',
        question: 'Which activity involves receiving and storing raw materials?',
        options: ['Marketing', 'Inbound Logistics', 'Service', 'Operations'],
        correctIndex: 1,
        explanation:
          'Inbound Logistics handles receiving, inspecting, storing, and managing raw materials or inputs from suppliers.',
      },
      {
        id: 'q-01-04-4',
        question: 'Which activity converts raw materials into finished products?',
        options: [
          'Operations',
          'Procurement',
          'Outbound Logistics',
          'Human Resource Management',
        ],
        correctIndex: 0,
        explanation:
          'Operations convert raw materials and resources into finished products or prepared services.',
      },
      {
        id: 'q-01-04-5',
        question: 'Which of the following is a support activity?',
        options: [
          'Sales',
          'Manufacturing',
          'Human Resource Management',
          'Delivery',
        ],
        correctIndex: 2,
        explanation:
          'Human Resource Management is one of the four support activities alongside Firm Infrastructure, Technology Development, and Procurement.',
      },
      {
        id: 'q-01-04-6',
        question: 'What does procurement mean?',
        options: [
          'Selling products',
          'Purchasing required materials and services',
          'Advertising products',
          'Delivering finished products',
        ],
        correctIndex: 1,
        explanation:
          'Procurement involves sourcing and purchasing the materials, equipment, and services a business needs to operate.',
      },
      {
        id: 'q-01-04-7',
        question: 'What does margin represent in the Value Chain Model?',
        options: [
          'Total number of employees',
          'Total sales only',
          'Value created minus the cost of activities',
          'Total number of customers',
        ],
        correctIndex: 2,
        explanation:
          'In the Value Chain Model, Margin = Total Value Created − Total Cost of Activities.',
      },
    ],
    references: [],
  },

  // Lesson 5: Business Trends
  {
    lessonId: 'les-01-05',
    moduleId: 'mod-01',
    chapterId: 'ch-01-01',
    title: 'Business Trends',
    slug: 'business-trends',
    description:
      'Understand business trends, identify major emerging trends and learn how they influence business decisions.',
    readingTime: 11,
    order: 5,
    status: 'published',
    accessTier: 'free',
    createdAt: '2026-01-15T00:00:00.000Z',
    updatedAt: '2026-01-15T00:00:00.000Z',
    contentBlocks: [
      {
        id: 'l5-obj',
        type: 'objectives',
        items: [
          'Understand the meaning of business trends.',
          'Identify major trends shaping modern businesses.',
          'Understand how technology and customer behaviour influence businesses.',
          'Recognise opportunities created by emerging trends.',
          'Understand why businesses must adapt to change.',
        ],
      },
      {
        id: 'l5-def-h',
        type: 'heading',
        level: 2,
        text: 'What Are Business Trends?',
      },
      {
        id: 'l5-def-p1',
        type: 'paragraph',
        text: '**Business trends** are patterns of change in the way businesses operate, sell products, serve customers and grow over time.',
      },
      {
        id: 'l5-def-note',
        type: 'note',
        label: 'In Simple Words',
        text: 'A business trend is a change or development that influences how businesses work and what customers expect.',
      },
      {
        id: 'l5-def-chips',
        type: 'chips',
        label: 'Common Everyday Examples:',
        items: [
          'Shopping online',
          'Using Artificial Intelligence (AI)',
          'Digital payment methods',
          'Focus on sustainable products',
        ],
      },
      {
        id: 'l5-def-imp',
        type: 'note',
        variant: 'amber',
        label: 'Important',
        text: 'A trend is not always permanent. Some trends grow over time, while others may disappear.',
      },
      {
        id: 'l5-maj-h',
        type: 'heading',
        level: 2,
        text: 'Major Business Trends (8 Key Shifts)',
      },
      {
        id: 'l5-maj-cards',
        type: 'cards',
        items: [
          {
            title: '3.1 Artificial Intelligence and Automation',
            description:
              'AI chatbots, automated billing, content tools, sales forecasting and automated inventory. Example: An online store uses an AI chatbot to answer common customer questions 24/7.',
            highlight: 'Opportunity: Save time, boost productivity, deliver faster service',
          },
          {
            title: '3.2 E-commerce and Online Business',
            description:
              'Buying and selling via websites, apps and marketplaces (Amazon, Flipkart, Meesho, D2C websites). Example: A local clothing brand sells directly across India via its own website.',
            highlight: 'Opportunity: Reach customers far beyond local areas (D2C)',
          },
          {
            title: '3.3 Digital Payments',
            description:
              'Paying electronically without physical cash (UPI, debit/credit cards, wallets, net banking, QR codes). Example: A small grocery shop accepts UPI QR payments.',
            highlight: 'Opportunity: Convenient transactions and serving more buyers',
          },
          {
            title: '3.4 Social Commerce and Digital Marketing',
            description:
              'Selling and promoting on social platforms (Instagram, YouTube demos, WhatsApp Business catalogues, influencer ads). Example: A small bakery posts videos on Instagram and takes orders on WhatsApp.',
            highlight: 'Opportunity: Promote directly without expensive traditional ads',
          },
          {
            title: '3.5 Personalised Customer Experience',
            description:
              'Tailoring products, offers and messages to individual preferences. Example: Online shopping platforms recommend products based on past purchases.',
            highlight: 'Opportunity: Higher customer satisfaction and repeat purchases',
          },
          {
            title: '3.6 Sustainability and Green Business',
            description:
              'Reducing environmental harm via reusable packaging, renewable energy, less plastic waste and recycled materials. Example: A packaging firm offers biodegradable packaging.',
            highlight: 'Opportunity: Less waste, better efficiency, eco-conscious buyers',
          },
          {
            title: '3.7 Subscription-Based Business Models',
            description:
              'Recurring access fees instead of one-time sales (Netflix, Spotify, Microsoft 365, learning platforms). Example: An online learning platform charges ₹99/month for access.',
            highlight: 'Opportunity: Predictable recurring revenue & long-term relationships',
          },
          {
            title: '3.8 Data-Driven Decision-Making',
            description:
              'Using sales reports, customer tracking, demand forecasting and inventory monitoring instead of guesses. Example: A grocery store checks weekend sales data to stock top sellers.',
            highlight: 'Opportunity: Smarter decisions, less waste, clearer demand',
          },
        ],
      },
      {
        id: 'l5-opp-h',
        type: 'heading',
        level: 2,
        text: 'How Do Business Trends Create Opportunities?',
      },
      {
        id: 'l5-opp-p',
        type: 'paragraph',
        text: 'Business trends reveal new customer needs and problems that entrepreneurs can turn into practical offers:',
      },
      {
        id: 'l5-opp-flow',
        type: 'flow',
        title: 'From Trend to Business Solution',
        steps: [
          { label: 'Trend', detail: 'Increasing use of online shopping.' },
          { label: 'Customer Need', detail: 'Buyers want convenient shopping from home.' },
          { label: 'Opportunity', detail: 'Launch an online store for target buyers.' },
          { label: 'Possible Solution', detail: 'Website + product catalog + digital payments + delivery.' },
        ],
      },
      {
        id: 'l5-sub-formula',
        type: 'formula',
        label: 'SUBSCRIPTION MODEL CALCULATION',
        lines: [
          { label: 'Recurring Revenue =', expression: 'Subscribers × Monthly Plan', tone: 'blue' },
          { label: 'Example:', expression: '100 Learners × ₹99 / month = ₹9,900 / month', tone: 'green' },
        ],
      },
      {
        id: 'l5-why-h',
        type: 'heading',
        level: 2,
        text: 'Why Should Businesses Follow Trends?',
      },
      {
        id: 'l5-why-list',
        type: 'list',
        style: 'numbered',
        items: [
          '**Stay Relevant:** Keep products and services aligned with changing customer expectations.',
          '**Identify Opportunities:** Discover new markets and customer needs.',
          '**Improve Operations:** Use better technology and processes.',
          '**Remain Competitive:** Respond to changes in the market.',
          '**Plan for the Future:** Prepare for shifts in customer behaviour and technology.',
        ],
      },
      {
        id: 'l5-why-adp',
        type: 'note',
        label: 'Adaptability',
        text: 'The ability to adjust to new conditions or changes.',
      },
      {
        id: 'l5-eval-h',
        type: 'heading',
        level: 2,
        text: 'Should Businesses Follow Every Trend?',
      },
      {
        id: 'l5-eval-p',
        type: 'paragraph',
        text: '**No.** Not every trend is suitable for every business. Before adopting a trend, evaluate five checks:',
      },
      {
        id: 'l5-eval-table',
        type: 'table',
        headers: ['Check', 'Question to Ask'],
        rows: [
          ['Relevance', 'Does it match the business and its customers?'],
          ['Cost', 'Can the business afford it?'],
          ['Demand', 'Do customers actually need it?'],
          ['Benefits', 'Will it improve the business?'],
          ['Risk', 'Could it create financial or operational problems?'],
        ],
      },
      {
        id: 'l5-eval-ex',
        type: 'note',
        label: 'Practical Example',
        text: 'A small local grocery shop may benefit from **UPI payments** and **WhatsApp ordering**, but investing in an expensive custom AI system may not be necessary.',
      },
      {
        id: 'l5-eval-rem',
        type: 'note',
        variant: 'amber',
        label: 'Remember',
        text: 'Successful businesses do not follow every trend. They choose trends that create real value.',
      },
      {
        id: 'l5-vocab-h',
        type: 'heading',
        level: 2,
        text: 'Important Business Vocabulary',
      },
      {
        id: 'l5-vocab-table',
        type: 'table',
        headers: ['Word', 'Simple Meaning'],
        rows: [
          ['Business Trend', 'A pattern of change in business'],
          ['Artificial Intelligence', 'Technology that performs tasks requiring human-like intelligence'],
          ['Automation', 'Using technology to perform tasks'],
          ['E-commerce', 'Buying and selling through the internet'],
          ['D2C', 'Selling directly to customers'],
          ['Digital Payment', 'Electronic transfer of money'],
          ['Social Commerce', 'Buying and selling through social media'],
          ['Personalisation', 'Adjusting experiences to individual preferences'],
          ['Sustainability', 'Using resources responsibly for the future'],
          ['Renewable Energy', 'Energy from naturally replenished sources'],
          ['Subscription', 'Regular payment for continued access'],
          ['Recurring Revenue', 'Income received repeatedly'],
          ['Data-driven', 'Based on information and analysis'],
          ['Adaptability', 'Ability to adjust to change'],
        ],
      },
      {
        id: 'l5-checklist',
        type: 'checklist',
        title: 'Lesson Completion Checklist',
        items: [
          'I can explain the meaning of business trends.',
          'I can identify major modern business trends.',
          'I understand how technology influences businesses.',
          'I can explain how trends create business opportunities.',
          'I understand why businesses should evaluate trends before adopting them.',
        ],
      },
    ],
    summary: [
      'Business trends are patterns of change that influence business activities.',
      'AI and automation help businesses improve productivity.',
      'E-commerce allows businesses to sell through the internet.',
      'Digital payments make transactions more convenient.',
      'Social commerce uses social media to support buying and selling.',
      'Personalisation improves customer experiences.',
      'Sustainability encourages environmentally responsible business practices.',
      'Subscription models can generate recurring revenue.',
      'Data helps businesses make informed decisions.',
      'Businesses should adopt trends based on their relevance and benefits.',
    ],
    quiz: [
      {
        id: 'q-01-05-1',
        question: 'What is a business trend?',
        options: [
          'A permanent business rule.',
          'A pattern of change that influences businesses.',
          "A company's employee list.",
          'A business expense.',
        ],
        correctIndex: 1,
        explanation:
          'A business trend is a pattern of change or development that influences how businesses operate and what customers expect.',
      },
      {
        id: 'q-01-05-2',
        question: 'Which technology can automate customer support?',
        options: [
          'AI chatbot.',
          'Paper invoice.',
          'Manual register.',
          'Printed advertisement.',
        ],
        correctIndex: 0,
        explanation:
          'AI chatbots can answer common customer questions automatically at any time.',
      },
      {
        id: 'q-01-05-3',
        question: 'What does D2C mean?',
        options: [
          'Direct-to-Consumer.',
          'Digital-to-Company.',
          'Data-to-Customer.',
          'Delivery-to-Commerce.',
        ],
        correctIndex: 0,
        explanation:
          'D2C (Direct-to-Consumer) means selling directly to end customers rather than relying entirely on middlemen.',
      },
      {
        id: 'q-01-05-4',
        question: 'Which is an example of social commerce?',
        options: [
          'Selling products through Instagram.',
          'Manufacturing furniture.',
          'Hiring employees.',
          'Paying office rent.',
        ],
        correctIndex: 0,
        explanation:
          'Social commerce involves promoting and selling products directly through social media platforms like Instagram or WhatsApp.',
      },
      {
        id: 'q-01-05-5',
        question: 'What is sustainability mainly concerned with?',
        options: [
          'Increasing plastic waste.',
          'Responsible use of resources and reducing environmental harm.',
          'Increasing product prices.',
          'Reducing customer service.',
        ],
        correctIndex: 1,
        explanation:
          'Sustainability focuses on meeting present needs while reducing environmental harm and protecting future resources.',
      },
      {
        id: 'q-01-05-6',
        question: 'What is recurring revenue?',
        options: [
          'Income received repeatedly.',
          'A one-time business expense.',
          'Money borrowed from a bank.',
          'Money spent on advertising.',
        ],
        correctIndex: 0,
        explanation:
          'Recurring revenue is income received repeatedly—for example, monthly or annual subscription payments.',
      },
      {
        id: 'q-01-05-7',
        question: 'Should every business follow every new trend?',
        options: [
          'Yes, always.',
          'No, it should evaluate relevance, cost and benefits.',
          'Only large companies should follow trends.',
          'Trends do not affect businesses.',
        ],
        correctIndex: 1,
        explanation:
          'Successful businesses evaluate relevance, cost, customer demand, benefits, and risk before adopting any trend.',
      },
    ],
    references: [],
  },

  // Lesson 6: Business Management
  {
    lessonId: 'les-01-06',
    moduleId: 'mod-01',
    chapterId: 'ch-01-01',
    title: 'Business Management',
    slug: 'business-management',
    description:
      'Understand how businesses plan, organise and manage people, resources and activities to achieve their objectives.',
    readingTime: 11,
    order: 6,
    status: 'published',
    accessTier: 'free',
    createdAt: '2026-01-15T00:00:00.000Z',
    updatedAt: '2026-01-15T00:00:00.000Z',
    contentBlocks: [
      {
        id: 'l6-obj',
        type: 'objectives',
        items: [
          'Explain the meaning of business management.',
          'Understand the main functions of management.',
          'Identify how businesses manage employees and operations.',
          'Understand financial and legal management.',
          'Recognise the importance of responsible business management.',
        ],
      },
      {
        id: 'l6-def-h',
        type: 'heading',
        level: 2,
        text: 'What Is Business Management?',
      },
      {
        id: 'l6-def-p1',
        type: 'paragraph',
        text: '**Business management** refers to the process of planning, organising, directing and controlling business activities, people and resources to achieve specific objectives.',
      },
      {
        id: 'l6-def-note',
        type: 'note',
        label: 'In Simple Words',
        text: 'Business management means managing everything in a business so that it works properly and achieves its goals.',
      },
      {
        id: 'l6-def-chips',
        type: 'chips',
        label: 'Example — What a clothing business owner manages:',
        items: [
          'Plan products to sell',
          'Hire employees',
          'Purchase materials',
          'Manage daily operations',
          'Control expenses',
          'Check performance',
        ],
      },
      {
        id: 'l6-fn-h',
        type: 'heading',
        level: 2,
        text: 'Five Main Functions of Business Management',
      },
      {
        id: 'l6-fn-flow',
        type: 'flow',
        title: 'The Management Cycle',
        steps: [
          { label: 'Planning', detail: 'Set goals & budgets.' },
          { label: 'Organising', detail: 'Arrange roles & resources.' },
          { label: 'Staffing', detail: 'Hire & train team.' },
          { label: 'Directing', detail: 'Guide & motivate staff.' },
          { label: 'Controlling', detail: 'Check & fix results.' },
        ],
      },
      {
        id: 'l6-fn-cards',
        type: 'cards',
        items: [
          {
            title: '3.1 Planning',
            description:
              'Deciding what a business wants to achieve and how it will achieve it (goals, budgets, prices, sales targets). Example: A clothing store plans to sell 500 products every month.',
            highlight: 'Goals, Budgets, Pricing, Sales Targets',
          },
          {
            title: '3.2 Organising',
            description:
              'Arranging people, resources and tasks effectively (responsibilities, dividing work, equipment, departments). Example: Assigning separate staff for sales, billing and inventory.',
            highlight: 'Roles, Task Division, Departments, Resources',
          },
          {
            title: '3.3 Staffing',
            description:
              'Recruiting, selecting, training and managing employees. Example: A clothing store hires salespeople and trains them to assist customers.',
            highlight: 'Recruitment, Selection, Training, Workforce Planning',
          },
          {
            title: '3.4 Directing',
            description:
              'Guiding, instructing and motivating employees to achieve goals (instructions, communication, supervision). Example: A store manager guides staff so customers get proper help.',
            highlight: 'Guidance, Motivation, Supervision, Communication',
          },
          {
            title: '3.5 Controlling',
            description:
              'Checking performance against planned goals and correcting problems (sales reports, expenses, mistakes). Example: Investigating why monthly sales missed target and fixing it.',
            highlight: 'Monitoring, Comparison, Corrective Action',
          },
        ],
      },
      {
        id: 'l6-core-h',
        type: 'heading',
        level: 2,
        text: 'Core Management Areas in Practice',
      },
      {
        id: 'l6-core-table',
        type: 'table',
        headers: ['Area', 'Main Activities & Example', 'Objective'],
        rows: [
          [
            '4. Employees & HRM',
            'Recruitment, Training, Supervision, Performance Evaluation, Employee Development. Example: Regular sales training on customer communication.',
            'Build skilled, motivated staff.',
          ],
          [
            '5. Business Operations',
            'Daily activities, quality control, inventory, production, equipment maintenance, timely delivery. Example: Bakery managing ingredients, baking schedules and orders.',
            'Run daily work smoothly and efficiently.',
          ],
          [
            '6. Financial Management',
            'Budgeting, Expense Management, Cash Flow, Financial Planning, Record-Keeping. Example: Planning salaries, rent and materials from ₹1,00,000 monthly revenue.',
            'Maintain financial stability and responsible spending.',
          ],
          [
            '7. Legal Compliance',
            'Business registrations, tax rules, customer rights, employee laws, safety standards, licences. Example: Following food safety regulations.',
            'Operate legally and avoid legal issues.',
          ],
          [
            '8. Social & Environmental',
            'Cutting waste, responsible resource use, safe workplaces, fair treatment, energy efficiency. Example: Using energy-efficient machines and reducing waste.',
            'Protect society and the environment responsibly.',
          ],
        ],
      },
      {
        id: 'l6-fin-formula',
        type: 'formula',
        label: 'MONTHLY BUDGETING EXAMPLE',
        lines: [
          { label: 'Monthly Revenue:', expression: '₹1,00,000', tone: 'blue' },
          { label: 'Allocation:', expression: 'Salaries + Rent + Materials + Reserve', tone: 'green' },
        ],
      },
      {
        id: 'l6-resp-note',
        type: 'note',
        variant: 'amber',
        label: 'Compliance & Responsibility',
        text: '**Compliance:** Following official laws, rules and requirements. **Social Responsibility:** Considering impact on people and society. **Environmental Responsibility:** Reducing negative effects on the environment.',
      },
      {
        id: 'l6-why-h',
        type: 'heading',
        level: 2,
        text: 'Why Is Business Management Important?',
      },
      {
        id: 'l6-why-list',
        type: 'list',
        style: 'numbered',
        items: [
          '**Achieve Goals:** Keep business activities focused on planned objectives.',
          '**Use Resources Properly:** Manage money, employees and materials effectively.',
          '**Improve Productivity:** Complete more work using available resources.',
          '**Control Costs:** Reduce unnecessary expenses.',
          '**Solve Problems:** Identify difficulties and take suitable action.',
          '**Support Growth:** Prepare the business for future opportunities.',
          '**Maintain Responsibility:** Follow laws and consider social and environmental impacts.',
        ],
      },
      {
        id: 'l6-bak-h',
        type: 'heading',
        level: 2,
        text: 'Practical Example — Managing a Small Bakery',
      },
      {
        id: 'l6-bak-p',
        type: 'paragraph',
        text: 'Imagine you own a bakery with five employees. Here is how all management functions work together:',
      },
      {
        id: 'l6-bak-table',
        type: 'table',
        headers: ['Management Function', 'Your Responsibility'],
        rows: [
          ['Planning', 'Set monthly sales targets and prepare a budget.'],
          ['Organising', 'Divide work between baking, billing and delivery.'],
          ['Staffing', 'Hire and train employees.'],
          ['Directing', 'Guide and motivate the bakery team.'],
          ['Controlling', 'Check sales, expenses and product quality.'],
          ['Financial Management', 'Manage income, expenses and cash flow.'],
          ['Legal Compliance', 'Follow applicable food safety and business regulations.'],
          ['Social Responsibility', 'Reduce food waste and maintain a safe workplace.'],
        ],
      },
      {
        id: 'l6-vocab-h',
        type: 'heading',
        level: 2,
        text: 'Important Business Vocabulary',
      },
      {
        id: 'l6-vocab-table',
        type: 'table',
        headers: ['Word', 'Simple Meaning'],
        rows: [
          ['Management', 'Coordinating activities and resources'],
          ['Objective', 'A specific goal'],
          ['Planning', 'Deciding what to do and how to do it'],
          ['Organising', 'Arranging people and resources'],
          ['Staffing', 'Hiring and managing employees'],
          ['Directing', 'Guiding and motivating employees'],
          ['Controlling', 'Checking performance and correcting problems'],
          ['Recruitment', 'Finding and hiring employees'],
          ['Supervision', 'Monitoring and guiding work'],
          ['Budget', 'A plan for income and expenses'],
          ['Cash Flow', 'Money moving into and out of a business'],
          ['Compliance', 'Following official rules and laws'],
          ['Productivity', 'Amount of work completed using resources'],
          ['Corrective Action', 'Steps taken to fix a problem'],
        ],
      },
      {
        id: 'l6-checklist',
        type: 'checklist',
        title: 'Lesson Completion Checklist',
        items: [
          'I can explain the meaning of business management.',
          'I understand the five main functions of management.',
          'I understand how businesses manage employees and operations.',
          'I can explain financial management.',
          'I understand legal compliance and business responsibility.',
          'I can apply management functions to a practical business example.',
        ],
      },
    ],
    summary: [
      'Business management involves coordinating people, activities and resources to achieve business objectives.',
      'The five main functions are Planning, Organising, Staffing, Directing and Controlling.',
      'Human Resource Management focuses on recruiting, training and managing employees.',
      'Operations management ensures that daily business activities run smoothly.',
      'Financial management focuses on planning and controlling business finances.',
      'Legal compliance ensures that a business follows applicable laws and regulations.',
      'Responsible management considers social and environmental impacts.',
      'Effective management helps businesses achieve goals and support long-term growth.',
    ],
    quiz: [
      {
        id: 'q-01-06-1',
        question: 'What is the main purpose of business management?',
        options: [
          'Only increasing product prices.',
          'Coordinating business activities and resources to achieve objectives.',
          'Only hiring employees.',
          'Only advertising products.',
        ],
        correctIndex: 1,
        explanation:
          'Business management coordinates people, finances, and operations so the business achieves its goals.',
      },
      {
        id: 'q-01-06-2',
        question: 'Which function involves deciding business goals?',
        options: ['Planning.', 'Staffing.', 'Directing.', 'Controlling.'],
        correctIndex: 0,
        explanation:
          'Planning sets business goals, budgets, prices, and targets before execution begins.',
      },
      {
        id: 'q-01-06-3',
        question: 'What does staffing involve?',
        options: [
          'Managing business expenses.',
          'Recruiting and training employees.',
          'Selling products.',
          'Preparing advertisements.',
        ],
        correctIndex: 1,
        explanation:
          'Staffing focuses on recruiting, selecting, training, and managing the workforce.',
      },
      {
        id: 'q-01-06-4',
        question: 'Which management function involves motivating employees?',
        options: ['Planning.', 'Organising.', 'Directing.', 'Controlling.'],
        correctIndex: 2,
        explanation:
          'Directing guides, instructs, supervises, and motivates employees toward goals.',
      },
      {
        id: 'q-01-06-5',
        question: 'What is the purpose of controlling?',
        options: [
          'Checking performance and correcting problems.',
          'Hiring new customers.',
          'Increasing office space.',
          'Purchasing products only.',
        ],
        correctIndex: 0,
        explanation:
          'Controlling compares actual results with planned targets and takes corrective action when needed.',
      },
      {
        id: 'q-01-06-6',
        question: 'Which activity belongs to financial management?',
        options: [
          'Employee recruitment.',
          'Budget preparation.',
          'Product advertising.',
          'Customer training.',
        ],
        correctIndex: 1,
        explanation:
          'Financial management covers budgeting, expense control, cash flow, planning, and financial records.',
      },
      {
        id: 'q-01-06-7',
        question: 'What does legal compliance mean?',
        options: [
          'Avoiding business records.',
          'Following applicable laws and regulations.',
          'Increasing product prices.',
          'Hiring more employees.',
        ],
        correctIndex: 1,
        explanation:
          'Legal compliance means following all applicable business, tax, labour, customer protection, and safety laws.',
      },
    ],
    references: [],
  },

  // Final Item: Module 1 Complete Smart Revision
  {
    lessonId: 'les-01-07',
    moduleId: 'mod-01',
    chapterId: 'ch-01-01',
    title: 'Module 01: Smart Revision',
    slug: 'module-1-complete-smart-revision',
    description: 'Six lessons. One complete business perspective.',
    readingTime: 5,
    order: 7,
    status: 'published',
    accessTier: 'free',
    createdAt: '2026-01-15T00:00:00.000Z',
    updatedAt: '2026-01-15T00:00:00.000Z',
    contentBlocks: [
      {
        id: 'rev1-s1-h',
        type: 'heading',
        level: 2,
        text: '01. What Is a Business?',
      },
      {
        id: 'rev1-s1-core',
        type: 'note',
        variant: 'blue',
        label: 'CORE IDEA',
        text: 'A business provides goods or services to satisfy customer needs and create value.',
      },
      {
        id: 'rev1-s1-formula',
        type: 'formula',
        label: 'REMEMBER',
        lines: [
          { label: 'Goods =', expression: 'Physical products.', tone: 'white' },
          { label: 'Services =', expression: 'Activities or benefits.', tone: 'white' },
          { label: 'Revenue =', expression: 'Money earned.', tone: 'blue' },
          { label: 'Cost =', expression: 'Money spent.', tone: 'white' },
          { label: 'Profit =', expression: 'Revenue − Total Expenses.', tone: 'green' },
        ],
      },
      {
        id: 'rev1-s1-think',
        type: 'note',
        variant: 'amber',
        label: 'THINK',
        text: 'What problem does the business solve?',
      },

      {
        id: 'rev1-s2-h',
        type: 'heading',
        level: 2,
        text: '02. Types of Business',
      },
      {
        id: 'rev1-s2-core',
        type: 'note',
        variant: 'blue',
        label: 'CORE IDEA',
        text: 'Businesses differ by their activities, ownership and purpose.',
      },
      {
        id: 'rev1-s2-table',
        type: 'table',
        headers: ['Classification', 'Types'],
        rows: [
          ['By Activity', 'Manufacturing, Trading, Services'],
          [
            'By Ownership',
            'Sole Proprietorship, Partnership, LLP, OPC, Private Ltd, Public Ltd, Cooperative',
          ],
          ['By Sector', 'Private, Public, Joint'],
          ['By Purpose', 'For-profit, Nonprofit'],
        ],
      },
      {
        id: 'rev1-s2-think',
        type: 'note',
        variant: 'amber',
        label: 'THINK',
        text: 'What type of business should I build?',
      },

      {
        id: 'rev1-s3-h',
        type: 'heading',
        level: 2,
        text: '03. Business Environment',
      },
      {
        id: 'rev1-s3-core',
        type: 'note',
        variant: 'blue',
        label: 'CORE IDEA',
        text: 'External factors influence business decisions and performance.',
      },
      {
        id: 'rev1-s3-sub',
        type: 'heading',
        level: 3,
        text: 'Five Key Factors — PESTL',
      },
      {
        id: 'rev1-s3-list',
        type: 'list',
        style: 'bullet',
        items: [
          '**P — Political:** Government policies.',
          '**E — Economic:** Inflation, income and interest rates.',
          '**S — Social:** Culture, demographics and customer behaviour.',
          '**T — Technological:** AI, automation and innovation.',
          '**L — Legal:** Laws and regulations.',
        ],
      },
      {
        id: 'rev1-s3-think',
        type: 'note',
        variant: 'amber',
        label: 'THINK',
        text: 'What external changes can affect my business?',
      },

      {
        id: 'rev1-s4-h',
        type: 'heading',
        level: 2,
        text: '04. Business Value Creation',
      },
      {
        id: 'rev1-s4-core',
        type: 'note',
        variant: 'blue',
        label: 'CORE IDEA',
        text: 'Businesses create value through connected activities.',
      },
      {
        id: 'rev1-s4-sub',
        type: 'heading',
        level: 3,
        text: "Porter's Value Chain",
      },
      {
        id: 'rev1-s4-primary',
        type: 'chips',
        label: 'PRIMARY ACTIVITIES',
        items: [
          '1. Inbound Logistics',
          '2. Operations',
          '3. Outbound Logistics',
          '4. Marketing & Sales',
          '5. Service',
        ],
      },
      {
        id: 'rev1-s4-support',
        type: 'chips',
        label: 'SUPPORT ACTIVITIES',
        items: [
          '1. Firm Infrastructure',
          '2. Human Resource Management',
          '3. Technology Development',
          '4. Procurement',
        ],
      },
      {
        id: 'rev1-s4-formula',
        type: 'formula',
        label: 'VALUE CHAIN MARGIN',
        lines: [
          {
            label: 'Margin =',
            expression: 'Total Value Created − Total Cost of Activities',
            tone: 'green',
          },
        ],
      },
      {
        id: 'rev1-s4-think',
        type: 'note',
        variant: 'amber',
        label: 'THINK',
        text: 'How can I deliver more value and improve my competitive advantage?',
      },

      {
        id: 'rev1-s5-h',
        type: 'heading',
        level: 2,
        text: '05. Business Trends',
      },
      {
        id: 'rev1-s5-core',
        type: 'note',
        variant: 'blue',
        label: 'CORE IDEA',
        text: 'Trends reveal changing customer behaviour, technology and market opportunities.',
      },
      {
        id: 'rev1-s5-sub',
        type: 'heading',
        level: 3,
        text: 'Major Trends',
      },
      {
        id: 'rev1-s5-list',
        type: 'list',
        style: 'bullet',
        items: [
          '**Artificial Intelligence & Automation**',
          '**E-commerce & Social Commerce**',
          '**Digital Payments**',
          '**Personalisation**',
          '**Subscription Models**',
          '**Sustainability**',
          '**Data-Driven Decisions**',
        ],
      },
      {
        id: 'rev1-s5-think',
        type: 'note',
        variant: 'amber',
        label: 'THINK',
        text: 'What is changing, and what new opportunity does it create?',
      },

      {
        id: 'rev1-s6-h',
        type: 'heading',
        level: 2,
        text: '06. Business Management',
      },
      {
        id: 'rev1-s6-core',
        type: 'note',
        variant: 'blue',
        label: 'CORE IDEA',
        text: 'Management coordinates people, resources and activities to achieve business goals.',
      },
      {
        id: 'rev1-s6-sub',
        type: 'heading',
        level: 3,
        text: 'Five Functions — POSDC',
      },
      {
        id: 'rev1-s6-table',
        type: 'table',
        headers: ['Function', 'Purpose'],
        rows: [
          ['Planning', 'Set goals and decide actions'],
          ['Organising', 'Arrange resources and tasks'],
          ['Staffing', 'Recruit and train people'],
          ['Directing', 'Guide and motivate employees'],
          ['Controlling', 'Monitor and correct performance'],
        ],
      },
      {
        id: 'rev1-s6-other',
        type: 'note',
        variant: 'blue',
        label: 'OTHER RESPONSIBILITIES',
        text: 'Finance, operations, legal compliance and social responsibility.',
      },
      {
        id: 'rev1-s6-think',
        type: 'note',
        variant: 'amber',
        label: 'THINK',
        text: 'How will I run the business effectively?',
      },

      {
        id: 'rev1-s7-h',
        type: 'heading',
        level: 2,
        text: "07. The Entrepreneur's Big Picture",
      },
      {
        id: 'rev1-s7-flow',
        type: 'flow',
        title: 'ENTREPRENEURIAL THINKING FLOW',
        steps: [
          { label: 'Understand', detail: 'Identify a customer need' },
          { label: 'Choose', detail: 'Select a business model' },
          { label: 'Analyse', detail: 'Study the business environment' },
          { label: 'Create', detail: 'Deliver customer value' },
          { label: 'Adapt', detail: 'Respond to changing trends' },
          { label: 'Manage', detail: 'Organise resources and operations' },
        ],
      },
      {
        id: 'rev1-s7-table',
        type: 'table',
        headers: ['Stage', 'Business Thinking'],
        rows: [
          ['Understand', 'Identify a customer need'],
          ['Choose', 'Select a business model'],
          ['Analyse', 'Study the business environment'],
          ['Create', 'Deliver customer value'],
          ['Adapt', 'Respond to changing trends'],
          ['Manage', 'Organise resources and operations'],
        ],
      },
    ],
    summary: [
      'FINAL TAKEAWAY: A business is more than an idea or a product.',
      'It is a complete system that understands customers, creates value, responds to change and manages resources to achieve sustainable growth.',
      'MODULE 01 — REVISION COMPLETE',
    ],
    quiz: [],
    references: [],
  },
];
