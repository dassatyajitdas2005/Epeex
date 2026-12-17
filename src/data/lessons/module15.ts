import type { Lesson } from '@/types';

export const MODULE_15_LESSON_01: Partial<Lesson> = {
  title: 'Financial Planning, Budgeting & Cash Flow Control',
  description:
    'Master operating & cash budgets, zero-based budgeting, 13-week cash flow forecasting, fixed vs variable costs, contribution margin, break-even analysis, budget variance, scenario planning, and the EPEEX C.L.E.A.R. Framework.',
  readingTime: 26,
  contentBlocks: [
    {
      id: 'm15-l1-obj',
      type: 'objectives',
      items: [
        'Understand the role of financial planning in business growth.',
        'Prepare an operating budget and a cash budget.',
        'Forecast future cash inflows and outflows.',
        'Identify fixed costs, variable costs, and contribution margins.',
        'Calculate the break-even point of a business.',
        'Analyse budget variances and control unnecessary spending.',
        'Make financial decisions using realistic assumptions and scenarios.',
      ],
    },

    // Introduction
    {
      id: 'm15-l1-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm15-l1-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Finally, let's learn how to control the money behind a business. Imagine that you have built a business—customers are coming, sales are increasing, your team is growing, and your brand is becoming popular. But one morning, you discover that your bank account does not have enough money to pay your employees or suppliers. How can a business with increasing sales face a financial crisis? Because **selling more does not automatically mean having more cash.**",
    },
    {
      id: 'm15-l1-intro-p2',
      type: 'paragraph',
      text: "A founder must understand not only how to generate money, but also how to plan it, allocate it, protect it, and use it intelligently. In our previous module, we learned how to understand financial statements and interpret a company's financial health. Now we move one step forward: managing the financial future of a business rather than simply looking at its financial past.",
    },

    // 01. Financial Management Decisions
    {
      id: 'm15-l1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Financial Management Is About Making Decisions Before Money Runs Out',
    },
    {
      id: 'm15-l1-s1-p1',
      type: 'paragraph',
      text: 'Financial management is the process of planning, organising, allocating, and controlling financial resources to achieve business objectives. Accounting helps you understand what has happened financially; financial management helps you decide what should happen next. For example, if EPEEX has 1,000 paying subscribers at ₹89/month (₹89,000 revenue) and I want to hire a content researcher, improve the platform, spend on marketing, add features, and build support—should I spend all ₹89,000? Of course not. First estimate operating expenses, taxes, payment gateway charges, future development costs, and the cash required to keep the business running.',
    },
    {
      id: 'm15-l1-s1-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Investment Decision:** Where should the business invest its money? (Technology, machinery, marketing, new branches, product development.)',
        "**2. Financing Decision:** Where will the money come from? (Founder's capital, retained earnings, bank loans, investors, or other funding sources.)",
        '**3. Financial Planning and Control:** How will the business plan its financial activities and ensure that actual spending remains under control?',
      ],
    },

    // 02. Financial Planning
    {
      id: 'm15-l1-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Financial Planning: Decide Where Your Business Is Going',
    },
    {
      id: 'm15-l1-s2-p1',
      type: 'paragraph',
      text: 'Financial planning means estimating the money a business will need in the future and deciding how those requirements will be met. Opening a pharmaceutical distribution business requires money for initial medicine inventory, warehouse rent, refrigeration/storage, employees and delivery, billing software, licences and compliance, and emergency operating expenses. A good financial plan considers the entire business operation:',
    },
    {
      id: 'm15-l1-s2-flow',
      type: 'flow',
      title: 'The Five-Step Financial Planning Process',
      steps: [
        { label: 'Step 1 — Define Objective', detail: 'What are you trying to achieve (e.g., ₹10 lakh monthly sales within 1 year)?' },
        { label: 'Step 2 — Estimate Requirements', detail: 'Estimate operating expenses, marketing, staff, technology, and inventory needed.' },
        { label: 'Step 3 — Estimate Revenue', detail: 'Forecast revenue using customer demand, past performance, pricing, and realistic market assumptions.' },
        { label: 'Step 4 — Identify Funding', detail: 'Decide between existing cash, business earnings, loans, or external investment.' },
        { label: 'Step 5 — Monitor & Revise', detail: 'Compare actual performance with the plan and update when assumptions change.' },
      ],
    },
    {
      id: 'm15-l1-s2-note',
      type: 'note',
      label: "A Founder's Important Lesson",
      text: '**A financial plan is not a promise that everything will happen exactly as expected.** It is a decision-making tool that helps you prepare for different possibilities.',
    },

    // 03. Budgeting: Give Every Rupee a Purpose
    {
      id: 'm15-l1-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Budgeting: Give Every Rupee a Purpose',
    },
    {
      id: 'm15-l1-s3-p1',
      type: 'paragraph',
      text: 'A budget estimates expected income and expenditure for a particular period so you allocate money before spending it. Imagine a small digital services company expecting monthly revenue of ₹5,00,000:',
    },
    {
      id: 'm15-l1-s3-table',
      type: 'table',
      headers: ['Category (Simplified Illustration)', 'Planned Amount'],
      rows: [
        ['Employee salaries', '₹1,50,000'],
        ['Marketing', '₹60,000'],
        ['Software and technology', '₹35,000'],
        ['Office and administration', '₹40,000'],
        ['Service delivery costs', '₹80,000'],
        ['Other operating expenses', '₹25,000'],
        ['Planned operating surplus', '₹1,10,000'],
        ['Total', '₹5,00,000'],
      ],
    },
    {
      id: 'm15-l1-s3-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**A. Operating Budget:** Estimates normal income and expenses (salaries, rent, marketing, utilities, delivery).',
        '**B. Cash Budget:** Estimates when cash will actually enter and leave (crucial because a credit sale today is not cash collected today).',
        '**C. Capital Expenditure Budget:** Plans spending on long-term assets (machinery, computers, vehicles, warehouse gear, major tech infra).',
        '**D. Marketing Budget:** Allocates funds to customer acquisition and brand-building activities.',
        '**E. Master Budget:** Combines departmental budgets into an overall financial plan.',
        '**Zero-Based Budgeting:** Every expense must be justified from zero each period rather than copying last month’s budget (e.g., questioning a ₹50,000 software bill: Is every subscription still necessary? Are employees using these tools? Can two tools merge? Does it create measurable value?).',
      ],
    },

    // 04. Cash Flow Forecasting
    {
      id: 'm15-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Cash Flow Forecasting: Know Your Future Cash Position',
    },
    {
      id: 'm15-l1-s4-p1',
      type: 'paragraph',
      text: 'Cash flow forecasting estimates cash expected to be received and paid during a future period. Selling ₹2,00,000 on 30-day credit creates a timing gap between earning revenue and collecting cash—which must be managed so you can pay salaries, suppliers, rent and taxes:',
    },
    {
      id: 'm15-l1-s4-table',
      type: 'table',
      headers: ['Expected Monthly Cash Movements', 'Amount'],
      rows: [
        ['Opening cash balance', '₹3,00,000'],
        ['Expected cash receipts', '₹7,00,000'],
        ['Supplier payments', '₹3,20,000'],
        ['Employee salaries', '₹2,00,000'],
        ['Rent', '₹60,000'],
        ['Marketing', '₹80,000'],
        ['Software and administration', '₹30,000'],
        ['Taxes and interest', '₹20,000'],
        ['Equipment purchase', '₹50,000'],
        ['Total cash payments', '₹7,60,000'],
      ],
    },
    {
      id: 'm15-l1-s4-f1',
      type: 'formula',
      label: 'Basic Cash Budget Formula',
      lines: [
        {
          label: '₹3,00,000 + ₹7,00,000 − ₹7,60,000 (If minimum needed is ₹2,50,000, this flags a ₹10,000 shortfall early!)',
          expression: 'Closing Cash = Opening Cash + Expected Cash Receipts − Expected Cash Payments = ₹2,40,000',
          tone: 'blue',
        },
      ],
    },
    {
      id: 'm15-l1-s4-p2',
      type: 'paragraph',
      text: 'Possible actions before a shortage becomes a crisis: follow up on overdue receivables, reschedule non-essential purchases, negotiate supplier payment terms, review unnecessary expenses, or arrange a suitable short-term facility. Many businesses use a **rolling 13-week cash flow forecast** (~3 months of weekly visibility across opening cash, collections, other receipts, supplier payments, payroll, rent/opex, tax/debt, and closing cash), updated weekly with actuals.',
    },

    // 05. Fixed Costs, Variable Costs & Contribution Margin
    {
      id: 'm15-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Understand Your Costs Before Setting Your Price',
    },
    {
      id: 'm15-l1-s5-compare',
      type: 'compare',
      leftTitle: 'Fixed Costs',
      leftItems: [
        'Remain broadly unchanged within a relevant operating range even as volume changes.',
        'Examples: monthly office rent, fixed employee salaries, software subscriptions, insurance, admin expenses.',
      ],
      rightTitle: 'Variable Costs',
      rightItems: [
        'Change directly with the level of business activity.',
        'Examples: raw materials, packaging, per-order delivery charges, sales commissions, usage-based transaction fees.',
      ],
    },
    {
      id: 'm15-l1-s5-f1',
      type: 'formula',
      label: 'Contribution Margin per Unit',
      lines: [
        {
          label: 'Example: ₹1,000 Selling Price − ₹600 Variable Cost (contributes towards fixed costs, not net profit!)',
          expression: 'Contribution per Unit = Selling Price per Unit − Variable Cost per Unit = ₹400',
          tone: 'green',
        },
      ],
    },

    // 06. Break-Even Analysis
    {
      id: 'm15-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Break-Even Analysis: How Much Must You Sell to Stop Making a Loss?',
    },
    {
      id: 'm15-l1-s6-p1',
      type: 'paragraph',
      text: 'Break-even analysis identifies the sales level where total revenue equals total costs (**Profit = Zero**). Use it before launching a new product, opening a branch, hiring staff, buying machinery, setting sales targets or testing new pricing—and review regularly as prices and costs change:',
    },
    {
      id: 'm15-l1-s6-f1',
      type: 'formula',
      label: 'Break-Even Formulas (Fixed Costs = ₹2,00,000 | Price = ₹1,000 | Variable Cost = ₹600 | Contribution = ₹400)',
      lines: [
        {
          label: 'At 500 units Profit = 0; at 600 units (600 × ₹400 − ₹2,00,000) = ₹40,000 operating profit',
          expression: 'Break-Even Units = Fixed Costs ÷ Contribution per Unit = 500 units',
          tone: 'blue',
        },
        {
          label: 'Contribution Margin Ratio = ₹400 ÷ ₹1,000 = 40%',
          expression: 'Break-Even Revenue = Fixed Costs ÷ Contribution Margin Ratio = ₹5,00,000',
          tone: 'green',
        },
      ],
    },

    // 07. Cost Control
    {
      id: 'm15-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Cost Control: Reduce Waste, Not Business Strength',
    },
    {
      id: 'm15-l1-s7-p1',
      type: 'paragraph',
      text: 'Reducing every expense blindly (like refusing to replace slow computers that waste employee hours) hurts productivity, satisfaction, and revenue. The better question is: **"How can I get more business value from every rupee I spend?"** Four practical methods:',
    },
    {
      id: 'm15-l1-s7-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Identify unnecessary expenses:** Review subscriptions, unused services, repeated purchases, and admin waste.',
        '**2. Improve operational efficiency:** Reduce rework, delivery delays, wastage, and inefficient processes.',
        '**3. Negotiate with suppliers:** Compare terms, payment discounts, bulk pricing, and service quality.',
        '**4. Protect value-generating expenses:** Do not blindly cut product quality, essential staff, customer service, or productivity tools. (In a pharmacy distributor, manage demand, reorder levels, expiry risk, and inventory turnover rather than starving stock.)',
      ],
    },

    // 08. Budget Variance
    {
      id: 'm15-l1-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Budget Variance: Planned Numbers vs Actual Performance',
    },
    {
      id: 'm15-l1-s8-table',
      type: 'table',
      headers: ['Expense', 'Budget', 'Actual', 'Variance'],
      rows: [
        ['Marketing', '₹50,000', '₹65,000', '₹15,000 over'],
        ['Salaries', '₹1,00,000', '₹1,00,000', 'No variance'],
        ['Software', '₹20,000', '₹15,000', '₹5,000 under'],
        ['Delivery', '₹30,000', '₹38,000', '₹8,000 over'],
      ],
    },
    {
      id: 'm15-l1-s8-p1',
      type: 'paragraph',
      text: 'Do not assume every overspend is bad (marketing may have scaled a profitable campaign; delivery may reflect new regional sales) or every underspend is good (cutting support can raise cancellations). Always ask three questions: **1. Why did the difference happen? 2. Did it create value or damage performance? 3. What action should management take next?**',
    },

    // 09. Financial Forecasting & Scenarios
    {
      id: 'm15-l1-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Financial Forecasting: Prepare for More Than One Future',
    },
    {
      id: 'm15-l1-s9-p1',
      type: 'paragraph',
      text: 'Never build a financial plan around only one optimistic prediction. Use **Scenario Planning** (estimating revenue, receipts, opex, cash balance, funding needs, and actions for each), **Seasonal Cash Flow** planning (e.g., school supplies surging before academic term), and **Rolling Forecasts** (revising estimates regularly as actuals arrive):',
    },
    {
      id: 'm15-l1-s9-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**A. Best-Case Scenario:** Sales grow faster than expected, collections stay strong, expenses stay controlled.',
        '**B. Base-Case Scenario:** Business performs close to realistic expectations.',
        '**C. Worst-Case Scenario:** Sales fall, customers delay payments, costs rise, or a major opportunity fails.',
      ],
    },

    // 10. EPEEX C.L.E.A.R. Framework
    {
      id: 'm15-l1-s10-h',
      type: 'heading',
      level: 2,
      text: '10. The EPEEX Financial Control Framework (C.L.E.A.R.)',
    },
    {
      id: 'm15-l1-s10-flow',
      type: 'flow',
      title: 'Calculate → List → Estimate → Analyse → Respond',
      steps: [
        { label: 'C — Calculate Your Position', detail: 'Understand available cash, expected receipts, upcoming payments, and financial obligations.' },
        { label: 'L — List Your Priorities', detail: 'Identify essential operating expenses, growth investments, and non-essential spending.' },
        { label: 'E — Estimate the Future', detail: 'Prepare budgets, cash forecasts, and realistic Best/Base/Worst scenarios.' },
        { label: 'A — Analyse the Difference', detail: 'Compare planned figures with actual performance and identify reasons for variances.' },
        { label: 'R — Respond Early', detail: 'Take corrective action before financial problems become serious.' },
      ],
    },

    // Founder's Practical Challenge
    {
      id: 'm15-l1-ch-h',
      type: 'heading',
      level: 2,
      text: "Founder's Practical Challenge — Build a 3-Month Financial Plan",
    },
    {
      id: 'm15-l1-ch-p1',
      type: 'paragraph',
      text: 'Digital services company (website dev & monthly maintenance) fictional learning assumptions: Initial cash ₹3,00,000 | Expected monthly revenue ₹1,50,000 | Monthly employee cost ₹50,000 | Office & admin ₹15,000 | Software & tech ₹10,000 | Marketing ₹20,000 | Other operating costs ₹10,000:',
    },
    {
      id: 'm15-l1-ch-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Task 1 — Prepare a monthly budget:** Calculate total planned expenses and expected operating surplus before unlisted costs.',
        '**Task 2 — Prepare a cash forecast:** Assume 70% of monthly sales are collected in the same month and 30% in the following month; estimate Month 1 cash collected and closing cash.',
        '**Task 3 — Identify your financial risk:** What happens if a customer delays a ₹50,000 payment—does the business still have enough cash for planned payments?',
        '**Task 4 — Make a cost-control decision:** Which expense would you review first, and what evidence would you use before reducing it?',
        '**Task 5 — Create three scenarios:** Prepare best-case, base-case, and worst-case assumptions for the next 3 months.',
        '**The Final Question:** If your business is generating revenue but its cash balance is falling every month, what would you investigate first? (Think like the person keeping the business alive.)',
      ],
    },

    // Recommended Reading & Founder's Note
    {
      id: 'm15-l1-ref-h',
      type: 'heading',
      level: 2,
      text: 'Recommended Books & Founder’s Note',
    },
    {
      id: 'm15-l1-ref-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Financial Management: Theory & Practice** — Eugene F. Brigham & Michael C. Ehrhardt.',
        '**Fundamentals of Corporate Finance** — Stephen A. Ross, Randolph W. Westerfield & Bradford D. Jordan.',
        '**Principles of Corporate Finance** — Richard A. Brealey, Stewart C. Myers & Franklin Allen.',
        '**Financial Management** — I. M. Pandey (Indian academic reference).',
      ],
    },
    {
      id: 'm15-l1-final-note',
      type: 'note',
      variant: 'amber',
      label: "Founder's Note · Satyajit Das",
      text: 'Never wait until your bank balance becomes a warning signal. Learn to read the numbers early, plan ahead, and take action while you still have choices. **A good founder creates opportunities. A financially disciplined founder makes those opportunities sustainable.** — Satyajit Das, Founder, EPEEX',
    },
  ],
  summary: [
    'Financial management turns accounting insights into forward-looking decisions across Investment, Financing, and Financial Planning & Control.',
    'Operating, Cash, Capital Expenditure, Marketing, and Master budgets give every rupee a purpose—while Zero-Based Budgeting questions every expense from scratch.',
    'Cash flow forecasting (Closing Cash = Opening Cash + Expected Receipts − Expected Payments) and a rolling 13-week forecast prevent cash crises caused by credit-sale timing gaps.',
    'Contribution per Unit (Selling Price − Variable Cost) funds Fixed Costs; Break-Even Units = Fixed Costs ÷ Contribution per Unit.',
    'Intelligent cost control eliminates waste while protecting productivity, quality, and customer experience.',
    'Budget variances must be judged by value created—not blindly penalised—and scenario planning (Best, Base, Worst) prepares you for seasonality and uncertainty.',
    'Apply the EPEEX C.L.E.A.R. Framework (Calculate, List, Estimate, Analyse, Respond) to stay ahead of cash shortfalls.',
  ],
  references: [],
};

