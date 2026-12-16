import type { Lesson } from '@/types';

export const MODULE_02_LESSON_01: Partial<Lesson> = {
  title: 'Understanding What a Business Is',
  description:
    'Understand what a business is, its five core functions, B2B/B2C/C2C models, revenue and profit, ownership structures, and stakeholders.',
  readingTime: 12,
  contentBlocks: [
    {
      id: 'm2-l1-obj',
      type: 'objectives',
      items: [
        'Define a business and understand its main purposes.',
        'Identify the five essential functions of a business.',
        'Differentiate between manufacturing, trading, service and digital businesses.',
        'Understand B2B, B2C and C2C business relationships.',
        'Explain revenue, expenses and profit using basic calculations.',
        'Identify common business ownership structures in India.',
        'Understand the roles of different business stakeholders.',
      ],
    },

    // INTRODUCTION
    {
      id: 'm2-l1-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm2-l1-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome back to EPEEX. Before you build a business, you need to understand what a business actually is.",
    },
    {
      id: 'm2-l1-intro-p2',
      type: 'paragraph',
      text: 'You might see a restaurant serving customers, a company developing software, a pharmaceutical manufacturer producing medicines or an online platform connecting buyers and sellers. They operate in different industries, but they share one important thing: they organise people, resources and activities to operate as a business.',
    },
    {
      id: 'm2-l1-intro-p3',
      type: 'paragraph',
      text: "In this lesson, we'll understand how businesses work, how they are organised, how they earn money and what keeps them operating. Let's begin.",
    },

    // 01. Understanding the Meaning of a Business
    {
      id: 'm2-l1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Understanding the Meaning of a Business',
    },
    {
      id: 'm2-l1-s1-p1',
      type: 'paragraph',
      text: 'A **business** is an organised economic activity in which individuals or organisations provide products or services to customers in exchange for payment, with the objective of generating income and operating sustainably. In simple words, a business brings together people, resources, knowledge and processes to serve a market and earn money.',
    },
    {
      id: 'm2-l1-s1-ex',
      type: 'example',
      company: 'Small Pharmacy',
      title: 'How All Elements Work Together',
      text: 'Imagine you open a small pharmacy. To operate it, you need products (medicines and healthcare items), suppliers (pharmaceutical distributors), customers (people purchasing medicines), employees (pharmacists and support staff), resources (shop space, inventory, equipment and technology), and finance (money to buy stock, pay rent and manage expenses). All these elements working together make it a business rather than just an idea.',
    },
    {
      id: 'm2-l1-s1-n1',
      type: 'note',
      label: 'Founder Understanding',
      variant: 'blue',
      text: '**A business is not just a product, shop or service. It is an organised system that brings different activities together.**',
    },

    // 02. Why Do Businesses Exist?
    {
      id: 'm2-l1-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Why Do Businesses Exist?',
    },
    {
      id: 'm2-l1-s2-p1',
      type: 'paragraph',
      text: 'Businesses exist to participate in the economy by serving customers, generating income and supporting economic activity. Some of their main purposes are:',
    },
    {
      id: 'm2-l1-s2-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Meeting Market Needs:** Businesses provide products and services that people and organisations need or want (e.g., a healthcare company supplying medicines to hospitals and pharmacies).',
        '**Generating Income:** Businesses earn revenue by selling products or services (e.g., a software company selling platform subscriptions).',
        '**Creating Employment:** Businesses create opportunities for people to work, develop skills and earn an income.',
        '**Supporting Economic Development:** Businesses contribute to production, trade, investment, innovation and economic activity.',
        '**Building Long-Term Sustainability:** A business must manage its resources, finances and operations to continue functioning over time.',
        '**Creating Social and Environmental Impact:** Some businesses also work towards social development, responsible production and environmental protection.',
      ],
    },
    {
      id: 'm2-l1-s2-p2',
      type: 'paragraph',
      text: 'Not every organisation has profit as its primary objective. For-profit businesses aim to earn profit, while non-profit organisations generally focus on a social or public purpose.',
    },

    // 03. The Five Essential Functions of Every Business
    {
      id: 'm2-l1-s3-h',
      type: 'heading',
      level: 2,
      text: '03. The Five Essential Functions of Every Business',
    },
    {
      id: 'm2-l1-s3-p1',
      type: 'paragraph',
      text: "A business may look simple from the outside, but several activities work together behind the scenes. Josh Kaufman's *The Personal MBA* explains five essential functions that help us understand how a business operates.",
    },
    {
      id: 'm2-l1-s3-cards',
      type: 'cards',
      items: [
        {
          title: '1. Value Creation',
          description:
            'Developing something that customers need or want—for example, software that helps businesses manage their employees.',
        },
        {
          title: '2. Marketing',
          description:
            'Making potential customers aware of the business and its offerings through ads, social media and demonstrations.',
        },
        {
          title: '3. Sales',
          description:
            'Converting interested potential customers into paying customers—such as demonstrating software and closing a subscription.',
        },
        {
          title: '4. Value Delivery',
          description:
            'Providing the product or service that the customer purchased, including software access, onboarding and technical support.',
        },
        {
          title: '5. Finance',
          description:
            'Managing money coming into and going out of the business: tracking subscription income, salaries, marketing and tech costs.',
        },
      ],
    },
    {
      id: 'm2-l1-s3-flow',
      type: 'flow',
      title: 'How These Functions Work Together',
      steps: [
        { label: 'Value Creation' },
        { label: 'Marketing' },
        { label: 'Sales' },
        { label: 'Value Delivery' },
        { label: 'Finance' },
      ],
    },
    {
      id: 'm2-l1-s3-p2',
      type: 'paragraph',
      text: 'These activities are connected. A business can have a good product but still struggle if customers do not know about it, sales are weak, delivery is poor or finances are mismanaged.',
    },
    {
      id: 'm2-l1-s3-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'blue',
      text: 'You do not need to perform every activity yourself. **However, you must understand how each function contributes to the overall business.**',
    },

    // 04. Different Types of Businesses
    {
      id: 'm2-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Different Types of Businesses',
    },
    {
      id: 'm2-l1-s4-p1',
      type: 'paragraph',
      text: 'Businesses can be classified according to the activities they perform.',
    },
    {
      id: 'm2-l1-s4-a-h',
      type: 'heading',
      level: 3,
      text: 'A. Manufacturing Business',
    },
    {
      id: 'm2-l1-s4-a-p',
      type: 'paragraph',
      text: 'A manufacturing business converts raw materials or components into finished products using labour, machinery and production processes (e.g., Tata Motors, Asian Paints, Amul).',
    },
    {
      id: 'm2-l1-s4-a-flow',
      type: 'flow',
      title: 'Manufacturing Flow',
      steps: [
        { label: 'Raw Materials' },
        { label: 'Production' },
        { label: 'Finished Products' },
        { label: 'Distribution' },
        { label: 'Customers' },
      ],
    },
    {
      id: 'm2-l1-s4-b-h',
      type: 'heading',
      level: 3,
      text: 'B. Trading Business',
    },
    {
      id: 'm2-l1-s4-b-p',
      type: 'paragraph',
      text: 'A trading business purchases finished products from manufacturers or suppliers and resells them to customers (e.g., grocery stores, wholesale distributors, electronics retailers, pharmaceutical stockists). It generally earns through the difference between purchase cost and selling price after other expenses.',
    },
    {
      id: 'm2-l1-s4-b-flow',
      type: 'flow',
      title: 'Trading Flow',
      steps: [
        { label: 'Purchase Products' },
        { label: 'Maintain Inventory' },
        { label: 'Sell Products' },
        { label: 'Earn a Margin' },
      ],
    },
    {
      id: 'm2-l1-s4-c-h',
      type: 'heading',
      level: 3,
      text: 'C. Service Business',
    },
    {
      id: 'm2-l1-s4-c-p',
      type: 'paragraph',
      text: 'A service business provides professional expertise, skills or activities to customers rather than primarily selling physical products—such as hospitals (healthcare), Bain & Company (management consulting), banks (financial services), and educational institutions (learning services).',
    },
    {
      id: 'm2-l1-s4-d-h',
      type: 'heading',
      level: 3,
      text: 'D. Digital or Platform Business',
    },
    {
      id: 'm2-l1-s4-d-p',
      type: 'paragraph',
      text: 'A digital business uses technology to provide products or services, or to connect different groups of users—such as Zomato, Uber, Darwinbox, and Amazon.',
    },
    {
      id: 'm2-l1-s4-n1',
      type: 'note',
      label: 'Important Distinction',
      variant: 'amber',
      text: 'These categories describe what a business does. A single company may operate in more than one category—for example, a manufacturer may also sell directly through its own online store.',
    },

    // 05. Understanding Business Relationships: B2B, B2C and C2C
    {
      id: 'm2-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Understanding Business Relationships: B2B, B2C and C2C',
    },
    {
      id: 'm2-l1-s5-p1',
      type: 'paragraph',
      text: 'Another way to understand businesses is by identifying who sells to whom:',
    },
    {
      id: 'm2-l1-s5-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**B2C – Business to Consumer:** A business sells products or services directly to individual customers (e.g., purchasing a smartphone from Samsung: Business → Individual Customer).',
        '**B2B – Business to Business:** A business sells products or services to another business or organisation (e.g., Darwinbox providing HR software to companies: Business → Business Customer).',
        '**C2C – Consumer to Consumer:** One individual sells to another individual, often through an intermediary platform (e.g., selling a second-hand laptop on OLX: Individual → Individual).',
      ],
    },
    {
      id: 'm2-l1-s5-tbl',
      type: 'table',
      headers: ['Model', 'Seller', 'Buyer', 'Example'],
      rows: [
        ['B2C', 'Business', 'Individual', 'Samsung'],
        ['B2B', 'Business', 'Business', 'Darwinbox'],
        ['C2C', 'Individual', 'Individual', 'OLX'],
      ],
    },
    {
      id: 'm2-l1-s5-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'blue',
      text: 'Understanding your customer type is important because selling to an individual consumer can require a different sales process from selling to a large organisation.',
    },

    // 06. How Does a Business Earn Money?
    {
      id: 'm2-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. How Does a Business Earn Money?',
    },
    {
      id: 'm2-l1-s6-p1',
      type: 'paragraph',
      text: 'Every Founder needs to understand three fundamental financial terms: Revenue, Costs and Profit.',
    },
    {
      id: 'm2-l1-s6-1-h',
      type: 'heading',
      level: 3,
      text: '1. Revenue',
    },
    {
      id: 'm2-l1-s6-1-p',
      type: 'paragraph',
      text: 'Revenue is the income a business earns from its normal business activities, such as selling products or providing services, before deducting expenses. For example, selling 100 units at ₹200 each gives ₹20,000 in revenue.',
    },
    {
      id: 'm2-l1-s6-formula',
      type: 'formula',
      label: 'Core Financial Formulas',
      lines: [
        { label: 'Revenue', expression: 'Selling Price × Quantity Sold', tone: 'blue' },
        { label: 'Profit', expression: 'Revenue − Total Expenses', tone: 'green' },
      ],
    },
    {
      id: 'm2-l1-s6-2-h',
      type: 'heading',
      level: 3,
      text: '2. Costs and Expenses',
    },
    {
      id: 'm2-l1-s6-2-p',
      type: 'paragraph',
      text: 'Costs are the resources and money a business uses to operate—such as employee salaries, rent, electricity, internet, raw materials, inventory, marketing, delivery, and technology. They fall into two basic categories:',
    },
    {
      id: 'm2-l1-s6-cmp',
      type: 'compare',
      leftTitle: 'Fixed Costs',
      leftTone: 'blue',
      leftItems: [
        'Generally remain the same within a relevant operating range, regardless of short-term sales volume.',
        'Examples: Monthly office rent and fixed salaries.',
      ],
      rightTitle: 'Variable Costs',
      rightTone: 'green',
      rightItems: [
        'Change with the quantity of products or services sold or produced.',
        'Examples: Packaging materials, production materials and per-unit delivery charges.',
      ],
    },
    {
      id: 'm2-l1-s6-3-h',
      type: 'heading',
      level: 3,
      text: '3. Profit',
    },
    {
      id: 'm2-l1-s6-3-p',
      type: 'paragraph',
      text: 'Profit is the amount remaining after relevant business expenses are deducted from revenue. If total expenses are greater than revenue, the business experiences a loss.',
    },
    {
      id: 'm2-l1-s6-tbl',
      type: 'table',
      headers: ['Particulars', 'Amount'],
      rows: [
        ['Total Revenue', '₹20,000'],
        ['Product Purchase Cost', '₹10,000'],
        ['Rent and Electricity', '₹2,000'],
        ['Marketing', '₹1,000'],
        ['Other Expenses', '₹1,000'],
        ['**Total Expenses**', '**₹14,000**'],
        ['**Profit**', '**₹6,000**'],
      ],
    },
    {
      id: 'm2-l1-s6-types-h',
      type: 'heading',
      level: 3,
      text: 'Understanding Different Types of Profit',
    },
    {
      id: 'm2-l1-s6-types-l',
      type: 'list',
      style: 'bullet',
      items: [
        '**Gross Profit:** Revenue minus the direct cost of goods sold or services provided.',
        '**Operating Profit:** Profit remaining after operating expenses are deducted from gross profit.',
        '**Net Profit:** The final profit after applicable expenses, interest and taxes are accounted for.',
      ],
    },
    {
      id: 'm2-l1-s6-n1',
      type: 'note',
      label: 'Important Founder Insight',
      variant: 'amber',
      text: '**Revenue is not profit.** A business may generate ₹10 lakh in revenue but still earn very little profit if expenses are too high. Also, **profit and cash are not the same thing**: a business may record a sale but receive payment later, showing profit while facing a cash shortage.',
    },

    // 07. Understanding Business Ownership Structures in India
    {
      id: 'm2-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Understanding Business Ownership Structures in India',
    },
    {
      id: 'm2-l1-s7-p1',
      type: 'paragraph',
      text: 'A business needs an ownership and legal structure, which influences who owns it, who is responsible for its obligations and how it is managed.',
    },
    {
      id: 'm2-l1-s7-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Sole Proprietorship:** Owned and controlled by one individual who receives the profits and generally has unlimited personal liability (e.g., an independently operated grocery shop).',
        '**Partnership Firm:** Operated by two or more people sharing profits and responsibilities via a partnership deed; generally lacks the separate legal identity and liability protection of an LLP or company.',
        '**Limited Liability Partnership (LLP):** Combines partnership flexibility with limited liability and a separate legal identity under the LLP Act, 2008—often suited for professional/service firms.',
        '**One Person Company (OPC):** Allows a single member to establish a company with separate legal identity and limited liability under the Companies Act, 2013 (requires a nominee).',
        '**Private Limited Company:** Owned by shareholders with restricted share transfers, managed by directors, with separate legal identity and limited liability—common for startups seeking external investment.',
        '**Public Limited Company:** Governed by the Companies Act, 2013 with extensive regulatory/disclosure requirements; can offer shares to the public (e.g., Reliance Industries Limited).',
      ],
    },
    {
      id: 'm2-l1-s7-tbl',
      type: 'table',
      headers: ['Structure', 'Ownership', 'Separate Legal Entity'],
      rows: [
        ['Sole Proprietorship', 'One individual', 'No'],
        ['Partnership Firm', 'Two or more partners', 'Generally no'],
        ['LLP', 'Two or more partners', 'Yes'],
        ['OPC', 'One member', 'Yes'],
        ['Private Limited', 'Shareholders', 'Yes'],
        ['Public Limited', 'Shareholders', 'Yes'],
      ],
    },
    {
      id: 'm2-l1-s7-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'blue',
      text: 'There is no single best structure for every business—the right choice depends on ownership, liability, funding requirements, compliance and future plans. *This is a conceptual introduction, not legal or tax advice; verify registration and compliance rules before starting.*',
    },

    // 08. Understanding Business Stakeholders
    {
      id: 'm2-l1-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Understanding Business Stakeholders',
    },
    {
      id: 'm2-l1-s8-p1',
      type: 'paragraph',
      text: 'A **stakeholder** is an individual or group that affects or is affected by a business and its activities. Every business operates within a network of stakeholders:',
    },
    {
      id: 'm2-l1-s8-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Owners:** Establish or own the business and guide its direction.',
        '**Customers:** Purchase and use the products or services.',
        '**Employees:** Contribute their time, knowledge and skills to operations.',
        '**Suppliers:** Provide raw materials, products or services to the business.',
        '**Investors:** Provide capital for ownership interest or an agreed financial return.',
        '**Government and Regulators:** Establish laws, regulations, taxation and compliance.',
        '**Community:** People and communities affected by employment, environmental and economic activities.',
      ],
    },
    {
      id: 'm2-l1-s8-cmp',
      type: 'compare',
      leftTitle: 'Shareholder',
      leftTone: 'blue',
      leftItems: ['A person or organisation that owns shares in a company.'],
      rightTitle: 'Stakeholder',
      rightTone: 'green',
      rightItems: [
        'A broader term covering shareholders and everyone affected by the business (e.g., an employee is a stakeholder without necessarily owning shares).',
      ],
    },

    // 09. Understanding How a Real Business Operates
    {
      id: 'm2-l1-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Understanding How a Real Business Operates',
    },
    {
      id: 'm2-l1-s9-p1',
      type: 'paragraph',
      text: "Let's connect these concepts through three real-world examples:",
    },
    {
      id: 'm2-l1-s9-ex1',
      type: 'example',
      company: 'Amul · Dairy & Food Processing',
      title: 'Case Study 01 – Manufacturing & Distribution Scale',
      text: 'Amul operates through a large dairy ecosystem—procuring milk from producers, manufacturing dairy products, managing packaging and quality, distributing across retail networks, and managing sales and finances. **Lesson:** A manufacturing business requires tight coordination across production, suppliers, distribution and customers.',
    },
    {
      id: 'm2-l1-s9-ex2',
      type: 'example',
      company: 'Zerodha · Financial Services & Tech',
      title: 'Case Study 02 – Digital Service Reliability',
      text: 'Zerodha provides online stockbroking and investment services using digital trading infrastructure, customer onboarding, tech development, customer support, and regulatory operations. **Lesson:** A service-based digital business depends on technology, operational reliability and customer relationships.',
    },
    {
      id: 'm2-l1-s9-ex3',
      type: 'example',
      company: 'Darwinbox · B2B Software / SaaS',
      title: 'Case Study 03 – Enterprise B2B Subscriptions',
      text: 'Darwinbox builds cloud-based HR management software, sells subscriptions to organisations, implements client solutions, and provides ongoing support and platform updates. **Lesson:** A B2B technology business sells solutions to organisations and builds long-term client relationships.',
    },

    // 10. Business vs Startup
    {
      id: 'm2-l1-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Business vs Startup',
    },
    {
      id: 'm2-l1-s10-p1',
      type: 'paragraph',
      text: 'You will often hear Business and Startup used together, though they are not identical. A **business** is an organised activity providing products or services to generate income (e.g., a local pharmacy), while a **startup** is a young venture created to develop and test a business model under uncertainty—often aiming for scale.',
    },
    {
      id: 'm2-l1-s10-tbl',
      type: 'table',
      headers: ['Business', 'Startup'],
      rows: [
        ['Can operate using an established model', 'Often tests a new or uncertain model'],
        ['May focus on a local or specific market', 'Often aims for scalable growth'],
        ['Can grow steadily', 'May pursue rapid expansion'],
        ['Does not necessarily require innovation', 'Often involves experimentation and innovation'],
      ],
    },
    {
      id: 'm2-l1-s10-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: '**Every startup is a business venture, but not every business is a startup.** A traditional business can also grow into a large organisation without following the typical startup model.',
    },

    // 11. The Founder's Business Understanding Framework
    {
      id: 'm2-l1-s11-h',
      type: 'heading',
      level: 2,
      text: "11. The Founder's Business Understanding Framework",
    },
    {
      id: 'm2-l1-s11-p1',
      type: 'paragraph',
      text: 'Before starting any business, you should be able to answer six basic questions:',
    },
    {
      id: 'm2-l1-s11-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**What does the business do?** Understand the products or services it provides.',
        '**Who does it serve?** Identify whether its customers are individuals, businesses or both.',
        '**How does it operate?** Understand its people, resources, suppliers and activities.',
        '**How does it earn money?** Identify its sources of revenue.',
        '**What does it cost to operate?** Understand its major expenses and financial requirements.',
        '**Who is involved?** Identify the owners, employees, customers, suppliers and other stakeholders.',
      ],
    },
    {
      id: 'm2-l1-s11-p2',
      type: 'paragraph',
      text: 'If you can answer these six questions, you have a solid foundational understanding of how that business works.',
    },

    // KEY TAKEAWAYS
    {
      id: 'm2-l1-takeaway',
      type: 'takeaway',
      title: 'Key Takeaways',
      points: [
        'A business is an organised economic activity that provides products or services to customers.',
        'Businesses operate through five connected functions: Value Creation, Marketing, Sales, Value Delivery and Finance.',
        'Manufacturing, trading, service and digital businesses represent different types of business activities.',
        'B2B, B2C and C2C explain who sells to whom.',
        'Revenue, costs and profit are fundamental concepts for understanding business performance.',
        'Business ownership structures determine how an organisation is legally established and owned.',
        'Stakeholders influence or are affected by business activities.',
        'A startup is different from a traditional business, although both operate as business ventures.',
      ],
    },

    // FOUNDER'S FINAL THOUGHT
    {
      id: 'm2-l1-final-h',
      type: 'heading',
      level: 2,
      text: "Founder's Final Thought",
    },
    {
      id: 'm2-l1-final-p1',
      type: 'paragraph',
      text: 'A business is much more than an idea, a product or a shop. It is a system of people, activities, resources and financial decisions working together towards a common purpose.',
    },
    {
      id: 'm2-l1-final-p2',
      type: 'paragraph',
      text: 'As a Founder, you should not only understand what your business sells—you should understand how the entire organisation operates. Once you understand the fundamentals, you can begin learning how to build a business that creates meaningful value.',
    },
    {
      id: 'm2-l1-final-n1',
      type: 'note',
      label: 'Next Up',
      variant: 'blue',
      text: "**In Lesson 02, we'll explore Business Value Creation — how businesses create value, solve customer problems and make their offerings meaningful to the market.** See you in the next lesson, Founder!",
    },
  ],
};

