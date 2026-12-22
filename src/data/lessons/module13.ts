import { Lesson } from '../../types';

export const MODULE_13_CONTENT: Partial<Lesson> = {
  title:
    'Sales & Acquisition: Building a Revenue Engine: From Finding Customers to Creating Predictable Business Growth',
  contentBlocks: [
    {
      id: 'b13-0',
      type: 'objectives',
      items: [
        'Think like a CEO by building a repeatable sales system rather than relying on key-person dependency.',
        'Master customer acquisition, inbound/outbound/referral lead generation, and BANT lead qualification.',
        'Manage the 8-stage Sales Funnel and Sales Pipeline with probability-weighted revenue forecasting.',
        "Apply Rahul Malodia's RRR Model (Retain, Repeat, Referral) and Customer Lifetime Value (LTV) economics.",
        'Conduct consultative conversations using SPIN Selling, The Challenger Sale, objection handling, and BATNA negotiation.',
        'Organise sales teams, SOPs, CRM systems, sales metrics, upselling/cross-selling, and the EPEEX R.E.V.E.N.U.E. framework.',
      ],
    },
    {
      id: 'b13-1',
      type: 'heading',
      level: 2,
      text: 'Hello Founder!',
    },
    {
      id: 'b13-2',
      type: 'paragraph',
      text: 'Welcome back to EPEEX.',
    },
    {
      id: 'b13-3',
      type: 'paragraph',
      text: 'Let me ask you something. Imagine you have built a business. Your product is ready. Your marketing is attracting attention. People are visiting your website, watching your videos and asking questions. But there is one problem: **People are interested, but they are not buying.**',
    },
    {
      id: 'b13-4',
      type: 'paragraph',
      text: 'Your business has attention, but where is the revenue? This is a challenge many founders face. They invest in product development, hire people, create advertisements and build a brand. But they do not establish a proper system for converting potential customers into paying customers.',
    },
    {
      id: 'b13-5',
      type: 'note',
      label: 'REVENUE REALITY',
      text: 'I want you to understand something from the beginning: **A business cannot survive on attention alone. It needs customers, transactions, revenue and healthy customer relationships.**',
    },
    {
      id: 'b13-6',
      type: 'paragraph',
      text: 'This is where sales and customer acquisition become essential. In this module, I will teach you to think beyond being a salesperson. I want you to think like a CEO who builds, manages and improves a complete sales organisation.',
    },
    {
      id: 'b13-7',
      type: 'chips',
      label: 'We will study:',
      items: [
        'The real purpose of sales',
        'Customer acquisition and lead generation',
        'The sales funnel and pipeline',
        "Rahul Malodia's RRR model",
        'SPIN Selling',
        'The Challenger Sale',
        'Consultative selling and negotiation',
        'Sales teams, CRM and SOPs',
        'Revenue forecasting and sales metrics',
        'Customer retention and lifetime value',
        'How to build a scalable sales system',
      ],
    },
    {
      id: 'b13-8',
      type: 'paragraph',
      text: "Let's begin.",
    },

    {
      id: 'b13-9',
      type: 'heading',
      level: 2,
      text: "PART 1 — THE CEO'S UNDERSTANDING OF SALES",
    },
    {
      id: 'b13-10',
      type: 'heading',
      level: 2,
      text: '1. What Is Sales?',
    },
    {
      id: 'b13-11',
      type: 'paragraph',
      text: "Founder, sales is not simply convincing someone to purchase something. Professional selling is the process of understanding a customer's needs, presenting a relevant solution, addressing concerns and helping the customer make an informed purchasing decision. Consider two approaches.",
    },
    {
      id: 'b13-12',
      type: 'compare',
      leftTitle: 'Approach A — Product pushing',
      leftTone: 'rose',
      leftItems: [
        '"Sir, our software is excellent. It has many features. Please purchase it."',
      ],
      rightTitle: 'Approach B — Value-based selling',
      rightTone: 'green',
      rightItems: [
        '"Before I recommend anything, may I understand how your team currently manages customer records? What difficulties are you experiencing, and how much time does the current process consume?"',
        "Which conversation is more useful? Approach B — because the salesperson first understands the customer's situation.",
      ],
    },
    {
      id: 'b13-13',
      type: 'paragraph',
      text: 'The objective is not to force a product into a conversation. It is to discover whether the product genuinely solves a relevant problem.',
    },
    {
      id: 'b13-14',
      type: 'cards',
      items: [
        {
          title: '1. A customer with a need',
          description: 'Sales creates a connection with a real customer problem.',
        },
        {
          title: '2. A business with a solution',
          description: 'An offering that genuinely solves that problem.',
        },
        {
          title: '3. A transaction that creates value for both parties',
          description:
            'When customers receive genuine value and the business earns an appropriate return, sales becomes a foundation for sustainable growth.',
        },
      ],
    },

    {
      id: 'b13-15',
      type: 'heading',
      level: 2,
      text: '2. Marketing vs Sales vs Customer Acquisition',
    },
    {
      id: 'b13-16',
      type: 'paragraph',
      text: "Let's make the distinction clear.",
    },
    {
      id: 'b13-17',
      type: 'table',
      headers: ['Discipline', 'Primary responsibility'],
      rows: [
        ['Marketing', 'Create awareness, preference and demand'],
        ['Sales', 'Convert qualified opportunities into customers'],
        ['Customer Acquisition', 'Bring new paying customers into the business'],
        ['Customer Success', 'Help customers achieve value after purchase'],
        [
          'Customer Retention',
          'Encourage customers to continue the relationship',
        ],
      ],
    },
    {
      id: 'b13-18',
      type: 'paragraph',
      text: 'Imagine a company selling business software. Marketing publishes educational videos and runs advertisements. Potential customers visit its website. Sales representatives understand their requirements, demonstrate the software and help suitable prospects make purchasing decisions. After purchase, customer success helps customers use the software effectively. If customers receive value, they may renew their subscriptions and recommend the product. These functions are connected, but they are not interchangeable.',
    },
    {
      id: 'b13-19',
      type: 'note',
      label: 'DISCIPLINE RULE',
      text: '**Marketing creates demand.** **Sales converts suitable demand.** **Customer success helps protect and grow the customer relationship.**',
    },

    {
      id: 'b13-20',
      type: 'heading',
      level: 2,
      text: "3. The CEO's Responsibility: Build a Sales System, Not Sales Dependency",
    },
    {
      id: 'b13-21',
      type: 'paragraph',
      text: "Imagine your business has one excellent salesperson. That person understands every customer, remembers every follow-up and closes most of the important deals. But one day, that salesperson leaves. What happens? Your business may lose customer information, relationships and sales opportunities. This is called key-person dependency. A professionally managed business should not depend entirely on one person's memory or personal network.",
    },
    {
      id: 'b13-22',
      type: 'chips',
      label: 'A CEO must build:',
      items: [
        'A defined sales process',
        'Clear customer records',
        'Standard communication practices',
        'Lead assignment rules',
        'Follow-up systems',
        'Sales targets',
        'Performance dashboards',
        'Training and coaching',
        'Customer relationship management',
      ],
    },
    {
      id: 'b13-23',
      type: 'paragraph',
      text: 'The objective is to make good sales practices repeatable. A strong salesperson is valuable. A strong sales system makes the entire organisation more capable.',
    },

    {
      id: 'b13-24',
      type: 'heading',
      level: 2,
      text: 'PART 2 — CUSTOMER ACQUISITION',
    },
    {
      id: 'b13-25',
      type: 'heading',
      level: 2,
      text: '4. What Is Customer Acquisition?',
    },
    {
      id: 'b13-26',
      type: 'paragraph',
      text: "Customer acquisition means attracting and converting new customers who purchase your product or service. Let's understand this through a simple example: You launch a digital marketing agency and need businesses that might require website development.",
    },
    {
      id: 'b13-27',
      type: 'chips',
      label: 'Possible acquisition channels include:',
      items: [
        'Website enquiries',
        'Google search',
        'Social media',
        'LinkedIn networking',
        'Referrals',
        'Business exhibitions',
        'Direct outreach',
        'Partnerships',
        'Existing professional networks',
      ],
    },
    {
      id: 'b13-28',
      type: 'paragraph',
      text: 'Each channel can produce potential customers. But not every person who shows interest is a qualified customer. Someone may visit your website simply to explore. Another person may have a genuine requirement, an appropriate budget and authority to make a purchase. These people should not be treated equally.',
    },

    {
      id: 'b13-29',
      type: 'heading',
      level: 2,
      text: '5. Lead Generation: Finding Potential Customers',
    },
    {
      id: 'b13-30',
      type: 'paragraph',
      text: 'A lead is a person or organisation that has shown some level of potential interest in your offering or has been identified as a possible customer. Lead generation is the process of attracting or identifying those potential customers.',
    },
    {
      id: 'b13-31',
      type: 'cards',
      items: [
        {
          title: 'Inbound lead generation',
          description:
            'Customers discover the business through content, search, advertisements, recommendations or other channels and express interest. Example: A business owner discovers your website through Google and submits an enquiry.',
        },
        {
          title: 'Outbound lead generation',
          description:
            'The business proactively identifies and contacts potential customers. Example: Your sales team researches local businesses and contacts those that may need a new website.',
        },
        {
          title: 'Referral lead generation',
          description:
            'Existing customers, partners or professional contacts introduce potential customers. Example: An existing client recommends your agency to another business owner.',
        },
        {
          title: 'Partnership-led acquisition',
          description:
            'Another business introduces or distributes your offering through a mutually beneficial arrangement. Example: An accounting consultancy refers clients who need business software.',
        },
      ],
    },
    {
      id: 'b13-32',
      type: 'paragraph',
      text: 'The important lesson: Lead generation is not about collecting the largest possible number of phone numbers or email addresses. It is about identifying people and organisations with a genuine potential need. A list of 1,000 irrelevant contacts may be less valuable than 30 well-qualified prospects.',
    },

    {
      id: 'b13-33',
      type: 'heading',
      level: 2,
      text: '6. Lead Qualification: Which Customer Deserves Attention First?',
    },
    {
      id: 'b13-34',
      type: 'paragraph',
      text: 'Founder, imagine your sales team receives 100 enquiries. Should it spend equal time on every enquiry? No. You need a qualification process. Qualification helps determine whether a potential customer is suitable for your offering and whether a real buying opportunity exists.',
    },
    {
      id: 'b13-35',
      type: 'list',
      style: 'bullet',
      items: [
        '**Need:** Does the prospect have a problem your product solves?',
        '**Budget:** Can the prospect reasonably afford the solution?',
        '**Authority:** Is the person involved in the purchasing decision?',
        '**Timing:** When does the prospect intend to make a decision?',
        '**Fit:** Can your business deliver the expected outcome?',
      ],
    },
    {
      id: 'b13-36',
      type: 'paragraph',
      text: 'A commonly used qualification framework is BANT:',
    },
    {
      id: 'b13-37',
      type: 'table',
      headers: ['Letter', 'Meaning', 'Question'],
      rows: [
        ['B', 'Budget', 'Is there an available budget?'],
        ['A', 'Authority', 'Who makes or influences the decision?'],
        ['N', 'Need', 'What problem needs solving?'],
        ['T', 'Timeline', 'When is the solution required?'],
      ],
    },
    {
      id: 'b13-38',
      type: 'paragraph',
      text: 'BANT is a useful starting point, particularly in certain B2B environments. It should not be treated as a rigid checklist for every sale. For example, a startup founder may have a genuine need and purchasing authority but may not yet have a fixed budget. A good salesperson investigates rather than rejecting every prospect automatically.',
    },

    {
      id: 'b13-39',
      type: 'heading',
      level: 2,
      text: 'PART 3 — THE SALES FUNNEL AND PIPELINE',
    },
    {
      id: 'b13-40',
      type: 'heading',
      level: 2,
      text: '7. Understanding the Sales Funnel',
    },
    {
      id: 'b13-41',
      type: 'paragraph',
      text: "Let's imagine 1,000 people discover your product. Some become interested. Some enquire. Some receive a demonstration. Some purchase. The number of potential customers usually reduces as the process moves towards a transaction. This simplified representation is called a sales funnel.",
    },
    {
      id: 'b13-42',
      type: 'flow',
      title: 'A typical sales funnel',
      steps: [
        { label: '1. Awareness', detail: 'People discover your business.' },
        { label: '2. Interest', detail: 'Some show interest in the offering.' },
        {
          label: '3. Enquiry',
          detail: 'They contact you or provide their details.',
        },
        {
          label: '4. Qualification',
          detail: 'Your team assesses suitability.',
        },
        {
          label: '5. Consideration',
          detail: 'They compare alternatives and evaluate value.',
        },
        {
          label: '6. Proposal',
          detail: 'You present the offer and commercial terms.',
        },
        { label: '7. Closing', detail: 'The customer agrees to purchase.' },
        {
          label: '8. Onboarding',
          detail: 'The customer begins using the product or service.',
        },
      ],
    },
    {
      id: 'b13-43',
      type: 'paragraph',
      text: 'A funnel helps identify where potential customers stop progressing. Suppose a software company records:',
    },
    {
      id: 'b13-44',
      type: 'table',
      headers: ['Stage', 'Number'],
      rows: [
        ['Website visitors', '10,000'],
        ['Enquiries', '500'],
        ['Qualified leads', '200'],
        ['Product demonstrations', '100'],
        ['Proposals', '60'],
        ['New customers', '20'],
      ],
    },
    {
      id: 'b13-45',
      type: 'paragraph',
      text: "The company has acquired 20 customers from 10,000 visitors. But do not jump to conclusions. You need to investigate the conversion between each stage. Perhaps too few visitors are submitting enquiries. Perhaps the sales team is struggling to qualify prospects. Perhaps customers attend demonstrations but do not understand the product's value. Each problem requires a different solution.",
    },

    {
      id: 'b13-46',
      type: 'heading',
      level: 2,
      text: '8. Sales Funnel vs Sales Pipeline',
    },
    {
      id: 'b13-47',
      type: 'compare',
      leftTitle: 'Sales Funnel',
      leftTone: 'blue',
      leftItems: [
        'Focuses on the movement and conversion of potential customers.',
      ],
      rightTitle: 'Sales Pipeline',
      rightTone: 'green',
      rightItems: [
        'Focuses on the actual opportunities being managed by the sales team.',
        'Stages: New opportunity → Contacted → Discovery completed → Qualified → Demonstration completed → Proposal sent → Negotiation → Won or lost.',
      ],
    },
    {
      id: 'b13-48',
      type: 'chips',
      label: 'For every opportunity, the company should record:',
      items: [
        'Customer name',
        'Requirement',
        'Estimated deal value',
        'Current stage',
        'Expected decision date',
        'Responsible salesperson',
        'Next action',
        'Main risk or objection',
      ],
    },
    {
      id: 'b13-49',
      type: 'paragraph',
      text: 'This information helps managers understand the health of the sales process. A CEO\'s question: Do not ask your sales manager only: "How many deals are you going to close?" Ask: "Which opportunities are genuinely progressing, what evidence supports the forecast and what is preventing the remaining opportunities from moving forward?" That is a management-level question.',
    },

    {
      id: 'b13-50',
      type: 'heading',
      level: 2,
      text: "PART 4 — RAHUL MALODIA'S RRR MODEL",
    },
    {
      id: 'b13-51',
      type: 'heading',
      level: 2,
      text: '9. The RRR Formula: Retain, Repeat and Referral',
    },
    {
      id: 'b13-52',
      type: 'paragraph',
      text: "Founder, this is an important part of the module because you specifically asked to study CA Rahul Malodia's RRR model. In a published summary of Rahul Malodia's sales-strategy video, the three Rs are explained as: **R — Retain**, **R — Repeat**, **R — Referral**. The model shifts attention from acquiring a customer once to developing a customer relationship that can generate ongoing business and recommendations. Let's understand it from a CEO's perspective.",
    },
    {
      id: 'b13-53',
      type: 'cards',
      items: [
        {
          title: 'R1 — RETAIN: Keep the Customer',
          description:
            'Maintaining the customer relationship and encouraging customers to continue with the business. Retention does not mean pressuring someone to buy something they do not need; it means consistently delivering value. Measures: retention rate, churn rate, renewal rate, repeat customer %, satisfaction, complaint resolution time.',
        },
        {
          title: 'R2 — REPEAT: Encourage Repeat Purchases',
          description:
            'Repeat purchasing occurs when customers choose to buy again because the product or service continues to provide value (a café, a software company, a clothing retailer). Maintain consistent quality, reliable experience, useful after-sales support, convenient reordering, loyalty programmes, relevant updates, and feedback.',
        },
        {
          title: 'R3 — REFERRAL: Turn Satisfaction into Recommendation',
          description:
            'A satisfied customer recommends your business to someone they know or trust. Earned, not manipulated: deliver good service, ask satisfied customers, make referral links easy to share, create a transparent referral programme, and disclose any financial incentives clearly.',
        },
      ],
    },
    {
      id: 'b13-54',
      type: 'example',
      company: 'Local Pharmacy',
      title: 'Retention Example: A Local Pharmacy',
      text: 'Consider a local pharmacy. A customer purchases a medicine or healthcare product. The pharmacy provides accurate service, transparent billing, appropriate guidance within professional boundaries and a reliable customer experience. The customer develops confidence in the store and may return when there is a genuine need.',
    },
    {
      id: 'b13-55',
      type: 'note',
      label: 'CEO INSIGHT',
      text: '**CEO insight:** Do not focus only on how many customers you acquire. **Understand how many customers you keep.**',
    },
    {
      id: 'b13-56',
      type: 'flow',
      title: 'The RRR growth cycle',
      steps: [
        { label: 'Acquire' },
        { label: 'Retain' },
        { label: 'Repeat' },
        { label: 'Referral' },
        { label: 'New Customers' },
      ],
    },
    {
      id: 'b13-57',
      type: 'paragraph',
      text: 'A customer enters the business. The business delivers value. The customer continues the relationship. The customer purchases again when there is a relevant need. The customer may recommend the business to others. Those recommendations can create additional acquisition opportunities. This can become a self-reinforcing growth system. Practical RRR example: Imagine you run a subscription-based business software company and acquire 100 new customers — some stop, some continue, some renew and purchase additional services, and some introduce other businesses. The real question is: **How much long-term business value are those 100 customer relationships creating?**',
    },

    {
      id: 'b13-58',
      type: 'heading',
      level: 2,
      text: '10. RRR and Customer Economics',
    },
    {
      id: 'b13-59',
      type: 'paragraph',
      text: "Let's connect Rahul Malodia's RRR model to an important business concept: Customer Lifetime Value. Customer Lifetime Value (CLV or LTV) estimates the economic value a customer relationship creates over a defined period. This simplified formula assumes reasonably stable contribution and does not account for discounting or all variations in customer behaviour.",
    },
    {
      id: 'b13-60',
      type: 'formula',
      label: 'CUSTOMER LIFETIME VALUE (LTV)',
      lines: [
        {
          label: 'Formula',
          expression:
            'LTV = Average Contribution per Period × Expected Active Periods',
          tone: 'blue',
        },
        {
          label: 'Example (₹600/mo × 12 mo)',
          expression: 'LTV = ₹600 × 12 = ₹7,200',
          tone: 'green',
        },
      ],
    },
    {
      id: 'b13-61',
      type: 'paragraph',
      text: 'A subscription business earns ₹1,000 per month from a customer. After variable service costs, the monthly contribution is ₹600. If the customer remains active for an expected 12 months, LTV = ₹7,200. Now suppose the business spends ₹2,000 to acquire that customer. The business should not simply celebrate the difference between ₹7,200 and ₹2,000 as final profit. It must still consider fixed costs, support costs not already included, overheads, refunds, timing and other relevant expenses. Why does RRR matter economically? Retention can extend the customer relationship, repeat purchases can increase cumulative contribution, and referrals can generate additional customers and potentially reduce acquisition costs. Bain’s Net Promoter System research also discusses the economic value of customer loyalty and referrals.',
    },
    {
      id: 'b13-62',
      type: 'note',
      label: 'ECONOMICS LESSON',
      text: '**My CEO lesson:** Do not measure growth only by new customer numbers. **Measure the quality and long-term economics of customer relationships.**',
    },

    {
      id: 'b13-63',
      type: 'heading',
      level: 2,
      text: 'PART 5 — PROFESSIONAL SELLING METHODS',
    },
    {
      id: 'b13-64',
      type: 'heading',
      level: 2,
      text: '11. SPIN Selling: Learn to Ask Better Questions',
    },
    {
      id: 'b13-65',
      type: 'paragraph',
      text: "Now let's move to a powerful sales methodology. Neil Rackham developed SPIN Selling based on research into thousands of sales conversations. SPIN stands for: Situation, Problem, Implication, Need-payoff. The methodology is especially useful in complex or higher-value sales where understanding the customer's requirements is important.",
    },
    {
      id: 'b13-66',
      type: 'cards',
      items: [
        {
          title: 'S — Situation Questions',
          description:
            'Understand the customer\'s current situation. Example: "How does your company currently manage customer enquiries?"',
        },
        {
          title: 'P — Problem Questions',
          description:
            'Identify difficulties or inefficiencies. Example: "Do enquiries sometimes get missed because they are spread across multiple platforms?"',
        },
        {
          title: 'I — Implication Questions',
          description:
            'Understand what those problems cause. Example: "When enquiries are missed, how does that affect your team\'s ability to convert potential customers?"',
        },
        {
          title: 'N — Need-Payoff Questions',
          description:
            'Help the customer explore the value of solving the problem. Example: "If your team could manage all enquiries in one place, what difference would that make to your daily work?"',
        },
      ],
    },
    {
      id: 'b13-67',
      type: 'example',
      company: 'CRM Software',
      title: 'A complete SPIN conversation',
      text: 'Imagine you sell CRM software.\n\n• Salesperson: How does your sales team currently track enquiries?\n• Customer: Mostly through spreadsheets and WhatsApp.\n• Salesperson: Do you sometimes find it difficult to track which salesperson has followed up?\n• Customer: Yes, sometimes we miss follow-ups.\n• Salesperson: What happens when a promising customer does not receive a timely response?\n• Customer: We may lose the opportunity to a competitor.\n• Salesperson: If your team could see every enquiry, its owner and the next follow-up date in one place, would that improve the process?\n• Customer: Yes, it would help us manage opportunities better.\n• Salesperson: Then perhaps we should examine whether a CRM system fits your team\'s workflow.\n\nThis is consultative selling. The salesperson investigates before recommending.',
    },
    {
      id: 'b13-68',
      type: 'note',
      label: 'FOUNDER INSIGHT',
      text: '**Founder insight:** Better questions can create **better sales conversations**.',
    },

    {
      id: 'b13-69',
      type: 'heading',
      level: 2,
      text: '12. The Challenger Sale: Teach, Tailor and Take Control',
    },
    {
      id: 'b13-70',
      type: 'paragraph',
      text: "Now let's explore another influential sales approach. Matthew Dixon and Brent Adamson's *The Challenger Sale* argues that strong sellers in complex B2B situations often bring valuable insights that help customers reconsider their existing assumptions. The approach emphasises teaching, tailoring and taking control of the sales conversation.",
    },
    {
      id: 'b13-71',
      type: 'cards',
      items: [
        {
          title: 'T1 — Teach',
          description:
            'Show the customer something useful they may not have considered. Example: "Many businesses believe their main sales problem is a shortage of leads. But in some cases, they are losing opportunities because enquiries are not followed up consistently."',
        },
        {
          title: 'T2 — Tailor',
          description:
            'Connect your insight to the specific customer\'s situation. Example: "From what you explained, your business receives enquiries from three channels, but the sales team tracks them separately."',
        },
        {
          title: 'T3 — Take Control',
          description:
            'Guide the next steps of the commercial discussion. Example: "Let\'s evaluate your current process, identify the gaps and decide whether our proposed system can solve them within your budget." (Providing structure, clarity and professional direction — not pressuring.)',
        },
      ],
    },
    {
      id: 'b13-72',
      type: 'paragraph',
      text: "When should you use these methods? SPIN Selling is useful when you need to understand complex customer needs. The Challenger approach can be useful when customers need a new perspective on a business problem. Neither approach is a universal formula for every transaction. For a simple retail purchase, a long discovery conversation may be unnecessary. A good salesperson adapts the approach to the customer's situation.",
    },

    {
      id: 'b13-73',
      type: 'heading',
      level: 2,
      text: 'PART 6 — SALES CONVERSATIONS, OBJECTIONS AND NEGOTIATION',
    },
    {
      id: 'b13-74',
      type: 'heading',
      level: 2,
      text: '13. Understanding Customer Objections',
    },
    {
      id: 'b13-75',
      type: 'paragraph',
      text: 'Founder, imagine a potential customer tells your salesperson: "Your product is too expensive." What should the salesperson do? Immediately offer a discount? No. First, understand what the objection means. The customer might be saying: I do not understand the value, I have a cheaper alternative, I do not have enough budget, I am uncertain about the quality, I am not convinced that I need the product, or I am not ready to make a decision. These are different problems. A good salesperson should investigate before responding.',
    },
    {
      id: 'b13-76',
      type: 'table',
      headers: ['Objection', 'What you should investigate'],
      rows: [
        ['Too expensive', 'Value, budget and alternatives'],
        ['Need more time', 'What information is still missing?'],
        ['Not interested', 'Is the solution relevant?'],
        [
          'Already using a competitor',
          'What is working and what is missing?',
        ],
        [
          'Need to discuss internally',
          'Who is involved in the decision?',
        ],
      ],
    },
    {
      id: 'b13-77',
      type: 'list',
      style: 'numbered',
      items: [
        'Listen without interrupting.',
        "Acknowledge the customer's concern.",
        'Ask a clarifying question.',
        'Understand the underlying issue.',
        'Respond with relevant information.',
        'Agree on a suitable next step.',
      ],
    },
    {
      id: 'b13-78',
      type: 'paragraph',
      text: 'Never argue with a customer simply to prove that your product is better.',
    },

    {
      id: 'b13-79',
      type: 'heading',
      level: 2,
      text: '14. Negotiation: Protect Value, Not Just Price',
    },
    {
      id: 'b13-80',
      type: 'paragraph',
      text: 'Negotiation is a structured discussion in which parties attempt to reach mutually acceptable commercial terms. A common mistake among inexperienced founders is reducing the price whenever a customer asks for a discount. That can damage profitability. Before negotiating, understand your minimum acceptable price, contribution margin, delivery costs, customer requirements, scope of work, payment terms, alternatives, and the value of the relationship.',
    },
    {
      id: 'b13-81',
      type: 'example',
      company: 'Website Development Agency',
      title: 'Example: Website development agency',
      text: 'Imagine your agency offers a website project for ₹30,000. A customer says: "Can you complete it for ₹20,000?" You have three choices:\n• Option A: Accept the lower price without changing anything. This may reduce your margin.\n• Option B: Explain why the original price reflects the scope and value.\n• Option C: Offer a smaller package with fewer features, pages or support commitments.\n\nOption C may be a more responsible commercial solution if it preserves delivery quality and makes the scope clear.',
    },
    {
      id: 'b13-82',
      type: 'note',
      label: 'NEGOTIATION RULE',
      text: '**BATNA (Best Alternative to a Negotiated Agreement):** Knowing what you will do if a deal cannot be closed on acceptable terms. You should not accept every deal merely because you are afraid of losing a customer. **A bad deal can create more damage than a lost deal.**',
    },

    {
      id: 'b13-83',
      type: 'heading',
      level: 2,
      text: '15. Closing the Sale',
    },
    {
      id: 'b13-84',
      type: 'paragraph',
      text: 'Closing is the stage where a qualified customer makes a purchasing decision. But closing should not be treated as a magic sentence. A deal is more likely to progress when: the problem is understood, the offering is relevant, the customer understands the value, major concerns are addressed, commercial terms are clear, and the decision process is understood. A simple closing conversation: "Based on our discussion, we have agreed on the required features, delivery timeline and budget. Shall I prepare the final proposal and agreement for your review?" This is clear and professional.',
    },
    {
      id: 'b13-85',
      type: 'cards',
      items: [
        {
          title: 'Summary close',
          description:
            'Summarise the agreed benefits and terms before asking for the next step.',
        },
        {
          title: 'Choice close',
          description:
            'Offer two suitable options when both are genuinely available.',
        },
        {
          title: 'Next-step close',
          description:
            'Agree on a concrete action, such as a demonstration, proposal review or contract discussion.',
        },
      ],
    },
    {
      id: 'b13-86',
      type: 'paragraph',
      text: 'Do not manufacture urgency, invent scarcity or pressure customers into decisions they do not understand.',
    },

    {
      id: 'b13-87',
      type: 'heading',
      level: 2,
      text: 'PART 7 — BUILDING A SALES ORGANISATION',
    },
    {
      id: 'b13-88',
      type: 'heading',
      level: 2,
      text: '16. From Individual Selling to a Sales Team',
    },
    {
      id: 'b13-89',
      type: 'paragraph',
      text: 'Now imagine your business is growing. You cannot personally handle every enquiry, demonstration, negotiation and follow-up. You need a team. But hiring salespeople alone does not create a sales organisation. You need clear responsibilities. A basic sales structure might include:',
    },
    {
      id: 'b13-90',
      type: 'table',
      headers: ['Role', 'Responsibility'],
      rows: [
        [
          'Sales Development Representative',
          'Identify and qualify potential opportunities',
        ],
        [
          'Account Executive',
          'Manage sales conversations and close suitable deals',
        ],
        ['Sales Manager', 'Coach the team and manage performance'],
        [
          'Account Manager',
          'Maintain and grow existing customer relationships',
        ],
        [
          'Customer Success Manager',
          'Help customers achieve value and continue using the offering',
        ],
      ],
    },
    {
      id: 'b13-91',
      type: 'paragraph',
      text: 'In a small startup, one person may perform several of these roles. The structure should develop as the business grows.',
    },

    {
      id: 'b13-92',
      type: 'heading',
      level: 2,
      text: '17. Sales SOPs: Create Repeatable Processes',
    },
    {
      id: 'b13-93',
      type: 'paragraph',
      text: 'SOP means Standard Operating Procedure. It documents how a particular business activity should be performed. A sales SOP might define:',
    },
    {
      id: 'b13-94',
      type: 'list',
      style: 'numbered',
      items: [
        'How leads are received.',
        'How enquiries are recorded.',
        'How leads are qualified.',
        'How sales calls are scheduled.',
        'How demonstrations are conducted.',
        'How proposals are prepared.',
        'How follow-ups are managed.',
        'How deals are marked won or lost.',
        'How customers are handed over after purchase.',
      ],
    },
    {
      id: 'b13-95',
      type: 'paragraph',
      text: 'Why is this important? Because consistency improves management visibility. Without a defined process, each salesperson may follow a completely different method. One person records customer details, another forgets. One follows up on time, another does not. One explains pricing clearly, another makes unauthorised promises. A good SOP reduces avoidable variation and makes training easier.',
    },

    {
      id: 'b13-96',
      type: 'heading',
      level: 2,
      text: "18. CRM: The Sales Organisation's Memory",
    },
    {
      id: 'b13-97',
      type: 'paragraph',
      text: 'CRM stands for Customer Relationship Management. A CRM system helps a business organise customer information, interactions, sales opportunities and follow-up activities. Examples of CRM platforms include: Salesforce, Zoho CRM, HubSpot CRM, and Bigin by Zoho.',
    },
    {
      id: 'b13-98',
      type: 'chips',
      label: 'What should a CRM record?',
      items: [
        'Customer details',
        'Contact history',
        'Lead source',
        'Customer requirements',
        'Opportunity value',
        'Pipeline stage',
        'Follow-up dates',
        'Proposals',
        'Purchase history',
        'Relationship status',
      ],
    },
    {
      id: 'b13-99',
      type: 'paragraph',
      text: 'Imagine a customer contacts your business today. A salesperson records the requirement and schedules a follow-up. The next day, another team member can understand the conversation without asking the customer to repeat everything. That is operational value.',
    },
    {
      id: 'b13-100',
      type: 'note',
      label: 'CRM INSIGHT',
      text: '**CEO insight:** A CRM is not merely software. It is a **management system supported by accurate data and disciplined usage**. Installing a CRM without establishing processes and responsibilities will not automatically improve sales.',
    },

    {
      id: 'b13-101',
      type: 'heading',
      level: 2,
      text: 'PART 8 — SALES PERFORMANCE AND REVENUE MANAGEMENT',
    },
    {
      id: 'b13-102',
      type: 'heading',
      level: 2,
      text: '19. Sales Metrics Every Founder Should Understand',
    },
    {
      id: 'b13-103',
      type: 'paragraph',
      text: 'A CEO should know how to measure sales performance. Here are the important metrics.',
    },
    {
      id: 'b13-104',
      type: 'formula',
      label: 'KEY SALES FORMULAS',
      lines: [
        {
          label: '1. Lead-to-Customer Conversion Rate',
          expression: 'Conversion Rate = (New Customers ÷ Leads) × 100',
          tone: 'blue',
        },
        {
          label: '2. Average Deal Value',
          expression:
            'Average Deal Value = Total Won Deal Value ÷ Number of Won Deals',
          tone: 'blue',
        },
        {
          label: '4. Win Rate',
          expression: 'Win Rate = (Won Deals ÷ (Won + Lost Deals)) × 100',
          tone: 'green',
        },
        {
          label: '5. Customer Acquisition Cost',
          expression: 'CAC = Relevant Acquisition Costs ÷ New Customers',
          tone: 'green',
        },
        {
          label: '6. Sales Growth Rate',
          expression:
            'Sales Growth = ((Current Sales - Previous Sales) ÷ Previous Sales) × 100',
          tone: 'white',
        },
      ],
    },
    {
      id: 'b13-105',
      type: 'list',
      style: 'bullet',
      items: [
        '3. Sales Cycle Length: The average time required to convert an opportunity into a customer.',
        '4. Win Rate Note: Define which opportunities are included. Different businesses may calculate win rate using different pipeline entry rules.',
        '7. Repeat Purchase Rate: The percentage of customers who make more than one purchase within a defined period.',
        '8. Churn Rate: For a subscription business, the percentage of customers lost during a period, calculated using a clearly defined starting customer base.',
        '9. Sales Productivity: Measures the output generated by the sales organisation relative to a chosen resource, such as salesperson, working time or selling cost.',
      ],
    },
    {
      id: 'b13-106',
      type: 'paragraph',
      text: 'A CEO should not measure everything simply because a dashboard can display it. Choose metrics that reveal whether the sales system is healthy.',
    },

    {
      id: 'b13-107',
      type: 'heading',
      level: 2,
      text: '20. Sales Forecasting: Predicting Future Revenue',
    },
    {
      id: 'b13-108',
      type: 'paragraph',
      text: 'A founder must understand the difference between actual revenue and expected revenue. Imagine your sales pipeline contains these opportunities:',
    },
    {
      id: 'b13-109',
      type: 'table',
      headers: ['Opportunity', 'Deal value', 'Estimated probability'],
      rows: [
        ['Company A', '₹1,00,000', '80%'],
        ['Company B', '₹50,000', '60%'],
        ['Company C', '₹2,00,000', '30%'],
      ],
    },
    {
      id: 'b13-110',
      type: 'formula',
      label: 'PROBABILITY-WEIGHTED PIPELINE FORECAST',
      lines: [
        {
          label: 'Weighted Deals',
          expression:
            'Company A: ₹80,000  |  Company B: ₹30,000  |  Company C: ₹60,000',
          tone: 'blue',
        },
        {
          label: 'Total Weighted Pipeline',
          expression: '₹80,000 + ₹30,000 + ₹60,000 = ₹1,70,000',
          tone: 'green',
        },
      ],
    },
    {
      id: 'b13-111',
      type: 'paragraph',
      text: 'This is not guaranteed revenue. It is a planning estimate based on assumed probabilities. Actual forecasting should consider historical win rates, deal stage, customer behaviour, timing, seasonality and management judgment.',
    },
    {
      id: 'b13-112',
      type: 'note',
      label: 'FORECASTING LESSON',
      text: '**CEO lesson:** A sales pipeline is **not cash in the bank**. Never spend future expected revenue as if it has already been collected.',
    },

    {
      id: 'b13-113',
      type: 'heading',
      level: 2,
      text: 'PART 9 — GROWING REVENUE FROM EXISTING CUSTOMERS',
    },
    {
      id: 'b13-114',
      type: 'heading',
      level: 2,
      text: '21. Upselling and Cross-Selling',
    },
    {
      id: 'b13-115',
      type: 'paragraph',
      text: 'Acquiring customers is important, but businesses can also grow by serving existing customers more effectively. Two useful techniques are upselling and cross-selling.',
    },
    {
      id: 'b13-116',
      type: 'compare',
      leftTitle: 'Upselling',
      leftTone: 'blue',
      leftItems: [
        'Helping a customer choose a higher-value or more capable version of an offering when it genuinely fits their needs.',
        'Example: A customer chooses a basic software plan; their requirements later grow, and they move to a professional plan with additional functionality.',
      ],
      rightTitle: 'Cross-Selling',
      rightTone: 'green',
      rightItems: [
        "Offering a complementary product or service that is relevant to the customer's needs.",
        'Example: A customer purchasing a laptop may also need a compatible laptop bag or an extended warranty.',
      ],
    },
    {
      id: 'b13-117',
      type: 'paragraph',
      text: 'Both techniques must be relevant and transparent. Selling unnecessary products to increase the bill may generate short-term revenue but damage long-term trust.',
    },

    {
      id: 'b13-118',
      type: 'heading',
      level: 2,
      text: '22. Customer Success and Post-Sale Management',
    },
    {
      id: 'b13-119',
      type: 'paragraph',
      text: 'A business does not finish its responsibility when a customer pays. Think about a software company: A customer purchases its product but cannot understand how to use it, receives no training and struggles to get support. Will the customer renew? Probably not. Customer success focuses on helping customers achieve the outcomes they expected from the product or service.',
    },
    {
      id: 'b13-120',
      type: 'chips',
      label: 'Important activities include:',
      items: [
        'Customer onboarding',
        'Product training',
        'Usage monitoring',
        'Regular feedback',
        'Problem resolution',
        'Renewal management',
        'Customer education',
        'Expansion opportunities',
      ],
    },
    {
      id: 'b13-121',
      type: 'paragraph',
      text: 'This is where sales and customer success must work together. A sales team should not promise features or outcomes that the delivery team cannot provide. A successful sale is one that creates a sustainable customer relationship.',
    },

    {
      id: 'b13-122',
      type: 'heading',
      level: 2,
      text: 'PART 10 — REAL BUSINESS LESSONS',
    },
    {
      id: 'b13-123',
      type: 'example',
      company: 'Salesforce',
      title:
        '23. Case Study: Salesforce — Selling a Continuing Customer Relationship',
      text: 'Consider Salesforce. Salesforce built its business around cloud-based customer relationship management software and expanded into a wider enterprise software ecosystem. A subscription-based software business must do more than win an initial purchase. It must continue to deliver value so that customers have reasons to renew and expand their usage.\n\nWhat should a founder learn?\n• 1. The first sale is the beginning of a customer relationship.\n• 2. Customer onboarding affects the experience.\n• 3. Product adoption matters.\n• 4. Renewals influence recurring revenue.\n• 5. Customer needs can evolve over time.\n\nThis is why a company selling subscription software needs strong coordination between sales, product, customer success and support.',
    },
    {
      id: 'b13-124',
      type: 'example',
      company: 'Asian Paints',
      title:
        '24. Case Study: Asian Paints — Distribution as a Growth Capability',
      text: 'Now let\'s look at an Indian business. Asian Paints built a large business through more than product promotion alone. Its corporate reporting discusses distribution reach, dealer relationships, technology and supply chain capabilities as important elements of its business operations.\n\nWhat should you learn? A business may have an excellent product, but customers must be able to access it. For a company operating in a wide geographic market, distribution and channel relationships can influence customer acquisition and availability.\n\nThis illustrates a crucial point: Sales is not always about convincing one customer. Sometimes it is about building a system that makes the product available to thousands of customers.',
    },
    {
      id: 'b13-125',
      type: 'example',
      company: 'Amazon',
      title: '25. Case Study: Amazon — The Importance of Customer Experience',
      text: 'Amazon operates a large e-commerce business where customer experience, product availability, fulfilment and convenience influence purchasing decisions. Amazon\'s annual reports discuss customer focus, selection, price, convenience and investment in fulfilment and technology.\n\nWhat should you learn?\n• Make the purchasing process convenient.\n• Reduce unnecessary friction.\n• Maintain reliable delivery.\n• Understand customer expectations.\n• Use technology to support the customer experience.\n\nThe broader lesson is that customer acquisition and sales conversion are influenced by the complete buying experience, not just the salesperson\'s conversation.',
    },

    {
      id: 'b13-126',
      type: 'heading',
      level: 2,
      text: "PART 11 — SALES LEADERSHIP AND THE CEO'S DASHBOARD",
    },
    {
      id: 'b13-127',
      type: 'heading',
      level: 2,
      text: '26. What Should a CEO Review Every Week?',
    },
    {
      id: 'b13-128',
      type: 'paragraph',
      text: 'Founder, imagine you are managing a company with five salespeople. You do not need to listen to every call or personally handle every customer. But you must understand whether the sales organisation is performing. A weekly sales review might include:',
    },
    {
      id: 'b13-129',
      type: 'table',
      headers: ['Area', 'Management question'],
      rows: [
        [
          'Lead generation',
          'How many qualified leads entered the pipeline?',
        ],
        ['Pipeline', 'What is the value of active opportunities?'],
        ['Conversion', 'Where are we losing opportunities?'],
        ['Follow-up', 'Which important customers need action?'],
        ['Revenue', 'What has actually been closed and collected?'],
        ['Forecast', 'What revenue is realistically expected?'],
        ['Retention', 'Which customers are at risk?'],
        ['Team', 'What training or support is required?'],
      ],
    },
    {
      id: 'b13-130',
      type: 'heading',
      level: 3,
      text: 'KRA and KPI',
    },
    {
      id: 'b13-131',
      type: 'paragraph',
      text: 'KRA means Key Result Area — it describes an important area of responsibility. KPI means Key Performance Indicator — it measures performance within that area.',
    },
    {
      id: 'b13-132',
      type: 'table',
      headers: ['Sales role', 'KRA', 'Possible KPI'],
      rows: [
        [
          'Sales representative',
          'Qualified opportunities',
          'Qualified opportunities created',
        ],
        ['Account executive', 'Deal conversion', 'Win rate'],
        ['Sales manager', 'Team performance', 'Team revenue attainment'],
        ['Account manager', 'Customer retention', 'Renewal rate'],
      ],
    },
    {
      id: 'b13-133',
      type: 'paragraph',
      text: 'Avoid setting unrealistic targets simply to motivate employees. Targets should consider market opportunity, territory, experience, available resources and historical performance.',
    },

    {
      id: 'b13-134',
      type: 'heading',
      level: 2,
      text: '27. Sales Incentives and Ethical Leadership',
    },
    {
      id: 'b13-135',
      type: 'paragraph',
      text: 'Sales incentives can influence employee behaviour. If you reward employees only for the number of transactions, they may prioritise volume over customer suitability. If you reward only revenue, they may offer excessive discounts to close deals. A better incentive system can consider:',
    },
    {
      id: 'b13-136',
      type: 'chips',
      items: [
        'Revenue quality',
        'Contribution margin',
        'Customer satisfaction',
        'Retention',
        'Compliance',
        'Sales process discipline',
        'Individual and team performance',
      ],
    },
    {
      id: 'b13-137',
      type: 'note',
      label: 'LEADERSHIP RULE',
      text: 'The exact balance depends on the business model. A CEO must remember: **A sales team should not be rewarded for creating future customer problems just to achieve today\'s target.**',
    },

    {
      id: 'b13-138',
      type: 'heading',
      level: 2,
      text: 'PART 12 — THE EPEEX SALES OPERATING FRAMEWORK',
    },
    {
      id: 'b13-139',
      type: 'heading',
      level: 2,
      text: '28. The EPEEX R.E.V.E.N.U.E. Framework',
    },
    {
      id: 'b13-140',
      type: 'paragraph',
      text: 'Now I want to introduce an original EPEEX framework that connects the concepts from this module into a practical sales operating system. This is our learning framework, not a published academic model.',
    },
    {
      id: 'b13-141',
      type: 'cards',
      items: [
        {
          title: 'R — Research',
          description:
            'Understand the target market, customer needs and buying behaviour.',
        },
        {
          title: 'E — Engage',
          description:
            'Reach potential customers through relevant acquisition channels.',
        },
        {
          title: 'V — Validate',
          description:
            'Qualify opportunities and establish whether a genuine need exists.',
        },
        {
          title: 'E — Explain Value',
          description:
            "Demonstrate how your offering addresses the customer's problem.",
        },
        {
          title: 'N — Negotiate',
          description: 'Agree on suitable scope, pricing and commercial terms.',
        },
        {
          title: 'U — Understand the Relationship',
          description:
            'Manage onboarding, customer feedback, retention and repeat opportunities.',
        },
        {
          title: 'E — Expand',
          description:
            'Develop suitable referrals, cross-selling, upselling and customer growth opportunities.',
        },
      ],
    },
    {
      id: 'b13-142',
      type: 'flow',
      title: 'Use it as a checklist for managing the customer journey:',
      steps: [
        { label: 'Research' },
        { label: 'Engage' },
        { label: 'Validate' },
        { label: 'Explain' },
        { label: 'Negotiate' },
        { label: 'Understand' },
        { label: 'Expand' },
      ],
    },

    {
      id: 'b13-143',
      type: 'heading',
      level: 2,
      text: 'PART 13 — FOUNDER CHALLENGE: Build Your First Sales & Acquisition System',
    },
    {
      id: 'b13-144',
      type: 'callout',
      variant: 'application',
      title: 'Founder Challenge — Build Your First Sales & Acquisition System',
      text: 'Now, Founder, I want you to think like a CEO. Imagine that you have launched a small business with a product or service, a limited budget and the ambition to generate consistent revenue. Your task is to build a sales system rather than simply write a few sales messages.\n\n• Task 1 — Define Your Customer: What product or service are you selling? Who is your target customer? What problem are you solving? Why would the customer purchase from you?\n• Task 2 — Design Your Acquisition Strategy: Choose at least three acquisition channels and explain why each channel is appropriate for your target customer.\n• Task 3 — Build a Sales Pipeline: Define your sales stages from first contact to completed purchase and decide what information must be recorded at each stage.\n• Task 4 — Practise a Sales Conversation: Write a short customer conversation using SPIN Selling (one Situation, one Problem, one Implication, and one Need-payoff question).\n• Task 5 — Apply the RRR Model: Explain how your business will retain customers, encourage repeat purchases, and generate genuine referrals.\n• Task 6 — Create Your Sales Dashboard: Choose at least five metrics relevant to your business and explain what each measures and why it matters.\n• Task 7 — Design Your Sales SOP: Write a simple process that another salesperson could follow (lead recording, qualification, follow-up, proposal, closing and customer handover).\n• Final Submission: Create a document titled "My First Sales & Customer Acquisition Strategy" including your customer profile, acquisition channels, sales pipeline, SPIN conversation, RRR plan, dashboard and sales SOP.',
    },

    {
      id: 'b13-145',
      type: 'heading',
      level: 2,
      text: 'FINAL FOUNDER PERSPECTIVE',
    },
    {
      id: 'b13-146',
      type: 'paragraph',
      text: 'Founder, I want to close this module with a CEO-level lesson. When a business is small, the founder often becomes the salesperson. You find customers, explain the product, negotiate prices, collect payments and manage relationships. That is normal in the early stages. But as the business grows, you must change your role. You must move from personally chasing every opportunity to designing a system that helps the organisation consistently identify, serve and retain suitable customers.',
    },
    {
      id: 'b13-147',
      type: 'note',
      label: 'CEO TRUTH',
      text: 'One final thought: **A salesperson may close a deal. A sales system creates repeatable performance. A customer-focused organisation creates long-term business value.**',
    },
    {
      id: 'b13-148',
      type: 'paragraph',
      text: 'Your ambition should not be to close every sale personally. Your ambition should be to build a business that knows how to find the right customers, create genuine value, earn their trust and maintain profitable relationships. That is how a founder begins thinking like a CEO.',
    },
    {
      id: 'b13-149',
      type: 'paragraph',
      text: "You have now completed Module 13 — Sales & Acquisition. In our next module, we will move into one of the most important responsibilities of a business owner: understanding the money behind every business decision — **Module 14 — Financial Literacy & Accounting.** I'll see you in the next module, Founder!",
    },
  ],
  summary: [
    'Sales begins with understanding the customer.',
    'Customer acquisition requires a defined process.',
    'A sales funnel helps identify conversion problems.',
    'A pipeline helps managers monitor actual opportunities.',
    "Rahul Malodia's RRR model highlights Retain, Repeat and Referral.",
    'SPIN Selling teaches you to ask better questions.',
    'The Challenger Sale encourages insight-led customer conversations.',
    'Negotiation should protect value and commercial sustainability.',
    'CRM and SOPs make sales processes more organised.',
    'Customer success and retention support long-term business value.',
    'Sales forecasting must distinguish expected revenue from actual revenue.',
    'A CEO must build a sales organisation, not depend on one salesperson.',
  ],
  references: [],
};
