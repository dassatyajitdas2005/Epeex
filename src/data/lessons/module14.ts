import type { Lesson } from '@/types';

export const MODULE_14_LESSON_01: Partial<Lesson> = {
  title: 'Understanding Finance, Accounting & The Language of Business',
  description:
    'Learn the difference between bookkeeping, accounting, and finance; master the 5 accounting elements, the Accounting Equation, double-entry debits & credits (DEALER), cash vs accrual accounting, and revenue vs profit vs cash.',
  readingTime: 25,
  contentBlocks: [
    {
      id: 'm14-l1-obj',
      type: 'objectives',
      items: [
        'Explain the difference between finance, accounting and bookkeeping.',
        'Understand the five major elements of financial accounting.',
        'Apply the fundamental accounting equation.',
        'Distinguish assets, liabilities, equity, revenue and expenses.',
        'Understand how business transactions affect financial records.',
        'Explain double-entry accounting, debits and credits at a foundational level.',
        'Differentiate cash-basis and accrual-basis accounting.',
        'Recognise the importance of accurate financial records in business decisions.',
      ],
    },

    // Introduction
    {
      id: 'm14-l1-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm14-l1-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Imagine that tomorrow you launch your own business. You have a product, a website, a few customers and some money in your bank account. People are appreciating your work, you are receiving orders, and your business appears to be growing. But can you answer how much money your business actually earned, how much it spends every month, how much is still owed by customers, how much your business owes others, how much cash you can safely spend, and whether your business is profitable or simply receiving money?",
    },
    {
      id: 'm14-l1-intro-p2',
      type: 'paragraph',
      text: 'If you cannot answer these questions, you are running a business without understanding its financial condition—and that is dangerous. I don’t expect you to become a Chartered Accountant after completing EPEEX. I want you to become a founder who understands financial information, asks the right questions and makes better business decisions. Think about this lesson as learning a new language so financial reports no longer look like random numbers.',
    },

    // 01. First, Understand What Finance Actually Means
    {
      id: 'm14-l1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. First, Understand What Finance Actually Means',
    },
    {
      id: 'm14-l1-s1-p1',
      type: 'paragraph',
      text: '**Finance** is the discipline of managing money, funding, investments, financial risks and resources to achieve personal or organisational objectives. Suppose you run a small website development company and receive ₹50,000 this month—should you immediately spend ₹30,000 on a new laptop? Not necessarily. First understand operating expenses, upcoming supplier payments, employee/freelancer payments, taxes, available cash and future business requirements.',
    },
    {
      id: 'm14-l1-s1-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Financial Accounting:** Records and reports the financial activities of a business for people who need to understand its financial performance and position.',
        '**2. Managerial Accounting:** Provides internal financial information to managers and founders to help with planning, budgeting, cost control and decision-making.',
        '**3. Corporate Finance:** Focuses on major financial decisions—raising capital, investing money, managing financial risks and determining how a company finances growth.',
      ],
    },

    // 02. Accounting Is the Language of Business
    {
      id: 'm14-l1-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Accounting Is the Language of Business',
    },
    {
      id: 'm14-l1-s2-p1',
      type: 'paragraph',
      text: 'Founder A says: *"My business is doing really well. We are getting lots of orders."* Founder B says: *"Our revenue increased by 18% this quarter, but our operating expenses increased by 25%. Our margins have declined, and we need to investigate the reason."* Founder B examines financial information. **Accounting** is the process of identifying, recording, classifying, summarising and communicating financial transactions and information.',
    },
    {
      id: 'm14-l1-s2-compare',
      type: 'compare',
      leftTitle: 'Bookkeeping vs Accounting vs Finance',
      leftItems: [
        'Bookkeeping — Recording daily financial transactions (sales, purchases, payments, receipts).',
        'Accounting — Organising, classifying, analysing and reporting financial information.',
        'Finance — Using financial information to decide funding, spending, investment and management.',
      ],
      rightTitle: 'Practical Example (MERO receives ₹20,000)',
      rightItems: [
        'Bookkeeping records the customer payment and related transactions.',
        'Accounting classifies the revenue and expenses and prepares financial reports.',
        'Finance decides how much to retain, spend on operations or invest in growth.',
      ],
    },

    // 03. The Five Elements of Financial Accounting
    {
      id: 'm14-l1-s3-h',
      type: 'heading',
      level: 2,
      text: '03. The Five Elements of Financial Accounting',
    },
    {
      id: 'm14-l1-s3-p1',
      type: 'paragraph',
      text: 'Central to IFRS and Indian accounting education, almost every basic business transaction can be understood through five elements:',
    },
    {
      id: 'm14-l1-s3-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**A. Assets — What the Business Controls:** Present economic resources controlled by a business as a result of past events with potential future economic benefits (e.g., a pharmacy with ₹1,00,000 inventory, ₹40,000 bank cash, ₹60,000 shelving/equipment). **Current Assets** (cash, inventory, trade receivables, short-term deposits) vs **Non-Current Assets** (buildings, machinery, long-term equipment, recognised intangible assets like software rights, patents, trademarks).',
        '**B. Liabilities — What the Business Owes:** Present obligations arising from past events (e.g., MERO buying a ₹60,000 laptop on 30-day credit). **Current Liabilities** (trade payables, short-term borrowings, outstanding expenses) vs **Non-Current Liabilities** (long-term borrowings).',
        "**C. Equity — The Owners' Residual Interest:** Residual interest in assets after deducting liabilities (`Equity = Assets − Liabilities`; e.g., ₹10,00,000 − ₹4,00,000 = ₹6,00,000). Equity changes with owner capital, profits, losses and distributions—and is not the same as cash in the bank.",
        '**D. Income — What the Business Earns:** Increases in economic benefits that increase equity (other than owner contributions), including revenue from ordinary activities (e.g., website fees, SaaS subscriptions). Revenue does not automatically equal profit or cash received.',
        '**E. Expenses — The Costs of Running a Business:** Decreases in economic benefits that reduce equity (e.g., salaries, rent, internet, hosting ₹2,000 + marketing ₹3,000 + other ₹1,000 = ₹6,000).',
      ],
    },
    {
      id: 'm14-l1-s3-table',
      type: 'table',
      headers: ['Element', 'Simple Meaning', 'Example'],
      rows: [
        ['Asset', 'Resource controlled', 'Laptop'],
        ['Liability', 'Obligation owed', 'Bank loan'],
        ['Equity', "Owners' residual interest", "Owner's capital"],
        ['Income', 'Increase in economic benefits', 'Website revenue'],
        ['Expense', 'Decrease in economic benefits', 'Marketing cost'],
      ],
    },
    {
      id: 'm14-l1-s3-note',
      type: 'note',
      label: 'Founder Insight',
      text: 'Whenever you see a financial transaction, first ask: **Which of these five elements does it affect?**',
    },

    // 04. The Accounting Equation
    {
      id: 'm14-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. The Most Important Formula in Basic Accounting',
    },
    {
      id: 'm14-l1-s4-f1',
      type: 'formula',
      label: 'The Accounting Equation (Foundation of Double-Entry Accounting)',
      lines: [
        {
          label: 'Always remains balanced across every transaction',
          expression: 'Assets = Liabilities + Equity',
          tone: 'blue',
        },
        {
          label: 'Step-by-step: ₹2,00,000 capital + ₹1,00,000 loan − ₹60,000 cash for equipment + ₹30,000 cash revenue',
          expression: '₹3,30,000 = ₹1,00,000 + ₹2,30,000',
          tone: 'green',
        },
      ],
    },

    // 05. Understanding Double-Entry Accounting
    {
      id: 'm14-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Understanding Double-Entry Accounting',
    },
    {
      id: 'm14-l1-s5-p1',
      type: 'paragraph',
      text: 'Every financial transaction has at least two accounting effects, so **Total Debits = Total Credits**. Debits and credits are the left and right sides of an entry—use **DEALER** as a starting memory aid (**D**ividends/drawings, **E**xpenses, **A**ssets normally debit; **L**iabilities, **E**quity, **R**evenue normally credit).',
    },
    {
      id: 'm14-l1-s5-table',
      type: 'table',
      headers: ['Account Type', 'Increase', 'Decrease'],
      rows: [
        ['Assets', 'Debit', 'Credit'],
        ['Expenses', 'Debit', 'Credit'],
        ['Liabilities', 'Credit', 'Debit'],
        ['Equity', 'Credit', 'Debit'],
        ['Income', 'Credit', 'Debit'],
      ],
    },
    {
      id: 'm14-l1-s5-p2',
      type: 'paragraph',
      text: "Examples: Depositing ₹1,00,000 into the business bank account debits **Bank ₹1,00,000** and credits **Owner's Capital ₹1,00,000**. Paying ₹5,000 for a software subscription debits **Software Expense ₹5,000** and credits **Bank ₹5,000**.",
    },

    // 06. Cash Accounting vs Accrual Accounting
    {
      id: 'm14-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Cash Accounting vs Accrual Accounting',
    },
    {
      id: 'm14-l1-s6-compare',
      type: 'compare',
      leftTitle: 'Cash-Basis Accounting',
      leftItems: [
        'Transactions are recorded when cash is actually received or paid.',
        'Example: Complete a ₹30,000 project in December, receive payment in January → recorded in January.',
      ],
      rightTitle: 'Accrual-Basis Accounting',
      rightItems: [
        'Transactions are recorded when income is earned or expenses incurred (under applicable standards).',
        'Example: Performance obligation satisfied in December, payment arrives in January → revenue may be recognised in December.',
      ],
    },
    {
      id: 'm14-l1-s6-note',
      type: 'note',
      variant: 'amber',
      label: 'Remember',
      text: '**Revenue is not the same as cash received.** If your company completes ₹2,00,000 of work in a month and collects ₹50,000 in cash, ₹1,50,000 remains outstanding from customers.',
    },

    // 07. Revenue, Profit and Cash
    {
      id: 'm14-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Revenue, Profit and Cash: Three Different Things',
    },
    {
      id: 'm14-l1-s7-table',
      type: 'table',
      headers: ['Illustrative EPEEX Teaching Example (1,000 subscribers × ₹89)', 'Amount'],
      rows: [
        ['Monthly Revenue', '₹89,000'],
        ['Hosting and software', '₹5,000'],
        ['Marketing', '₹15,000'],
        ['Design and content operations', '₹10,000'],
        ['Other expenses', '₹5,000'],
        ['Total Expenses', '₹35,000'],
        ['Simplified Profit (₹89,000 − ₹35,000)', '₹54,000'],
      ],
    },
    {
      id: 'm14-l1-s7-p1',
      type: 'paragraph',
      text: 'Even with ₹54,000 simplified profit (fictional teaching example), ₹54,000 is not necessarily available in the bank—due to advance payments, pending payments, unpaid expenses, taxes, payment fees, refunds, or accounting adjustments. **Revenue** is income from ordinary activities; **Profit** is surplus after expenses; **Cash Flow** is actual cash moving in and out. A profitable company can still experience cash shortages.',
    },

    // 08. The Three Financial Statements
    {
      id: 'm14-l1-s8-h',
      type: 'heading',
      level: 2,
      text: '08. The Three Financial Statements: Your First Introduction',
    },
    {
      id: 'm14-l1-s8-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Balance Sheet (Financial Position):** Snapshot at a specific date reporting Assets, Liabilities and Equity.',
        '**2. Income Statement / Profit & Loss (Financial Performance):** Performance over a period reporting Income, Expenses and Profit or Loss.',
        '**3. Cash Flow Statement (Cash Movement):** Cash inflows and outflows across Operating, Investing and Financing activities.',
      ],
    },

    // 09. Financial Discipline
    {
      id: 'm14-l1-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Financial Discipline: The Habits Every Founder Needs',
    },
    {
      id: 'm14-l1-s9-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**1. Separate Personal and Business Money:** Use proper business banking and record-keeping.',
        '**2. Record Every Transaction:** Never depend on memory for sales, purchases, payments, receipts or loans.',
        '**3. Keep Supporting Documents:** Maintain invoices, receipts, contracts and confirmations.',
        '**4. Review Your Numbers Regularly:** Track revenue, expenses, outstanding payments and available cash.',
        '**5. Track Money Customers Owe You:** A credit sale is not the same as cash collected.',
        '**6. Understand Your Financial Commitments:** Know supplier dues, salaries, loans and subscriptions.',
        '**7. Do Not Confuse Business Money with Personal Wealth:** A business bank balance is not personal income—and follow applicable Indian accounting and tax compliance.',
      ],
    },

    // 10. Real Founder Perspective
    {
      id: 'm14-l1-s10-h',
      type: 'heading',
      level: 2,
      text: '10. A Real Founder Perspective: Why Financial Literacy Changes Decisions',
    },
    {
      id: 'm14-l1-s10-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Case A — A Growing Pharmacy:** Sales rise alongside slow-moving stock, tying up cash in inventory. *Lesson: More inventory does not automatically mean a healthier business.*',
        '**Case B — A Software Startup:** Annual subscriptions look strong while heavy hiring and infra spend burn cash. *Lesson: Growth must be supported by financial capacity.*',
        '**Case C — A Digital Agency:** After recording freelancer, software and ad costs on a ₹1,00,000 project, actual contribution is much lower. *Lesson: Never treat selling price as personal earnings.*',
      ],
    },

    // 11. EPEEX F.I.N.A.N.C.E. Check
    {
      id: 'm14-l1-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Your EPEEX Financial Thinking Framework (F.I.N.A.N.C.E. Check)',
    },
    {
      id: 'm14-l1-s11-flow',
      type: 'flow',
      title: 'The EPEEX F.I.N.A.N.C.E. Check',
      steps: [
        { label: 'F — Find', detail: 'What happened (sale, purchase, payment, loan, investment)?' },
        { label: 'I — Identify', detail: 'Which financial elements/accounts are affected?' },
        { label: 'N — Note', detail: 'What is the amount and supporting document?' },
        { label: 'A — Apply', detail: 'How should the transaction be classified and recorded?' },
        { label: 'N — Notice Cash', detail: 'Did cash actually move? If not, when is it expected?' },
        { label: 'C — Check Impact', detail: 'Does it affect profit, assets, liabilities, equity or cash?' },
        { label: 'E — Evaluate', detail: 'What should the founder do with this information?' },
      ],
    },

    // 12. EPEEX Founder Challenge
    {
      id: 'm14-l1-s12-h',
      type: 'heading',
      level: 2,
      text: '12. The EPEEX Founder Challenge — Build Your First Business Accounts',
    },
    {
      id: 'm14-l1-s12-p1',
      type: 'paragraph',
      text: 'Start a digital business with ₹2,00,000 owner capital. Month 1: (1) ₹50,000 bank loan; (2) ₹60,000 laptop in cash; (3) ₹10,000 software/operating expenses; (4) ₹40,000 customer projects in cash; (5) ₹20,000 project on credit; (6) ₹5,000 paid towards supplier bill. Create **MY FIRST BUSINESS FINANCIAL RECORD** (Excel, Google Sheets or notebook):',
    },
    {
      id: 'm14-l1-s12-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Part A — Classify Transactions:** Identify which affect Assets, Liabilities, Equity, Income and Expenses.',
        '**Part B — Apply Accounting Equation:** Calculate final Assets, Liabilities and Equity (including income & expense effects).',
        '**Part C — Cash vs Revenue:** Calculate total revenue earned, cash collected, customer receivables and total expenses.',
        '**Part D — Explain Your Business:** Answer whether the business is profitable, has enough cash for next commitments, why the ₹20,000 credit sale differs from cash, and what to monitor next month.',
      ],
    },

    // Final Thought
    {
      id: 'm14-l1-final-h',
      type: 'heading',
      level: 2,
      text: 'A Final Thought Before You Move Forward',
    },
    {
      id: 'm14-l1-final-note',
      type: 'note',
      variant: 'amber',
      label: 'Founder Takeaway',
      text: '**A founder does not need to personally perform every accounting task. But a founder must understand what the numbers are saying.** In Lesson 02, we will read and interpret the three major financial statements and identify what they reveal about a company’s financial health.',
    },
  ],
  summary: [
    'Bookkeeping records daily transactions; Accounting classifies and reports them; Finance uses financial information to make funding, spending, and investment decisions.',
    'Every basic transaction affects one or more of the five accounting elements: Assets, Liabilities, Equity, Income, and Expenses.',
    'The Accounting Equation (Assets = Liabilities + Equity) must always remain balanced, supported by double-entry accounting (Total Debits = Total Credits; DEALER memory aid).',
    'Cash-basis accounting records transactions when cash moves, while accrual-basis accounting records income when earned and expenses when incurred.',
    'Revenue, Profit, and Cash Flow are three different things—a profitable company can still suffer cash shortages if collections lag or inventory ties up cash.',
    'The Balance Sheet (position), Income Statement (performance), and Cash Flow Statement (cash movement) work together to show financial health.',
    'Disciplined founders separate personal and business money, document every transaction, track receivables, and apply the EPEEX F.I.N.A.N.C.E. Check.',
  ],
  references: [],
};