export const MODULE_02_LESSON_02: Partial<Lesson> = {
  title: 'Business Value Creation',
  description:
    'Understand how businesses identify customer needs, design strong value propositions, differentiate, and validate real customer demand.',
  readingTime: 12,
  contentBlocks: [
    {
      id: 'm2-l2-obj',
      type: 'objectives',
      items: [
        'Understand the meaning and importance of business value creation.',
        'Explain how businesses identify and solve customer problems.',
        'Identify the key elements of a strong customer value proposition.',
        'Understand how businesses deliver value through products and services.',
        'Explain the relationship between customer value, business costs and profitability.',
      ],
    },

    // INTRODUCTION
    {
      id: 'm2-l2-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm2-l2-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome back to EPEEX. In our previous lesson, we understood what a business is and how it operates.",
    },
    {
      id: 'm2-l2-intro-p2',
      type: 'paragraph',
      text: 'Now, let’s explore one of the most important questions every Founder must answer: **Why should a customer choose your product or service?**',
    },
    {
      id: 'm2-l2-intro-p3',
      type: 'paragraph',
      text: "Imagine two companies selling the same type of product. Both have similar prices, but customers consistently prefer one company over the other. Why? Perhaps one saves customers time, another offers better convenience, or one understands customer needs more effectively. This is where **Business Value Creation** becomes important. In this lesson, we'll understand how businesses identify customer needs, solve meaningful problems and create offerings that customers genuinely appreciate.",
    },

    // 01. What Is Business Value Creation?
    {
      id: 'm2-l2-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is Business Value Creation?',
    },
    {
      id: 'm2-l2-s1-p1',
      type: 'paragraph',
      text: '**Business Value Creation** is the process of developing products, services or experiences that provide meaningful benefits to customers by addressing their needs, solving their problems or improving their situation. In simple words, value creation means making something genuinely useful or beneficial for someone.',
    },
    {
      id: 'm2-l2-s1-ex',
      type: 'example',
      company: 'Learning Platform',
      title: 'Turning Scattered Resources into Value',
      text: 'Imagine a student spends several hours searching for reliable study materials across different websites. An educational platform brings organised learning resources, structured lessons and progress tracking into one place. The platform creates value by making learning more organised, accessible and convenient—giving the student a clear benefit.',
    },
    {
      id: 'm2-l2-s1-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: '**A product is what a business offers. Value is the benefit a customer receives from using it.** A product can have many features, but if those features do not matter to customers, they may not create meaningful value.',
    },

    // 02. Understanding What Customers Actually Need
    {
      id: 'm2-l2-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Understanding What Customers Actually Need',
    },
    {
      id: 'm2-l2-s2-p1',
      type: 'paragraph',
      text: "One of the biggest mistakes Founders make is assuming they already know what customers want—developing an idea and adding features without understanding the customer's actual situation. Successful value creation starts by looking at three dimensions of customer needs:",
    },
    {
      id: 'm2-l2-s2-cards',
      type: 'cards',
      items: [
        {
          title: '1. Functional Needs',
          description:
            'Practical requirements related to completing a task or solving a problem—e.g., organised study materials, employee record software, healthcare access, or reliable payment systems.',
        },
        {
          title: '2. Emotional Needs',
          description:
            'How customers want to feel when using a product—e.g., feeling confident with finances, secure during online payments, relaxed using a simple app, or satisfied completing a course.',
        },
        {
          title: '3. Social Needs',
          description:
            'How customers want to be perceived by others—e.g., appearing knowledgeable, using a respected brand, building entrepreneurial credibility, or demonstrating professional skills.',
        },
      ],
    },
    {
      id: 'm2-l2-s2-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'blue',
      text: 'Customers do not always purchase something only for its practical function. **Their emotional and social expectations can also influence purchasing decisions.**',
    },

    // 03. The Jobs to Be Done Framework
    {
      id: 'm2-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. The Jobs to Be Done Framework',
    },
    {
      id: 'm2-l2-s3-p1',
      type: 'paragraph',
      text: 'One powerful concept in business innovation is **Jobs to Be Done (JTBD)**, associated with Clayton Christensen (*Competing Against Luck*). Customers choose products and services because they want to accomplish a particular job or make progress in a situation. Instead of asking *"What product should we develop?"*, ask: **"What is the customer trying to accomplish?"**',
    },
    {
      id: 'm2-l2-s3-ex',
      type: 'example',
      company: 'Smartphone Buyer',
      title: 'Buying Progress, Not Just Specs',
      text: 'A customer does not necessarily buy a smartphone just for its processor or camera. They want to communicate with family and friends, capture important moments, manage professional activities, access information quickly, and stay connected while travelling. The smartphone becomes a tool to accomplish those jobs.',
    },
    {
      id: 'm2-l2-s3-tbl',
      type: 'table',
      headers: ['Type', 'Meaning', 'Example'],
      rows: [
        ['Functional', 'A practical task', 'Managing business expenses'],
        ['Emotional', 'How someone wants to feel', 'Feeling financially confident'],
        ['Social', 'How someone wants to be perceived', 'Appearing professional'],
      ],
    },
    {
      id: 'm2-l2-s3-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: "**Understand the customer's desired progress before deciding what product or service to build.**",
    },

    // 04. Understanding Customer Pains and Gains
    {
      id: 'm2-l2-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Understanding Customer Pains and Gains',
    },
    {
      id: 'm2-l2-s4-p1',
      type: 'paragraph',
      text: 'To create meaningful value, a Founder must understand what customers struggle with and what they want to achieve. The Value Proposition Design framework (Alexander Osterwalder and collaborators) introduces three core elements:',
    },
    {
      id: 'm2-l2-s4-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Customer Jobs:** What the customer is trying to accomplish (e.g., a small business owner managing employee attendance).',
        '**Customer Pains:** Problems, frustrations, risks or difficulties experienced while completing a task (manual recording, disorganised records, salary errors, wasted manager time).',
        '**Customer Gains:** Benefits, improvements or positive outcomes customers expect or desire (faster tracking, accurate records, less admin work).',
      ],
    },
    {
      id: 'm2-l2-s4-tbl',
      type: 'table',
      headers: ['Customer Element', 'Situation (50-Employee Company)'],
      rows: [
        ['Job', 'Track employee attendance'],
        ['Pain', 'Manual records take too much time'],
        ['Pain', 'Attendance errors create confusion'],
        ['Gain', 'Faster attendance management'],
        ['Gain', 'More accurate records'],
      ],
    },
    {
      id: 'm2-l2-s4-n1',
      type: 'note',
      label: 'Important',
      variant: 'amber',
      text: 'Not every customer pain or desired gain has equal importance. **Focus on the problems that matter most to your target customers.**',
    },

    // 05. How Products and Services Create Value
    {
      id: 'm2-l2-s5-h',
      type: 'heading',
      level: 2,
      text: '05. How Products and Services Create Value',
    },
    {
      id: 'm2-l2-s5-p1',
      type: 'paragraph',
      text: 'After understanding customers, a business must design an offering that addresses their important needs through three connected elements:',
    },
    {
      id: 'm2-l2-s5-cards',
      type: 'cards',
      items: [
        {
          title: '1. Products and Services',
          description:
            'The actual offerings a business provides—such as a mobile app, healthcare consultation, online learning platform, management software, or financial service.',
        },
        {
          title: '2. Pain Relievers',
          description:
            'How the offering reduces customer problems—e.g., replacing manual attendance registers with digital tracking to cut paperwork and effort.',
        },
        {
          title: '3. Gain Creators',
          description:
            'How the offering produces desired benefits—e.g., generating attendance reports and organised records so managers decide faster.',
        },
      ],
    },
    {
      id: 'm2-l2-s5-flow',
      type: 'flow',
      title: 'Understanding the Connection',
      steps: [
        { label: 'Customer Problem' },
        { label: 'Product or Service' },
        { label: 'Pain Relief' },
        { label: 'Customer Benefit' },
      ],
    },
    {
      id: 'm2-l2-s5-p2',
      type: 'paragraph',
      text: 'The goal is not to add as many features as possible. The goal is to provide the features and services that solve meaningful customer problems.',
    },

    // 06. What Is a Value Proposition?
    {
      id: 'm2-l2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. What Is a Value Proposition?',
    },
    {
      id: 'm2-l2-s6-p1',
      type: 'paragraph',
      text: 'A **Value Proposition** is a clear statement explaining what value a business offers, which customers it serves and why customers should choose its offering. It answers one central question: **Why should a customer choose your product or service?**',
    },
    {
      id: 'm2-l2-s6-ex1',
      type: 'example',
      company: 'Netflix',
      title: 'On-Demand Digital Entertainment',
      text: 'Netflix offers on-demand entertainment through a digital subscription platform—delivering convenient access, personalised recommendations, cross-device availability, and the flexibility to watch anytime.',
    },
    {
      id: 'm2-l2-s6-ex2',
      type: 'example',
      company: 'Zerodha',
      title: 'Technology-Driven Stockbroking',
      text: 'Zerodha provides technology-based stockbroking services associated with technology-driven trading, transparent pricing, digital access to investments, and tools built for investors and traders.',
    },
    {
      id: 'm2-l2-s6-ex3',
      type: 'example',
      company: 'Darwinbox',
      title: 'Cloud HR Technology for Organisations',
      text: 'Darwinbox delivers cloud-based HR technology with centralised employee information, digital HR processes, employee management tools, and reduced dependence on disconnected manual workflows.',
    },
    {
      id: 'm2-l2-s6-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'blue',
      text: 'A strong value proposition is not simply a list of features. **It explains the meaningful difference those features make to customers.**',
    },

    // 07. The Value Proposition Canvas
    {
      id: 'm2-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. The Value Proposition Canvas',
    },
    {
      id: 'm2-l2-s7-p1',
      type: 'paragraph',
      text: 'The **Value Proposition Canvas** (developed by Alexander Osterwalder and his team) helps businesses connect customer needs with the products and services they provide across two main parts:',
    },
    {
      id: 'm2-l2-s7-cmp',
      type: 'compare',
      leftTitle: 'Part A: Customer Profile',
      leftTone: 'blue',
      leftItems: [
        '1. Customer Jobs – What customers want to accomplish.',
        '2. Customer Pains – Problems and difficulties they experience.',
        '3. Customer Gains – Benefits and outcomes they desire.',
      ],
      rightTitle: 'Part B: Value Map',
      rightTone: 'green',
      rightItems: [
        '1. Products and Services – What the business provides.',
        '2. Pain Relievers – How the offering reduces customer problems.',
        '3. Gain Creators – How the offering produces customer benefits.',
      ],
    },
    {
      id: 'm2-l2-s7-ex',
      type: 'example',
      company: 'Accounting Software Fit',
      title: 'Connecting Customer Profile & Value Map',
      text: 'Job: Track income and expenses · Pain: Manual accounting takes too much time · Gain: Accurate, organised financial records → Product: Accounting software · Pain Reliever: Automated transaction recording · Gain Creator: Clear financial reports.',
    },
    {
      id: 'm2-l2-s7-n1',
      type: 'note',
      label: 'Remember',
      variant: 'amber',
      text: 'A Value Proposition Canvas is a tool for developing and testing assumptions. **Completing the canvas does not automatically prove that customers want your offering.**',
    },

    // 08. Value Creation Through Differentiation
    {
      id: 'm2-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Value Creation Through Differentiation',
    },
    {
      id: 'm2-l2-s8-p1',
      type: 'paragraph',
      text: 'Creating value does not always mean inventing something completely new. Businesses often create value by improving an existing experience through better quality, greater convenience, faster service, improved accessibility, better support, simpler processes, reliability, or personalisation.',
    },
    {
      id: 'm2-l2-s8-p2',
      type: 'paragraph',
      text: 'In *Blue Ocean Strategy*, W. Chan Kim and Renée Mauborgne introduce **Value Innovation**—creating greater buyer value while considering cost structure using the **Four Actions Framework**:',
    },
    {
      id: 'm2-l2-s8-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Eliminate:** Remove factors that customers do not meaningfully value.',
        '**Reduce:** Reduce features, services or activities that provide limited customer benefit.',
        '**Raise:** Improve factors that customers value significantly.',
        '**Create:** Introduce new elements that offer customers additional benefits.',
      ],
    },
    {
      id: 'm2-l2-s8-tbl',
      type: 'table',
      headers: ['Action', 'Possible Decision (Online Learning Platform)'],
      rows: [
        ['Eliminate', 'Unnecessary complicated navigation'],
        ['Reduce', 'Excessive promotional interruptions'],
        ['Raise', 'Content quality and practical relevance'],
        ['Create', 'Personal learning progress tracking'],
      ],
    },
    {
      id: 'm2-l2-s8-n1',
      type: 'note',
      label: 'Key Learning',
      variant: 'blue',
      text: 'Differentiation is valuable when customers can recognise and appreciate the difference.',
    },

    // 09. How to Validate Whether You Are Creating Real Value
    {
      id: 'm2-l2-s9-h',
      type: 'heading',
      level: 2,
      text: '09. How to Validate Whether You Are Creating Real Value',
    },
    {
      id: 'm2-l2-s9-p1',
      type: 'paragraph',
      text: 'A Founder may believe a product is useful, but the market must demonstrate whether customers actually find it valuable. *The Mom Test* by Rob Fitzpatrick explains how to run honest customer conversations and avoid misleading feedback:',
    },
    {
      id: 'm2-l2-s9-flow',
      type: 'flow',
      title: '5-Step Value Validation Process',
      steps: [
        {
          label: 'Step 1: Understand Real Experiences',
          detail: 'Ask "How do you currently solve this problem?" instead of "Do you like my idea?"',
        },
        {
          label: 'Step 2: Look for Evidence',
          detail: 'Check past experiences, current workarounds, time/money spent, and frequency.',
        },
        {
          label: 'Step 3: Test Your Solution',
          detail: 'Show a simple version, demo or prototype and observe real usage.',
        },
        {
          label: 'Step 4: Evaluate Commitment',
          detail: 'Look for trials, repeat usage, purchases, pilots, or referrals.',
        },
        {
          label: 'Step 5: Improve Based on Feedback',
          detail: 'Refine what works and fix what does not in a continuous learning loop.',
        },
      ],
    },
    {
      id: 'm2-l2-s9-n1',
      type: 'note',
      label: 'Founder Insight',
      variant: 'blue',
      text: '**Customer compliments are not the same as customer demand.** Real behaviour provides stronger evidence than opinions alone.',
    },

    // 10. Three Levels of Fit
    {
      id: 'm2-l2-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Three Levels of Fit',
    },
    {
      id: 'm2-l2-s10-p1',
      type: 'paragraph',
      text: 'A business idea needs more than an attractive value proposition—it must solve a real problem and work sustainably as a business:',
    },
    {
      id: 'm2-l2-s10-cards',
      type: 'cards',
      items: [
        {
          title: '1. Problem-Solution Fit',
          description:
            'Does your proposed solution address a genuine customer problem? Example: an app that reduces manual employee attendance work.',
        },
        {
          title: '2. Product-Market Fit',
          description:
            'Do customers genuinely want the product, use it and continue receiving value? Example: companies actively adopting and retaining the attendance app.',
        },
        {
          title: '3. Business Model Fit',
          description:
            'Can the business deliver the offering profitably and sustainably? Example: subscription revenue covering product, support and operating costs.',
        },
      ],
    },
    {
      id: 'm2-l2-s10-p2',
      type: 'paragraph',
      text: 'These stages are related but different. A solution may address a real problem without customers paying for it, or customers may like a product that cannot operate sustainably.',
    },

    // 11. Practical Application: Create a Value Proposition
    {
      id: 'm2-l2-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Practical Application: Create a Value Proposition',
    },
    {
      id: 'm2-l2-s11-p1',
      type: 'paragraph',
      text: "Let's apply what you learned to build a digital platform for small business owners struggling with daily operations:",
    },
    {
      id: 'm2-l2-s11-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Step 1 – Identify the Customer:** Small business owners managing employees and daily activities.',
        '**Step 2 – Identify Customer Jobs:** Organise daily operations, manage employee information, and track activities.',
        '**Step 3 – Identify Customer Pains:** Manual paperwork, scattered information, and difficulty tracking operations.',
        '**Step 4 – Identify Customer Gains:** Organised information, less admin effort, and easier access to records.',
        '**Step 5 – Design Your Offering:** A simple business management platform with employee records, attendance tracking, and operational reports.',
        '**Step 6 – Write the Value Proposition:** *"We help small business owners organise their daily operations through a simple digital platform that reduces manual work and improves access to important business information."*',
      ],
    },
    {
      id: 'm2-l2-s11-p2',
      type: 'paragraph',
      text: 'This is an initial value proposition, not proof of market demand. You still need to speak with business owners, test the solution and evaluate whether they find it valuable enough to use or purchase.',
    },

    // KEY TAKEAWAYS
    {
      id: 'm2-l2-takeaway',
      type: 'takeaway',
      title: 'Key Takeaways',
      points: [
        'Business value creation means providing meaningful benefits to customers.',
        'Customer needs can be functional, emotional and social.',
        'Jobs to Be Done helps identify what customers are trying to accomplish.',
        'Customer pains reveal problems, frustrations and obstacles.',
        'Customer gains explain the benefits customers desire.',
        'A value proposition communicates why customers should choose an offering.',
        'The Value Proposition Canvas connects customer needs with products and services.',
        'Value Innovation encourages businesses to improve customer value while reconsidering costs.',
        'Customer validation helps distinguish genuine demand from assumptions.',
        'Problem-Solution Fit, Product-Market Fit and Business Model Fit represent different stages of business development.',
      ],
    },

    // FOUNDER'S FINAL THOUGHT
    {
      id: 'm2-l2-final-h',
      type: 'heading',
      level: 2,
      text: "Founder's Final Thought",
    },
    {
      id: 'm2-l2-final-p1',
      type: 'paragraph',
      text: 'A Founder may have a great idea, an attractive product and advanced technology. But none of these guarantees that customers will find the offering valuable. Real business success begins when you understand what people genuinely need and build something that makes their lives or work better.',
    },
    {
      id: 'm2-l2-final-p2',
      type: 'paragraph',
      text: 'Never start by asking only what you want to sell. Start by understanding what customers want to achieve. **Create value that customers recognise, experience and are willing to choose.**',
    },
    {
      id: 'm2-l2-final-n1',
      type: 'note',
      label: 'Module 02 Complete',
      variant: 'blue',
      text: "Congratulations, Founder! You have completed **Module 02 – Business Fundamentals**. Your next step is **Module 03 – Opportunity Discovery**, where we'll learn how to identify real-world problems and recognise potential business opportunities.",
    },
  ],
};

