import type { Chapter, Lesson } from '@/types';
import { createChapter, createStructuredLesson } from '../curriculumHelpers';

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
  createStructuredLesson({
    lessonId: 'les-01-03',
    moduleId: 'mod-01',
    chapterId: 'ch-01-01',
    title: 'Business Environment',
    description:
      'Understand the internal and external forces—economic, legal, technological, social, and competitive—that shape every company.',
    readingTime: 6,
    order: 3,
    accessTier: 'free',
    introduction:
      'No business operates inside a sealed bubble. Interest rates, smartphone adoption, new tax rules, and competitor moves constantly create tailwinds or headwinds.',
    objectives: [
      'Separate the Internal Environment (controllable inside the firm) from the External Environment.',
      'Apply the PESTLE framework to spot macro opportunities and threats.',
      'Recognize how Micro factors (customers, suppliers, competitors) impact daily decisions.',
    ],
    mainConcept:
      'The **Business Environment** is the sum of all internal and external factors that influence how a business operates, grows, and adapts.',
    detailedExplanation: [
      'Your **Internal Environment** includes things you directly control: company culture, team skills, product quality, pricing, and cash reserves.',
      'Your **External Micro Environment** includes parties close to your daily work: customers, suppliers, distributors, and direct competitors.',
      'Your **External Macro Environment** covers broader forces outside any single company’s control, often remembered with **PESTLE**: **Political** (government policies), **Economic** (inflation, income, interest rates), **Social** (demographics, lifestyle shifts), **Technological** (UPI, AI, cloud tools), **Legal** (GST, labour and data laws), and **Environmental** (climate, sustainability expectations).',
    ],
    howItWorksTitle: 'Important Points',
    howItWorksSteps: [
      '**Control what you can:** Improve team execution, costs, and product quality (Internal).',
      '**Monitor close partners:** Keep backup suppliers and listen closely to buyers (Micro).',
      '**Scan macro shifts early:** Watch technology, regulations, and economic trends via PESTLE (Macro).',
      '**Turn shifts into advantage:** Fast adapters turn new regulations or tech into growth engines.',
    ],
    example: {
      company: 'Digital Payments & UPI in India',
      title: 'How public digital infrastructure transformed small-business commerce',
      text: 'Affordable 4G mobile data and the launch of Unified Payments Interface (UPI) by NPCI reshaped India’s technological and economic environment. Millions of small merchants who once accepted only cash could suddenly accept instant zero-MDR QR payments and track digital sales effortlessly.',
      source: 'NPCI public UPI ecosystem reports',
    },
    practicalApplication:
      'List one external opportunity (e.g., rising digital adoption) and one external threat (e.g., rising raw material cost or new compliance rules) affecting a business category you follow.',
    terminology: [
      {
        term: 'Internal Environment',
        definition: 'Controllable resources, culture, staff, and processes inside the company.',
      },
      {
        term: 'Micro Environment',
        definition: 'Immediate external stakeholders such as customers, suppliers, and competitors.',
      },
      {
        term: 'PESTLE',
        definition: 'Framework scanning Political, Economic, Social, Technological, Legal, and Environmental macro factors.',
      },
    ],
    takeaways: [
      'Businesses succeed by adapting internal strengths to external realities.',
      'PESTLE prevents founders from being blindsided by policy, tech, or economic shifts.',
      'Macro changes often create the best openings for new startups.',
    ],
    summary: [
      'The business environment combines controllable internal factors and uncontrollable external forces.',
      'Micro factors (customers, suppliers, competitors) shape day-to-day sales and operations.',
      'Macro factors (PESTLE: Political, Economic, Social, Technological, Legal, Environmental) create long-term risks and opportunities.',
      'Alert founders watch external shifts early so they can adapt before competitors do.',
    ],
    quiz: [
      {
        id: 'q-01-03-1',
        question: 'Which factor belongs to a company’s Internal Environment?',
        options: [
          'National inflation rate',
          'Employee skills and internal work processes',
          'New import tariffs',
          'Competitor price cuts',
        ],
        correctIndex: 1,
        explanation:
          'Internal factors like team skills, culture, and internal workflows are directly controlled by the business.',
      },
      {
        id: 'q-01-03-2',
        question: 'What does the "T" in the PESTLE macro-environment framework stand for?',
        options: ['Taxation only', 'Technological', 'Training', 'Teamwork'],
        correctIndex: 1,
        explanation:
          'PESTLE stands for Political, Economic, Social, Technological, Legal, and Environmental factors.',
      },
      {
        id: 'q-01-03-3',
        question: 'Why must founders track external macro trends even when daily sales look steady?',
        options: [
          'Because new technology, laws, or economic shifts can quickly create risks or new openings',
          'Because macro trends never affect small companies',
          'So they can ignore customers',
          'To avoid tracking cash flow',
        ],
        correctIndex: 0,
        explanation:
          'Macro shifts—like mobile internet or regulatory changes—reshape entire industries rapidly.',
      },
    ],
    references: [
      {
        title: 'Corporate Finance Institute — PESTLE Analysis',
        url: 'https://corporatefinanceinstitute.com/resources/management/pestle-analysis/',
        source: 'CFI',
      },
    ],
  }),

  // Lesson 4: Business Value Creation
  createStructuredLesson({
    lessonId: 'les-01-04',
    moduleId: 'mod-01',
    chapterId: 'ch-01-01',
    title: 'Business Value Creation',
    description:
      'Learn how businesses create tangible value for customers, capture fair revenue, and sustain long-term stakeholder trust.',
    readingTime: 6,
    order: 4,
    accessTier: 'free',
    introduction:
      'Customers do not pay simply because you worked hard—they pay because your product makes their life faster, easier, safer, more profitable, or more enjoyable.',
    objectives: [
      'Understand the Value Equation: Customer Benefit minus Customer Effort and Price.',
      'See the difference between Value Creation (making the pie) and Value Capture (pricing fairly).',
      'Identify common ways businesses add value: speed, convenience, quality, trust, and lower cost.',
    ],
    mainConcept:
      '**Value creation** happens when a business turns inputs into an outcome worth **significantly more to the customer** than the money, time, and effort required to buy it.',
    detailedExplanation: [
      'Consider a simple example: raw cotton, thread, and dye cost relatively little individually. Turning them into a well-fitted, durable shirt delivered neatly to a buyer creates far higher usefulness—that difference is **value added**.',
      'Value does not come only from physical transformation. Businesses also create huge value by **saving time** (instant grocery delivery), **reducing risk** (verified product warranties), **simplifying complexity** (easy tax filing software), or **improving outcomes** (structured career training).',
      'Once you **create value**, you must **capture value** through pricing that leaves both sides happy: the customer feels they got a great deal, and your business earns a healthy margin.',
    ],
    howItWorksTitle: 'Important Points',
    howItWorksSteps: [
      '**Solve a real friction:** Save time, save money, reduce errors, or increase status/peace of mind.',
      '**Measure perceived value:** Customers judge value by outcome achieved, not hours you spent building.',
      '**Price with headroom:** Price must sit above your cost to deliver, yet comfortably below the value the customer receives.',
      '**Value all stakeholders:** Lasting businesses create value for customers, employees, suppliers, and owners together.',
    ],
    example: {
      company: 'Zomato / Food Delivery Platforms',
      title: 'Creating convenience value beyond the meal itself',
      text: 'A restaurant already cooks food. Food delivery platforms create added convenience value by aggregating menus, showing transparent delivery times, handling digital payments, and coordinating couriers—making buyers willing to pay delivery and platform fees for saved travel time.',
      source: 'Public platform disclosures & business model overview',
    },
    practicalApplication:
      'Write a one-line Value Statement for an existing or planned product: "We help [who] achieve [what benefit] without [what pain/hassle]."',
    terminology: [
      {
        term: 'Value Added',
        definition: 'The extra usefulness or worth created when inputs are combined, improved, or delivered conveniently.',
      },
      {
        term: 'Value Proposition',
        definition: 'A clear promise explaining why a customer should choose your offer over alternatives.',
      },
      {
        term: 'Value Capture',
        definition: 'Converting a share of created customer value into sustainable business revenue and profit.',
      },
    ],
    takeaways: [
      'Customers pay for outcomes and solved problems, never for effort alone.',
      'Value can be created via quality, speed, convenience, trust, or cost reduction.',
      'Sustainable businesses leave both the customer and the company better off.',
    ],
    summary: [
      'Value creation means delivering outcomes worth more to customers than the price and effort paid.',
      'Saving time, reducing risk, simplifying tasks, and boosting quality are primary drivers of value.',
      'Value capture ensures your pricing generates healthy margins above delivery costs.',
      'Long-term enterprises create mutual value for customers, workers, suppliers, and owners.',
    ],
    quiz: [
      {
        id: 'q-01-04-1',
        question: 'When does true business value creation occur?',
        options: [
          'Whenever a founder works 16 hours a day regardless of output',
          'When customers receive an outcome worth more to them than the price and effort they spend',
          'Only when a company cuts prices below cost',
          'Only in software companies',
        ],
        correctIndex: 1,
        explanation:
          'Buyers judge value by the usefulness and outcome delivered relative to price and hassle.',
      },
      {
        id: 'q-01-04-2',
        question: 'Which is an example of creating non-physical value for buyers?',
        options: [
          'Making checkout 10x faster and error-free',
          'Adding extra unrequested packaging',
          'Hiding return policies',
          'Delaying customer support',
        ],
        correctIndex: 0,
        explanation:
          'Speed, convenience, and simplicity are major sources of customer value.',
      },
      {
        id: 'q-01-04-3',
        question: 'What is "Value Capture"?',
        options: [
          'Turning a fair share of customer value into sustainable revenue and profit via pricing',
          'Copying a competitor’s logo',
          'Giving away everything free forever',
          'Storing raw inventory',
        ],
        correctIndex: 0,
        explanation:
          'Value capture converts delivered customer benefit into sustainable business margins.',
      },
    ],
    references: [
      {
        title: 'Harvard Business School Online — Creating Value for Customers',
        url: 'https://online.hbs.edu/blog/post/what-is-value-creation',
        source: 'HBS Online',
      },
    ],
  }),

  // Lesson 5: Business Trends
  createStructuredLesson({
    lessonId: 'les-01-05',
    moduleId: 'mod-01',
    chapterId: 'ch-01-01',
    title: 'Business Trends',
    description:
      'Examine major modern business shifts—digital-first commerce, AI & automation, subscriptions, personalization, and sustainability.',
    readingTime: 6,
    order: 5,
    accessTier: 'free',
    introduction:
      'How businesses operate today looks vastly different from twenty years ago. Recognizing durable long-term trends helps you build for where customers are going, not where they used to be.',
    objectives: [
      'Distinguish durable structural trends from short-lived fads.',
      'Understand key modern shifts: digital commerce, AI automation, subscription models, and ESG.',
      'Evaluate which trends genuinely fit your target customer.',
    ],
    mainConcept:
      '**Business trends** are sustained shifts in customer behaviour, technology, and operating models—such as digital-first distribution, AI-assisted workflows, recurring subscriptions, and sustainability.',
    detailedExplanation: [
      '**1. Digital & Mobile-First Discovery:** Even local shops rely on WhatsApp catalogs, Google Maps reviews, and QR payments because buyers research and pay on smartphones first.',
      '**2. Automation & Practical AI:** Small teams now use cloud tools and AI assistants to automate invoicing, draft support replies, and analyze sales data—doing the work that once required larger back-office teams.',
      '**3. Recurring & Access Models:** Many industries shifted from one-time ownership to predictable subscriptions (software, memberships, replenishment boxes) that reward ongoing customer success.',
      '**4. Sustainability & Transparency:** Consumers, enterprise buyers, and regulators increasingly check energy efficiency, ethical sourcing, and transparent data privacy.',
    ],
    howItWorksTitle: 'Important Points',
    howItWorksSteps: [
      '**Separate trend from hype:** A real trend solves an existing human need faster or cheaper (like UPI or cloud accounting).',
      '**Adopt tools pragmatically:** Use automation and AI where they save real hours or cut errors—not just as buzzwords.',
      '**Meet buyers on mobile:** Assume most first-time customers discover and evaluate your brand on a phone screen.',
      '**Build trust transparently:** Clear pricing, privacy, and honest quality win repeat customers.',
    ],
    example: {
      company: 'D2C & WhatsApp Commerce in India',
      title: 'Mobile messaging and digital payments powering small brands',
      text: 'Independent Indian clothing, food, and home brands increasingly launch directly through mobile storefronts, social content, and WhatsApp Business catalogs paired with UPI—allowing small founders to reach nationwide buyers without opening costly physical retail chains first.',
      source: 'Public digital commerce industry reports & Meta/NPCI India SMB studies',
    },
    practicalApplication:
      'Pick one trend (Mobile-first ordering, Subscription pricing, or Workflow Automation) and write down one concrete way it could improve customer convenience or lower costs in your idea.',
    terminology: [
      {
        term: 'Structural Trend',
        definition: 'A lasting shift in technology or buyer habits driven by clear cost or convenience gains.',
      },
      {
        term: 'Fad',
        definition: 'A brief burst of attention or novelty that fades quickly without lasting economic value.',
      },
      {
        term: 'Digital Transformation',
        definition: 'Integrating digital tools across sales, payments, and operations to serve customers faster.',
      },
    ],
    takeaways: [
      'Focus on durable trends driven by lower cost, higher speed, or better convenience.',
      'Mobile discovery, automation/AI, subscriptions, and sustainability define modern business.',
      'Technology is a tool to serve customers better—never a substitute for unit economics.',
    ],
    summary: [
      'Modern businesses operate mobile-first across discovery, communication, and payments.',
      'Automation and AI multiply small-team productivity when applied with human review.',
      'Subscription and recurring models align long-term business revenue with ongoing customer retention.',
      'Distinguish lasting structural trends (real convenience/cost gains) from temporary hype.',
    ],
    quiz: [
      {
        id: 'q-01-05-1',
        question: 'How can you tell a durable Business Trend apart from a short-lived Fad?',
        options: [
          'Trends create lasting convenience, speed, or cost advantages for buyers',
          'Fads always last 30 years',
          'Trends never involve technology',
          'Fads always improve profit margins',
        ],
        correctIndex: 0,
        explanation:
          'Durable trends stick because they measurably improve customer outcomes or business economics.',
      },
      {
        id: 'q-01-05-2',
        question: 'Why are small teams adopting workflow automation and AI tools?',
        options: [
          'To handle repetitive admin, support triage, and reporting with higher speed and lower overhead',
          'To eliminate the need for customers',
          'To stop checking accuracy',
          'To increase manual paperwork',
        ],
        correctIndex: 0,
        explanation:
          'Automation and vetted AI helpers free small teams to focus on product quality and customer relationships.',
      },
      {
        id: 'q-01-05-3',
        question: 'Why do modern startups prioritize mobile-first experiences?',
        options: [
          'Because most buyers discover, compare, and pay from smartphones first',
          'Because desktop computers no longer exist',
          'Because mobile screens cannot display text',
          'Only for gaming companies',
        ],
        correctIndex: 0,
        explanation:
          'Smartphones are the primary gateway for customer discovery and digital payments today.',
      },
    ],
    references: [
      {
        title: 'Harvard Business Review — Technology & Business Strategy',
        url: 'https://hbr.org/topic/subject/technology-and-analytics',
        source: 'HBR',
      },
    ],
  }),

  // Lesson 6: Business Management
  createStructuredLesson({
    lessonId: 'les-01-06',
    moduleId: 'mod-01',
    chapterId: 'ch-01-01',
    title: 'Business Management',
    description:
      'Master the core functions of management—Planning, Organizing, Leading, and Controlling (POLC)—plus key business departments.',
    readingTime: 7,
    order: 6,
    accessTier: 'free',
    introduction:
      'Having a great product idea is only the starting line. Keeping promises consistently as orders and teammates grow requires clear business management.',
    objectives: [
      'Understand the four classic pillars of management: Planning, Organizing, Leading, and Controlling.',
      'Identify the core functional areas of a company (Operations, Finance, Marketing/Sales, HR).',
      'Apply simple weekly management habits as a solo founder or small team.',
    ],
    mainConcept:
      '**Business management** is the process of coordinating people, money, tools, and workflows through **Planning, Organizing, Leading, and Controlling** so goals are achieved reliably.',
    detailedExplanation: [
      'Management can be understood clearly through the **POLC** cycle:',
      '**1. Planning:** Setting clear targets and deciding what actions, budget, and timeline are required to reach them.',
      '**2. Organizing:** Assigning clear roles, tools, and workflows so everyone knows who owns what.',
      '**3. Leading:** Motivating teammates, communicating priorities clearly, and resolving roadblocks.',
      '**4. Controlling:** Measuring actual results (sales, cash, defect rate, customer feedback) against targets and adjusting quickly when numbers drift.',
      'Even in a tiny startup, these functions exist across four pillars: **Product/Operations** (making & delivering), **Marketing & Sales** (finding & closing buyers), **Finance** (tracking cash & margins), and **People/HR** (hiring & supporting teammates).',
    ],
    howItWorksTitle: 'Important Points',
    howItWorksSteps: [
      '**Plan weekly, review weekly:** Simple 3-goal weekly plans beat complex plans nobody reads.',
      '**Single clear owner:** Every critical task or metric should have one accountable person.',
      '**Measure what matters:** Track cash balance, customer deliveries, and customer complaints every week.',
      '**Fix systems, not just symptoms:** When delays repeat, improve the workflow checklist.',
    ],
    example: {
      company: 'Small Bakery Scaling to Three Outlets',
      title: 'Why management systems matter once a business grows beyond one room',
      text: 'When a baker runs one counter solo, they remember every recipe and supplier bill in their head. Opening a second and third outlet breaks memory-based work—requiring written recipes (Organizing), daily cash & waste logs (Controlling), shift schedules (Planning), and trained outlet supervisors (Leading).',
      source: 'Standard small-business operations management principles',
    },
    practicalApplication:
      'Apply POLC to your next 7 days: write down 2 measurable weekly goals (Plan), list tools/help needed (Organize), block focus hours (Lead yourself), and set a Sunday 15-minute review (Control).',
    terminology: [
      {
        term: 'POLC Framework',
        definition: 'The four fundamental management functions: Planning, Organizing, Leading, and Controlling.',
      },
      {
        term: 'KPI (Key Performance Indicator)',
        definition: 'A measurable number showing how effectively a business achieves a key objective.',
      },
      {
        term: 'Accountability',
        definition: 'Clear ownership for delivering a specific outcome or maintaining a standard.',
      },
    ],
    takeaways: [
      'Business management coordinates people, money, and processes toward shared goals.',
      'POLC—Planning, Organizing, Leading, Controlling—applies equally to solo founders and big firms.',
      'Regular measurement and clear ownership prevent small mistakes from becoming crises.',
    ],
    summary: [
      'Business management aligns people, capital, and operations to hit business goals consistently.',
      'The POLC cycle covers Planning (goals), Organizing (roles & workflows), Leading (communication & guidance), and Controlling (tracking results).',
      'Core business functions span Operations, Marketing & Sales, Finance, and Human Resources.',
      'Simple weekly tracking habits keep small businesses disciplined before chaos sets in.',
    ],
    quiz: [
      {
        id: 'q-01-06-1',
        question: 'What does the POLC management framework stand for?',
        options: [
          'Pricing, Ordering, Lending, Coding',
          'Planning, Organizing, Leading, Controlling',
          'Promoting, Operating, Launching, Closing',
          'Profits, Outputs, Logistics, Capital',
        ],
        correctIndex: 1,
        explanation:
          'POLC stands for Planning, Organizing, Leading, and Controlling.',
      },
      {
        id: 'q-01-06-2',
        question: 'Checking weekly sales, delivery times, and cash balance against your target is part of which management function?',
        options: ['Controlling', 'Guessing', 'Logo design', 'Incorporation'],
        correctIndex: 0,
        explanation:
          'Controlling compares actual performance against planned goals and guides corrective action.',
      },
      {
        id: 'q-01-06-3',
        question: 'Why does a growing business need written roles and workflows instead of relying only on founder memory?',
        options: [
          'So multiple people can deliver consistent quality reliably as volume grows',
          'To stop serving customers',
          'To eliminate financial tracking',
          'Because only big factories use workflows',
        ],
        correctIndex: 0,
        explanation:
          'Documented roles and processes keep quality steady when the team expands beyond one person.',
      },
    ],
    references: [
      {
        title: 'OpenStax — Principles of Management (POLC Framework)',
        url: 'https://openstax.org/books/principles-management/pages/1-introduction',
        source: 'OpenStax',
      },
    ],
  }),
];
