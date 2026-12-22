import { Lesson } from '../../types';

export const MODULE_15_CONTENT: Partial<Lesson> = {
  title:
    'Financial Management: Learn to Manage Money. Build a Financially Strong Business.',
  contentBlocks: [
    {
      id: 'b15-0',
      type: 'objectives',
      items: [
        'Make the three major financial decisions: Investment, Financing, and Liquidity.',
        'Use budgeting, forecasting, and scenario planning to give every rupee a purpose.',
        'Manage cash flow, burn rate, runway, working capital, and the Cash Conversion Cycle.',
        'Distinguish Capital Expenditure (CapEx) from Operating Expenditure (OpEx).',
        'Evaluate long-term investments using Payback Period, NPV, IRR, Profitability Index, and Sensitivity Analysis.',
        'Compare funding sources (Bootstrapping, Debt, Equity, Retained Earnings, Grants), Cost of Capital (WACC), and Financial Risks.',
        'Monitor financial KPIs, perform budgetary control, and apply the EPEEX C.A.P.I.T.A.L. framework.',
      ],
    },
    {
      id: 'b15-1',
      type: 'heading',
      level: 2,
      text: 'Welcome Back, Founder!',
    },
    {
      id: 'b15-2',
      type: 'paragraph',
      text: "Hello Founder! I'm Satyajit Das, and welcome back to EPEEX. In our previous module, Financial Literacy & Accounting, we learned how to understand financial statements, record transactions, calculate profit and interpret the financial position of a business. But understanding your financial statements is only the beginning.",
    },
    {
      id: 'b15-3',
      type: 'paragraph',
      text: 'Now imagine you are running a company. You have ₹20 lakh available. You want to launch a new product, hire employees, purchase equipment, expand into another city and invest in marketing. You cannot do everything at once. So, what should you fund first? Should you use your own money, take a loan or bring in an investor? How much cash should you keep aside? And how will you know whether an investment is actually worth making? These are financial management decisions.',
    },
    {
      id: 'b15-4',
      type: 'note',
      label: 'CORE DEFINITION',
      text: '**Financial management is the process of planning, raising, allocating, monitoring and controlling money to achieve business objectives while managing financial risk.** A founder must understand not only where the money went, but also where it should go next.',
    },

    {
      id: 'b15-5',
      type: 'heading',
      level: 2,
      text: '1. The Three Major Financial Decisions',
    },
    {
      id: 'b15-6',
      type: 'paragraph',
      text: 'Most business financial decisions can be understood through three important areas.',
    },
    {
      id: 'b15-7',
      type: 'cards',
      items: [
        {
          title: 'A. Investment Decision',
          description:
            'Where should the business invest its money? (Purchasing machinery, developing a new product, opening another branch, building technology infrastructure, investing in distribution and marketing.) Key question: Will this investment generate enough future value to justify its cost and risk?',
        },
        {
          title: 'B. Financing Decision',
          description:
            'Where will the money come from? (Personal savings/founder capital, retained profits, bank loans, private investors, venture capital, eligible government schemes.) Key question: What is the right way to finance the business without creating unnecessary financial pressure?',
        },
        {
          title: 'C. Liquidity Decision',
          description:
            'Will the business have enough available cash to pay its short-term obligations? A company may report a profit but struggle to pay salaries, suppliers or rent if invoices are unpaid. Key question: Can the business meet its financial commitments when they become due?',
        },
      ],
    },
    {
      id: 'b15-8',
      type: 'note',
      label: 'DECISION SUMMARY',
      text: '**Remember:** Investment decisions determine **where money goes**, financing decisions determine **where money comes from**, and liquidity decisions determine **whether the business can keep operating**.',
    },

    {
      id: 'b15-9',
      type: 'heading',
      level: 2,
      text: '2. Financial Planning: Give Every Rupee a Purpose',
    },
    {
      id: 'b15-10',
      type: 'paragraph',
      text: 'Financial planning means estimating how much money your business will need, when it will need it and how those funds will be used. Consider a small D2C skincare startup whose founder has ₹10 lakh available.',
    },
    {
      id: 'b15-11',
      type: 'table',
      headers: ['Planned activity', 'Budget'],
      rows: [
        ['Product development', '₹2,00,000'],
        ['Initial inventory', '₹2,50,000'],
        ['Marketing', '₹1,50,000'],
        ['Website and technology', '₹75,000'],
        ['Operations and logistics', '₹1,00,000'],
        ['Emergency reserve', '₹2,25,000'],
        ['Total', '₹10,00,000'],
      ],
    },
    {
      id: 'b15-12',
      type: 'paragraph',
      text: 'This is an illustrative allocation, not a universal budget. The important lesson is that a founder should not spend the entire available capital simply because it is available.',
    },
    {
      id: 'b15-13',
      type: 'cards',
      items: [
        {
          title: 'Budgeting',
          description:
            'A financial plan that sets expected income and spending for a specific period.',
        },
        {
          title: 'Forecasting',
          description:
            'An estimate of what may actually happen based on current information, trends and assumptions.',
        },
        {
          title: 'Scenario planning',
          description:
            'Preparing for different possible outcomes: Best case (sales grow faster than expected), Base case (sales grow according to forecast), Worst case (sales fall, costs increase or payments get delayed).',
        },
      ],
    },
    {
      id: 'b15-14',
      type: 'paragraph',
      text: 'A responsible founder does not plan only for success. A responsible founder prepares for uncertainty.',
    },

    {
      id: 'b15-15',
      type: 'heading',
      level: 2,
      text: '3. Cash Flow, Burn Rate and Runway',
    },
    {
      id: 'b15-16',
      type: 'paragraph',
      text: 'One of the biggest mistakes founders make is confusing profit with cash. Imagine your business sells ₹5 lakh worth of products in a month, however customers and distributors have paid only ₹2 lakh so far. Your accounting records may show revenue of ₹5 lakh, but your bank account has received only ₹2 lakh from those sales. You still have to pay your employees, suppliers, rent and other expenses. That is why cash flow management is essential.',
    },
    {
      id: 'b15-17',
      type: 'cards',
      items: [
        {
          title: 'Cash inflow',
          description:
            'Money entering the business. Examples: Customer payments, loans, investment capital and asset sales.',
        },
        {
          title: 'Cash outflow',
          description:
            'Money leaving the business. Examples: Salaries, rent, inventory purchases, loan repayments and marketing expenses.',
        },
        {
          title: 'Net cash flow',
          description:
            'Net Cash Flow = Total Cash Inflows − Total Cash Outflows.',
        },
      ],
    },
    {
      id: 'b15-18',
      type: 'formula',
      label: 'CASH FLOW, BURN RATE & RUNWAY',
      lines: [
        {
          label: 'Net Cash Flow',
          expression:
            'Net Cash Flow = Total Cash Inflows − Total Cash Outflows',
          tone: 'blue',
        },
        {
          label: 'Net Monthly Burn (₹4L expenses − ₹2.5L receipts)',
          expression: 'Net Monthly Cash Burn = ₹1.5 lakh / month',
          tone: 'blue',
        },
        {
          label: 'Runway Formula',
          expression: 'Runway = Available Cash ÷ Monthly Net Cash Burn',
          tone: 'green',
        },
        {
          label: 'Runway Example (₹12L ÷ ₹1.5L)',
          expression: '₹12,00,000 ÷ ₹1,50,000 = 8 months',
          tone: 'green',
        },
      ],
    },
    {
      id: 'b15-19',
      type: 'note',
      label: 'FOUNDER INSIGHT',
      text: '**Founder insight:** Runway is not a guarantee. Sales, costs, delayed payments and unexpected expenses can change it. **Review it regularly.**',
    },

    {
      id: 'b15-20',
      type: 'heading',
      level: 2,
      text: '4. Working Capital Management',
    },
    {
      id: 'b15-21',
      type: 'paragraph',
      text: 'A business needs money not only to purchase long-term assets but also to operate every day. This is where working capital becomes important. Current assets generally include cash and bank balances, inventory, trade receivables, and other short-term assets. Current liabilities generally include trade payables, short-term borrowings, outstanding expenses, and other obligations due in the short term.',
    },
    {
      id: 'b15-22',
      type: 'table',
      headers: ['Item (Electronics Distributor Example)', 'Amount'],
      rows: [
        ['Cash', '₹2,00,000'],
        ['Inventory', '₹4,00,000'],
        ['Customer receivables', '₹3,00,000'],
        ['Total current assets', '₹9,00,000'],
        ['Supplier payables', '₹3,00,000'],
        ['Short-term obligations', '₹1,00,000'],
        ['Total current liabilities', '₹4,00,000'],
      ],
    },
    {
      id: 'b15-23',
      type: 'formula',
      label: 'WORKING CAPITAL & CASH CONVERSION CYCLE',
      lines: [
        {
          label: 'Working Capital',
          expression: 'Working Capital = Current Assets − Current Liabilities',
          tone: 'blue',
        },
        {
          label: 'Net Working Capital Example',
          expression: '₹9,00,000 − ₹4,00,000 = ₹5,00,000',
          tone: 'green',
        },
        {
          label: 'Cash Conversion Cycle (CCC)',
          expression: 'CCC = Inventory Days + Receivable Days − Payable Days',
          tone: 'blue',
        },
        {
          label: 'CCC Example (40 + 20 − 15)',
          expression: 'CCC = 45 days tied up in operating cycle',
          tone: 'white',
        },
      ],
    },
    {
      id: 'b15-24',
      type: 'paragraph',
      text: 'Positive working capital can support daily operations, but it does not automatically mean the business is financially healthy. Inventory may be difficult to sell and receivables may be collected late. A shorter cash conversion cycle can improve liquidity, provided the business does not damage customer relationships or supplier arrangements. **Think like a founder:** Can you collect customer payments faster, reduce unnecessary inventory or negotiate reasonable supplier payment terms?',
    },

    {
      id: 'b15-25',
      type: 'heading',
      level: 2,
      text: '5. Capital Expenditure vs Operating Expenditure',
    },
    {
      id: 'b15-26',
      type: 'paragraph',
      text: 'Not every business expense serves the same purpose.',
    },
    {
      id: 'b15-27',
      type: 'compare',
      leftTitle: 'Capital Expenditure (CapEx)',
      leftTone: 'blue',
      leftItems: [
        'Money spent to purchase, improve or maintain long-term assets that support the business over multiple periods.',
        'Examples: Machinery, Factory equipment, Vehicles, Office infrastructure, Certain long-term technology assets.',
      ],
      rightTitle: 'Operating Expenditure (OpEx)',
      rightTone: 'green',
      rightItems: [
        'Money spent on regular business operations.',
        'Examples: Salaries, Rent, Electricity, Advertising, Software subscriptions, Routine maintenance.',
      ],
    },
    {
      id: 'b15-28',
      type: 'paragraph',
      text: 'Practical example: A manufacturing startup spends ₹8 lakh on a production machine (CapEx), ₹60,000 monthly on rent and utilities (OpEx), and ₹1 lakh monthly on salaries (OpEx). Why does this distinction matter? Because CapEx and OpEx can affect financial statements, taxes, cash flow and investment decisions differently. The exact accounting and tax treatment depends on applicable rules and the nature of the expense.',
    },

    {
      id: 'b15-29',
      type: 'heading',
      level: 2,
      text: '6. Capital Budgeting: Should You Make the Investment?',
    },
    {
      id: 'b15-30',
      type: 'paragraph',
      text: "Capital budgeting is the process of evaluating long-term investment proposals (buy new equipment, build a new warehouse, launch another product, expand into a new market, automate an existing process). Let's understand five important evaluation methods.",
    },
    {
      id: 'b15-31',
      type: 'cards',
      items: [
        {
          title: 'A. Payback Period',
          description:
            'Measures how long it takes to recover the initial investment from cash inflows (₹12L ÷ ₹6L/yr = 2 years). Easy to understand, but ignores time value of money and post-payback cash flows.',
        },
        {
          title: 'B. Net Present Value (NPV)',
          description:
            'NPV = Present Value of Future Cash Flows − Initial Investment. Example: ₹12L investment, ₹6L/yr for 3 years at 12% → PV ≈ ₹14.41L → NPV ≈ ₹2.41L. Positive NPV suggests value creation above required return.',
        },
        {
          title: 'C. Internal Rate of Return (IRR)',
          description:
            "The discount rate at which NPV becomes zero (implied annualised return). Attractive when IRR > required return, though IRR can mislead when comparing projects of different sizes or durations — NPV is generally more useful.",
        },
        {
          title: 'D. Profitability Index (PI)',
          description:
            'PI = Present Value of Future Cash Inflows ÷ Initial Investment. A PI greater than 1 indicates positive NPV under the same assumptions.',
        },
        {
          title: 'E. Sensitivity and Scenario Analysis',
          description:
            'Sensitivity analysis tests changing one assumption (e.g., +15% raw material cost, −20% sales volume, 6-month delay, lower selling price). Scenario analysis tests best-case, base-case, and worst-case combinations.',
        },
      ],
    },
    {
      id: 'b15-32',
      type: 'note',
      label: 'INVESTMENT QUESTION',
      text: '**A smart founder does not ask only, "How much can I earn?"** The founder also asks, **"What could make this investment fail?"**',
    },

    {
      id: 'b15-33',
      type: 'heading',
      level: 2,
      text: '7. Financial Sources: Where Should Your Business Get Money?',
    },
    {
      id: 'b15-34',
      type: 'paragraph',
      text: 'A business needs capital at different stages. However, every funding source comes with different costs, responsibilities and risks.',
    },
    {
      id: 'b15-35',
      type: 'cards',
      items: [
        {
          title: 'A. Bootstrapping',
          description:
            'Using personal savings and business revenue. Advantages: ownership control, less investor dependence, financial discipline. Limitations: limited capital, slower growth, personal exposure.',
        },
        {
          title: 'B. Debt Financing',
          description:
            'Bank loans, business loans, working capital facilities. Advantages: founders retain ownership, planned repayment. Limitations: interest/repayment obligations, cash flow pressure, default risk.',
        },
        {
          title: 'C. Equity Financing',
          description:
            'Angel investors, venture capital, strategic investors. Advantages: no scheduled loan repayment, investor experience & networks. Limitations: ownership dilution, shared decision-making, reporting.',
        },
        {
          title: 'D. Retained Earnings',
          description:
            'Using profits generated by the business instead of distributing all profits to owners — funding equipment, product development, hiring, and expansion.',
        },
        {
          title: 'E. Grants and Government Support',
          description:
            'Eligible businesses may explore Startup India and relevant central or state government schemes, incubators and grants. Check eligibility and terms from official sources.',
        },
      ],
    },
    {
      id: 'b15-36',
      type: 'table',
      headers: ['Factor', 'Debt', 'Equity'],
      rows: [
        ['Ownership dilution', 'Generally no', 'Yes'],
        ['Repayment', 'Required', 'No fixed loan repayment'],
        ['Interest', 'Usually applicable', 'Not like loan interest'],
        ['Control', 'Depends on loan terms', 'Investors may receive rights'],
        ['Main risk', 'Repayment pressure', 'Ownership and control dilution'],
      ],
    },
    {
      id: 'b15-37',
      type: 'paragraph',
      text: 'There is no universal answer. A stable business with predictable cash flows may be better positioned to manage debt. A high-growth startup with uncertain early revenue may consider equity, depending on its objectives and terms. The founder must understand the total cost of capital, not just the amount raised.',
    },

    {
      id: 'b15-38',
      type: 'heading',
      level: 2,
      text: '8. Cost of Capital: What Does Money Really Cost?',
    },
    {
      id: 'b15-39',
      type: 'paragraph',
      text: 'Capital is never truly free. If you borrow money, you pay interest. If you raise equity, you give investors a share of future ownership and value. If you use your own savings, you give up the opportunity to use that money elsewhere. This is the idea of **cost of capital** — the return expected by providers of capital for the risk they take.',
    },
    {
      id: 'b15-40',
      type: 'formula',
      label: 'WEIGHTED AVERAGE COST OF CAPITAL (WACC)',
      lines: [
        {
          label: 'Formula',
          expression: 'WACC = (E/V × Re) + (D/V × Rd × (1 − T))',
          tone: 'blue',
        },
        {
          label: 'Variables',
          expression:
            'E = Equity, D = Debt, V = D + E, Re = Cost of equity, Rd = Cost of debt, T = Corporate tax rate',
          tone: 'white',
        },
      ],
    },
    {
      id: 'b15-41',
      type: 'paragraph',
      text: "This formula is a simplified version of the conventional after-tax WACC calculation. Actual calculations require appropriate assumptions and tax treatment. Why should a founder understand WACC? Because it helps evaluate whether a proposed investment is expected to generate sufficient returns relative to the cost and risk of financing it. Do not blindly use a company's WACC for every project — a project with significantly different risk may require a different evaluation rate.",
    },

    {
      id: 'b15-42',
      type: 'heading',
      level: 2,
      text: '9. Financial Risk Management',
    },
    {
      id: 'b15-43',
      type: 'paragraph',
      text: "Every business faces financial risks. The founder's job is not to eliminate every risk — it is to identify, understand and manage important risks.",
    },
    {
      id: 'b15-44',
      type: 'cards',
      items: [
        {
          title: '1. Liquidity Risk',
          description:
            'The business cannot meet its short-term payment obligations on time.',
        },
        {
          title: '2. Credit Risk',
          description:
            'Customers or other borrowers fail to pay money owed to the business.',
        },
        {
          title: '3. Market Risk',
          description:
            'Changes in prices, interest rates, exchange rates or other market conditions affect financial performance.',
        },
        {
          title: '4. Interest Rate Risk',
          description:
            'Changes in interest rates increase borrowing costs or reduce the value of financial positions.',
        },
        {
          title: '5. Currency Risk',
          description:
            'A business that imports or exports may face losses when exchange rates change.',
        },
        {
          title: '6. Concentration Risk',
          description:
            'The business depends heavily on one customer, supplier, product or revenue source.',
        },
      ],
    },
    {
      id: 'b15-45',
      type: 'chips',
      label: 'Build financial protection — a practical founder should:',
      items: [
        'Maintain an appropriate cash reserve',
        'Monitor customer payment delays',
        'Avoid unnecessary borrowing',
        'Review major contracts',
        'Maintain accurate financial records',
        'Track supplier and customer concentration',
        'Prepare alternative operating plans',
        'Use insurance where appropriate',
        'Review financial performance regularly',
      ],
    },
    {
      id: 'b15-46',
      type: 'paragraph',
      text: 'A business that grows without managing risk can become financially fragile.',
    },

    {
      id: 'b15-47',
      type: 'heading',
      level: 2,
      text: '10. Financial KPIs Every Founder Should Monitor',
    },
    {
      id: 'b15-48',
      type: 'paragraph',
      text: 'A founder does not need to analyse hundreds of numbers every day. Start with a small financial dashboard.',
    },
    {
      id: 'b15-49',
      type: 'table',
      headers: ['KPI', 'What it tells you'],
      rows: [
        ['Revenue Growth', 'How quickly revenue is changing'],
        ['Gross Profit Margin', 'Profit remaining after cost of goods sold'],
        ['Operating Profit Margin', 'Profitability from core operations'],
        ['Net Profit Margin', 'Net profit as a percentage of revenue'],
        ['Operating Cash Flow', 'Cash generated or consumed by operations'],
        ['Current Ratio', 'Current assets compared with current liabilities'],
        ['Debt-to-Equity', 'Relationship between debt and equity'],
        ['CAC', 'Cost of acquiring a customer'],
        [
          'Customer Lifetime Value',
          'Estimated economic value of a customer relationship',
        ],
        [
          'Cash Runway',
          'How long available cash may last at the current net burn',
        ],
      ],
    },
    {
      id: 'b15-50',
      type: 'formula',
      label: 'CAC & LTV FORMULAS',
      lines: [
        {
          label: 'CAC Formula',
          expression:
            'CAC = Relevant Customer Acquisition Expenses ÷ New Customers Acquired',
          tone: 'blue',
        },
        {
          label: 'CAC Example (₹60,000 ÷ 300)',
          expression: 'CAC = ₹200 per customer',
          tone: 'green',
        },
        {
          label: 'Simplified LTV',
          expression:
            'LTV = Average Contribution per Purchase × Expected Number of Purchases',
          tone: 'white',
        },
      ],
    },
    {
      id: 'b15-51',
      type: 'note',
      label: 'UNIT ECONOMICS',
      text: '**Founder insight:** Acquiring customers is not enough. The business must understand whether **customer relationships generate sustainable economic value**.',
    },

    {
      id: 'b15-52',
      type: 'heading',
      level: 2,
      text: '11. Budgetary Control: Plan vs Actual',
    },
    {
      id: 'b15-53',
      type: 'paragraph',
      text: 'A budget is useful only when the business checks whether actual performance is matching the plan. Imagine your company has allocated ₹1,00,000 for monthly marketing.',
    },
    {
      id: 'b15-54',
      type: 'table',
      headers: ['Item', 'Amount'],
      rows: [
        ['Planned marketing budget', '₹1,00,000'],
        ['Actual marketing spending', '₹1,30,000'],
        ['Difference', '₹30,000 above budget'],
      ],
    },
    {
      id: 'b15-55',
      type: 'list',
      style: 'bullet',
      items: [
        'Why did spending exceed the budget?',
        'Did the extra spending generate more customers?',
        'Did customer acquisition cost increase?',
        'Did the campaign produce profitable sales?',
        "Should the next month's budget change?",
      ],
    },
    {
      id: 'b15-56',
      type: 'paragraph',
      text: 'This is called budgetary control. Do not assume that spending above budget is always bad or spending below budget is always good. Understand the business outcome behind the difference.',
    },

    {
      id: 'b15-57',
      type: 'heading',
      level: 2,
      text: '12. Learn from Business Decisions',
    },
    {
      id: 'b15-58',
      type: 'paragraph',
      text: 'Financial management becomes easier to understand when we examine how different business models handle capital and cash.',
    },
    {
      id: 'b15-59',
      type: 'example',
      company: 'D-Mart',
      title: 'Case Study A: D-Mart — Operational Discipline',
      text: 'D-Mart is widely studied for its retail operating model, including cost-conscious operations and inventory discipline. The lesson for founders is not simply to copy its pricing — it is to understand how purchasing, inventory, store operations and cost control work together. A retailer cannot build a sustainable low-price model if its operating costs and inventory decisions are poorly managed.',
    },
    {
      id: 'b15-60',
      type: 'example',
      company: 'Zerodha',
      title: 'Case Study B: Zerodha — Capital Efficiency',
      text: 'Zerodha is an important Indian example of a business that built a large financial services platform with a strong focus on technology and cost efficiency. The lesson is to think carefully about how technology can reduce the cost of serving customers. A founder should ask: Can technology improve service quality while reducing the cost per customer?',
    },
    {
      id: 'b15-61',
      type: 'example',
      company: 'Amazon',
      title: 'Case Study C: Amazon — Long-Term Investment',
      text: "Amazon's history illustrates the importance of reinvesting in infrastructure, technology, logistics and customer experience. The lesson is that long-term investments may support future growth, but they must be evaluated carefully. A founder should not confuse spending heavily with building long-term value.",
    },
    {
      id: 'b15-62',
      type: 'note',
      label: 'CAPITAL TAKEAWAY',
      text: '**The takeaway:** Financial management is not about spending as little as possible. **It is about allocating money intelligently to create sustainable value.**',
    },

    {
      id: 'b15-63',
      type: 'heading',
      level: 2,
      text: '13. The EPEEX C.A.P.I.T.A.L. Framework',
    },
    {
      id: 'b15-64',
      type: 'paragraph',
      text: 'This is an original EPEEX learning framework designed to help founders review important financial decisions.',
    },
    {
      id: 'b15-65',
      type: 'cards',
      items: [
        {
          title: 'C — Cash Flow',
          description: 'Understand how money enters and leaves the business.',
        },
        {
          title: 'A — Allocation',
          description: 'Decide where available capital should be used.',
        },
        {
          title: 'P — Planning',
          description: 'Prepare budgets, forecasts and financial scenarios.',
        },
        {
          title: 'I — Investment Evaluation',
          description: 'Examine returns, risks and the time value of money.',
        },
        {
          title: 'T — Treasury and Liquidity',
          description:
            'Maintain sufficient funds to meet financial obligations.',
        },
        {
          title: 'A — Accountability',
          description:
            'Compare actual results with budgets and investigate differences.',
        },
        {
          title: 'L — Long-Term Sustainability',
          description:
            'Build a financial structure that can support future growth without unnecessary fragility.',
        },
      ],
    },
    {
      id: 'b15-66',
      type: 'paragraph',
      text: 'Use this framework before major financial decisions, not just during month-end reviews.',
    },

    {
      id: 'b15-67',
      type: 'heading',
      level: 2,
      text: '14. Your Role as a Founder: Build a Financial Decision System',
    },
    {
      id: 'b15-68',
      type: 'paragraph',
      text: 'As your business grows, you may eventually work with accountants, finance managers, CFOs and external advisors. But delegating financial work does not mean delegating financial responsibility. A founder should be able to answer these questions:',
    },
    {
      id: 'b15-69',
      type: 'list',
      style: 'numbered',
      items: [
        'How much cash does the business currently have?',
        'How much cash is the business expected to use each month?',
        'How long can the business operate with its available cash?',
        'Which products or services generate the strongest contribution?',
        'Which customers are paying late?',
        'How much debt does the business have?',
        'Which upcoming investments deserve priority?',
        'What happens if sales fall below expectations?',
        'Is the business growing profitably or simply increasing revenue?',
        'Can the business fund its next stage of growth?',
      ],
    },
    {
      id: 'b15-70',
      type: 'paragraph',
      text: 'A financially aware founder can have a much more productive conversation with a finance professional because they understand the decisions behind the numbers.',
    },

    {
      id: 'b15-71',
      type: 'heading',
      level: 2,
      text: 'FOUNDER CHALLENGE — The ₹20 Lakh Financial Decision',
    },
    {
      id: 'b15-72',
      type: 'table',
      headers: ['Proposed use (NaturaNest — ₹20 Lakh Capital)', 'Amount'],
      rows: [
        ['New product development', '₹4,00,000'],
        ['Inventory expansion', '₹5,00,000'],
        ['Marketing campaign', '₹3,00,000'],
        ['Technology improvement', '₹2,00,000'],
        ['Distribution expansion', '₹4,00,000'],
        ['Emergency reserve', '₹2,00,000'],
        ['Total', '₹20,00,000'],
      ],
    },
    {
      id: 'b15-73',
      type: 'callout',
      variant: 'application',
      title: 'Founder Challenge — The ₹20 Lakh Financial Decision',
      text: 'Imagine you are the founder of NaturaNest, a growing Indian D2C personal-care startup with ₹20 lakh in available business capital. Act as the company\'s founder and make a financial management plan:\n\n• Task 1 — Capital Allocation: Review all six proposed uses of capital. Would you keep the allocation unchanged, or would you modify it? Explain your reasoning.\n• Task 2 — Cash Flow Planning: Assume monthly operating expenses are ₹2 lakh and monthly cash receipts are ₹3.5 lakh. Calculate the monthly net operating cash flow.\n• Task 3 — Financial Risk: Identify at least five financial risks that could affect NaturaNest. For each risk, suggest one practical control.\n• Task 4 — Investment Decision: The company is considering a machine costing ₹6 lakh, expected to generate additional annual cash inflows of ₹2.5 lakh for three years. Calculate the simple payback period and explain at least two limitations of using payback alone.\n• Task 5 — CEO Financial Report: Prepare a short report covering your capital allocation decision, expected cash flow position, key financial risks, investment recommendation, and three financial KPIs you would monitor every month.\n\nYour final objective: Think like a founder responsible for the company\'s survival, growth and long-term financial strength. Your reasoning, assumptions and ability to justify decisions matter.',
    },

    {
      id: 'b15-74',
      type: 'heading',
      level: 2,
      text: 'A FINAL MESSAGE FROM SATYAJIT DAS',
    },
    {
      id: 'b15-75',
      type: 'paragraph',
      text: 'Founder, a business does not become financially strong simply because it generates revenue. It becomes stronger when it understands how to use money, protect cash flow, evaluate opportunities and make disciplined financial decisions. You may have a brilliant product, an excellent marketing strategy and a talented team. But without financial discipline, even a promising business can face serious difficulties. Never make a major financial decision only because it looks exciting. Understand the numbers. Challenge your assumptions. Evaluate the risks. And know exactly what you expect your money to achieve.',
    },
    {
      id: 'b15-76',
      type: 'note',
      label: "SATYAJIT DAS'S MESSAGE",
      text: '**Remember: Revenue keeps the business moving, but financial discipline helps the business survive, grow and create long-term value.**',
    },
    {
      id: 'b15-77',
      type: 'paragraph',
      text: "I'll see you in the next module, Founder!",
    },
  ],
  summary: [
    'The three major financial decisions: investment, financing and liquidity.',
    'How to prepare budgets, forecasts and financial scenarios.',
    'The importance of cash flow, burn rate and runway.',
    'How working capital and the cash conversion cycle affect daily operations.',
    'The difference between CapEx and OpEx.',
    'How to evaluate long-term investments using Payback, NPV, IRR and other methods.',
    'The differences between debt, equity, bootstrapping and retained earnings.',
    'The meaning of cost of capital and WACC.',
    'How to identify and manage financial risks.',
    'How to monitor financial KPIs and control budgets.',
    'Why capital allocation is one of a founder’s most important responsibilities.',
  ],
  references: [],
};