export const MODULE_02_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision – Business Fundamentals',
  description:
    'Revise all key concepts from Module 02: business functions, types, finance, ownership, value creation, and validation.',
  readingTime: 6,
  contentBlocks: [
    // 01. Understanding a Business
    {
      id: 'm2-sr-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Understanding a Business',
    },
    {
      id: 'm2-sr-s1-p1',
      type: 'paragraph',
      text: 'A business is an organised economic activity that provides products or services to customers in exchange for payment. It brings together people, resources, knowledge and processes to operate and generate income.',
    },
    {
      id: 'm2-sr-s1-p2',
      type: 'paragraph',
      text: '**Remember the five essential business functions:**',
    },
    {
      id: 'm2-sr-s1-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Value Creation** – Developing useful products or services.',
        '**Marketing** – Making customers aware of the offering.',
        '**Sales** – Converting potential customers into buyers.',
        '**Value Delivery** – Providing the promised product or service.',
        '**Finance** – Managing business money and expenses.',
      ],
    },

    // 02. Understanding Business Types
    {
      id: 'm2-sr-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Understanding Business Types',
    },
    {
      id: 'm2-sr-s2-p1',
      type: 'paragraph',
      text: 'Businesses operate in different ways:',
    },
    {
      id: 'm2-sr-s2-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Manufacturing:** Produces finished products.',
        '**Trading:** Purchases and resells products.',
        '**Service:** Provides professional skills or services.',
        '**Digital / Platform:** Uses technology to provide services or connect users.',
      ],
    },
    {
      id: 'm2-sr-s2-p2',
      type: 'paragraph',
      text: '**Customer Relationship Models:**',
    },
    {
      id: 'm2-sr-s2-l2',
      type: 'list',
      style: 'bullet',
      items: [
        '**B2B:** Business sells to another business.',
        '**B2C:** Business sells to individual customers.',
        '**C2C:** Individual sells to another individual.',
      ],
    },

    // 03. Understanding Business Finance
    {
      id: 'm2-sr-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Understanding Business Finance',
    },
    {
      id: 'm2-sr-s3-p1',
      type: 'paragraph',
      text: 'Three important financial concepts:',
    },
    {
      id: 'm2-sr-s3-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Revenue:** Money earned through business activities.',
        '**Expenses:** Money spent to operate the business.',
        '**Profit:** Amount remaining after deducting expenses.',
      ],
    },
    {
      id: 'm2-sr-s3-formula',
      type: 'formula',
      label: 'Formula',
      lines: [
        { label: 'Profit', expression: 'Revenue − Total Expenses', tone: 'green' },
      ],
    },
    {
      id: 'm2-sr-s3-n1',
      type: 'note',
      label: 'Remember',
      variant: 'amber',
      text: '**Revenue is not profit, and profit is not always the same as available cash.**',
    },

    // 04. Business Ownership and Stakeholders
    {
      id: 'm2-sr-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Business Ownership and Stakeholders',
    },
    {
      id: 'm2-sr-s4-p1',
      type: 'paragraph',
      text: 'Common Indian business structures include:',
    },
    {
      id: 'm2-sr-s4-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Sole Proprietorship',
        'Partnership Firm',
        'Limited Liability Partnership (LLP)',
        'One Person Company (OPC)',
        'Private Limited Company',
        'Public Limited Company',
      ],
    },
    {
      id: 'm2-sr-s4-p2',
      type: 'paragraph',
      text: 'Important stakeholders include owners, customers, employees, suppliers, investors, government and the community. A **shareholder** owns shares in a company, while a **stakeholder** is anyone who affects or is affected by the business.',
    },

    // 05. Understanding Business Value Creation
    {
      id: 'm2-sr-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Understanding Business Value Creation',
    },
    {
      id: 'm2-sr-s5-p1',
      type: 'paragraph',
      text: 'Business Value Creation means providing meaningful benefits to customers by solving problems or improving their situation. Customers may have three types of needs:',
    },
    {
      id: 'm2-sr-s5-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Functional:** What they need to accomplish.',
        '**Emotional:** How they want to feel.',
        '**Social:** How they want to be perceived.',
      ],
    },
    {
      id: 'm2-sr-s5-p2',
      type: 'paragraph',
      text: 'A business must understand these needs before designing its offering.',
    },

    // 06. Understanding Customer Needs
    {
      id: 'm2-sr-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Understanding Customer Needs',
    },
    {
      id: 'm2-sr-s6-p1',
      type: 'paragraph',
      text: 'The Jobs to Be Done framework focuses on what customers are trying to accomplish. Three important elements:',
    },
    {
      id: 'm2-sr-s6-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Customer Jobs:** What customers want to do.',
        '**Customer Pains:** Problems and difficulties they experience.',
        '**Customer Gains:** Benefits and improvements they desire.',
      ],
    },
    {
      id: 'm2-sr-s6-p2',
      type: 'paragraph',
      text: 'A business creates stronger offerings when it understands these three elements.',
    },

    // 07. Connecting Customer Needs with Solutions
    {
      id: 'm2-sr-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Connecting Customer Needs with Solutions',
    },
    {
      id: 'm2-sr-s7-p1',
      type: 'paragraph',
      text: 'The Value Proposition Canvas helps connect customer needs with business offerings:',
    },
    {
      id: 'm2-sr-s7-cmp',
      type: 'compare',
      leftTitle: 'Customer Profile',
      leftTone: 'blue',
      leftItems: ['Jobs', 'Pains', 'Gains'],
      rightTitle: 'Value Map',
      rightTone: 'green',
      rightItems: ['Products and Services', 'Pain Relievers', 'Gain Creators'],
    },
    {
      id: 'm2-sr-s7-p2',
      type: 'paragraph',
      text: 'The objective is to create a strong connection between what customers need and what the business provides.',
    },

    // 08. Building a Strong Value Proposition
    {
      id: 'm2-sr-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Building a Strong Value Proposition',
    },
    {
      id: 'm2-sr-s8-p1',
      type: 'paragraph',
      text: 'A Value Proposition explains:',
    },
    {
      id: 'm2-sr-s8-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Who the business serves.',
        'What problem it addresses.',
        'What benefits it provides.',
        'Why customers should choose its offering.',
      ],
    },
    {
      id: 'm2-sr-s8-p2',
      type: 'paragraph',
      text: 'A strong value proposition focuses on customer benefits rather than simply listing product features.',
    },

    // 09. Creating and Validating Real Value
    {
      id: 'm2-sr-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Creating and Validating Real Value',
    },
    {
      id: 'm2-sr-s9-p1',
      type: 'paragraph',
      text: 'Businesses can differentiate themselves through quality, convenience, reliability, accessibility, better service and innovation. The **Four Actions Framework** from Blue Ocean Strategy:',
    },
    {
      id: 'm2-sr-s9-l1',
      type: 'list',
      style: 'numbered',
      items: ['Eliminate', 'Reduce', 'Raise', 'Create'],
    },
    {
      id: 'm2-sr-s9-p2',
      type: 'paragraph',
      text: 'But an idea is not automatically valuable just because the Founder believes in it. Customer validation helps test whether people genuinely need and want the solution across three important stages:',
    },
    {
      id: 'm2-sr-s9-l2',
      type: 'list',
      style: 'bullet',
      items: [
        '**Problem-Solution Fit:** Does the solution address a real problem?',
        '**Product-Market Fit:** Do customers genuinely want and continue using the product?',
        '**Business Model Fit:** Can the business deliver value sustainably?',
      ],
    },

    // 10. Complete Learning Framework
    {
      id: 'm2-sr-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Complete Learning Framework',
    },
    {
      id: 'm2-sr-s10-flow',
      type: 'flow',
      title: 'Understand → Identify → Design → Deliver → Validate',
      steps: [
        { label: '1. Understand', detail: 'Understand how a business operates.' },
        { label: '2. Identify', detail: 'Identify what customers need.' },
        { label: '3. Design', detail: 'Design an offering that addresses those needs.' },
        { label: '4. Deliver', detail: 'Deliver the promised benefits.' },
        { label: '5. Validate', detail: 'Validate customer demand and improve the offering.' },
      ],
    },

    // FOUNDER'S FINAL REFLECTION
    {
      id: 'm2-sr-final-h',
      type: 'heading',
      level: 2,
      text: "Founder's Final Reflection",
    },
    {
      id: 'm2-sr-final-p1',
      type: 'paragraph',
      text: 'A business does not become successful simply because it has a product, an attractive brand or a good idea. It needs an organised business system, a clear understanding of its customers and an offering that creates meaningful value.',
    },
    {
      id: 'm2-sr-final-n1',
      type: 'note',
      label: 'Two Core Principles',
      variant: 'blue',
      text: '**First:** Understand how your business works. **Second:** Understand why customers should choose it. When these two foundations work together, you have a stronger starting point for building a sustainable business.',
    },
    {
      id: 'm2-sr-final-p2',
      type: 'paragraph',
      text: 'Congratulations, Founder! You have completed Module 02 – Business Fundamentals.',
    },
  ],
};
