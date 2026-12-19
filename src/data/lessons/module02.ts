import type { Lesson } from '@/types';

export const MODULE_02_CONTENT: Partial<Lesson> = {
  title: 'Business Fundamentals',
  description:
    'What a business is, why businesses exist, the five core functions, business types, customer categories, revenue vs. profit, stakeholders, ownership, and the V.A.L.U.E. framework.',
  readingTime: 22,
  contentBlocks: [
    {
      id: 'm2-obj',
      type: 'objectives',
      items: [
        'Define a business and explain why businesses exist beyond making money.',
        'Identify and connect the five core functions of every business: Value Creation, Marketing, Sales, Operations and Finance.',
        'Differentiate between manufacturing, trading, service, digital and platform/marketplace businesses.',
        'Understand customer categories (B2B, B2C, C2C, D2C) and basic revenue, cost, profit and loss calculations.',
        'Identify business stakeholders, common Indian ownership structures and the difference between a business and a startup.',
        'Analyse any real business using the EPEEX V.A.L.U.E. Framework.',
      ],
    },
    // 01. Welcome to the World of Business
    {
      id: 'm2-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Welcome to the World of Business',
    },
    {
      id: 'm2-s1-p1',
      type: 'paragraph',
      text: 'Finally, your learning continues!',
    },
    {
      id: 'm2-s1-p2',
      type: 'paragraph',
      text: "Hello Founder! I'm Satyajit Das, and welcome back to EPEEX.",
    },
    {
      id: 'm2-s1-p3',
      type: 'paragraph',
      text: 'In our previous module, we explored the entrepreneurial mindset. We discussed how entrepreneurs observe problems, think differently, take calculated risks and develop the ability to turn challenges into opportunities. But now, I want to take you one step further. Imagine you have a brilliant idea. You want to build a company, create a product, hire a team and become a successful entrepreneur. Wonderful! But let me ask you something.',
    },
    {
      id: 'm2-s1-q',
      type: 'note',
      variant: 'blue',
      label: 'KEY QUESTION',
      text: '**Do you actually understand how a business works?** Do you know why customers pay a company? How does a business generate revenue? Why can a company sell millions of products and still struggle financially? Why do some small businesses survive for decades while some heavily funded startups disappear?',
    },
    {
      id: 'm2-s1-p10',
      type: 'paragraph',
      text: 'These are the questions we need to answer before thinking about building a company. Many people believe that business simply means buying something at a lower price and selling it at a higher price. That is one form of business, but business is much bigger than that. A business is a system that identifies customer needs, creates something valuable, delivers that value and earns revenue in return. Think about Apple, Amul, Zerodha, Amazon, Odoo and even a small tea shop near your home. They operate in completely different industries, but they all have one thing in common. They create value for someone. And that is where our journey begins.',
    },

    // 02. What Exactly Is a Business?
    {
      id: 'm2-s2-h',
      type: 'heading',
      level: 2,
      text: '02. What Exactly Is a Business?',
    },
    {
      id: 'm2-s2-p1',
      type: 'paragraph',
      text: "Let's understand this with a simple example. Suppose you live in a town where students struggle to find affordable stationery and study materials. There are shops, but most are far from the college. Students waste time travelling, and some products are frequently unavailable. You notice this problem and decide to open a stationery store near the college. You arrange notebooks, pens, practical files, calculators and other essential products. Students visit your store because it saves their time and makes purchasing easier. You purchase products from wholesalers, sell them to customers at a suitable price and earn a margin. Congratulations! You have started a business. But notice something important. You did not create value simply by opening a shop. You created value because you made something easier, more accessible and useful for customers.",
    },
    {
      id: 'm2-s2-def',
      type: 'note',
      variant: 'blue',
      label: 'DEFINITION',
      text: '**A business is an organised activity through which people or organisations create and deliver value to customers in exchange for revenue**, with the aim of operating sustainably.',
    },
    {
      id: 'm2-s2-cards',
      type: 'cards',
      items: [
        {
          title: '1. Organised activity',
          description:
            'A business needs some form of planning and coordination. Even a small business requires decisions about purchasing, pricing, selling, delivery and money.',
        },
        {
          title: '2. Value creation',
          description: 'A business must offer something that customers find useful.',
        },
        {
          title: '3. Value delivery',
          description:
            'Creating a product is not enough. Customers must be able to access and receive it.',
        },
        {
          title: '4. Revenue generation',
          description: 'A business needs a way to earn money from the value it provides.',
        },
        {
          title: '5. Sustainability',
          description:
            'A business should be able to continue operating over time. It must manage costs, customers, resources and risks.',
        },
      ],
    },
    {
      id: 'm2-s2-note',
      type: 'note',
      variant: 'amber',
      label: 'REMEMBER THIS DISTINCTION',
      text: 'An idea is not automatically a business. A product is not automatically a successful business. A large number of customers does not automatically mean a profitable business. **A business becomes viable when its value, customers, operations and financial structure work together.**',
    },

    // 03. Why Do Businesses Exist?
    {
      id: 'm2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Why Do Businesses Exist?',
    },
    {
      id: 'm2-s3-p1',
      type: 'paragraph',
      text: "Let's think beyond money for a moment. Why does a customer purchase something? People do not purchase products simply because companies manufacture them. They purchase products and services because they expect some benefit. A person buys a smartphone to communicate, work, learn, entertain themselves and capture memories. A company purchases accounting software to manage financial records more efficiently. A student purchases an online course because they want to develop a skill. A restaurant serves food because people need convenient meals and enjoyable dining experiences. In each case, the business exists because it addresses a need, solves a problem or fulfils a desire. There are five important reasons businesses exist.",
    },
    {
      id: 'm2-s3-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Solving Problems:** Businesses identify difficulties people experience and offer solutions. Example: Google Search helps people find information. Uber helps connect passengers with transportation providers.',
        '**Satisfying Needs and Wants:** Businesses provide products and services that people need or desire. Example: Amul offers dairy products across different consumer categories.',
        '**Creating Convenience:** Businesses save customers time, effort and complexity. Example: Amazon makes product discovery, ordering and delivery more convenient.',
        '**Creating Employment and Economic Activity:** Businesses create opportunities for employees, suppliers, distributors, service providers and other stakeholders.',
        '**Creating Economic Value:** A business generates revenue, pays expenses, invests in development and can contribute to economic growth through its activities.',
      ],
    },
    {
      id: 'm2-s3-note',
      type: 'note',
      variant: 'blue',
      label: 'CORE PRINCIPLE',
      text: 'Money is an important outcome of business, but **customer value is the reason a business gets the opportunity to earn it.**',
    },

    // 04. The Five Core Functions of Every Business
    {
      id: 'm2-s4-h',
      type: 'heading',
      level: 2,
      text: '04. The Five Core Functions of Every Business',
    },
    {
      id: 'm2-s4-p1',
      type: 'paragraph',
      text: "Now we are going to understand something extremely important. Whether you operate a small pharmacy, a restaurant, a manufacturing company or a technology startup, your business must perform certain fundamental functions. The size of the business may change, but the essential responsibilities remain. Let's understand five of them.",
    },
    {
      id: 'm2-s4-cards',
      type: 'cards',
      items: [
        {
          title: 'Function 1: Value Creation',
          description:
            'Your business must create something worth purchasing — a physical product, service, digital product, experience or solution. Example: Darwinbox helps organisations manage HR activities through software; a local bakery creates value through fresh products, taste, convenience and customer experience. Ask yourself: What useful outcome does my business create?',
        },
        {
          title: 'Function 2: Marketing',
          description:
            'Creating something valuable does not automatically mean people will discover it. Marketing helps understand customers, communicate value and attract the right audience. Example: Nike communicates performance, identity, ambition and athletic culture. Without customer awareness, even a good product can remain unnoticed.',
        },
        {
          title: 'Function 3: Sales',
          description:
            'Marketing helps attract potential customers; Sales helps convert suitable potential customers into actual customers. Sales involves understanding customer requirements, presenting solutions, handling objections and helping customers make purchasing decisions.',
        },
        {
          title: 'Function 4: Operations and Delivery',
          description:
            'Once a customer purchases something, your business must deliver what it promised — preparing/delivering products, ensuring software works properly, or completing agreed agency work. A business that sells well but delivers poorly will eventually damage customer trust.',
        },
        {
          title: 'Function 5: Finance',
          description:
            'Track how much money comes in and goes out, what the business earns and spends, whether it generates profit, and whether enough cash is available. A business can have strong sales and still face financial difficulties if expenses, debt or cash flow are poorly managed (covered deeply in Modules 14 and 15).',
        },
      ],
    },
    {
      id: 'm2-s4-flow',
      type: 'flow',
      title: 'See how these functions connect',
      steps: [
        { label: 'CREATE VALUE', detail: 'Build something worth buying' },
        { label: 'MARKET', detail: 'Attract the right audience' },
        { label: 'SELL', detail: 'Convert interest into buyers' },
        { label: 'DELIVER', detail: 'Fulfil what was promised' },
        { label: 'MANAGE FINANCES', detail: 'Protect profit & cash flow' },
      ],
    },
    {
      id: 'm2-s4-sub6-p2',
      type: 'paragraph',
      text: 'These functions are connected. If one becomes weak, the entire business can suffer. Imagine a restaurant with excellent food but poor marketing — customers may never discover it. Imagine a restaurant with excellent marketing but terrible food quality — customers may visit once and never return. Imagine a restaurant with excellent sales but poor financial management — it may struggle to pay suppliers and employees. A successful business requires coordination between all its core functions.',
    },

    // 05. Understanding Different Types of Businesses
    {
      id: 'm2-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Understanding Different Types of Businesses',
    },
    {
      id: 'm2-s5-p1',
      type: 'paragraph',
      text: "Founder, every business is not the same. Some businesses manufacture products. Some purchase and resell products. Some provide services. Others operate entirely through digital platforms. Understanding these differences will help you identify business opportunities and choose the right direction. Let's explore the major categories.",
    },
    {
      id: 'm2-s5-cards',
      type: 'cards',
      items: [
        {
          title: 'A. Manufacturing Business',
          description:
            'Converts raw materials or components into finished products (e.g., Tata Motors, Samsung, pharmaceutical manufacturers, Amul). Requires production facilities, equipment, materials, quality systems and supply chain management.',
        },
        {
          title: 'B. Trading Business',
          description:
            'Purchases products from manufacturers, wholesalers or suppliers and sells them to customers (e.g., grocery shops, electronics retailers, pharmaceutical distributors, wholesalers, clothing stores). Earns from selling price minus purchase cost, after rent, salaries, electricity and other expenses.',
        },
        {
          title: 'C. Service Business',
          description:
            'Provides skills, expertise, assistance or activities rather than primarily selling a physical product (e.g., consultancy firms, digital marketing agencies, hospitals, educational institutions, software development companies, accounting firms).',
        },
        {
          title: 'D. Digital Business',
          description:
            'Uses software, the internet or digital technology centrally (e.g., Netflix, Spotify, Canva, Odoo, Darwinbox, online learning platforms). Can often serve additional customers without increasing costs at the same rate, though technology, support, infrastructure and security still create costs.',
        },
        {
          title: 'E. Platform and Marketplace Businesses',
          description:
            'Helps different groups interact or exchange value by reducing friction (e.g., Uber, Airbnb, Amazon Marketplace). Does not necessarily own all exchanged products/services.',
        },
      ],
    },
    {
      id: 'm2-s5-note',
      type: 'note',
      variant: 'amber',
      label: 'IMPORTANT',
      text: '**A business can belong to more than one category.** For example, a company may manufacture products and sell them through its own website. Another company may provide a digital service and also offer consultancy. Do not assume every business fits into only one category.',
    },

    // 06. Understanding Who Your Customers Are
    {
      id: 'm2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Understanding Who Your Customers Are',
    },
    {
      id: 'm2-s6-p1',
      type: 'paragraph',
      text: "Let's discuss an important concept. A business does not need to sell to everybody. In fact, trying to serve everyone can make it difficult to understand what customers actually need. Consider two businesses: Business A sells affordable school stationery to students. Business B sells enterprise software to large organisations. Can they use the same pricing, marketing, product design and sales approach? Of course not. Their customers have different expectations, purchasing behaviour, budgets and problems. This is why businesses identify their customer segments.",
    },
    {
      id: 'm2-s6-sub1-p1',
      type: 'paragraph',
      text: 'A customer segment is a group of customers who share similar characteristics, requirements or purchasing behaviour. Some common customer categories include:',
    },
    {
      id: 'm2-s6-cards',
      type: 'cards',
      items: [
        {
          title: 'B2C — Business to Consumer',
          description:
            'A business sells directly to individual consumers. Examples: Amazon retail, clothing stores and restaurants.',
        },
        {
          title: 'B2B — Business to Business',
          description:
            'A business sells products or services to another business. Examples: Odoo providing business management software to organisations, or a manufacturer supplying components to another company.',
        },
        {
          title: 'C2C — Consumer to Consumer',
          description:
            'Individuals exchange products or services with other individuals, often through a platform. Example: Individuals selling pre-owned products through an online marketplace.',
        },
        {
          title: 'D2C — Direct to Consumer',
          description:
            'A brand sells directly to customers rather than relying entirely on traditional intermediaries. Example: A clothing brand selling through its own website.',
        },
      ],
    },
    {
      id: 'm2-s6-sub1-p7',
      type: 'paragraph',
      text: 'These models are not simply labels. They influence how businesses find customers, communicate, price products, distribute offerings and build relationships.',
    },
    {
      id: 'm2-s6-sub2-h',
      type: 'heading',
      level: 3,
      text: 'A practical example',
    },
    {
      id: 'm2-s6-sub2-p1',
      type: 'paragraph',
      text: 'Imagine you develop a learning platform. You could target:',
    },
    {
      id: 'm2-s6-sub2-chips',
      type: 'chips',
      label: 'POTENTIAL SEGMENTS',
      items: [
        'College students',
        'Working professionals',
        'Small business owners',
        'Aspiring entrepreneurs',
        'Corporate teams',
      ],
    },
    {
      id: 'm2-s6-sub2-p3',
      type: 'paragraph',
      text: 'Each group may have different reasons for purchasing. Students may look for affordability. Professionals may value career development. Business owners may want practical knowledge that helps improve operations. The product may be similar, but the customer expectations can be very different. This is why understanding your customer is a fundamental business responsibility.',
    },

    // 07. How Does a Business Actually Make Money?
    {
      id: 'm2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. How Does a Business Actually Make Money?',
    },
    {
      id: 'm2-s7-p1',
      type: 'paragraph',
      text: "Now let's talk about something every entrepreneur must understand: Revenue. A business needs money to continue operating. But how does it earn that money? The answer depends on what it sells, whom it serves and how customers pay.",
    },
    {
      id: 'm2-s7-sub1-h',
      type: 'heading',
      level: 3,
      text: 'Revenue',
    },
    {
      id: 'm2-s7-sub1-p1',
      type: 'paragraph',
      text: 'Revenue is the income a business earns from its normal business activities before deducting expenses. Suppose your stationery shop sells 500 notebooks in a month at ₹60 per notebook: Total sales revenue = 500 × ₹60 = ₹30,000. Your revenue is ₹30,000. But does that mean you earned ₹30,000 as profit? No. You still need to consider the cost of purchasing notebooks, rent, electricity, employee salaries and other expenses.',
    },
    {
      id: 'm2-s7-sub2-h',
      type: 'heading',
      level: 3,
      text: 'Cost',
    },
    {
      id: 'm2-s7-sub2-p1',
      type: 'paragraph',
      text: 'Cost refers to the money or economic resources used to operate a business or produce and deliver its products and services. Businesses commonly distinguish between two types of costs (some costs are mixed, meaning they contain both fixed and variable components):',
    },
    {
      id: 'm2-s7-compare',
      type: 'compare',
      leftTitle: 'Fixed Costs',
      leftTone: 'blue',
      leftItems: [
        'Generally remain unchanged within a relevant operating range over a given period, even when output changes.',
        'Monthly shop rent',
        'Certain employee salaries',
        'Software subscriptions',
        'Insurance premiums',
      ],
      rightTitle: 'Variable Costs',
      rightTone: 'green',
      rightItems: [
        'Generally change with the volume of products or services produced or sold.',
        'Packaging materials',
        'Raw materials',
        'Per-unit manufacturing costs',
        'Certain delivery charges',
      ],
    },
    {
      id: 'm2-s7-formula',
      type: 'formula',
      label: 'PROFIT & LOSS FORMULAS',
      lines: [
        {
          label: 'Profit Formula',
          expression: 'Profit = Revenue − Expenses',
          tone: 'green',
        },
        {
          label: 'Monthly Stationery Example',
          expression: '₹30,000 Revenue − ₹25,000 Expenses (₹18k stock + ₹4k rent + ₹1k power + ₹2k other) = ₹5,000 Profit',
          tone: 'blue',
        },
        {
          label: 'Loss Example (Expenses > Revenue)',
          expression: '₹20,000 Revenue − ₹25,000 Expenses = ₹5,000 Loss',
          tone: 'white',
        },
      ],
    },
    {
      id: 'm2-s7-sub4-p4',
      type: 'paragraph',
      text: 'A business can experience losses for several reasons, including weak demand, high costs, poor pricing, operational inefficiencies or unexpected events.',
    },
    {
      id: 'm2-s7-note',
      type: 'note',
      variant: 'amber',
      label: 'A VERY IMPORTANT DISTINCTION',
      text: '**Revenue is not profit. Profit is not necessarily cash available in the bank.** We will explore this difference deeply in our financial modules. For now, remember that an entrepreneur must understand all three.',
    },

    // 08. Who Are the Stakeholders in a Business?
    {
      id: 'm2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Who Are the Stakeholders in a Business?',
    },
    {
      id: 'm2-s8-p1',
      type: 'paragraph',
      text: 'A business does not operate in isolation. Many people and organisations influence its activities. These groups are known as stakeholders. A stakeholder is an individual or organisation that can affect, or be affected by, a business and its activities.',
    },
    {
      id: 'm2-s8-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Customers:** They purchase products and services and influence business revenue.',
        '**Employees:** They contribute their knowledge, skills and work to business operations.',
        '**Owners and Founders:** They establish the business, provide resources, make important decisions and carry responsibilities.',
        '**Investors and Shareholders:** They provide capital and may receive ownership rights and financial returns.',
        '**Suppliers:** They provide raw materials, products, equipment or services required by the business.',
        '**Government and Regulators:** They establish and enforce applicable laws, regulations and standards.',
        '**Creditors and Lenders:** They provide loans or credit and expect repayment according to agreed terms.',
        '**Community and Society:** Businesses affect local employment, the environment, economic activity and social well-being.',
      ],
    },
    {
      id: 'm2-s8-note',
      type: 'note',
      variant: 'blue',
      label: 'STAKEHOLDERS VS SHAREHOLDERS',
      text: 'A shareholder owns shares in a company. A stakeholder is anyone with a relevant interest in or relationship with the business. **Every shareholder is generally a stakeholder, but not every stakeholder is a shareholder** (for example, an employee may be a stakeholder without owning any shares). Good business decisions should consider more than immediate sales or short-term profit.',
    },

    // 09. Understanding Business Ownership
    {
      id: 'm2-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Understanding Business Ownership',
    },
    {
      id: 'm2-s9-p1',
      type: 'paragraph',
      text: "Now let's understand how a business can be owned and organised. This is important because the way a business is structured can influence ownership, decision-making, liability, fundraising and legal responsibilities. In India, common forms include:",
    },
    {
      id: 'm2-s9-cards',
      type: 'cards',
      items: [
        {
          title: 'Sole Proprietorship',
          description:
            'Owned and controlled by one individual (e.g., a small independent retail shop). The owner controls the business but generally has unlimited personal liability for business obligations.',
        },
        {
          title: 'Partnership Firm',
          description:
            'Operated by two or more partners under an agreement (e.g., two people jointly operating a consultancy or trading business). Partners share responsibilities and profits; traditional partnerships generally involve personal liability.',
        },
        {
          title: 'Limited Liability Partnership',
          description:
            'An LLP is a separate legal entity that combines aspects of a partnership with limited liability protection, subject to applicable law. Suits professional firms and multi-partner businesses.',
        },
        {
          title: 'One Person Company',
          description:
            'An OPC allows an eligible individual to establish a company with a single member and a separate legal identity.',
        },
        {
          title: 'Private Limited Company',
          highlight: 'Popular for Startups',
          description:
            'Has a separate legal identity and shareholders. Common structure for startups seeking to build a scalable company and potentially raise equity investment.',
        },
        {
          title: 'Public Limited Company',
          description:
            'Can raise capital from the public subject to applicable legal requirements. Some public companies are listed on recognised stock exchanges.',
        },
      ],
    },
    {
      id: 'm2-s9-p4',
      type: 'paragraph',
      text: 'We will explore business law, compliance and legal structures more deeply in Module 17. For now, understand that business ownership is not just about deciding who gets the profit. It also involves responsibility, control, risk and legal obligations.',
    },

    // 10. Business vs Startup: Are They the Same?
    {
      id: 'm2-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Business vs Startup: Are They the Same?',
    },
    {
      id: 'm2-s10-p1',
      type: 'paragraph',
      text: 'Founder, this is an interesting distinction. People often use the words business and startup as if they mean exactly the same thing. They are related, but they are not identical.',
    },
    {
      id: 'm2-s10-compare',
      type: 'compare',
      leftTitle: 'What is a Business?',
      leftTone: 'blue',
      leftItems: [
        'An organisation or activity that creates and delivers value while generating revenue through commercial activities.',
        'Examples: Local grocery shop, pharmacy, restaurant, consultancy, manufacturing company.',
        'May operate successfully without trying to expand rapidly.',
      ],
      rightTitle: 'What is a Startup?',
      rightTone: 'green',
      rightItems: [
        'Generally a young venture searching for a repeatable and scalable business model under conditions of uncertainty.',
        'Often experiments with products, customers, pricing, distribution and business models to grow.',
        'Examples: Airbnb, Zerodha, Darwinbox, SpaceX.',
      ],
    },
    {
      id: 'm2-s10-sub2-p9',
      type: 'paragraph',
      text: 'Not every new business needs to become a startup. And not every startup will become a successful large company. A local pharmacy can be a very successful business without becoming a technology startup. An entrepreneur should understand the type of business they actually want to build.',
    },

    // 11. Let's Study How Real Businesses Work
    {
      id: 'm2-s11-h',
      type: 'heading',
      level: 2,
      text: "11. Let's Study How Real Businesses Work",
    },
    {
      id: 'm2-s11-p1',
      type: 'paragraph',
      text: "Definitions are useful, but I want you to understand businesses through real examples. Let's examine five different companies.",
    },
    {
      id: 'm2-s11-ex1',
      type: 'example',
      company: 'Amul',
      title: 'Case Study 1: Amul — Building a Cooperative Business Ecosystem',
      text: "Amul is one of India's most recognisable dairy brands. Its success is not simply about selling milk, butter or ice cream. Its business ecosystem connects dairy farmers, cooperative institutions, processing facilities, distribution networks and consumers.\n\nWhat can we learn? Businesses can create value through collaboration; a strong distribution network can become a major advantage; trust and consistent product quality matter; a business can create value for multiple stakeholder groups.",
    },
    {
      id: 'm2-s11-ex2',
      type: 'example',
      company: 'Zerodha',
      title: 'Case Study 2: Zerodha — Solving a Customer Problem Differently',
      text: "Zerodha entered India's brokerage industry with a technology-led approach and a focus on transparent pricing. Instead of relying only on traditional brokerage practices, it developed a model that made online investing more accessible to customers.\n\nWhat can we learn? Question existing industry practices; identify customer pain points; use technology to improve convenience; a business can compete through a different value proposition, not just through size.",
    },
    {
      id: 'm2-s11-ex3',
      type: 'example',
      company: 'Odoo',
      title: 'Case Study 3: Odoo — One Platform, Multiple Business Needs',
      text: "Odoo provides business management software covering CRM, accounting, inventory, sales, websites and more. Managing disconnected systems can become difficult, so Odoo's approach is to offer multiple integrated business applications within a broader platform.\n\nWhat can we learn? Businesses often have connected problems; integration can create additional customer value; software can solve operational challenges across industries; a product ecosystem can serve different business requirements.",
    },
    {
      id: 'm2-s11-ex4',
      type: 'example',
      company: 'Darwinbox',
      title: 'Case Study 4: Darwinbox — Selling to Businesses, Not Individual Consumers',
      text: 'Darwinbox provides enterprise human resource technology for organisations managing employees and HR processes. This is a B2B business whose product must serve HR teams, managers, employees and decision-makers.\n\nWhat can we learn? B2B customers often have more complex purchasing decisions; businesses must demonstrate operational value; customer support and implementation matter; enterprise products must solve real organisational problems.',
    },
    {
      id: 'm2-s11-ex5',
      type: 'example',
      company: 'SpaceX',
      title: 'Case Study 5: SpaceX — Turning a Difficult Problem into a Business Opportunity',
      text: 'SpaceX was founded by Elon Musk with the ambition of reducing the cost of space transportation and advancing space exploration. Its reusable rocket development illustrates how changing delivery can influence industry economics.\n\nWhat can we learn? Large opportunities often involve difficult problems; innovation must be supported by execution; technology can change the economics of an industry; ambition alone is not enough — the business must deliver reliable results.',
    },
    {
      id: 'm2-s11-sub6-p1',
      type: 'paragraph',
      text: 'Amul, Zerodha, Odoo, Darwinbox and SpaceX are very different businesses. Yet each has a clear value proposition, customers, operating activities and a way of generating revenue. That is the business foundation you should learn to recognise.',
    },

    // 12. SUNO, AK SECRET BATATA HOON!
    {
      id: 'm2-s12-h',
      type: 'heading',
      level: 2,
      text: '12. SUNO, AK SECRET BATATA HOON!',
    },
    {
      id: 'm2-s12-p1',
      type: 'paragraph',
      text: 'Founder, here is something interesting. You know those small tea shops near railway stations, colleges and busy roads? Some of them operate with a very simple setup — a small space, a stove, tea ingredients, a few cups and one or two people. Now imagine two tea shops located on the same street. Both sell tea for ₹10 and use similar ingredients, but one shop has a much larger number of regular customers. Why? Maybe it serves faster, tastes better, remembers regular customers, has a convenient location, or people trust its cleanliness and consistency.',
    },
    {
      id: 'm2-s12-note',
      type: 'note',
      variant: 'blue',
      label: 'FOUNDER SECRET',
      text: '**Customers return when they receive value that matters to them.** Sometimes, a tea shop owner understands customer retention better than a founder who has raised millions in funding — because they observe customers every day. A business does not become intelligent because its office is located in a glass building. It becomes intelligent when it understands its customers and delivers value consistently.',
    },

    // 13. The Difference Between a Business Idea, a Product and a Business
    {
      id: 'm2-s13-h',
      type: 'heading',
      level: 2,
      text: '13. The Difference Between a Business Idea, a Product and a Business',
    },
    {
      id: 'm2-s13-p1',
      type: 'paragraph',
      text: "Let's clear up one more common misunderstanding. These three terms are connected, but they are not the same.",
    },
    {
      id: 'm2-s13-cards',
      type: 'cards',
      items: [
        {
          title: 'Business Idea',
          description:
            'An initial concept for creating value. Example: An online platform that helps students learn practical business skills.',
        },
        {
          title: 'Product or Service',
          description:
            'The actual offering created to solve a problem or satisfy a need. Example: A learning platform containing structured entrepreneurship lessons.',
        },
        {
          title: 'Business',
          highlight: 'Complete System',
          description:
            'The complete system that creates, delivers and captures value — including customers, products/services, marketing, sales, delivery, operations, revenue, costs, people, partnerships and financial management.',
        },
      ],
    },
    {
      id: 'm2-s13-sub3-p3',
      type: 'paragraph',
      text: 'A website alone is not a business. An Instagram page alone is not a business. A mobile application alone is not a business. They may be important parts of a business, but they do not automatically create a sustainable commercial system. Imagine you build an excellent application, but nobody knows it exists, people download it and never use it, or people use it and are unwilling to pay. You have developed a product, but you have not yet demonstrated that the complete business system is viable. That distinction will become increasingly important as we progress through EPEEX.',
    },

    // 14. THE EPEEX BUSINESS FOUNDATION FRAMEWORK
    {
      id: 'm2-s14-h',
      type: 'heading',
      level: 2,
      text: '14. THE EPEEX BUSINESS FOUNDATION FRAMEWORK',
    },
    {
      id: 'm2-s14-p1',
      type: 'paragraph',
      text: "Now let's bring everything together. I want to give you a simple framework that you can use whenever you analyse a business.",
    },
    {
      id: 'm2-s14-sub1-h',
      type: 'heading',
      level: 3,
      text: 'THE V.A.L.U.E. FRAMEWORK',
    },
    {
      id: 'm2-s14-cards',
      type: 'cards',
      items: [
        {
          title: 'V — Value',
          description:
            'What useful outcome does the business create? (Agency example: Helps businesses establish an online presence.)',
        },
        {
          title: 'A — Audience',
          description:
            'Who are the customers and whose problem is being solved? (Agency example: Small businesses, local shops and service providers.)',
        },
        {
          title: 'L — Logic',
          description:
            'How does the business operate and deliver its offering? (Agency example: Understand requirements, design websites, develop features, test and deliver.)',
        },
        {
          title: 'U — Unit Economics',
          description:
            'Does the business generate enough value relative to the cost of serving customers? (Agency example: Compare project revenue with development time, salaries, software and other costs.)',
        },
        {
          title: 'E — Earnings',
          description:
            'How does the business generate revenue and work towards sustainable profitability? (Agency example: Project fees, maintenance packages or other suitable services.)',
        },
      ],
    },
    {
      id: 'm2-s14-p9',
      type: 'paragraph',
      text: 'Notice how this framework helps you understand a business beyond its name, website or product. It helps you understand how the business actually works.',
    },

    // 15. YOUR FOUNDER TASK — DECODE A REAL BUSINESS
    {
      id: 'm2-s15-h',
      type: 'heading',
      level: 2,
      text: '15. YOUR FOUNDER TASK — DECODE A REAL BUSINESS',
    },
    {
      id: 'm2-s15-p1',
      type: 'paragraph',
      text: "Founder, now it's time to apply what you have learned. I do not want you to simply memorise definitions. I want you to start observing businesses like an entrepreneur. Choose one real business (a local pharmacy, restaurant, tea shop, clothing store, digital agency, technology startup, or a company such as Amul, Zerodha, Odoo, Amazon or Darwinbox) and prepare a Business Fundamentals Report:",
    },
    {
      id: 'm2-s15-task',
      type: 'callout',
      variant: 'application',
      title: 'Your Challenge: Business Breakdown (8 Tasks + Final Question)',
      text: '• Task 1 — Identify the Business: Write its name and explain what it sells or provides.\n• Task 2 — Identify the Customer: Who purchases its products or services? Is it B2B, B2C, C2C or D2C?\n• Task 3 — Identify the Value: What problem does it solve? Why would customers choose it instead of another option?\n• Task 4 — Identify the Business Functions: Explain how it creates value, markets, sells, delivers and manages its finances.\n• Task 5 — Understand Its Revenue: How does the business make money? (products, services, subscriptions, commissions, etc.)\n• Task 6 — Identify Its Costs: What expenses might it have? (materials, employees, rent, technology, marketing, transport, etc.)\n• Task 7 — Understand Its Stakeholders: Identify at least five stakeholder groups and explain how they influence the business.\n• Task 8 — Find One Improvement Opportunity: If you were the founder, what is one thing you would improve?\n\nFinal Question: Imagine you had to build a similar business from zero. What would be your first three priorities, and why?',
    },
    {
      id: 'm2-s15-sub2-p3',
      type: 'paragraph',
      text: 'Do not write answers just to complete the task. Observe, think, research and form your own opinion. That is how you begin developing real business judgement.',
    },

    // 16. Founder's Final Thought
    {
      id: 'm2-s17-h',
      type: 'heading',
      level: 2,
      text: "16. Founder's Final Thought",
    },
    {
      id: 'm2-s17-p1',
      type: 'paragraph',
      text: 'Founder, today we have covered the foundations of business. You now understand that every business, whether small or large, operates through connected activities. But I want you to do one thing after completing this module. Tomorrow, when you walk past a pharmacy, a restaurant, a clothing shop or even a small tea stall, do not look at it only as a customer. Look at it as an entrepreneur. Ask yourself:',
    },
    {
      id: 'm2-s17-list',
      type: 'list',
      style: 'bullet',
      items: [
        'Who are its customers?',
        'What problem does it solve?',
        'How does it earn money?',
        'What are its major costs?',
        'Why do customers return?',
        'What could be improved?',
      ],
    },
    {
      id: 'm2-s17-note',
      type: 'note',
      variant: 'blue',
      label: "OBSERVER'S HABIT",
      text: "**These simple questions can completely change the way you observe the world.** And remember, you do not need to start a company tomorrow. First, learn how businesses work. Then learn how to identify opportunities. Then understand how to build, manage and grow them. We are building that understanding step by step here at EPEEX. Complete your Founder Task honestly. The real learning begins when you apply what you have studied. I'll see you in the next module, Founder!",
    },
  ],
  summary: [
    'What is a business? A business creates and delivers value to customers through organised activities while generating revenue.',
    'Why do businesses exist? To solve problems, satisfy needs, create convenience, generate economic value and support economic activity.',
    'Five core business functions: 1. Value Creation, 2. Marketing, 3. Sales, 4. Operations and Delivery, 5. Finance.',
    'Major types of businesses: Manufacturing, Trading, Services, Digital Businesses, Platforms and Marketplaces.',
    'Customer categories: B2B (Business to Business), B2C (Business to Consumer), C2C (Consumer to Consumer), D2C (Direct to Consumer).',
    'Basic financial understanding: Revenue is income earned from business activities; Costs are resources consumed; Profit is revenue minus relevant expenses; Loss occurs when expenses exceed revenue.',
    'Stakeholders: Customers, employees, owners, investors, suppliers, lenders, government and society.',
    'Business vs Startup: A business creates and delivers value through commercial activity. A startup is generally a young venture searching for a repeatable and scalable business model under uncertainty.',
    'The V.A.L.U.E. Framework: Value → Audience → Logic → Unit Economics → Earnings.',
    'Five Things to Remember: (1) A business is much more than a product, shop, website or application. (2) Customers pay because they expect value. (3) Marketing, sales, operations and finance must work together. (4) Revenue does not automatically mean profit. (5) Understanding how a business works is the first step towards building one.',
  ],
  references: [],
};