export const MODULE_14_LESSON_02: Partial<Lesson> = {
  title: 'Reading Financial Statements: Understanding the True Health of a Business',
  description:
    'Read and connect the Income Statement, Balance Sheet, and Cash Flow Statement; calculate Working Capital, 6 key ratios, EBITDA, and Free Cash Flow; spot 5 financial warning signs; and apply the EPEEX S.I.G.N.A.L. Framework.',
  readingTime: 28,
  contentBlocks: [
    {
      id: 'm14-l2-obj',
      type: 'objectives',
      items: [
        'Explain the purpose and structure of the three major financial statements.',
        "Analyse a company's income statement and calculate important profit margins.",
        'Interpret a balance sheet and understand working capital.',
        'Read operating, investing and financing cash flows.',
        'Explain how the three financial statements connect.',
        'Calculate and interpret selected financial ratios.',
        'Recognise financial warning signs and understand the importance of accounting notes.',
        'Prepare a basic financial health assessment of a business.',
      ],
    },

    // Introduction
    {
      id: 'm14-l2-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm14-l2-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Today, think like a business analyst. Suppose you consider buying a small software company whose founder says: *\"Our company generates ₹50 lakh in annual revenue, has excellent growth potential and is already profitable.\"* Before trusting that claim, investigate: how much revenue becomes profit, how much cash it generates, how much debt it carries, whether customers pay on time, whether growth is sustainable, and whether expenses are growing faster than revenue.",
    },

    // 01. The Financial Story of a Business
    {
      id: 'm14-l2-s1-h',
      type: 'heading',
      level: 2,
      text: '01. The Financial Story of a Business (Part 01 — The Three Statements)',
    },
    {
      id: 'm14-l2-s1-table',
      type: 'table',
      headers: ['Financial Statement', 'Main Question'],
      rows: [
        ['Income Statement', 'Is the business profitable?'],
        ['Balance Sheet', 'What is its financial position?'],
        ['Cash Flow Statement', 'Is it generating and managing cash?'],
      ],
    },
    {
      id: 'm14-l2-s1-p1',
      type: 'paragraph',
      text: "These statements are connected. You should never judge a company's health using only one of them.",
    },

    // 02. The Income Statement
    {
      id: 'm14-l2-s2-h',
      type: 'heading',
      level: 2,
      text: '02. The Income Statement — Measuring Business Performance',
    },
    {
      id: 'm14-l2-s2-p1',
      type: 'paragraph',
      text: 'The Income Statement (Statement of Profit and Loss) reports performance over a period (month, quarter, half-year or financial year). Using a fictional EPEEX monthly illustration (1,000 subscribers × ₹89 = ₹89,000):',
    },
    {
      id: 'm14-l2-s2-table',
      type: 'table',
      headers: ['Illustrative Income Statement — Monthly (Fictional Teaching Figures)', 'Amount'],
      rows: [
        ['Subscription revenue', '₹89,000'],
        ['Direct costs (Hosting ₹8,000 + Other direct ₹7,000)', '(₹15,000)'],
        ['Gross Profit (Margin = ₹74,000 ÷ ₹89,000 ≈ 83.15%)', '₹74,000'],
        ['Operating expenses (Marketing ₹15,000 + Admin ₹10,000 + Depreciation ₹2,000)', '(₹27,000)'],
        ['Operating Profit', '₹47,000'],
        ['Interest expense', '(₹1,000)'],
        ['Profit Before Tax', '₹46,000'],
        ['Tax expense', '(₹5,000)'],
        ['Net Profit', '₹41,000'],
      ],
    },
    {
      id: 'm14-l2-s2-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Gross Profit:** Profit after deducting direct costs.',
        '**Operating Profit:** Profit after deducting operating expenses, before financing costs and tax.',
        '**Net Profit:** The final profit after relevant expenses, finance costs and taxes.',
      ],
    },
    {
      id: 'm14-l2-s2-p2',
      type: 'paragraph',
      text: 'A company may have excellent gross margins (₹83.15 per ₹100) yet poor net profitability because of high marketing, administrative, financing or other expenses. Always look beyond revenue.',
    },

    // 03. The Balance Sheet & Working Capital
    {
      id: 'm14-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. The Balance Sheet — Understanding What the Business Owns and Owes',
    },
    {
      id: 'm14-l2-s3-p1',
      type: 'paragraph',
      text: 'The Balance Sheet shows assets, liabilities and equity at a specific date—a financial photograph where **Assets = Liabilities + Equity** (₹5,50,000 = ₹2,00,000 + ₹3,50,000):',
    },
    {
      id: 'm14-l2-s3-table1',
      type: 'table',
      headers: ['Illustrative Balance Sheet — Assets (31 March)', 'Amount'],
      rows: [
        ['Cash and bank balance', '₹2,00,000'],
        ['Customer receivables (earned, not yet cash)', '₹1,00,000'],
        ['Equipment', '₹2,00,000'],
        ['Other assets', '₹50,000'],
        ['Total Assets', '₹5,50,000'],
      ],
    },
    {
      id: 'm14-l2-s3-table2',
      type: 'table',
      headers: ['Illustrative Balance Sheet — Liabilities & Equity (31 March)', 'Amount'],
      rows: [
        ['Supplier payables', '₹50,000'],
        ['Bank loan', '₹1,50,000'],
        ["Owner's equity", '₹3,50,000'],
        ['Total Liabilities and Equity', '₹5,50,000'],
      ],
    },
    {
      id: 'm14-l2-s3-f1',
      type: 'formula',
      label: 'Working Capital',
      lines: [
        {
          label: 'Example: ₹3,00,000 Current Assets − ₹1,50,000 Current Liabilities',
          expression: 'Working Capital = Current Assets − Current Liabilities = ₹1,50,000',
          tone: 'green',
        },
      ],
    },
    {
      id: 'm14-l2-s3-p2',
      type: 'paragraph',
      text: 'Positive working capital indicates a short-term asset buffer over short-term obligations, but context matters: slow inventory or overdue receivables can make the position less comfortable. Ask: **Can the business convert its current assets into cash when payments become due?**',
    },

    // 04. The Cash Flow Statement
    {
      id: 'm14-l2-s4-h',
      type: 'heading',
      level: 2,
      text: '04. The Cash Flow Statement — Following the Actual Money',
    },
    {
      id: 'm14-l2-s4-p1',
      type: 'paragraph',
      text: 'A business can report ₹5 lakh net profit yet have very little cash in the bank due to credit sales, paying suppliers early, buying equipment, repaying loans, receiving advances, or non-cash depreciation:',
    },
    {
      id: 'm14-l2-s4-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**A. Operating Activities:** Cash generated or used by principal business activities (customer receipts, supplier/employee payments). Healthy core cash flow funds operations.',
        '**B. Investing Activities:** Acquiring or disposing of long-term assets/investments (e.g., spending ₹2 lakh on computers is an investing outflow capitalised and depreciated—not an immediate ₹2 lakh loss).',
        '**C. Financing Activities:** Raising and returning capital (bank loans, principal repayments, share issues, owner capital, dividends). Receiving a ₹5 lakh bank loan raises cash alongside a liability.',
      ],
    },
    {
      id: 'm14-l2-s4-table',
      type: 'table',
      headers: ['Simple Cash Flow Example (Opening Cash ₹1,20,000)', 'Amount'],
      rows: [
        ['Operating cash inflow', '₹1,00,000'],
        ['Investing cash outflow', '(₹40,000)'],
        ['Financing cash inflow', '₹20,000'],
        ['Net increase in cash', '₹80,000'],
        ['Closing cash balance', '₹2,00,000'],
      ],
    },

    // 05. Connecting the Three Statements
    {
      id: 'm14-l2-s5-h',
      type: 'heading',
      level: 2,
      text: '05. How the Three Financial Statements Work Together (Part 02)',
    },
    {
      id: 'm14-l2-s5-compare',
      type: 'compare',
      leftTitle: 'Example 1 — ₹50,000 Project on Credit',
      leftItems: [
        'Income Statement: Revenue +₹50,000 (when recognition requirements are met).',
        'Balance Sheet: Customer receivables +₹50,000; net profit contributes to retained earnings in equity.',
        'Cash Flow: No immediate cash receipt until customer pays (then cash rises, receivables fall).',
      ],
      rightTitle: 'Example 2 — ₹1,00,000 Equipment in Cash',
      rightItems: [
        'Balance Sheet: Cash decreases, equipment increases.',
        'Cash Flow: Shown as an investing cash outflow.',
        'Income Statement: Not necessarily an immediate full expense; capitalised and depreciated over useful life.',
      ],
    },
    {
      id: 'm14-l2-s5-note',
      type: 'note',
      label: 'Key Connection',
      text: '**No single statement tells the complete story.** Net profit feeds equity on the Balance Sheet, while depreciation, receivables and payables reconcile profit with operating cash flow.',
    },

    // 06. Financial Ratios
    {
      id: 'm14-l2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Financial Ratios: Turning Numbers into Decisions (Part 03)',
    },
    {
      id: 'm14-l2-s6-p1',
      type: 'paragraph',
      text: 'Ratios compare relationships between numbers to spot trends and ask better questions—always interpret them alongside industry, business model, accounting policies and historical trends:',
    },
    {
      id: 'm14-l2-s6-f1',
      type: 'formula',
      label: 'Six Essential Financial Ratios',
      lines: [
        {
          label: '1. Current Ratio (₹4L ÷ ₹2L = 2:1 — watch idle cash or slow stock)',
          expression: 'Current Ratio = Current Assets ÷ Current Liabilities',
          tone: 'blue',
        },
        {
          label: '2. Debt-to-Equity (₹3L ÷ ₹6L = 0.5 — check debt & lease definitions)',
          expression: "Debt-to-Equity = Total Debt ÷ Shareholders' Equity",
          tone: 'white',
        },
        {
          label: '3. Gross Profit Margin (₹6L ÷ ₹10L = 60%)',
          expression: 'Gross Profit Margin = (Gross Profit ÷ Revenue) × 100',
          tone: 'green',
        },
        {
          label: '4. Net Profit Margin (₹1L ÷ ₹10L = 10%)',
          expression: 'Net Profit Margin = (Net Profit ÷ Revenue) × 100',
          tone: 'blue',
        },
        {
          label: '5. Return on Equity (₹1.2L ÷ ₹6L = 20% — high debt can inflate ROE)',
          expression: "ROE = (Net Profit ÷ Average Shareholders' Equity) × 100",
          tone: 'white',
        },
        {
          label: '6. Receivables Turnover (Net Credit Sales ÷ Avg Receivables) & DSO',
          expression: 'DSO ≈ (Average Trade Receivables ÷ Net Credit Sales) × Days',
          tone: 'green',
        },
      ],
    },

    // 07 & 08. EBITDA & Free Cash Flow
    {
      id: 'm14-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07 & 08. EBITDA and Free Cash Flow',
    },
    {
      id: 'm14-l2-s7-p1',
      type: 'paragraph',
      text: '**EBITDA** (**Earnings Before Interest, Taxes, Depreciation and Amortisation**) examines operating performance before financing, tax and non-cash effects. **Warning: EBITDA is not the same as cash flow**—a company with positive EBITDA can still struggle with late customer payments, high capital expenditure, loan repayments, working capital and taxes. Always check how EBITDA is adjusted.',
    },
    {
      id: 'm14-l2-s7-f1',
      type: 'formula',
      label: 'Free Cash Flow (Cash Available After Capital Investment)',
      lines: [
        {
          label: 'Example: ₹5,00,000 Operating Cash Flow − ₹2,00,000 Capital Expenditure',
          expression: 'Free Cash Flow = Operating Cash Flow − Capital Expenditure = ₹3,00,000',
          tone: 'green',
        },
      ],
    },

    // 09. Five Warning Signs
    {
      id: 'm14-l2-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Five Warning Signs You Should Never Ignore (Part 04)',
    },
    {
      id: 'm14-l2-s9-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Warning 1 — Revenue grows, but receivables grow much faster:** Customers take longer to pay; check overdue balances and bad debts.',
        '**Warning 2 — Profit grows, but operating cash flow is weak:** Profit relies on credit sales or accounting items that don’t immediately produce cash.',
        '**Warning 3 — Debt increases rapidly:** Check interest costs, repayment schedules and operating cash coverage.',
        '**Warning 4 — Inventory increases without matching sales growth:** Slow-moving stock ties up cash and creates expiry/obsolescence risk (especially in pharmacies).',
        '**Warning 5 — Profits depend on unusual or one-time gains:** Separate recurring operations from asset sales or exceptional events.',
      ],
    },

    // 10 & 11. Notes & Reading an Annual Report
    {
      id: 'm14-l2-s10-h',
      type: 'heading',
      level: 2,
      text: '10 & 11. Notes to Accounts & Reading a Real Annual Report',
    },
    {
      id: 'm14-l2-s10-p1',
      type: 'paragraph',
      text: 'Reading only the headline pages of an annual report is not enough. **Notes to Accounts** disclose revenue recognition policies, debt terms, impairments, **Related-Party Transactions** (deals with directors or connected entities) and **Contingent Liabilities** (possible obligations like pending legal claims). Examine **Management Commentary** alongside the financial statements, not as independent proof.',
    },
    {
      id: 'm14-l2-s10-flow',
      type: 'flow',
      title: '6-Step Reading Sequence for Real Annual Reports (Infosys, Tata Motors, Reliance, Zomato)',
      steps: [
        { label: '1. Business', detail: 'What does it sell, who are customers, how does it earn revenue?' },
        { label: '2. Income Statement', detail: 'Check revenue growth, margins, operating expenses, finance costs & net profit.' },
        { label: '3. Balance Sheet', detail: 'Check cash, receivables, inventory, borrowings, payables & equity.' },
        { label: '4. Cash Flow', detail: 'Compare operating, investing, financing flows & CapEx.' },
        { label: '5. Notes', detail: 'Read policies, debt details, related-party & contingent items.' },
        { label: '6. Multi-Year Trend', detail: 'Compare at least 3 years to spot real patterns.' },
      ],
    },

    // 12. EPEEX S.I.G.N.A.L. Framework
    {
      id: 'm14-l2-s12-h',
      type: 'heading',
      level: 2,
      text: '12. The EPEEX S.I.G.N.A.L. Framework (Part 05)',
    },
    {
      id: 'm14-l2-s12-flow',
      type: 'flow',
      title: 'S → I → G → N → A → L',
      steps: [
        { label: 'S — SALES', detail: 'Understand revenue sources, growth and customer concentration.' },
        { label: 'I — INCOME', detail: 'Examine gross, operating and net profit margins.' },
        { label: 'G — GEARING', detail: 'Understand debt, interest obligations and equity structure.' },
        { label: 'N — NET WORKING CAPITAL', detail: 'Study current assets, liabilities, receivables, inventory & payables.' },
        { label: 'A — ACTUAL CASH', detail: 'Compare operating cash flow with reported profit and CapEx.' },
        { label: 'L — LONG-TERM RISKS', detail: 'Read notes, commitments, contingent liabilities & commentary.' },
      ],
    },

    // 13. EPEEX Founder Challenge — NovaTech
    {
      id: 'm14-l2-s13-h',
      type: 'heading',
      level: 2,
      text: '13. The EPEEX Founder Challenge — Become a Financial Analyst (NovaTech)',
    },
    {
      id: 'm14-l2-s13-p1',
      type: 'paragraph',
      text: 'Evaluate fictional SaaS company **NovaTech Solutions Pvt. Ltd.** using these simplified annual figures and prepare a 1-page report titled **NOVATECH — FINANCIAL HEALTH ANALYSIS**:',
    },
    {
      id: 'm14-l2-s13-table1',
      type: 'table',
      headers: ['NovaTech Income Statement & Cash Flow', 'Amount'],
      rows: [
        ['Revenue', '₹20,00,000'],
        ['Direct service costs', '₹6,00,000'],
        ['Operating expenses (excl. depreciation)', '₹8,00,000'],
        ['Depreciation', '₹1,00,000'],
        ['Interest expense', '₹50,000'],
        ['Tax expense', '₹1,00,000'],
        ['Operating cash flow', '₹2,50,000'],
        ['Capital expenditure', '₹1,00,000'],
        ['Loan principal repayment', '₹50,000'],
      ],
    },
    {
      id: 'm14-l2-s13-table2',
      type: 'table',
      headers: ['NovaTech Balance Sheet', 'Amount'],
      rows: [
        ['Cash and bank', '₹2,00,000'],
        ['Trade receivables', '₹3,00,000'],
        ['Other current assets', '₹1,00,000'],
        ['Equipment & other non-current assets', '₹8,00,000'],
        ['Total Assets', '₹14,00,000'],
        ['Current liabilities', '₹3,00,000'],
        ['Long-term borrowings', '₹4,00,000'],
        ['Equity', '₹7,00,000'],
        ['Total Liabilities and Equity', '₹14,00,000'],
      ],
    },
    {
      id: 'm14-l2-s13-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Part A — Profitability:** Calculate Gross Profit, Gross Profit Margin, Operating Profit, Net Profit, and Net Profit Margin.',
        '**Part B — Financial Position:** Calculate Total Current Assets, Current Ratio, Total Debt, and Debt-to-Equity Ratio.',
        '**Part C — Cash Generation:** Calculate Free Cash Flow, compare Operating Cash Flow vs Net Profit, and explain what the difference indicates.',
        '**Part D — Analyst Questions:** Assess profitability, short-term liquidity, debt level, OCF vs Net Profit gap, and additional info needed.',
        '**Part E — Conclusion:** Include 3 positive observations, 3 risks/questions, overall assessment, and additional information required—reasoned with numbers.',
      ],
    },

    // Final Founder's Reflection
    {
      id: 'm14-l2-final-h',
      type: 'heading',
      level: 2,
      text: "Final Founder's Reflection",
    },
    {
      id: 'm14-l2-final-note',
      type: 'note',
      variant: 'amber',
      label: 'Module 14 Lessons Complete · Next: Module 15',
      text: 'A company can have impressive revenue and poor cash management, or report profit while struggling to pay suppliers. You should never be completely dependent on someone else to understand your own business’s financial condition. **Next Module: Module 15 — Financial Management** (budgeting, cash flow planning, cost control, break-even analysis & forecasting). Understanding the numbers is important; knowing what to do with them is even more important!',
    },
  ],
  summary: [
    'Never judge a business from one statement alone: the Income Statement shows profitability, the Balance Sheet shows financial position, and the Cash Flow Statement tracks real cash movement.',
    'Track three profit levels on the Income Statement—Gross Profit, Operating Profit, and Net Profit—because strong gross margins can still be wiped out by overhead, interest, or taxes.',
    'Working Capital (Current Assets − Current Liabilities) shows short-term liquidity buffer, provided receivables and inventory can actually convert into cash.',
    'Operating, Investing, and Financing cash flows explain why cash balances change even when reported Net Profit looks healthy.',
    'Core ratios (Current Ratio, Debt-to-Equity, Gross/Net Margin, ROE, Receivables Turnover/DSO), EBITDA, and Free Cash Flow turn raw numbers into comparable decisions.',
    'Watch for 5 warning signs (receivables outpacing sales, weak operating cash flow, rising debt, bloating inventory, one-time gains) and always read Notes to Accounts.',
    'Use the EPEEX S.I.G.N.A.L. Framework (Sales, Income, Gearing, Net Working Capital, Actual Cash, Long-term Risks) across at least 3 years of data.',
  ],
  references: [],
};