export const MODULE_15_LESSON_02: Partial<Lesson> = {
  title: 'Working Capital, Investment Decisions & Financial Risk',
  description:
    'Master Net Working Capital, Cash Conversion Cycle (CCC), EOQ, Reorder Point & DSO, Capital Budgeting (Payback Period, NPV, IRR), Debt vs Equity & Capital Structure, Indian Funding Options, 5 Financial Risks, 6 Internal Controls, and the EPEEX C.A.P.I.T.A.L. Framework.',
  readingTime: 28,
  contentBlocks: [
    {
      id: 'm15-l2-obj',
      type: 'objectives',
      items: [
        'Understand working capital and manage its major components.',
        'Calculate and interpret the Cash Conversion Cycle.',
        'Improve inventory, receivables, and payable management.',
        'Evaluate long-term investments using NPV, IRR, and Payback Period.',
        'Understand debt, equity, and capital structure decisions.',
        'Compare different business funding options.',
        'Identify financial risks and establish financial controls.',
        'Build a practical financial decision framework for business growth.',
      ],
    },

    // Introduction
    {
      id: 'm15-l2-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm15-l2-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Imagine you have built a pharmaceutical distribution company. Your business is growing—100 pharmacies have placed orders, suppliers offer attractive prices, and you plan to expand into another district. But your customers pay after 45 days, while your suppliers expect payment within 15 days. Your money is stuck inside the business.",
    },
    {
      id: 'm15-l2-intro-p2',
      type: 'paragraph',
      text: 'Should you borrow money, negotiate with suppliers, reduce inventory, change your credit policy, or delay expansion? In Lesson 01, we learned budgeting, cash forecasting, and cost control. Now we learn how to manage capital already invested in the business, evaluate major investments, select suitable funding, and protect the company against financial risks.',
    },

    // 01. Working Capital
    {
      id: 'm15-l2-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Working Capital: The Money That Keeps Your Business Moving',
    },
    {
      id: 'm15-l2-s1-p1',
      type: 'paragraph',
      text: '**Long-term capital** supports machinery, warehouses, office infrastructure, tech platforms and vehicles. **Working capital** supports daily operations—purchasing inventory, paying suppliers, managing customer credit, paying operating obligations and maintaining short-term liquidity.',
    },
    {
      id: 'm15-l2-s1-table',
      type: 'table',
      headers: ['Illustrative Current Assets & Current Liabilities', 'Amount'],
      rows: [
        ['Cash', '₹2,00,000'],
        ['Inventory', '₹3,00,000'],
        ['Accounts receivable', '₹2,00,000'],
        ['Total Current Assets', '₹7,00,000'],
        ['Supplier payables', '₹2,00,000'],
        ['Short-term obligations', '₹1,00,000'],
        ['Total Current Liabilities', '₹3,00,000'],
      ],
    },
    {
      id: 'm15-l2-s1-f1',
      type: 'formula',
      label: 'Net Working Capital',
      lines: [
        {
          label: '₹7,00,000 − ₹3,00,000 (Remember: inventory must be sold & receivables collected to become cash)',
          expression: 'Net Working Capital = Current Assets − Current Liabilities = ₹4,00,000',
          tone: 'blue',
        },
      ],
    },
    {
      id: 'm15-l2-s1-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Cash Management:** Maintain sufficient cash for short-term obligations without keeping excessive idle money.',
        '**2. Inventory Management:** Purchase and maintain inventory according to actual demand and expected sales.',
        '**3. Receivables Management:** Ensure customers pay within agreed credit periods.',
        '**4. Payables Management:** Manage supplier payments responsibly while maintaining strong supplier relationships.',
      ],
    },

    // 02. The Cash Conversion Cycle
    {
      id: 'm15-l2-s2-h',
      type: 'heading',
      level: 2,
      text: '02. The Cash Conversion Cycle: How Long Does Your Money Remain Trapped?',
    },
    {
      id: 'm15-l2-s2-f1',
      type: 'formula',
      label: 'Cash Conversion Cycle (CCC)',
      lines: [
        {
          label: 'How many days operating cash remains tied up before returning from customers',
          expression: 'CCC = Inventory Days + Receivable Days − Payable Days',
          tone: 'blue',
        },
        {
          label: 'Example: 40 Inventory Days + 45 Receivable Days − 20 Payable Days',
          expression: 'CCC = 40 + 45 − 20 = 65 days (Improved: 30 + 30 − 25 = 35 days)',
          tone: 'green',
        },
      ],
    },
    {
      id: 'm15-l2-s2-table',
      type: 'table',
      headers: ['Component', 'Earlier', 'Improved'],
      rows: [
        ['Inventory Days', '40', '30'],
        ['Receivable Days', '45', '30'],
        ['Payable Days', '20', '25'],
        ['Cash Conversion Cycle', '65 days', '35 days'],
      ],
    },
    {
      id: 'm15-l2-s2-p1',
      type: 'paragraph',
      text: 'Cutting CCC by 30 days sharply reduces the cash needed to finance operations—just negotiate supplier extensions fairly rather than delaying payments without agreement. Improve CCC by buying inventory based on demand, clearing slow/obsolete stock, setting credit limits, chasing overdue invoices, offering sensible early-payment incentives, and using accurate billing systems. In pharmaceutical distribution, unsold stock for 60 days + 30-day customer credit + near-expiry risk makes connecting purchasing, expiry and credit terms vital. **Your lesson: Increasing sales is not enough—you must improve the speed at which sales become cash.**',
    },

    // 03. Inventory and Credit Management
    {
      id: 'm15-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Inventory and Credit Management: Protect the Money Inside Operations',
    },
    {
      id: 'm15-l2-s3-p1',
      type: 'paragraph',
      text: 'Excessive inventory creates storage costs, insurance/handling expenses, expiry/obsolescence, damage/theft, and blocked working capital. Meanwhile, delayed customer credit drains cash even after sales are recorded:',
    },
    {
      id: 'm15-l2-s3-f1',
      type: 'formula',
      label: 'Inventory & Receivables Control Formulas',
      lines: [
        {
          label: 'Economic Order Quantity (D = Annual demand, S = Ordering cost/order, H = Annual holding cost/unit)',
          expression: 'EOQ = √((2 × D × S) ÷ H)',
          tone: 'blue',
        },
        {
          label: 'Reorder Point (Safety stock buffers unexpected demand or supplier delays)',
          expression: 'Reorder Point = (Daily Demand × Lead Time) + Safety Stock',
          tone: 'white',
        },
        {
          label: 'Days Sales Outstanding (Example: ₹3,00,000 avg receivables ÷ ₹36,00,000 credit sales × 365)',
          expression: 'DSO = (Average Trade Receivables ÷ Credit Sales) × Days ≈ 30.4 days',
          tone: 'green',
        },
      ],
    },
    {
      id: 'm15-l2-s3-p2',
      type: 'paragraph',
      text: 'Establish clear credit policies, credit limits, payment deadlines, invoice follow-ups, escalation rules and customer creditworthiness checks—and watch for rising DSO across comparable periods.',
    },

    // 04. Capital Budgeting
    {
      id: 'm15-l2-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Capital Budgeting: Should Your Business Invest in This Opportunity?',
    },
    {
      id: 'm15-l2-s4-p1',
      type: 'paragraph',
      text: '**Capital budgeting** evaluates long-term investment proposals (new factory, machinery, product line, market expansion, ₹10 lakh technology platform, acquisition) to decide whether they are financially worthwhile:',
    },
    {
      id: 'm15-l2-s4-f1',
      type: 'formula',
      label: 'Capital Budgeting Evaluation Methods',
      lines: [
        {
          label: 'A. Payback Period (Ignores time value of money & cash flows after payback)',
          expression: 'Payback = ₹5,00,000 ÷ ₹1,25,000/yr = 4 years',
          tone: 'white',
        },
        {
          label: 'B. Net Present Value (NPV = Σ CF_t / (1 + r)^t − Initial Investment)',
          expression: '₹1,00,000 invested @10% with ₹60k/yr × 2 yrs → PV ₹54,545 + ₹49,587 − ₹1,00,000 = +₹4,132 (Positive NPV)',
          tone: 'green',
        },
        {
          label: 'C. Internal Rate of Return (IRR = discount rate where NPV = 0)',
          expression: 'Compare IRR (e.g. 18%, 12%) vs Required Return (10%) + scale, timing & risk',
          tone: 'blue',
        },
      ],
    },
    {
      id: 'm15-l2-s4-p2',
      type: 'paragraph',
      text: 'Positive NPV creates value above the required return; negative NPV destroys value; zero NPV earns exactly the required return. For mutually exclusive projects, NPV is generally a stronger primary rule than picking the highest IRR alone. **Capital budgeting is not about spending money—it is about choosing which opportunities deserve your capital.**',
    },

    // 05. Capital Structure
    {
      id: 'm15-l2-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Capital Structure: Should You Use Debt or Equity?',
    },
    {
      id: 'm15-l2-s5-compare',
      type: 'compare',
      leftTitle: 'A. Debt Financing (Loans, Debentures)',
      leftItems: [
        'Advantages: Founders retain ownership, planned repayment terms, potential tax benefit on interest.',
        'Risks: Mandatory interest & principal payments; heavy borrowing creates distress/default risk.',
      ],
      rightTitle: 'B. Equity Financing (Founder, Angel, VC, Public)',
      rightItems: [
        'Advantages: No fixed repayment obligation, capital for high growth, investor networks & advice.',
        'Risks: Ownership dilution, shared control, investor expectations.',
      ],
    },
    {
      id: 'm15-l2-s5-table',
      type: 'table',
      headers: ['Funding ₹50 Lakh Expansion', 'Option A (Conservative)', 'Option B (Leveraged)'],
      rows: [
        ['Founder / equity capital', '₹40 lakh', '₹20 lakh'],
        ['Debt', '₹10 lakh', '₹30 lakh'],
        ['Total funding', '₹50 lakh', '₹50 lakh'],
      ],
    },
    {
      id: 'm15-l2-s5-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Trade-Off Theory:** Balances debt advantages (tax benefits) against financial distress risk.',
        '**2. Pecking Order Theory:** Firms often prefer internal funds first, then debt, and finally new equity.',
        '**3. Modigliani–Miller Proposition:** In idealised markets without taxes or distress costs, financing mix does not change total firm value; real-world frictions matter.',
      ],
    },
    {
      id: 'm15-l2-s5-note',
      type: 'note',
      label: 'EPEEX Founder Insight',
      text: 'Do not borrow simply because a bank is willing to lend. Do not sell ownership simply because an investor offers money. **Choose the funding structure that your business can responsibly support.**',
    },

    // 06. Funding Strategy in India
    {
      id: 'm15-l2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Funding Strategy: Where Can an Indian Business Raise Money?',
    },
    {
      id: 'm15-l2-s6-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Bootstrapping:** Personal savings + reinvested revenue (more control & discipline, slower growth).',
        '**2. Angel Investors:** Individuals investing personal capital in early stages for equity + mentoring/networks.',
        '**3. Venture Capital:** Firms backing high-growth scalable startups expecting substantial returns (not needed for every business).',
        '**4. Bank Loans:** Term loans or working capital facilities for predictable cash-flow businesses.',
        '**5. Government Support & Schemes:** Startup India, Pradhan Mantri MUDRA Yojana, CGTMSE, SIDBI programmes (subject to lender/scheme eligibility—never guaranteed).',
        '**6. Strategic Investors:** Industry players investing where your business strengthens their operations (e.g., pharma manufacturer backing distribution tech).',
      ],
    },
    {
      id: 'm15-l2-s6-p1',
      type: 'paragraph',
      text: '**Money is not the strategy—money is a resource used to execute the strategy.** Before approaching investors or lenders, prepare your business model, funding amount, use-of-funds plan, projections, demand evidence, repayment/return logic, and key risks.',
    },

    // 07. Financial Risk Management
    {
      id: 'm15-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Financial Risk Management: Protect the Business Before a Crisis',
    },
    {
      id: 'm15-l2-s7-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**A. Liquidity Risk:** Inability to pay short-term bills despite holding inventory—manage via liquidity buffers, cash forecasts, collections and backup lines.',
        '**B. Credit Risk:** Customers failing to pay—manage via credit checks, limits, payment terms, ageing reports and collection rules.',
        '**C. Interest Rate Risk:** Floating-rate loan costs rising—test affordability, monitor rates and evaluate fixed vs floating options.',
        '**D. Foreign Exchange Risk:** Currency swings (e.g., importing USD equipment in INR)—match currency flows, contract terms or authorised hedging.',
        '**E. Business & Market Risk:** Demand, competitor, supplier, regulatory or macro shifts—diversify customers/suppliers and keep contingency plans.',
      ],
    },

    // 08. Financial Controls
    {
      id: 'm15-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Financial Controls: Build a System That Protects Your Money',
    },
    {
      id: 'm15-l2-s8-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Separation of Duties:** The person approving a payment should not be the same person who initiates and records it.',
        '**2. Payment Authorisation:** Define clear approval limits by role/seniority.',
        '**3. Bank Reconciliation:** Regularly match bank transactions against accounting records.',
        '**4. Invoice & Purchase Verification:** Verify POs, supplier invoices and delivery proof before paying.',
        '**5. Budget Monitoring:** Compare actual spend against budgets and investigate variances.',
        '**6. Access & Documentation Controls:** Restrict system access, keep audit trails and preserve supporting documents.',
      ],
    },

    // 09 & 10. Connecting Decisions & EPEEX C.A.P.I.T.A.L. Framework
    {
      id: 'm15-l2-s9-h',
      type: 'heading',
      level: 2,
      text: '09 & 10. Connecting Decisions & The EPEEX C.A.P.I.T.A.L. Framework',
    },
    {
      id: 'm15-l2-s9-p1',
      type: 'paragraph',
      text: 'Expanding a pharmaceutical distributor into a new district requires connecting **Working Capital** (inventory + credit terms), **Investment** (rent warehouse vs buy vehicle vs outsource), and **Financing** (retained earnings vs loan vs equity). Use the **EPEEX C.A.P.I.T.A.L. Framework**:',
    },
    {
      id: 'm15-l2-s9-flow',
      type: 'flow',
      title: 'Calculate → Analyse → Project → Identify → Test → Authorise → Learn',
      steps: [
        { label: 'C — Calculate', detail: 'How much money does the business actually need?' },
        { label: 'A — Analyse', detail: 'What business value will the investment create?' },
        { label: 'P — Project', detail: 'Estimate future receipts, payments, and financial outcomes.' },
        { label: 'I — Identify', detail: 'Choose internal funds, debt, equity, or other suitable financing.' },
        { label: 'T — Test', detail: 'Test what happens if sales fall, payments delay, or costs rise.' },
        { label: 'A — Authorise', detail: 'Approve the investment and allocate capital by priorities.' },
        { label: 'L — Learn', detail: 'Compare actual performance with expectations and improve future decisions.' },
      ],
    },

    // Founder's Practical Challenge
    {
      id: 'm15-l2-ch-h',
      type: 'heading',
      level: 2,
      text: "Founder's Practical Challenge — Finance a Business Expansion",
    },
    {
      id: 'm15-l2-ch-p1',
      type: 'paragraph',
      text: 'Your pharmaceutical distributor wants to expand into a new district requiring **₹20,00,000**. You have **₹8,00,000** internally and are considering borrowing **₹12,00,000**. Expected net annual project cash inflow = **₹6,00,000** at each year-end for 3 years (after opex, before financing & tax):',
    },
    {
      id: 'm15-l2-ch-table',
      type: 'table',
      headers: ['Expansion Requirement', 'Amount'],
      rows: [
        ['Initial inventory', '₹7,00,000'],
        ['Warehouse setup', '₹3,00,000'],
        ['Delivery vehicle', '₹5,00,000'],
        ['Technology and billing systems', '₹1,00,000'],
        ['Additional working capital reserve', '₹4,00,000'],
        ['Total', '₹20,00,000'],
      ],
    },
    {
      id: 'm15-l2-ch-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Task 1 — Working Capital:** Explain why ₹4 lakh working capital reserve is needed and what happens if customers delay payments.',
        '**Task 2 — Funding Decision:** For the extra ₹12 lakh, would you choose debt or equity? Explain advantages and risks.',
        '**Task 3 — Payback Period:** Calculate simple payback using ₹20 lakh initial investment and ₹6 lakh annual cash inflow.',
        '**Task 4 — Investment Evaluation:** At a 10% discount rate, calculate the NPV of the three ₹6 lakh cash inflows—would you accept based on this calculation?',
        '**Task 5 — Risk Assessment:** Identify 3 financial risks that could damage expansion and 1 control for each.',
        '**Final Question:** If expansion generates strong sales while customers pay in 60 days and suppliers demand payment in 20 days, would you call the expansion successful?',
      ],
    },

    // Recommended Reading & Closing Message
    {
      id: 'm15-l2-ref-h',
      type: 'heading',
      level: 2,
      text: 'Recommended Reading & Closing Message',
    },
    {
      id: 'm15-l2-ref-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Fundamentals of Corporate Finance** — Stephen A. Ross, Randolph W. Westerfield & Bradford D. Jordan.',
        '**Principles of Corporate Finance** — Richard A. Brealey, Stewart C. Myers & Franklin Allen.',
        '**Financial Management: Theory & Practice** — Eugene F. Brigham & Michael C. Ehrhardt.',
        '**Financial Management** — I. M. Pandey.',
        '**Principles of Finance 2e** — OpenStax (Working Capital & Optimal Capital Structure) & ACCA Working Capital Management.',
      ],
    },
    {
      id: 'm15-l2-final-note',
      type: 'note',
      variant: 'amber',
      label: 'Module 15 Lessons Complete · Satyajit Das',
      text: 'There is a difference between a business that makes money and a business that knows how to manage money. **Do not measure business growth only by how much money comes in. Measure how intelligently that money is managed.**',
    },
  ],
  summary: [
    'Net Working Capital (Current Assets − Current Liabilities) keeps daily operations running across Cash, Inventory, Receivables, and Payables.',
    'The Cash Conversion Cycle (CCC = Inventory Days + Receivable Days − Payable Days) measures how many days cash stays tied up—cutting CCC frees operating cash.',
    'Use EOQ, Reorder Points with Safety Stock, strict customer credit limits, and DSO tracking to protect cash inside operations.',
    'Evaluate long-term investments with Payback Period, Net Present Value (NPV—accounts for time value of money), and Internal Rate of Return (IRR).',
    'Balance Debt vs Equity (Trade-Off, Pecking Order, and real-world frictions) and choose funding sources (Bootstrapping, Angels, VC, Bank Loans, Govt Schemes, Strategic Investors) that match cash-flow reality.',
    'Protect the business against Liquidity, Credit, Interest Rate, FX, and Market risks using 6 internal controls and the EPEEX C.A.P.I.T.A.L. Framework.',
  ],
  references: [],
};

