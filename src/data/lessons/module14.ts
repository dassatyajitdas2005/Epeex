import { Lesson } from '../../types';

export const MODULE_14_CONTENT: Partial<Lesson> = {
  title:
    'Financial Literacy & Accounting: Learn to Read the Financial Language of Business',
  contentBlocks: [
    {
      id: 'b14-0',
      type: 'objectives',
      items: [
        'Explain accounting and why businesses need a structured financial recording system.',
        'Understand the five fundamental elements: Assets, Liabilities, Equity, Revenue, and Expenses.',
        'Apply the Accounting Equation (Assets = Liabilities + Equity) and double-entry debit/credit logic.',
        'Read and connect the three core financial statements: Profit & Loss, Balance Sheet, and Cash Flow Statement.',
        'Distinguish profit from cash flow and manage working capital, inventory, receivables, payables, and depreciation.',
        'Calculate introductory financial ratios and understand the Indian financial reporting environment (FY, GST, Ind AS, Audit).',
        'Apply the EPEEX F.I.N.A.N.C.E. framework to read annual reports and build your first financial report.',
      ],
    },
    {
      id: 'b14-1',
      type: 'heading',
      level: 2,
      text: 'Hello Founder!',
    },
    {
      id: 'b14-2',
      type: 'paragraph',
      text: 'Welcome to Module 14 of EPEEX. Let me start with a question:',
    },
    {
      id: 'b14-3',
      type: 'note',
      label: 'FINANCIAL QUESTION',
      text: "**If someone showed you a company's financial statements today, would you know whether that company was actually making money, running out of cash, or quietly building financial strength?**",
    },
    {
      id: 'b14-4',
      type: 'paragraph',
      text: 'A founder cannot make every financial decision by looking at the bank balance. A business may generate impressive sales and still lose money. It may report a profit and still struggle to pay salaries. It may own valuable assets but carry too much debt. That is why financial literacy matters.',
    },
    {
      id: 'b14-5',
      type: 'paragraph',
      text: 'You do not need to become a Chartered Accountant to become a capable founder. But you must understand the numbers well enough to ask the right questions, identify financial problems and make responsible decisions. In this module, we will learn how accounting works, how financial statements connect, and how to interpret the financial health of a business.',
    },

    {
      id: 'b14-6',
      type: 'heading',
      level: 2,
      text: '1. Finance Is the Language; Accounting Is the Recording System',
    },
    {
      id: 'b14-7',
      type: 'paragraph',
      text: 'Think of a business as a living system. Marketing brings attention. Sales convert demand into revenue. Operations deliver the product or service. Finance tracks whether the entire system is economically sustainable. Accounting gives that system a structured financial record.',
    },
    {
      id: 'b14-8',
      type: 'paragraph',
      text: '**Accounting** is the process of identifying, measuring, recording, classifying, summarising and communicating financial transactions. It answers questions such as:',
    },
    {
      id: 'b14-9',
      type: 'list',
      style: 'bullet',
      items: [
        'How much did the business earn?',
        'What did it spend?',
        'What does it own?',
        'What does it owe?',
        'How much cash is available?',
        'Is the business financially stronger or weaker than before?',
      ],
    },
    {
      id: 'b14-10',
      type: 'example',
      company: 'Small Clothing Brand',
      title: 'Example: A Small Clothing Brand',
      text: 'Imagine you own a small clothing brand. During one month:\n• You purchase inventory worth ₹1,00,000.\n• You sell products worth ₹1,60,000.\n• You pay ₹15,000 in rent.\n• You pay ₹20,000 in salaries.\n• You still have unsold inventory.\n\nWithout accounting, you only see money moving. With accounting, you can understand sales, cost of goods sold, expenses, profit, inventory and cash position. That is the difference between simply running a business and understanding its financial performance.',
    },

    {
      id: 'b14-11',
      type: 'heading',
      level: 2,
      text: '2. The Five Fundamental Elements of Accounting',
    },
    {
      id: 'b14-12',
      type: 'paragraph',
      text: 'Almost every financial statement is built around five fundamental elements.',
    },
    {
      id: 'b14-13',
      type: 'cards',
      items: [
        {
          title: 'A. Assets',
          description:
            'Economic resources controlled by a business that have the potential to provide future economic benefits (cash & bank balance, inventory, computers & machinery, furniture, buildings, customer receivables, recognised intangible assets). Question: What resources does my business control?',
        },
        {
          title: 'B. Liabilities',
          description:
            'Present obligations that the business must settle (bank loans, outstanding supplier payments, unpaid salaries, taxes payable, amounts owed to third parties). A carefully managed loan can help grow; risk comes when obligations cannot be met.',
        },
        {
          title: 'C. Equity',
          description:
            "Owners' residual interest in the business after deducting liabilities from assets (owner's capital, share capital, retained earnings, equity reserves). Example: ₹10 lakh assets − ₹4 lakh liabilities = ₹6 lakh equity.",
        },
        {
          title: 'D. Revenue or Income',
          description:
            "Income earned from ordinary activities (product sales, consulting fees, subscription revenue, service charges). Revenue is not the same as cash received — credit sales may be recognised before cash arrives.",
        },
        {
          title: 'E. Expenses',
          description:
            'Costs incurred in earning revenue or operating the business (salaries, rent, electricity, advertising, software subscriptions, delivery charges, depreciation).',
        },
      ],
    },
    {
      id: 'b14-14',
      type: 'note',
      label: 'ACCOUNTING RULE',
      text: '**Remember:** Buying an asset is not always the same as recording an expense. Purchasing a machine, for example, normally creates an asset. Its cost is generally allocated over its useful life through depreciation, rather than being treated as an immediate operating expense in full.',
    },

    {
      id: 'b14-15',
      type: 'heading',
      level: 2,
      text: '3. The Accounting Equation — The Foundation of Every Business',
    },
    {
      id: 'b14-16',
      type: 'formula',
      label: 'THE FUNDAMENTAL ACCOUNTING EQUATION',
      lines: [
        {
          label: 'Equation',
          expression: 'Assets = Liabilities + Equity',
          tone: 'blue',
        },
        {
          label: 'Example',
          expression: '₹7,00,000 = ₹2,00,000 + ₹5,00,000',
          tone: 'green',
        },
      ],
    },
    {
      id: 'b14-17',
      type: 'paragraph',
      text: 'This equation must remain balanced. Let\'s understand it with a simple example: You start a business with ₹5,00,000 of your own capital and receive a business loan of ₹2,00,000. Your business now has ₹7,00,000 in cash.',
    },
    {
      id: 'b14-18',
      type: 'table',
      headers: ['Particulars', 'Amount'],
      rows: [
        ['Assets (cash)', '₹7,00,000'],
        ['Liabilities (loan)', '₹2,00,000'],
        ["Equity (owner's capital)", '₹5,00,000'],
      ],
    },
    {
      id: 'b14-19',
      type: 'paragraph',
      text: 'Now purchase equipment for ₹1,00,000 in cash. Cash decreases to ₹6,00,000, while equipment worth ₹1,00,000 becomes an asset. Total assets remain ₹7,00,000. The equation still balances. This is the logic behind accounting: every transaction has a financial effect, and the accounting system records that effect systematically.',
    },

    {
      id: 'b14-20',
      type: 'heading',
      level: 2,
      text: '4. Double-Entry Accounting: Why Every Transaction Has Two Sides',
    },
    {
      id: 'b14-21',
      type: 'paragraph',
      text: "In double-entry accounting, a transaction is recorded through corresponding debit and credit entries. The total debit amount must equal the total credit amount. Do not confuse debit with bad and credit with good. These are accounting terms, not everyday descriptions. A useful beginner's reference:",
    },
    {
      id: 'b14-22',
      type: 'table',
      headers: ['Account type', 'Increase generally recorded as'],
      rows: [
        ['Assets', 'Debit'],
        ['Expenses', 'Debit'],
        ['Drawings', 'Debit'],
        ['Liabilities', 'Credit'],
        ['Equity', 'Credit'],
        ['Income', 'Credit'],
      ],
    },
    {
      id: 'b14-23',
      type: 'cards',
      items: [
        {
          title: 'Example 1: Owner invests ₹1,00,000 cash',
          description: "Debit: Cash ₹1,00,000  |  Credit: Owner's Capital ₹1,00,000",
        },
        {
          title: 'Example 2: Business pays ₹10,000 rent',
          description: 'Debit: Rent Expense ₹10,000  |  Credit: Cash ₹10,000',
        },
        {
          title: 'Example 3: Purchases ₹20,000 inventory in cash',
          description:
            'Debit: Inventory/Purchases ₹20,000  |  Credit: Cash ₹20,000',
        },
      ],
    },
    {
      id: 'b14-24',
      type: 'paragraph',
      text: 'The exact account treatment depends on the accounting system and applicable accounting policy, but the double-entry logic remains.',
    },
    {
      id: 'b14-25',
      type: 'flow',
      title: 'The accounting cycle',
      steps: [
        {
          label: '1. Source documents',
          detail: 'Collect invoices, receipts, bank statements and other evidence.',
        },
        {
          label: '2. Identify transactions',
          detail: 'Determine which events have financial effects.',
        },
        {
          label: '3. Journal entries',
          detail: 'Record transactions in chronological order.',
        },
        {
          label: '4. Ledger',
          detail: 'Classify entries account by account.',
        },
        {
          label: '5. Trial balance',
          detail:
            'Check whether total debit balances equal total credit balances.',
        },
        {
          label: '6. Adjustments',
          detail:
            'Record outstanding expenses, accrued income and depreciation.',
        },
        {
          label: '7. Financial statements',
          detail: 'Prepare the required statements.',
        },
        {
          label: '8. Review and reporting',
          detail: 'Analyse the results and maintain supporting records.',
        },
      ],
    },
    {
      id: 'b14-26',
      type: 'paragraph',
      text: 'A balanced trial balance is useful, but it does not prove that every transaction is correct. Errors can still exist even when debits and credits match.',
    },

    {
      id: 'b14-27',
      type: 'heading',
      level: 2,
      text: '5. The Three Financial Statements Every Founder Must Understand',
    },
    {
      id: 'b14-28',
      type: 'paragraph',
      text: 'A founder should become comfortable with three core financial statements: 1. Profit & Loss Statement, 2. Balance Sheet, 3. Cash Flow Statement. They answer three different questions.',
    },
    {
      id: 'b14-29',
      type: 'table',
      headers: ['Statement', 'Main question'],
      rows: [
        ['Profit & Loss', 'Did the business make a profit during the period?'],
        [
          'Balance Sheet',
          'What does the business own and owe at a particular date?',
        ],
        ['Cash Flow', 'Where did cash come from and where did it go?'],
      ],
    },
    {
      id: 'b14-30',
      type: 'paragraph',
      text: 'They are connected, but they are not interchangeable.',
    },

    {
      id: 'b14-31',
      type: 'heading',
      level: 2,
      text: '6. Profit & Loss Statement — Is Your Business Earning?',
    },
    {
      id: 'b14-32',
      type: 'paragraph',
      text: 'The Profit & Loss Statement, also called the Income Statement or Statement of Profit and Loss, reports financial performance over a period. After applicable finance costs, taxes and other items, the business arrives at its profit or loss for the period.',
    },
    {
      id: 'b14-33',
      type: 'formula',
      label: 'PROFIT & LOSS STRUCTURE',
      lines: [
        {
          label: 'Gross Profit',
          expression: 'Revenue − Cost of Goods Sold = Gross Profit',
          tone: 'blue',
        },
        {
          label: 'Operating Profit',
          expression: 'Gross Profit − Operating Expenses = Operating Profit',
          tone: 'green',
        },
      ],
    },
    {
      id: 'b14-34',
      type: 'list',
      style: 'bullet',
      items: [
        '**Revenue:** Income earned from ordinary business activities.',
        '**Cost of Goods Sold (COGS):** Cost attributable to the goods sold.',
        '**Gross Profit:** Revenue minus COGS.',
        '**Operating Expenses:** Costs such as rent, salaries, advertising and administration.',
        '**Operating Profit:** Profit from operations before applicable finance costs and taxes.',
        '**Net Profit:** The final profit after relevant expenses, finance costs, taxes and other applicable items.',
      ],
    },
    {
      id: 'b14-35',
      type: 'heading',
      level: 3,
      text: 'Example: A small footwear business',
    },
    {
      id: 'b14-36',
      type: 'table',
      headers: ['Particulars', 'Amount'],
      rows: [
        ['Sales Revenue', '₹5,00,000'],
        ['Cost of Goods Sold', '₹3,00,000'],
        ['Gross Profit', '₹2,00,000'],
        ['Rent', '₹25,000'],
        ['Salaries', '₹50,000'],
        ['Marketing', '₹20,000'],
        ['Electricity and other expenses', '₹10,000'],
        ['Operating Profit', '₹95,000'],
      ],
    },
    {
      id: 'b14-37',
      type: 'paragraph',
      text: 'For simplicity, assume there are no finance costs, taxes or other adjustments in this illustration. The resulting profit before those items is ₹95,000.',
    },
    {
      id: 'b14-38',
      type: 'formula',
      label: 'PROFIT MARGINS',
      lines: [
        {
          label: 'Gross Profit Margin',
          expression: 'Gross Profit Margin = (Gross Profit ÷ Revenue) × 100',
          tone: 'blue',
        },
        {
          label: 'Footwear Example',
          expression: '₹2,00,000 ÷ ₹5,00,000 × 100 = 40%',
          tone: 'green',
        },
        {
          label: 'Net Profit Margin',
          expression: 'Net Profit Margin = (Net Profit ÷ Revenue) × 100',
          tone: 'white',
        },
      ],
    },
    {
      id: 'b14-39',
      type: 'paragraph',
      text: 'This means the business retains ₹40 as gross profit for every ₹100 of sales before operating expenses and other applicable costs. For Net Profit Margin, use net profit after the relevant expenses and taxes for the period. A business with high sales but a very low net profit margin may have a cost problem, pricing problem or inefficient operating structure.',
    },
    {
      id: 'b14-40',
      type: 'note',
      label: 'FOUNDER INSIGHT',
      text: '**Founder insight:** Revenue tells you how much business you generated. Profit tells you what remained after the relevant costs. **Neither number alone tells you whether the business has enough cash.**',
    },

    {
      id: 'b14-41',
      type: 'heading',
      level: 2,
      text: '7. Balance Sheet — What Is the Financial Position of Your Business?',
    },
    {
      id: 'b14-42',
      type: 'paragraph',
      text: "The Balance Sheet shows the financial position of a business at a specific date. It is a snapshot, not a record of performance over the entire month. It organises the business's assets, liabilities and equity.",
    },
    {
      id: 'b14-43',
      type: 'table',
      headers: ['Assets', 'Amount'],
      rows: [
        ['Cash', '₹2,00,000'],
        ['Inventory', '₹1,50,000'],
        ['Equipment', '₹1,00,000'],
        ['Customer receivables', '₹50,000'],
        ['Total Assets', '₹5,00,000'],
      ],
    },
    {
      id: 'b14-44',
      type: 'table',
      headers: ['Liabilities and Equity', 'Amount'],
      rows: [
        ['Bank Loan', '₹1,50,000'],
        ['Supplier Payables', '₹50,000'],
        ["Owner's Equity", '₹3,00,000'],
        ['Total Liabilities + Equity', '₹5,00,000'],
      ],
    },
    {
      id: 'b14-45',
      type: 'paragraph',
      text: 'The equation balances: **₹5,00,000 = ₹2,00,000 + ₹3,00,000**.',
    },
    {
      id: 'b14-46',
      type: 'compare',
      leftTitle: 'Current vs Non-Current Assets',
      leftTone: 'blue',
      leftItems: [
        'Current assets: Expected to be realised, sold or consumed in the normal operating cycle or within the applicable current classification period (cash, receivables, inventory).',
        'Non-current assets: Resources held for longer-term use (machinery, buildings, certain intangible assets).',
      ],
      rightTitle: 'Current vs Non-Current Liabilities',
      rightTone: 'rose',
      rightItems: [
        'Current liabilities: Obligations expected to be settled within the normal operating cycle or applicable current classification period.',
        'Non-current liabilities: Longer-term obligations, such as certain long-term borrowings.',
        'The exact classification follows the accounting standards applicable to the entity.',
      ],
    },
    {
      id: 'b14-47',
      type: 'paragraph',
      text: "Why should a founder care? A business may have ₹10 lakh worth of assets but also owe ₹9 lakh. The asset figure looks impressive, but the obligations are also substantial. A founder must examine: How much cash is available? How much money is tied up in inventory? How much do customers owe? How much does the business owe suppliers and lenders? Is the business relying excessively on debt? A Balance Sheet helps you understand the structure behind the business's financial position.",
    },

    {
      id: 'b14-48',
      type: 'heading',
      level: 2,
      text: '8. Cash Flow Statement — Profit Does Not Mean Cash',
    },
    {
      id: 'b14-49',
      type: 'paragraph',
      text: 'This is one of the most important lessons in financial literacy. **Profit and cash are different.** A company can report a profit but still experience a cash shortage. Why? Because customers may buy on credit, inventory may consume cash before it is sold, loan principal repayments use cash without being recorded as P&L expenses, equipment purchases consume cash as assets first, and suppliers may need to be paid before customers pay the business.',
    },
    {
      id: 'b14-50',
      type: 'cards',
      items: [
        {
          title: 'A. Operating Activities',
          description:
            'Cash generated or used by the main business operations: cash received from customers, payments to suppliers, salary payments, rent and other operating payments.',
        },
        {
          title: 'B. Investing Activities',
          description:
            'Cash used for or received from long-term investments and assets: purchasing machinery, purchasing equipment, selling business assets, acquiring certain long-term investments.',
        },
        {
          title: 'C. Financing Activities',
          description:
            'Cash movements involving owners and lenders: receiving a bank loan, receiving capital from owners or investors, repaying loan principal, paying dividends.',
        },
      ],
    },
    {
      id: 'b14-51',
      type: 'paragraph',
      text: "A founder's example: Suppose a business has earned ₹2,00,000 in sales, but ₹1,00,000 of those sales are still unpaid by customers. The business has recognised revenue for the credit sales if the relevant revenue-recognition requirements are met, but has not received that ₹1,00,000 in cash. Now imagine it must pay ₹60,000 to suppliers, ₹30,000 in salaries, and ₹20,000 in rent. The business may show a profit in its accounts and still face pressure when those payments become due. This is why cash flow management is essential.",
    },
    {
      id: 'b14-52',
      type: 'note',
      label: 'CASH FLOW TRUTH',
      text: '**A profitable business can fail if it cannot pay its obligations when they fall due.**',
    },

    {
      id: 'b14-53',
      type: 'heading',
      level: 2,
      text: '9. The Most Important Accounting Concepts',
    },
    {
      id: 'b14-54',
      type: 'paragraph',
      text: 'To read financial statements properly, you must understand the principles behind the numbers.',
    },
    {
      id: 'b14-55',
      type: 'cards',
      items: [
        {
          title: '1. Accrual Basis of Accounting',
          description:
            'Transactions are generally recorded when the relevant economic activity occurs, rather than only when cash is received or paid (e.g., service in March paid in April belongs to March).',
        },
        {
          title: '2. Cash Basis',
          description:
            'Transactions are recorded when money is received or paid. Useful for basic cash tracking, but does not show outstanding receivables, payables and other accruals.',
        },
        {
          title: '3. Matching Concept',
          description:
            'Expenses related to generating revenue should be recognised in the appropriate accounting period (e.g., cost of sold goods recognised as COGS in that period).',
        },
        {
          title: '4. Going Concern',
          description:
            'Financial statements are normally prepared on the assumption that the business will continue operating for the foreseeable future, unless circumstances indicate otherwise.',
        },
        {
          title: '5. Consistency',
          description:
            'Using consistent accounting policies over time helps users compare financial performance across periods. A change in policy may require appropriate disclosure.',
        },
        {
          title: '6. Prudence',
          description:
            'Exercising caution when making judgements under uncertainty. It does not mean deliberately understating assets or profits.',
        },
        {
          title: '7. Materiality',
          description:
            "Information is material if omitting, misstating or obscuring it could reasonably influence users' decisions.",
        },
      ],
    },
    {
      id: 'b14-56',
      type: 'paragraph',
      text: 'These concepts help make financial information more useful, comparable and understandable.',
    },

    {
      id: 'b14-57',
      type: 'heading',
      level: 2,
      text: '10. Working Capital — The Money Needed to Keep Operations Moving',
    },
    {
      id: 'b14-58',
      type: 'paragraph',
      text: 'A business can have a good product, strong sales and positive profits, but still struggle because too much money is locked in daily operations. This is where working capital becomes important.',
    },
    {
      id: 'b14-59',
      type: 'formula',
      label: 'WORKING CAPITAL FORMULA',
      lines: [
        {
          label: 'Formula',
          expression: 'Working Capital = Current Assets − Current Liabilities',
          tone: 'blue',
        },
        {
          label: 'Example',
          expression: '₹3,00,000 − ₹1,20,000 = ₹1,80,000',
          tone: 'green',
        },
      ],
    },
    {
      id: 'b14-60',
      type: 'table',
      headers: ['Particulars', 'Amount'],
      rows: [
        ['Cash', '₹1,00,000'],
        ['Inventory', '₹1,50,000'],
        ['Receivables', '₹50,000'],
        ['Current Assets', '₹3,00,000'],
        ['Supplier Payables', '₹80,000'],
        ['Short-term Loan', '₹40,000'],
        ['Current Liabilities', '₹1,20,000'],
      ],
    },
    {
      id: 'b14-61',
      type: 'paragraph',
      text: 'Positive working capital can indicate a short-term financial cushion, but it does not automatically mean the business is healthy. Inventory may be difficult to sell, or receivables may be difficult to collect.',
    },
    {
      id: 'b14-62',
      type: 'flow',
      title: 'Understand the operating cycle',
      steps: [
        { label: '1. Business purchases inventory' },
        { label: '2. Inventory is stored or processed' },
        { label: '3. Products are sold' },
        { label: '4. Customers pay immediately or later' },
        {
          label: '5. Pay obligations & purchase more inventory',
        },
      ],
    },
    {
      id: 'b14-63',
      type: 'paragraph',
      text: 'The longer cash remains tied up in this cycle, the more working capital pressure the business may face. A founder should monitor: Inventory movement, Customer payment delays, Supplier payment terms, and Cash available for daily operations.',
    },

    {
      id: 'b14-64',
      type: 'heading',
      level: 2,
      text: '11. Inventory, Receivables and Payables',
    },
    {
      id: 'b14-65',
      type: 'paragraph',
      text: 'These three areas can quietly create serious financial pressure.',
    },
    {
      id: 'b14-66',
      type: 'cards',
      items: [
        {
          title: 'Inventory',
          description:
            'Goods held for sale, materials used in production or work in progress. Example: 100 products at ₹500 = ₹50,000; 60 sold = ₹30,000 COGS; 40 remaining = ₹20,000 inventory. Cost is recognised as expense when sold/consumed.',
        },
        {
          title: 'Accounts Receivable',
          description:
            'Money customers owe the business for goods or services already supplied on credit. Example: ₹40,000 credit sale is recorded as a receivable until the customer pays.',
        },
        {
          title: 'Accounts Payable',
          description:
            'Money the business owes suppliers for goods or services received. Example: ₹25,000 materials purchased on credit is recorded as a supplier payable until payment is made.',
        },
      ],
    },
    {
      id: 'b14-67',
      type: 'note',
      label: 'WORKING CAPITAL INSIGHT',
      text: '**Founder insight:** High sales do not guarantee strong cash flow. **If customers pay slowly while suppliers demand quick payment, the business can experience a cash shortage.**',
    },

    {
      id: 'b14-68',
      type: 'heading',
      level: 2,
      text: '12. Depreciation — Why Assets Lose Accounting Value Over Time',
    },
    {
      id: 'b14-69',
      type: 'paragraph',
      text: 'Imagine you purchase a computer for ₹60,000 for business use and expect to use it for three years. It would often be inappropriate to treat the entire purchase price as an ordinary operating expense in the month of purchase. Instead, the asset may be recognised and its depreciable amount allocated over its useful life.',
    },
    {
      id: 'b14-70',
      type: 'formula',
      label: 'SIMPLIFIED STRAIGHT-LINE ILLUSTRATION',
      lines: [
        {
          label: 'Asset Details',
          expression:
            'Cost: ₹60,000  |  Residual value: ₹6,000  |  Useful life: 3 years',
          tone: 'blue',
        },
        {
          label: 'Annual Depreciation',
          expression: '(₹60,000 − ₹6,000) ÷ 3 = ₹18,000 per year',
          tone: 'green',
        },
        {
          label: 'Monthly Depreciation',
          expression: '₹18,000 ÷ 12 = ₹1,500 per month',
          tone: 'white',
        },
      ],
    },
    {
      id: 'b14-71',
      type: 'paragraph',
      text: "Depreciation is an accounting allocation of an asset's depreciable amount over its useful life. It is not necessarily the same as the asset's market value falling by that amount. Why should a founder understand it? Because depreciation affects reported profit, the carrying amount of assets and certain financial ratios, even though depreciation itself is not a cash payment in the period it is recorded.",
    },

    {
      id: 'b14-72',
      type: 'heading',
      level: 2,
      text: '13. Financial Ratios — Turning Numbers into Business Insights',
    },
    {
      id: 'b14-73',
      type: 'paragraph',
      text: 'Financial statements contain a lot of numbers. Ratios help you interpret relationships between those numbers. Here are some useful introductory ratios.',
    },
    {
      id: 'b14-74',
      type: 'formula',
      label: 'SIX INTRODUCTORY FINANCIAL RATIOS',
      lines: [
        {
          label: 'A. Current Ratio (e.g. ₹3,00,000 ÷ ₹1,50,000 = 2:1)',
          expression: 'Current Ratio = Current Assets ÷ Current Liabilities',
          tone: 'blue',
        },
        {
          label: 'B. Gross Profit Margin',
          expression: 'Gross Profit Margin = Gross Profit ÷ Revenue × 100',
          tone: 'blue',
        },
        {
          label: 'C. Net Profit Margin',
          expression: 'Net Profit Margin = Net Profit ÷ Revenue × 100',
          tone: 'green',
        },
        {
          label: 'D. Debt-to-Equity Ratio',
          expression: "Debt-to-Equity = Total Debt ÷ Shareholders' Equity",
          tone: 'green',
        },
        {
          label: 'E. Inventory Turnover',
          expression:
            'Inventory Turnover = Cost of Goods Sold ÷ Average Inventory',
          tone: 'white',
        },
        {
          label: 'F. Return on Assets (ROA)',
          expression: 'ROA = Net Profit ÷ Average Total Assets × 100',
          tone: 'white',
        },
      ],
    },
    {
      id: 'b14-75',
      type: 'paragraph',
      text: 'Do not treat 2:1 Current Ratio as a universal target — appropriate levels depend on the industry, business model and quality of current assets. Always check what a company includes in debt and equity before comparing Debt-to-Equity ratios.',
    },
    {
      id: 'b14-76',
      type: 'note',
      label: 'RATIO RULE',
      text: '**Never analyse a ratio in isolation.** Compare it with previous periods, competitors with similar business models and relevant industry benchmarks.',
    },

    {
      id: 'b14-77',
      type: 'heading',
      level: 2,
      text: '14. Accounting in the Indian Business Environment',
    },
    {
      id: 'b14-78',
      type: 'paragraph',
      text: 'If you want to build a business in India, you should understand the basic financial and compliance environment.',
    },
    {
      id: 'b14-79',
      type: 'cards',
      items: [
        {
          title: 'A. Financial Year',
          description:
            'In India, the standard financial year generally runs from 1 April to 31 March (e.g., FY 2026–27 runs from 1 April 2026 to 31 March 2027).',
        },
        {
          title: 'B. GST and Business Accounting',
          description:
            'GST is an indirect tax system. Maintain tax invoices (GSTIN, invoice number/date, recipient details, HSN/SAC, taxable value, tax details) and outward/input tax credit records. GST collected is not automatically business revenue, and eligible ITC is not simply an ordinary expense. Use current official guidance and qualified professional support.',
        },
        {
          title: 'C. Accounting Standards in India',
          description:
            'AS (Accounting Standards), Ind AS (Indian Accounting Standards), ICAI (Institute of Chartered Accountants of India), MCA (Ministry of Corporate Affairs). Applicable framework depends on entity type, size and legal status.',
        },
        {
          title: 'D. Audit',
          description:
            'Independent examination of financial information and records within applicable audit requirements. Reliable records and controls build stakeholder confidence and improve accountability.',
        },
      ],
    },

    {
      id: 'b14-80',
      type: 'heading',
      level: 2,
      text: "15. How to Read a Company's Annual Report Like a Founder",
    },
    {
      id: 'b14-81',
      type: 'paragraph',
      text: 'An annual report is more than a collection of pages. It can help you understand how a company performs, what it owns, what it owes and what risks it faces. When reviewing an annual report, use this sequence:',
    },
    {
      id: 'b14-82',
      type: 'flow',
      title: 'Annual Report Reading Sequence',
      steps: [
        {
          label: 'Step 1 — Business overview',
          detail:
            'Understand what the company sells, customers and how it earns revenue.',
        },
        {
          label: 'Step 2 — Profit & Loss Statement',
          detail:
            'Look at revenue, expenses, operating profit and net profit vs previous periods.',
        },
        {
          label: 'Step 3 — Balance Sheet',
          detail:
            'Examine cash, inventory, receivables, borrowings, assets and equity.',
        },
        {
          label: 'Step 4 — Cash Flow Statement',
          detail:
            'Check whether operations generate cash or depend heavily on external funding.',
        },
        {
          label: 'Step 5 — Notes to accounts',
          detail:
            'Explain accounting policies, important balances, commitments and risks.',
        },
        {
          label: 'Step 6 — Compare multiple years',
          detail:
            'Look for patterns in revenue, margins, debt, cash flow and working capital.',
        },
      ],
    },
    {
      id: 'b14-83',
      type: 'paragraph',
      text: 'Your annual-report exercise: Choose a listed Indian company you recognise. Download its latest annual report from its official investor-relations website or the stock exchange. Try to answer: Is revenue growing? Is profit growing at the same pace? Does operating cash flow support the reported profit? Is debt increasing or decreasing? Are receivables or inventory growing unusually fast? What risks does management discuss? Do not judge a company only by its share price or headline revenue.',
    },

    {
      id: 'b14-84',
      type: 'heading',
      level: 2,
      text: '16. A Practical Financial Case Study — The Business That Looked Profitable',
    },
    {
      id: 'b14-85',
      type: 'paragraph',
      text: "Let's analyse a fictional business called **UrbanCraft**, which sells home décor products. During one month:",
    },
    {
      id: 'b14-86',
      type: 'table',
      headers: ['Particulars', 'Amount'],
      rows: [
        ['Sales Revenue', '₹2,00,000'],
        ['Cost of Goods Sold', '₹1,20,000'],
        ['Gross Profit', '₹80,000'],
        ['Rent', '₹15,000'],
        ['Salaries', '₹25,000'],
        ['Marketing', '₹10,000'],
        ['Other operating expenses', '₹5,000'],
        ['Operating Profit', '₹25,000'],
      ],
    },
    {
      id: 'b14-87',
      type: 'example',
      company: 'UrbanCraft',
      title: 'UrbanCraft: Operating Profit vs Cash Reality',
      text: 'Assume there are no additional finance costs, taxes or adjustments in this simplified example. At first glance, UrbanCraft looks profitable.\n\nBut now consider:\n• ₹70,000 of sales remain unpaid by customers.\n• ₹40,000 is tied up in unsold inventory.\n• A supplier payment of ₹35,000 is due soon.\n• The business has only ₹20,000 available in its bank account.\n\nWhat is happening? The business has reported an operating profit, but its cash position is tight. The founder must investigate:\n• 1. Why are customers taking so long to pay?\n• 2. Is inventory moving slowly?\n• 3. Can supplier payment terms be managed responsibly?\n• 4. Is the business generating enough operating cash?\n• 5. Does the business need a better working-capital plan?',
    },
    {
      id: 'b14-88',
      type: 'note',
      label: 'CASE INSIGHT',
      text: 'This is the difference between reading a profit figure and understanding the business. **A founder must understand both performance and financial position.**',
    },

    {
      id: 'b14-89',
      type: 'heading',
      level: 2,
      text: '17. Common Financial Mistakes Founders Must Avoid',
    },
    {
      id: 'b14-90',
      type: 'cards',
      items: [
        {
          title: '1. Confusing revenue with profit',
          description: 'High sales do not automatically mean a healthy business.',
        },
        {
          title: '2. Confusing profit with cash',
          description: 'Credit sales and unpaid bills can create cash pressure.',
        },
        {
          title: '3. Ignoring personal and business finances',
          description: 'Mixing accounts makes financial tracking unreliable.',
        },
        {
          title: '4. Ignoring small expenses',
          description: 'Many small costs can significantly reduce margins.',
        },
        {
          title: '5. Buying inventory without demand analysis',
          description: 'Unsold stock can lock up working capital.',
        },
        {
          title: '6. Not following up on receivables',
          description: 'Delayed customer payments can weaken liquidity.',
        },
        {
          title: '7. Treating every purchase as an expense',
          description: 'Some purchases create assets.',
        },
        {
          title: '8. Ignoring debt obligations',
          description:
            'Borrowing must be understood in relation to repayment capacity.',
        },
        {
          title: '9. Keeping incomplete records',
          description: 'Missing invoices and receipts make reporting unreliable.',
        },
        {
          title: '10. Looking at only one financial statement',
          description:
            'The P&L, Balance Sheet and Cash Flow Statement must be read together.',
        },
      ],
    },

    {
      id: 'b14-91',
      type: 'heading',
      level: 2,
      text: '18. The EPEEX F.I.N.A.N.C.E. Framework',
    },
    {
      id: 'b14-92',
      type: 'paragraph',
      text: 'To help you remember the financial thinking process, I want to introduce an original EPEEX learning framework. This is an EPEEX teaching tool, not a formal accounting standard.',
    },
    {
      id: 'b14-93',
      type: 'cards',
      items: [
        {
          title: 'F — Follow the Money',
          description: 'Track where money enters and leaves the business.',
        },
        {
          title: 'I — Identify the Financial Position',
          description: 'Understand assets, liabilities and equity.',
        },
        {
          title: 'N — Notice Profitability',
          description: 'Analyse revenue, costs, margins and profit.',
        },
        {
          title: 'A — Analyse Cash Flow',
          description:
            'Check whether the business can meet its cash obligations.',
        },
        {
          title: 'N — Never Ignore Records',
          description:
            'Maintain complete, accurate and organised financial documentation.',
        },
        {
          title: 'C — Compare Performance',
          description:
            'Review financial results across periods and against relevant benchmarks.',
        },
        {
          title: 'E — Evaluate Financial Health',
          description:
            'Use financial statements and ratios to identify strengths, weaknesses and risks.',
        },
      ],
    },
    {
      id: 'b14-94',
      type: 'paragraph',
      text: 'The purpose is simple: never make important business decisions without understanding their financial impact.',
    },

    {
      id: 'b14-95',
      type: 'heading',
      level: 2,
      text: '19. Your Role as a Founder: What You Must Review Every Month',
    },
    {
      id: 'b14-96',
      type: 'paragraph',
      text: 'You do not have to personally enter every accounting transaction. You may work with an accountant or finance professional. But you should know what to review.',
    },
    {
      id: 'b14-97',
      type: 'table',
      headers: ['Area', 'Questions to ask'],
      rows: [
        ['Revenue', 'How much did we earn?'],
        ['Profitability', 'How much profit remained?'],
        ['Expenses', 'Which costs increased?'],
        ['Cash', 'How much cash is available?'],
        ['Receivables', 'How much do customers owe us?'],
        ['Payables', 'How much do we owe suppliers?'],
        ['Inventory', 'How much stock is unsold?'],
        ['Debt', 'What repayments are approaching?'],
        ['Performance', 'Are we improving compared with previous months?'],
      ],
    },
    {
      id: 'b14-98',
      type: 'paragraph',
      text: 'A good founder does not wait until a financial crisis to look at the numbers. Build a habit of reviewing them regularly.',
    },

    {
      id: 'b14-99',
      type: 'heading',
      level: 2,
      text: '20. FOUNDER CHALLENGE — Build Your First Financial Report',
    },
    {
      id: 'b14-100',
      type: 'callout',
      variant: 'application',
      title: 'Founder Challenge — Build Your First Financial Report',
      text: 'For this challenge, imagine you are launching a small business called Founder Essentials, an online store selling notebooks and productivity products. Assume there are no taxes, interest, depreciation or other transactions (ignore GST).\n\nTransactions:\n• 1. Invest ₹2,00,000 as owner capital.\n• 2. Receive a business loan of ₹50,000.\n• 3. Purchase equipment for ₹30,000 in cash.\n• 4. Purchase inventory worth ₹80,000 in cash.\n• 5. Sell products for ₹60,000 in cash (COGS: ₹35,000).\n• 6. Sell products worth ₹20,000 on credit (COGS: ₹12,000).\n• 7. Pay ₹8,000 in rent.\n• 8. Pay ₹10,000 in salaries.\n• 9. Receive ₹10,000 from credit customers.\n• 10. Pay ₹5,000 towards the loan principal.\n\nYour Tasks:\n• Task 1 — Identify the transaction types: Classify each as affecting assets, liabilities, equity, income, expenses or a combination.\n• Task 2 — Prepare a simplified Profit & Loss Statement: Total revenue, COGS, Gross profit, Operating expenses, Profit before tax.\n• Task 3 — Prepare a simplified Balance Sheet: Cash, Inventory remaining, Equipment, Customer receivables, Outstanding loan, Owner\'s equity (including profit) — and check Assets = Liabilities + Equity.\n• Task 4 — Prepare a simplified Cash Flow Summary: Separate cash movements into Operating, Investing, and Financing activities.\n• Task 5 — Write a Founder Insight Report: Answer 1. Is it profitable? 2. Ending cash? 3. Why is cash different from profit? 4. Remaining inventory? 5. What should the founder monitor next month?\n\nSubmission format: Business name, Profit & Loss Statement, Balance Sheet, Cash Flow Summary, and five founder observations. Understand why every transaction changes the financial position of the business.',
    },

    {
      id: 'b14-101',
      type: 'heading',
      level: 2,
      text: 'A Final Message from Satyajit Das',
    },
    {
      id: 'b14-102',
      type: 'note',
      label: "SATYAJIT DAS'S MESSAGE",
      text: 'Founder, I want you to remember one thing: **You cannot manage what you do not understand.**',
    },
    {
      id: 'b14-103',
      type: 'paragraph',
      text: 'You may have a brilliant idea, a powerful marketing strategy, a talented team and thousands of customers. But if you do not understand your financial position, you are operating without a complete picture of your business. You do not need to become an accountant. You need to become a founder who understands accounting.',
    },
    {
      id: 'b14-104',
      type: 'paragraph',
      text: "Learn to read the numbers. Question the numbers. Understand what is happening behind the numbers. Because a business is not built only by generating revenue. It must also manage costs, protect cash, fulfil obligations and create sustainable financial value. Complete your Founder Challenge carefully. In the next module, we will move from understanding financial information to making financial decisions. **I'll see you in the next module, Founder!**",
    },
  ],
  summary: [
    'Explain accounting and why businesses need it.',
    'Understand assets, liabilities, equity, revenue and expenses.',
    'Apply the basic accounting equation.',
    'Understand the purpose of double-entry accounting.',
    'Explain the accounting cycle from journal to financial statements.',
    'Read a basic Profit & Loss Statement.',
    'Understand the purpose of a Balance Sheet.',
    'Distinguish profit from cash flow.',
    'Understand operating, investing and financing cash flows.',
    'Explain accrual accounting and other basic accounting concepts.',
    'Understand inventory, receivables, payables and depreciation.',
    'Calculate introductory financial ratios.',
    'Understand the basics of the Indian financial reporting environment.',
    'Review an annual report and ask meaningful financial questions.',
  ],
  references: [],
};