export const MODULE_14_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision: Financial Literacy & Accounting',
  description:
    'Connect Module 14: Bookkeeping/Accounting/Finance, 5 Elements & Accounting Equation, Revenue vs Profit vs Cash, Income Statement, Balance Sheet, Cash Flow Statement, 6 Ratios, EBITDA/FCF, 5 Warning Signs, and F.I.N.A.N.C.E. & S.I.G.N.A.L.',
  readingTime: 10,
  contentBlocks: [
    // Welcome
    {
      id: 'm14-sr-intro-h',
      type: 'heading',
      level: 2,
      text: 'Welcome to Module 14 Smart Revision',
    },
    {
      id: 'm14-sr-intro-p1',
      type: 'paragraph',
      text: "Hi Founder! Welcome to your Module 14 Smart Revision. Over the last two lessons, we explored something every entrepreneur must understand: **the financial language of a business.** You don't need to become an accountant to build a successful company—but you must understand where your money comes from, where it goes, how much your business earns, and whether it is financially healthy. Let's connect everything.",
    },

    // 01. Understand the Financial Foundation
    {
      id: 'm14-sr-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Understand the Financial Foundation',
    },
    {
      id: 'm14-sr-s1-compare',
      type: 'compare',
      leftTitle: 'Three Connected Concepts',
      leftItems: [
        'Bookkeeping — Recording financial transactions.',
        'Accounting — Organising, classifying and interpreting financial information.',
        'Finance — Planning, managing and making decisions about money.',
      ],
      rightTitle: 'Five Basic Elements of Accounting',
      rightItems: [
        '1. Assets — What the business owns or controls.',
        '2. Liabilities — What the business owes.',
        "3. Equity — The owner's residual interest in the business.",
        '4. Revenue — Income earned through business activities.',
        '5. Expenses — Costs incurred to operate the business.',
      ],
    },
    {
      id: 'm14-sr-s1-f1',
      type: 'formula',
      label: 'Foundation of Accounting',
      lines: [
        {
          label: 'Every business transaction affects this financial equation',
          expression: 'Assets = Liabilities + Equity',
          tone: 'blue',
        },
      ],
    },

    // 02. Revenue, Profit & Cash Are Different
    {
      id: 'm14-sr-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Revenue, Profit & Cash Are Different',
    },
    {
      id: 'm14-sr-s2-p1',
      type: 'paragraph',
      text: 'Imagine EPEEX has 1,000 subscribers paying ₹89 per month (Monthly revenue = ₹89,000). Is ₹89,000 profit? Absolutely not—subtract expenses for profit, and even reported profit may not yet be in your bank account:',
    },
    {
      id: 'm14-sr-s2-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Revenue:** How much the business earns.',
        '**Profit:** What remains after expenses.',
        '**Cash flow:** The actual movement of money into and out of the business.',
      ],
    },
    {
      id: 'm14-sr-s2-p2',
      type: 'paragraph',
      text: "A business can be profitable on paper and still struggle to pay its bills because customers haven't paid yet.",
    },

    // 03. The Three Financial Statements
    {
      id: 'm14-sr-s3-h',
      type: 'heading',
      level: 2,
      text: '03. The Three Financial Statements',
    },
    {
      id: 'm14-sr-s3-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**A. Income Statement — Is the business profitable?** Shows revenue, expenses and profit over a period (Gross Profit = Revenue − Cost of Goods Sold; Operating Profit = Gross Profit − Operating Expenses; Net Profit = remaining after expenses and taxes).',
        "**B. Balance Sheet — What is the financial position?** Shows assets, liabilities and equity at a particular date, helping you see what the company owns, owes and its supporting capital.",
        '**C. Cash Flow Statement — Where is the money moving?** Three sections: Operating Activities (normal operations), Investing Activities (long-term assets & investments), and Financing Activities (lenders & owners).',
      ],
    },
    {
      id: 'm14-sr-s3-note',
      type: 'note',
      label: 'Remember',
      text: '**Profit tells one story. Cash flow tells another.** You need both.',
    },

    // 04. Financial Ratios
    {
      id: 'm14-sr-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Financial Ratios Every Founder Should Know',
    },
    {
      id: 'm14-sr-s4-table',
      type: 'table',
      headers: ['Financial Metric', 'What It Tells You'],
      rows: [
        ['Current Ratio', 'Ability to meet short-term obligations'],
        ['Debt-to-Equity', "Relationship between debt and owners' capital"],
        ['Gross Profit Margin', 'Profitability after direct costs'],
        ['Net Profit Margin', 'Profit remaining from revenue'],
        ['Return on Equity', "Return generated on shareholders' equity"],
        ['Days Sales Outstanding (DSO)', 'Average time taken to collect customer payments'],
      ],
    },
    {
      id: 'm14-sr-s4-p1',
      type: 'paragraph',
      text: 'Two additional concepts: **EBITDA** (operating performance before interest, taxes, depreciation and amortisation—not the same as cash flow) and **Free Cash Flow** (Operating Cash Flow − Capital Expenditure). Never judge a business using only one ratio; compare over time and against industry benchmarks.',
    },

    // 05. Financial Warning Signs
    {
      id: 'm14-sr-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Financial Warning Signs',
    },
    {
      id: 'm14-sr-s5-list',
      type: 'list',
      style: 'numbered',
      items: [
        'Receivables are growing faster than revenue.',
        'The company reports profit but consistently generates weak operating cash flow.',
        'Debt keeps increasing without a clear improvement in business performance.',
        'Inventory grows while sales remain stagnant.',
        'Reported profit depends heavily on one-time gains.',
      ],
    },

    // 06. Two EPEEX Financial Frameworks
    {
      id: 'm14-sr-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Two EPEEX Financial Frameworks',
    },
    {
      id: 'm14-sr-s6-compare',
      type: 'compare',
      leftTitle: 'F.I.N.A.N.C.E. — Financial Discipline',
      leftItems: [
        'F — Find financial information.',
        'I — Identify the important numbers.',
        'N — Note every transaction.',
        'A — Apply accounting principles.',
        'N — Notice financial changes.',
        'C — Check accuracy.',
        'E — Evaluate performance.',
      ],
      rightTitle: 'S.I.G.N.A.L. — Financial Health Analysis',
      rightItems: [
        'S — Sales performance.',
        'I — Income and profitability.',
        'G — Gearing (debt position).',
        'N — Net Working Capital.',
        'A — Actual Cash Flow.',
        'L — Long-term financial risks.',
      ],
    },

    // 07. Founder Reflection
    {
      id: 'm14-sr-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Founder Reflection',
    },
    {
      id: 'm14-sr-s7-list',
      type: 'list',
      style: 'bullet',
      items: [
        'Can a business report profit and still run out of cash? Why?',
        'Why should a founder examine all three financial statements?',
        'What might happen if customer receivables keep increasing?',
        'Would you invest in a profitable company with consistently negative operating cash flow? What additional information would you need?',
      ],
    },

    // Your Progress — Module 14 Complete
    {
      id: 'm14-sr-msg-h',
      type: 'heading',
      level: 2,
      text: 'Your Progress — Module 14 Complete',
    },
    {
      id: 'm14-sr-msg-note',
      type: 'note',
      label: 'Milestone · 14 of 24 Modules Completed',
      text: 'Earlier, you might have looked at a company and asked, *"How much money does it make?"* Now ask: **"How much does it actually keep? Where is its cash going? How much debt does it carry? And can this business remain financially healthy in the long run?"** Congratulations on completing 14 out of 24 modules—more than halfway through EPEEX! **Next stop: Module 15 — Financial Management.**',
    },
  ],
  references: [],
};