export const MODULE_15_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision: Financial Management (Master Notes)',
  description:
    'Synthesise Module 15: Financial Planning & Budgeting, Cash Flow Forecasting & 13-Week Forecasts, Fixed/Variable Costs & Break-Even, Working Capital & CCC, Capital Budgeting (Payback, NPV, IRR), Debt vs Equity, Indian Funding Sources, 5 Risks & 6 Controls, and C.L.E.A.R. & C.A.P.I.T.A.L.',
  readingTime: 12,
  contentBlocks: [
    // Welcome
    {
      id: 'm15-sr-intro-h',
      type: 'heading',
      level: 2,
      text: 'Welcome to Module 15 Smart Revision — Master Notes',
    },
    {
      id: 'm15-sr-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome to your Module 15 Smart Revision.** Over the last two lessons, we explored an important reality of business: **Generating money is one responsibility. Managing it intelligently is another.** A company can generate revenue and still face a cash crisis, have a profitable product and make a poor investment, or receive funding and fail without capital discipline. Let’s connect everything you have learned.",
    },

    // Part 01 — Foundation of Financial Management
    {
      id: 'm15-sr-p1-h',
      type: 'heading',
      level: 2,
      text: '01. The Foundation of Financial Management (Part 01)',
    },
    {
      id: 'm15-sr-p1-table',
      type: 'table',
      headers: ['Decision', 'Main Question'],
      rows: [
        ['Investment Decision', 'Where should we invest?'],
        ['Financing Decision', 'Where should the money come from?'],
        ['Financial Planning & Control', 'How should we manage and monitor the money?'],
      ],
    },
    {
      id: 'm15-sr-p1-p1',
      type: 'paragraph',
      text: 'Accounting helps explain financial performance; financial management uses financial information to make decisions about the future.',
    },

    // Part 02 — Financial Planning & Budgeting
    {
      id: 'm15-sr-p2-h',
      type: 'heading',
      level: 2,
      text: '02 & 03. Financial Planning & Budgeting (Part 02)',
    },
    {
      id: 'm15-sr-p2-p1',
      type: 'paragraph',
      text: 'Financial planning process: **Objective → Estimate → Fund → Execute → Monitor → Revise**. It considers objectives, expected revenue, operating expenses, investment requirements, funding sources, future cash needs, and financial risks.',
    },
    {
      id: 'm15-sr-p2-table',
      type: 'table',
      headers: ['Budget Type', 'Purpose'],
      rows: [
        ['Operating Budget', 'Plans regular business income and expenses'],
        ['Cash Budget', 'Estimates cash receipts and payments'],
        ['Capital Expenditure Budget', 'Plans long-term asset investments'],
        ['Marketing Budget', 'Allocates marketing expenditure'],
        ['Master Budget', "Combines the organisation's budgets"],
      ],
    },
    {
      id: 'm15-sr-p2-p2',
      type: 'paragraph',
      text: '**Zero-Based Budgeting:** Every expense must be justified from the beginning of the budgeting period rather than automatically carrying forward previous spending.',
    },

    // Part 03 — Cash Flow Management
    {
      id: 'm15-sr-p3-h',
      type: 'heading',
      level: 2,
      text: '04. Cash Flow Forecasting, 13-Week Forecast & Seasonality (Part 03)',
    },
    {
      id: 'm15-sr-p3-f1',
      type: 'formula',
      label: 'Cash Budget Formula (Opening ₹3L + Receipts ₹7L − Payments ₹7.6L)',
      lines: [
        {
          label: 'Revenue and available cash are not the same when customers pay in 30–60 days',
          expression: 'Closing Cash = Opening Cash + Cash Receipts − Cash Payments = ₹2,40,000',
          tone: 'blue',
        },
      ],
    },
    {
      id: 'm15-sr-p3-p1',
      type: 'paragraph',
      text: 'Use a **rolling 13-week cash forecast** (~3 months of weekly visibility across opening cash, collections, supplier payments, payroll, operating expenses, tax/debt, and closing cash) updated with actuals—and plan ahead for **seasonal cash flow** (e.g., school supplies before academic terms).',
    },

    // Part 04 — Cost Control & Profitability
    {
      id: 'm15-sr-p4-h',
      type: 'heading',
      level: 2,
      text: '05–07. Costs, Contribution, Break-Even & Budget Variance (Part 04)',
    },
    {
      id: 'm15-sr-p4-f1',
      type: 'formula',
      label: 'Contribution & Break-Even Summary (Fixed Costs ₹2,00,000 | Price ₹1,000 | Variable ₹600)',
      lines: [
        {
          label: 'Contribution per Unit (covers fixed costs, then operating profit)',
          expression: 'Contribution = ₹1,000 − ₹600 = ₹400/unit (40% Margin Ratio)',
          tone: 'white',
        },
        {
          label: 'Break-Even Units & Break-Even Revenue (Profit = 0)',
          expression: 'Break-Even = 500 units (₹2,00,000 ÷ ₹400) | ₹5,00,000 Revenue (₹2,00,000 ÷ 40%)',
          tone: 'green',
        },
      ],
    },
    {
      id: 'm15-sr-p4-p1',
      type: 'paragraph',
      text: '**Budget Variance:** Investigate why a difference occurred, whether it created business value, and what action to take—spending below budget is not always good, and overspending is not always bad.',
    },

    // Part 05 — Working Capital Management
    {
      id: 'm15-sr-p5-h',
      type: 'heading',
      level: 2,
      text: '08–10. Working Capital, 4 Pillars & Cash Conversion Cycle (Part 05)',
    },
    {
      id: 'm15-sr-p5-table',
      type: 'table',
      headers: ['Component', 'Management Objective'],
      rows: [
        ['Cash', 'Maintain sufficient liquidity'],
        ['Inventory', 'Avoid excess and insufficient stock (EOQ = √(2DS/H); Reorder = Daily Demand × Lead Time + Safety Stock)'],
        ['Receivables', 'Collect customer payments on time (DSO = (Avg Receivables ÷ Credit Sales) × Days)'],
        ['Payables', 'Manage supplier payments responsibly'],
      ],
    },
    {
      id: 'm15-sr-p5-f1',
      type: 'formula',
      label: 'Net Working Capital & Cash Conversion Cycle (CCC)',
      lines: [
        {
          label: 'Net Working Capital (₹7,00,000 Current Assets − ₹3,00,000 Current Liabilities)',
          expression: 'Net Working Capital = ₹4,00,000',
          tone: 'blue',
        },
        {
          label: 'CCC = Inventory Days (40) + Receivable Days (45) − Payable Days (20)',
          expression: 'CCC = 65 days (shorter CCC frees cash—always honour agreed supplier terms)',
          tone: 'green',
        },
      ],
    },

    // Part 06 — Capital Budgeting
    {
      id: 'm15-sr-p6-h',
      type: 'heading',
      level: 2,
      text: '11. Capital Budgeting & Investment Decisions (Part 06)',
    },
    {
      id: 'm15-sr-p6-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**A. Payback Period:** Initial Investment ÷ Annual Cash Inflow (e.g., ₹5,00,000 ÷ ₹1,25,000 = 4 years; ignores time value of money and post-payback cash flows).',
        '**B. Net Present Value (NPV):** Compares present value of expected future cash flows minus initial investment (Positive NPV creates value; Negative destroys; Zero earns exact required return).',
        '**C. Internal Rate of Return (IRR):** Discount rate where NPV = 0; compare with cost of capital alongside scale, timing, and risk. **Founder Insight:** NPV is generally stronger for comparing mutually exclusive investments.',
      ],
    },

    // Part 07 — Financing & Capital Structure
    {
      id: 'm15-sr-p7-h',
      type: 'heading',
      level: 2,
      text: '12 & 13. Debt vs Equity & Funding Sources in India (Part 07)',
    },
    {
      id: 'm15-sr-p7-compare',
      type: 'compare',
      leftTitle: 'Debt vs Equity',
      leftItems: [
        'Debt: Borrowed capital, requires repayment & interest, retains ownership, raises financial risk.',
        'Equity: Ownership capital, no loan repayment, investor expectations, dilutes ownership & control.',
        'Theories: Trade-Off Theory, Pecking Order Theory, Modigliani–Miller Proposition.',
      ],
      rightTitle: 'Funding Sources in India',
      rightItems: [
        'Bootstrapping (early self-funded) | Angel Investors | Venture Capital',
        'Bank Loans (expansion/ops) | Strategic Investors (capital + synergies)',
        'Govt Programmes: Startup India, MUDRA, CGTMSE, SIDBI (check official eligibility).',
      ],
    },

    // Part 08 — Financial Risk & Controls
    {
      id: 'm15-sr-p8-h',
      type: 'heading',
      level: 2,
      text: '14 & 15. Five Major Financial Risks & Controls (Part 08)',
    },
    {
      id: 'm15-sr-p8-table',
      type: 'table',
      headers: ['Risk', 'Meaning', 'Example'],
      rows: [
        ['Liquidity Risk', 'Insufficient cash for obligations', 'Cannot pay salaries'],
        ['Credit Risk', 'Customer fails to pay', 'Overdue customer invoice'],
        ['Interest Rate Risk', 'Borrowing costs change', 'Floating loan becomes expensive'],
        ['Foreign Exchange Risk', 'Currency movements affect costs', 'Import becomes more expensive'],
        ['Market Risk', 'Business conditions affect performance', 'Demand falls unexpectedly'],
      ],
    },
    {
      id: 'm15-sr-p8-p1',
      type: 'paragraph',
      text: '**Six Financial Controls:** (1) Separation of duties, (2) Payment authorisation, (3) Bank reconciliation, (4) Purchase & invoice verification, (5) Budget monitoring, and (6) Restricted system access & proper documentation.',
    },

    // Part 09 — Two EPEEX Frameworks
    {
      id: 'm15-sr-p9-h',
      type: 'heading',
      level: 2,
      text: '16 & 17. The Two EPEEX Frameworks (Part 09)',
    },
    {
      id: 'm15-sr-p9-flow',
      type: 'flow',
      title: 'Planning & Control + Strategic Capital Decisions',
      steps: [
        { label: 'EPEEX C.L.E.A.R.', detail: 'Calculate → List → Estimate → Analyse → Respond Early' },
        { label: 'EPEEX C.A.P.I.T.A.L.', detail: 'Calculate → Analyse → Project → Identify → Test → Authorise → Learn' },
      ],
    },

    // Part 10 — Founder's Financial Checklist
    {
      id: 'm15-sr-p10-h',
      type: 'heading',
      level: 2,
      text: "The Founder's Financial Checklist (Part 10)",
    },
    {
      id: 'm15-sr-p10-list',
      type: 'list',
      style: 'bullet',
      items: [
        'Do I understand the actual financial requirement and working capital impact?',
        'How quickly will the investment generate cash, and have I calculated expected return?',
        'Is the funding source suitable, and can the business afford repayments?',
        'What happens if revenue is lower than expected, and have I checked liquidity, credit, and market risks?',
        'Is there a system to monitor the results?',
      ],
    },

    // Final Practice — Worked Solution
    {
      id: 'm15-sr-prac-h',
      type: 'heading',
      level: 2,
      text: 'Final Practice — Worked Expansion Review (₹20,00,000)',
    },
    {
      id: 'm15-sr-prac-f1',
      type: 'formula',
      label: 'Investment = ₹20,00,000 (₹8L Internal + ₹12L Debt) | ₹6,00,000/yr × 3 yrs @ 10% Discount Rate',
      lines: [
        {
          label: '1. Payback Period (Does not fully recover within the 3-year forecast)',
          expression: 'Payback = ₹20,00,000 ÷ ₹6,00,000 ≈ 3.33 years',
          tone: 'white',
        },
        {
          label: '2. Present Value = ₹5,45,455 (Y1) + ₹4,95,868 (Y2) + ₹4,50,789 (Y3) = ₹14,92,112',
          expression: 'NPV = ₹14,92,112 − ₹20,00,000 ≈ −₹5,07,888 (Negative NPV)',
          tone: 'blue',
        },
      ],
    },
    {
      id: 'm15-sr-prac-p1',
      type: 'paragraph',
      text: 'Under these assumptions, the expansion has a **negative NPV**—meaning management should reconsider the investment cost, expected cash flows, timing, or operating model rather than accepting it blindly. Business ambition must be supported by financial discipline.',
    },

    // Module 15 Milestone
    {
      id: 'm15-sr-ms-h',
      type: 'heading',
      level: 2,
      text: 'Your Module 15 Milestone',
    },
    {
      id: 'm15-sr-ms-note',
      type: 'note',
      label: 'Milestone · 15 of 24 Modules Completed (62.5%)',
      text: 'Founder, you have completed **15 out of 24 modules, 30 individual lessons, and 15 Smart Revisions (62.5% through EPEEX)!** Remember: **Lesson 01:** Plan your money before you spend it. **Lesson 02:** Allocate your capital only after understanding the opportunity and its risks. Next step: managing the people, systems, and operations that turn business plans into real results!',
    },
  ],
  references: [],
};
