export type DictionarySectionId = 'A' | 'B' | 'C' | 'D' | 'E';

export interface DictionarySectionMeta {
  id: DictionarySectionId;
  title: string;
  range: string;
}

export interface DictionaryEntry {
  id: string;
  code: string;
  section: DictionarySectionId;
  title: string;
  meaning: string;
  example: string;
  formula?: string;
  formulaLabel?: string;
  application: string;
}

export const DICTIONARY_SECTIONS: DictionarySectionMeta[] = [
  { id: 'A', title: 'Business Fundamentals', range: '001–020' },
  { id: 'B', title: 'Finance & Accounting', range: '021–040' },
  { id: 'C', title: 'Investment & Startup Funding', range: '041–060' },
  { id: 'D', title: 'Revenue, Sales & Growth', range: '061–080' },
  { id: 'E', title: 'Operations & Management', range: '081–100' },
];

export const BUSINESS_DICTIONARY_ENTRIES: DictionaryEntry[] = [
  // SECTION A — BUSINESS FUNDAMENTALS
  {
    id: '001',
    code: '001',
    section: 'A',
    title: 'Business',
    meaning:
      'A business is an organized economic activity in which individuals or organizations offer products or services to customers in exchange for money. Its purpose is generally to create value, satisfy customer needs and generate sustainable revenue and profit.',
    example:
      'A pharmacy sells medicines, a software company develops applications, and a consultancy provides professional advice. All three operate different types of businesses.',
    application:
      'Every entrepreneur must understand how to create value for customers while maintaining a financially sustainable operation.',
  },
  {
    id: '002',
    code: '002',
    section: 'A',
    title: 'Entrepreneurship',
    meaning:
      'Entrepreneurship is the process of identifying opportunities, developing innovative solutions, organizing resources and taking calculated risks to establish and grow a business. It involves more than simply starting a company; it requires continuous problem-solving and value creation.',
    example:
      'When someone identifies that small pharmacies struggle to manage inventory and develops affordable pharmacy management software, they are practicing entrepreneurship.',
    application:
      'Entrepreneurs use this mindset to identify opportunities, test ideas, build products and create businesses that solve real-world problems.',
  },
  {
    id: '003',
    code: '003',
    section: 'A',
    title: 'Entrepreneur',
    meaning:
      'An entrepreneur is an individual who identifies a market opportunity, organizes resources and takes responsibility for establishing and developing a business venture. Entrepreneurs operate under uncertainty and accept financial and operational risks in pursuit of potential returns.',
    example:
      'Elon Musk, founder of several technology ventures, is widely recognized as an entrepreneur because of his involvement in building businesses around ambitious technological opportunities.',
    application:
      'An entrepreneur must develop decision-making, leadership, financial understanding and the ability to adapt when business conditions change.',
  },
  {
    id: '004',
    code: '004',
    section: 'A',
    title: 'Startup',
    meaning:
      'A startup is a young business designed to develop a repeatable and scalable business model under conditions of uncertainty. Unlike many traditional small businesses, startups often aim to discover a business model that can grow rapidly across markets.',
    example:
      'A team develops an online platform connecting local pharmacies with customers and tests whether the model can work across multiple cities.',
    application:
      'Startup founders focus on identifying customer problems, validating demand, developing minimum viable products and finding a scalable revenue model.',
  },
  {
    id: '005',
    code: '005',
    section: 'A',
    title: 'Founder',
    meaning:
      'A founder is the person who establishes a company or business venture. Founders generally take responsibility for shaping the original vision, identifying the initial opportunity, organizing resources and building the first version of the business.',
    example:
      'If you establish a digital marketing agency, invest your initial capital and develop its business model, you are its founder.',
    application:
      "Founders must establish the company's direction, build its initial team, understand customer requirements and make important early-stage decisions.",
  },
  {
    id: '006',
    code: '006',
    section: 'A',
    title: 'Co-founder',
    meaning:
      'A co-founder is one of two or more individuals who jointly establish a business. Co-founders may contribute different skills, expertise, capital or industry knowledge to develop the company.',
    example:
      'One person handles technology and product development while another manages marketing, sales and business operations.',
    application:
      'Co-founders should clearly define responsibilities, ownership percentages, decision-making authority and agreements before developing the business together.',
  },
  {
    id: '007',
    code: '007',
    section: 'A',
    title: 'CEO (Chief Executive Officer)',
    meaning:
      "The Chief Executive Officer is generally the highest-ranking executive responsible for managing the overall direction and performance of an organization. The CEO translates the company's vision into strategic priorities and ensures that different departments work toward common objectives.",
    example:
      'A startup CEO may decide which market to enter, approve major investments and recruit senior management.',
    application:
      'A CEO must understand strategy, leadership, financial performance, organizational culture and long-term business growth.',
  },
  {
    id: '008',
    code: '008',
    section: 'A',
    title: 'Business Model',
    meaning:
      'A business model explains how a company creates value for customers, delivers its products or services and generates revenue. It describes the relationship between customers, offerings, distribution channels, resources, costs and income sources.',
    example:
      'Netflix operates a subscription-based business model in which customers pay recurring fees to access entertainment content.',
    application:
      'Before launching a business, founders should identify who will pay, what they will pay for, how the product will reach them and whether the model can generate sustainable profits.',
  },
  {
    id: '009',
    code: '009',
    section: 'A',
    title: 'Business Plan',
    meaning:
      "A business plan is a structured document describing a company's objectives, products, target market, competitive environment, marketing strategy, operations and financial expectations. It acts as a roadmap for starting and managing a business.",
    example:
      'Someone planning to open a retail pharmacy may prepare a business plan covering location, licensing, inventory, suppliers, investment and expected sales.',
    application:
      'Business plans help entrepreneurs organize their ideas, estimate capital requirements, evaluate risks and communicate their plans to potential investors or lenders.',
  },
  {
    id: '010',
    code: '010',
    section: 'A',
    title: 'Business Strategy',
    meaning:
      'Business strategy is a coordinated set of decisions that determines how an organization will achieve its objectives and compete successfully in its market. It involves choosing where to compete, how to differentiate and which resources to prioritize.',
    example:
      'A budget smartphone brand may compete through affordable pricing, large distribution networks and value-for-money features instead of premium positioning.',
    application:
      'Strategy helps businesses avoid random decisions and concentrate their resources on activities that create a sustainable competitive advantage.',
  },
  {
    id: '011',
    code: '011',
    section: 'A',
    title: 'Value Proposition',
    meaning:
      'A value proposition is a clear explanation of the specific benefits a product or service delivers to customers and why they should choose it over alternatives. It connects customer problems with the value offered by a business.',
    example:
      'A pharmacy delivery service may promise customers convenient access to genuine medicines without visiting a physical store.',
    application:
      'A strong value proposition helps entrepreneurs communicate product benefits, differentiate their offerings and attract the right customers.',
  },
  {
    id: '012',
    code: '012',
    section: 'A',
    title: 'Target Market',
    meaning:
      'A target market is the specific group of customers a business intends to serve. It is usually defined through factors such as customer needs, location, purchasing power, demographics and buying behaviour.',
    example:
      'A company selling affordable accounting software may target small retailers, independent consultants and local service businesses.',
    application:
      'Identifying a target market helps businesses develop suitable products, select appropriate advertising channels and use their marketing budgets more effectively.',
  },
  {
    id: '013',
    code: '013',
    section: 'A',
    title: 'Target Audience',
    meaning:
      'A target audience is the particular group of people a company wants to reach through advertising, communication and promotional activities. While a target market describes the broader customer opportunity, a target audience focuses on the people receiving a specific message.',
    example:
      'A campaign promoting entrepreneurship education may target college students aged 18–25 who are interested in starting businesses.',
    application:
      'Understanding the target audience helps marketers create relevant advertisements, select communication platforms and improve campaign engagement.',
  },
  {
    id: '014',
    code: '014',
    section: 'A',
    title: 'Customer',
    meaning:
      'A customer is an individual or organization that purchases products or services from a business. Customers provide revenue and are central to business sustainability because their purchasing decisions determine whether an offering has commercial value.',
    example:
      "A person purchasing a laptop from an electronics store is the store's customer.",
    application:
      'Companies study customer expectations, purchasing behaviour, satisfaction and feedback to improve products and build long-term relationships.',
  },
  {
    id: '015',
    code: '015',
    section: 'A',
    title: 'Consumer',
    meaning:
      'A consumer is the individual who ultimately uses or consumes a product or service. A consumer and a customer can be the same person, but they may also be different individuals.',
    example:
      'A parent purchases a packet of nutritional products for their child. The parent is the customer, while the child is the consumer.',
    application:
      'Understanding consumers helps businesses develop products based on actual usage needs rather than focusing only on the person making the payment.',
  },
  {
    id: '016',
    code: '016',
    section: 'A',
    title: 'Product',
    meaning:
      "A product is a physical or digital offering created to satisfy a customer's need or solve a particular problem. Products can include manufactured goods, software, applications, equipment and other marketable items.",
    example:
      'A smartphone, a pharmacy inventory application and a digital entrepreneurship course are all products.',
    application:
      'Businesses must develop products that provide meaningful customer value, maintain quality and offer a clear reason for customers to purchase them.',
  },
  {
    id: '017',
    code: '017',
    section: 'A',
    title: 'Service',
    meaning:
      'A service is an intangible activity, expertise or solution provided by one party to another. Unlike physical products, services are generally experienced through performance, professional assistance or access to specialized capabilities.',
    example:
      'Website development, medical consultation, digital marketing and financial auditing are examples of services.',
    application:
      'Service businesses must focus on quality, reliability, customer experience and the consistent delivery of promised results.',
  },
  {
    id: '018',
    code: '018',
    section: 'A',
    title: 'Market',
    meaning:
      'A market is an environment in which buyers and sellers interact to exchange products, services or information. A market can exist physically, digitally or across international boundaries.',
    example:
      "India's online education market includes learners, educational platforms, instructors, institutions and technology providers.",
    application:
      'Entrepreneurs analyze market size, demand, customer behaviour and competition before introducing a product or expanding into a new market.',
  },
  {
    id: '019',
    code: '019',
    section: 'A',
    title: 'Industry',
    meaning:
      'An industry is a group of businesses and organizations involved in producing similar products or providing related services. Industries are commonly classified according to their economic activities.',
    example:
      'Pharmaceutical companies belong to the pharmaceutical industry, while companies developing business software operate in the software industry.',
    application:
      'Understanding industry conditions helps founders identify competitors, regulations, technological changes and opportunities for business growth.',
  },
  {
    id: '020',
    code: '020',
    section: 'A',
    title: 'Niche Market',
    meaning:
      'A niche market is a specialized segment of a larger market that has particular needs, preferences or problems. Businesses targeting niche markets focus on serving a specific customer group instead of trying to appeal to everyone.',
    example:
      'Instead of selling general software, a company may develop inventory management software specifically for independent pharmacies.',
    application:
      'A niche strategy can help startups reduce direct competition, understand customers deeply and establish a strong position in a specialized market.',
  },

  // SECTION B — FINANCE & ACCOUNTING
  {
    id: '021',
    code: '021',
    section: 'B',
    title: 'Revenue',
    meaning:
      "Revenue is the total income a business earns from selling products or providing services during a particular period, before deducting business expenses. It is commonly called the top line of a company's income statement.",
    example:
      'If a company sells 500 products at ₹1,000 each, its total sales revenue is ₹5,00,000.',
    formula: 'Revenue = Selling Price × Quantity Sold.',
    application:
      'Founders monitor revenue to measure sales performance, evaluate growth and understand how much money their business generates through its commercial activities.',
  },
  {
    id: '022',
    code: '022',
    section: 'B',
    title: 'Profit',
    meaning:
      "Profit is the financial gain remaining when a business's expenses are deducted from its revenue. It indicates whether the company is generating more income than the costs required to operate.",
    example:
      'A business generates ₹10 lakh in revenue and spends ₹7 lakh on expenses. Its profit is ₹3 lakh.',
    formula: 'Profit = Total Revenue − Total Expenses.',
    application:
      'Profit helps business owners evaluate financial performance, reinvest in operations, repay obligations and build long-term financial stability.',
  },
  {
    id: '023',
    code: '023',
    section: 'B',
    title: 'Loss',
    meaning:
      "A loss occurs when a business's total expenses exceed its total revenue during a specific accounting period. It indicates that the company has spent more money than it has earned through its activities.",
    example:
      'A startup generates ₹2 lakh in monthly revenue but spends ₹3 lakh on salaries, marketing, technology and other expenses. It records a loss of ₹1 lakh.',
    application:
      'Founders analyze losses to identify excessive costs, weak pricing, poor sales performance or investments that have not yet generated expected returns.',
  },
  {
    id: '024',
    code: '024',
    section: 'B',
    title: 'Gross Profit',
    meaning:
      'Gross profit is the amount remaining after subtracting the direct cost of producing or purchasing the goods sold from revenue. It measures how much money a company retains from sales before operating expenses and other indirect costs.',
    example:
      'A retailer sells products worth ₹5 lakh and the purchase cost of those products is ₹3 lakh. Gross profit is ₹2 lakh.',
    formula: 'Gross Profit = Revenue − Cost of Goods Sold (COGS).',
    application:
      'Gross profit helps businesses evaluate product profitability, supplier pricing and production costs.',
  },
  {
    id: '025',
    code: '025',
    section: 'B',
    title: 'Net Profit',
    meaning:
      'Net profit is the final profit remaining after deducting all applicable expenses, including operating costs, interest, taxes and other charges, from total revenue. It is often called the bottom line.',
    example:
      'A company earns ₹20 lakh in revenue and incurs ₹17 lakh in total expenses. Its net profit is ₹3 lakh.',
    formula: 'Net Profit = Total Revenue − Total Expenses.',
    application:
      'Investors and business owners use net profit to assess overall financial performance and determine how much profit remains after all recognized expenses.',
  },
  {
    id: '026',
    code: '026',
    section: 'B',
    title: 'Gross Margin',
    meaning:
      'Gross margin expresses gross profit as a percentage of revenue. It shows how much of every rupee earned through sales remains after covering the direct cost of goods sold.',
    example:
      'A company generates ₹10 lakh in revenue and has ₹6 lakh in direct product costs. Its gross profit is ₹4 lakh and its gross margin is 40%.',
    formula: 'Gross Margin = (Gross Profit ÷ Revenue) × 100.',
    application:
      'Companies use gross margin to evaluate pricing strategies, production efficiency and the profitability of different products.',
  },
  {
    id: '027',
    code: '027',
    section: 'B',
    title: 'Net Profit Margin',
    meaning:
      'Net profit margin measures the percentage of revenue that remains as net profit after accounting for all expenses. It provides insight into how effectively a company converts sales into final earnings.',
    example:
      'If a business earns ₹10 lakh in revenue and ₹1 lakh in net profit, its net profit margin is 10%.',
    formula: 'Net Profit Margin = (Net Profit ÷ Revenue) × 100.',
    application:
      'Investors and management use this ratio to compare profitability, monitor financial performance and identify opportunities to improve cost control.',
  },
  {
    id: '028',
    code: '028',
    section: 'B',
    title: 'ROI (Return on Investment)',
    meaning:
      'ROI is a financial performance measure used to evaluate the return generated from an investment relative to its cost. It helps individuals and businesses understand whether the financial benefit received justifies the amount invested.',
    example:
      'A company invests ₹1 lakh in a marketing campaign and earns ₹1.4 lakh in attributable revenue. Assuming no additional costs, the investment gain is ₹40,000.',
    formula:
      'ROI = (Net Gain from Investment ÷ Investment Cost) × 100. ROI = (₹40,000 ÷ ₹1,00,000) × 100 = 40%.',
    application:
      'Businesses use ROI to evaluate advertising campaigns, equipment purchases, training programmes and expansion projects. The calculation should account for relevant costs and the time period involved.',
  },
  {
    id: '029',
    code: '029',
    section: 'B',
    title: 'ROE (Return on Equity)',
    meaning:
      "ROE measures how effectively a company generates net profit using the shareholders' equity invested in the business. It is an important profitability ratio used by investors to assess the financial performance of a company.",
    example:
      "A company generates ₹10 lakh in net profit and has average shareholders' equity of ₹50 lakh. Its ROE is 20%.",
    formula: "ROE = (Net Profit ÷ Average Shareholders' Equity) × 100.",
    application:
      'Investors use ROE to compare companies within similar industries and understand how effectively management uses shareholder capital.',
  },
  {
    id: '030',
    code: '030',
    section: 'B',
    title: 'ROA (Return on Assets)',
    meaning:
      'ROA measures how efficiently a company uses its assets to generate net profit. Assets may include cash, buildings, machinery, inventory and other resources used in business operations.',
    example:
      'A company earns ₹5 lakh in net profit and has average total assets of ₹50 lakh. Its ROA is 10%.',
    formula: 'ROA = (Net Profit ÷ Average Total Assets) × 100.',
    application:
      'Management and investors use ROA to evaluate asset utilization and compare operational efficiency between businesses with similar characteristics.',
  },
  {
    id: '031',
    code: '031',
    section: 'B',
    title: 'EBITDA',
    meaning:
      'EBITDA stands for Earnings Before Interest, Taxes, Depreciation and Amortization. It is a financial measure used to evaluate operating performance before accounting for these specific items. Investors frequently examine EBITDA when comparing businesses and discussing company valuations.',
    example:
      'A company reports ₹50 lakh in revenue and ₹30 lakh in operating expenses before depreciation and amortization. Its EBITDA is ₹20 lakh.',
    formula: 'EBITDA = EBIT + Depreciation + Amortization.',
    application:
      'EBITDA helps investors examine operating performance, but it is not the same as net profit or cash flow because it excludes several important financial costs.',
  },
  {
    id: '032',
    code: '032',
    section: 'B',
    title: 'EBIT',
    meaning:
      "EBIT stands for Earnings Before Interest and Taxes. It measures a company's earnings from business operations before deducting interest expenses and income taxes. It helps analysts understand operating profitability without the direct effect of financing and tax structures.",
    example:
      'A company earns ₹15 lakh before interest and taxes after accounting for its operating expenses.',
    formula:
      'EBIT = Revenue − Operating Expenses, using the applicable operating income statement calculation.',
    application:
      'Investors and management use EBIT to analyze operating performance and compare businesses with different financing arrangements.',
  },
  {
    id: '033',
    code: '033',
    section: 'B',
    title: 'Cash Flow',
    meaning:
      'Cash flow refers to the movement of actual money into and out of a business during a particular period. It includes cash received from customers, payments to suppliers, salaries, investments and financing activities.',
    example:
      'A company receives ₹5 lakh from customers and pays ₹3 lakh for expenses during a month. Its net cash movement from these transactions is positive ₹2 lakh.',
    application:
      'Cash flow management helps businesses maintain liquidity, pay employees, purchase inventory and meet financial obligations on time.',
  },
  {
    id: '034',
    code: '034',
    section: 'B',
    title: 'Cash Inflow',
    meaning:
      'Cash inflow is the money entering a business from its various activities. Common sources include customer payments, loan proceeds, investor funding, interest received and proceeds from selling assets.',
    example:
      'A startup receives ₹5 lakh from customers and ₹10 lakh from an investor. Both amounts represent cash inflows.',
    application:
      'Businesses track cash inflows to understand their available funds and ensure they have enough money to support daily operations and planned investments.',
  },
  {
    id: '035',
    code: '035',
    section: 'B',
    title: 'Cash Outflow',
    meaning:
      'Cash outflow refers to money leaving a business to pay for expenses, purchases, investments, debt repayments and other financial obligations.',
    example:
      'A company pays ₹1 lakh in salaries, ₹50,000 in rent and ₹30,000 to suppliers. These payments represent cash outflows.',
    application:
      'Monitoring cash outflows helps entrepreneurs control unnecessary spending, prepare budgets and avoid liquidity problems.',
  },
  {
    id: '036',
    code: '036',
    section: 'B',
    title: 'Working Capital',
    meaning:
      "Working capital represents the short-term financial resources available to a business after subtracting its current liabilities from its current assets. It indicates the company's ability to meet immediate financial obligations and support daily operations.",
    example:
      'A business has ₹8 lakh in current assets and ₹5 lakh in current liabilities. Its working capital is ₹3 lakh.',
    formula: 'Working Capital = Current Assets − Current Liabilities.',
    application:
      'Companies monitor working capital to manage inventory, customer payments, supplier obligations and everyday operational expenses.',
  },
  {
    id: '037',
    code: '037',
    section: 'B',
    title: 'Capital',
    meaning:
      'Capital refers to the financial resources and other valuable assets used to establish, operate or expand a business. It may come from founders, shareholders, investors, lenders or profits reinvested into the company.',
    example:
      "An entrepreneur invests ₹5 lakh of personal savings to establish a retail business. This amount represents the founder's initial capital contribution.",
    application:
      'Entrepreneurs must estimate capital requirements before starting operations and allocate available resources toward activities that support business growth.',
  },
  {
    id: '038',
    code: '038',
    section: 'B',
    title: 'Asset',
    meaning:
      "An asset is an economic resource owned or controlled by a business that is expected to provide future economic benefits. Assets can be tangible, such as machinery and buildings, or intangible, such as patents and certain software rights.",
    example:
      "A company's cash balance, computers, inventory, delivery vehicles and eligible intellectual property can be classified as assets.",
    application:
      'Businesses maintain asset records to monitor resources, calculate financial position and support investment and operational decisions.',
  },
  {
    id: '039',
    code: '039',
    section: 'B',
    title: 'Liability',
    meaning:
      'A liability is a financial obligation that a business owes to another party. Liabilities may include bank loans, unpaid supplier bills, employee-related obligations, taxes payable and other amounts that must be settled.',
    example:
      'A company borrows ₹10 lakh from a bank. The outstanding loan represents a liability.',
    application:
      "Management tracks liabilities to understand repayment responsibilities, maintain financial discipline and evaluate the company's debt position.",
  },
  {
    id: '040',
    code: '040',
    section: 'B',
    title: 'Equity',
    meaning:
      'Equity represents the ownership interest in a company after deducting its liabilities from its assets. In a startup investment context, equity commonly refers to ownership shares given to founders, employees or investors.',
    example:
      'An investor contributes ₹10 lakh in exchange for a 10% ownership stake in a company.',
    formulaLabel: 'Accounting Formula',
    formula: 'Equity = Assets − Liabilities.',
    application:
      "Founders must understand equity before raising funds because issuing new shares can change existing shareholders' ownership percentages.",
  },

  // SECTION C — INVESTMENT & STARTUP FUNDING
  {
    id: '041',
    code: '041',
    section: 'C',
    title: 'Valuation',
    meaning:
      'Valuation is the estimated financial worth of a company at a particular point in time. It is influenced by factors such as revenue, profitability, growth potential, market size, competitive position, assets and investor expectations.',
    example:
      'A founder offers an investor 10% equity in exchange for ₹20 lakh. The implied post-money valuation is ₹2 crore.',
    formula: 'Investment Amount ÷ Equity Percentage = Post-Money Valuation.',
    application:
      'Valuation is important during fundraising, mergers, acquisitions and investment negotiations.',
  },
  {
    id: '042',
    code: '042',
    section: 'C',
    title: 'Pre-Money Valuation',
    meaning:
      'Pre-money valuation represents the estimated value of a company immediately before it receives a new investment. It helps determine how much ownership an investor receives in exchange for the money invested.',
    example:
      'A startup is valued at ₹80 lakh before an investor contributes ₹20 lakh. The pre-money valuation is ₹80 lakh.',
    application:
      'Founders and investors negotiate pre-money valuation to establish the ownership structure of a funding round.',
  },
  {
    id: '043',
    code: '043',
    section: 'C',
    title: 'Post-Money Valuation',
    meaning:
      'Post-money valuation is the estimated value of a company immediately after a new investment is added. It is calculated by adding the investment amount to the pre-money valuation, assuming a straightforward equity investment.',
    example:
      'A company has a pre-money valuation of ₹80 lakh and receives ₹20 lakh in funding.',
    formula: 'Post-Money Valuation = Pre-Money Valuation + Investment. Post-money valuation = ₹1 crore.',
    application:
      'Investors use post-money valuation to calculate their ownership percentage following an investment.',
  },
  {
    id: '044',
    code: '044',
    section: 'C',
    title: 'Funding',
    meaning:
      'Funding refers to the money obtained by a business to establish operations, develop products, hire employees or expand its activities. Funding can come from personal savings, loans, angel investors, venture capital firms or other financing sources.',
    example:
      'A technology startup raises ₹50 lakh from investors to develop its software and expand its sales team.',
    application:
      'Founders must determine how much funding they need, how it will be used and what financial or ownership obligations will result.',
  },
  {
    id: '045',
    code: '045',
    section: 'C',
    title: 'Bootstrapping',
    meaning:
      'Bootstrapping is the process of building and operating a business primarily through personal savings, founder contributions and revenue generated by the business, rather than relying heavily on external investors.',
    example:
      'A founder develops a website using personal savings, acquires customers and uses the revenue generated to improve the platform.',
    application:
      'Bootstrapping encourages financial discipline, careful spending and customer-focused growth. However, limited capital can restrict expansion speed.',
  },
  {
    id: '046',
    code: '046',
    section: 'C',
    title: 'Angel Investor',
    meaning:
      'An angel investor is an individual who invests personal money in an early-stage company, usually in exchange for equity or another agreed investment instrument. Some angel investors also provide industry knowledge, mentorship and business connections.',
    example:
      'A successful entrepreneur invests ₹15 lakh in a promising startup developing affordable healthcare technology.',
    application:
      'Angel investors can help early-stage founders obtain capital and practical guidance before they qualify for larger institutional funding.',
  },
  {
    id: '047',
    code: '047',
    section: 'C',
    title: 'Venture Capital (VC)',
    meaning:
      'Venture capital is a form of private investment provided to startups and growing businesses that have the potential for significant expansion. Venture capital firms generally invest in exchange for equity and expect substantial returns from successful companies.',
    example:
      'A venture capital firm invests ₹5 crore in a technology startup that has demonstrated customer demand and strong growth potential.',
    application:
      'VC funding can support hiring, product development, marketing and market expansion, but it often involves ownership dilution and investor oversight.',
  },
  {
    id: '048',
    code: '048',
    section: 'C',
    title: 'Venture Capitalist',
    meaning:
      'A venture capitalist is a professional investor who evaluates and invests in startups on behalf of a venture capital firm or investment fund. Venture capitalists examine business models, founders, markets, financial performance and growth opportunities before making investment decisions.',
    example:
      "A VC evaluates a SaaS startup's customer retention, revenue growth, market opportunity and management team before investing.",
    application:
      'Founders should understand what venture capitalists evaluate so they can present credible business plans and realistic growth expectations.',
  },
  {
    id: '049',
    code: '049',
    section: 'C',
    title: 'Equity Funding',
    meaning:
      "Equity funding is a method of raising business capital by offering investors a percentage of company ownership. Unlike traditional loans, equity investments generally do not require regular principal repayments, but investors become shareholders and participate in the company's financial outcomes.",
    example:
      'A startup raises ₹25 lakh by issuing shares representing 15% of its ownership.',
    application:
      'Equity funding can provide growth capital without scheduled loan repayments, but founders must consider the long-term impact of ownership dilution.',
  },
  {
    id: '050',
    code: '050',
    section: 'C',
    title: 'Debt Funding',
    meaning:
      'Debt funding involves borrowing money from banks, financial institutions or other lenders to finance business activities. The borrowed amount must generally be repaid according to agreed terms, usually with interest.',
    example:
      'A company borrows ₹10 lakh from a bank to purchase machinery and agrees to repay the loan through monthly instalments.',
    application:
      'Debt financing allows founders to raise money without necessarily giving away ownership, but repayments can create financial pressure if business cash flow is weak.',
  },
  {
    id: '051',
    code: '051',
    section: 'C',
    title: 'Seed Funding',
    meaning:
      'Seed funding is an early-stage investment used to turn a business idea into an initial operating venture. It may support market research, prototype development, product testing, initial hiring and early customer acquisition.',
    example:
      'A startup receives ₹30 lakh from angel investors to develop its first application and test it with potential customers.',
    application:
      'Founders use seed funding to validate whether customers actually need their product and whether a commercially viable business model can be developed.',
  },
  {
    id: '052',
    code: '052',
    section: 'C',
    title: 'Series A Funding',
    meaning:
      'Series A is generally the first major institutional venture capital funding round after early-stage financing. Companies typically use this capital to improve their business model, strengthen operations and expand customer acquisition.',
    example:
      'A startup with an established customer base and recurring revenue raises ₹15 crore to expand into additional Indian cities.',
    application:
      'Series A investors generally look for evidence of product-market fit, growth potential and a credible plan for scaling the company.',
  },
  {
    id: '053',
    code: '053',
    section: 'C',
    title: 'Series B Funding',
    meaning:
      'Series B is a growth-stage investment round generally focused on scaling an established business. The capital may support geographical expansion, larger teams, improved technology, stronger distribution and increased market penetration.',
    example:
      'A SaaS company with a growing customer base raises Series B funding to expand internationally and build additional product capabilities.',
    application:
      "At this stage, investors often examine revenue growth, customer retention, operational efficiency and the company's ability to scale.",
  },
  {
    id: '054',
    code: '054',
    section: 'C',
    title: 'Series C Funding',
    meaning:
      'Series C is a later-stage funding round generally used by companies that have established significant business operations and are pursuing substantial expansion. Funding may support acquisitions, entry into international markets or preparation for a public listing.',
    example:
      'An established technology company raises Series C capital to acquire a smaller competitor and expand its product portfolio.',
    application:
      'Companies at this stage generally focus on strengthening market position, improving financial performance and preparing for larger strategic opportunities.',
  },
  {
    id: '055',
    code: '055',
    section: 'C',
    title: 'Dilution',
    meaning:
      "Dilution occurs when a company issues additional shares, reducing the percentage ownership of existing shareholders. Although an investor's ownership percentage may decrease, the overall value of their shares can increase if the company becomes more valuable.",
    example:
      "A founder owns 100% of a company. After issuing 20% ownership to an investor, the founder's ownership becomes 80%, assuming a straightforward transaction.",
    application:
      'Founders must understand dilution before accepting investment offers and evaluate how much ownership they are giving up in each funding round.',
  },
  {
    id: '056',
    code: '056',
    section: 'C',
    title: 'Stake',
    meaning:
      'A stake refers to the proportion of ownership or financial interest an individual or organization holds in a business. It is commonly expressed as a percentage and may carry voting rights or other shareholder privileges depending on the share structure.',
    example:
      'If an investor owns 15% of a company, that investor holds a 15% ownership stake.',
    application:
      'Understanding ownership stakes helps founders manage investor relationships, shareholder rights and control over important business decisions.',
  },
  {
    id: '057',
    code: '057',
    section: 'C',
    title: 'Shareholder',
    meaning:
      'A shareholder is an individual, company or institution that owns shares in a corporation. Shareholders may have rights such as voting on certain company matters and receiving dividends when declared, depending on the type of shares and applicable laws.',
    example:
      'A person purchasing shares of a publicly listed company becomes one of its shareholders.',
    application:
      'Companies must maintain proper shareholder records and follow applicable corporate laws regarding ownership, reporting and shareholder rights.',
  },
  {
    id: '058',
    code: '058',
    section: 'C',
    title: 'Investor',
    meaning:
      'An investor is an individual or organization that commits money or other resources to an asset, company or project with the expectation of receiving a financial return or other benefit.',
    example:
      'An individual purchases shares in a company because they believe its future business performance may increase the value of their investment.',
    application:
      'Entrepreneurs must understand investor expectations, risk tolerance, return objectives and the terms under which capital is provided.',
  },
  {
    id: '059',
    code: '059',
    section: 'C',
    title: 'Pitch Deck',
    meaning:
      'A pitch deck is a structured presentation used by founders to explain their business opportunity to potential investors, partners or other stakeholders. It usually includes the problem, solution, market opportunity, business model, traction, competition, team and financial projections.',
    example:
      "A startup founder prepares a 12-slide presentation explaining the company's healthcare application and its request for ₹50 lakh in funding.",
    application:
      'A strong pitch deck helps founders communicate their business clearly and support investment discussions with relevant evidence.',
  },
  {
    id: '060',
    code: '060',
    section: 'C',
    title: 'Term Sheet',
    meaning:
      'A term sheet is a preliminary document that outlines the proposed commercial and legal terms of a business investment. It may include valuation, investment amount, ownership, investor rights, governance arrangements and other conditions.',
    example:
      'An investor offers ₹50 lakh for 10% equity and presents a term sheet explaining the proposed deal structure.',
    application:
      'Founders should carefully review term sheets because some provisions may significantly affect ownership, control and future fundraising. A term sheet is not necessarily a final binding investment agreement.',
  },

  // SECTION D — REVENUE, SALES & GROWTH
  {
    id: '061',
    code: '061',
    section: 'D',
    title: 'MRR (Monthly Recurring Revenue)',
    meaning:
      'MRR is the predictable recurring revenue generated by a subscription-based business in a particular month. It generally includes normalized monthly subscription charges and excludes irregular one-time payments.',
    example:
      'A software company has 200 customers paying ₹500 per month. Its MRR is ₹1,00,000.',
    formula: 'MRR = Number of Paying Subscribers × Average Monthly Subscription Revenue.',
    application:
      'SaaS companies monitor MRR to measure subscription growth, forecast revenue and understand the stability of their business model.',
  },
  {
    id: '062',
    code: '062',
    section: 'D',
    title: 'ARR (Annual Recurring Revenue)',
    meaning:
      'ARR represents the annualized value of recurring subscription revenue. It is particularly important for SaaS and subscription businesses because it helps management and investors understand the annual scale of recurring customer commitments.',
    example: 'A software business generates ₹5 lakh in MRR.',
    formula: 'ARR = MRR × 12. ARR = ₹60 lakh.',
    application:
      'Investors use ARR to assess recurring revenue growth, compare subscription companies and evaluate long-term business potential. ARR is not necessarily the same as revenue already recognized in financial statements.',
  },
  {
    id: '063',
    code: '063',
    section: 'D',
    title: 'ARPU (Average Revenue Per User)',
    meaning:
      'ARPU measures the average revenue generated from each user or customer during a specified period. It helps companies understand how much revenue they earn from their customer base and whether monetization strategies are effective.',
    example:
      'A digital platform earns ₹2 lakh in monthly revenue from 1,000 paying users.',
    formula: 'ARPU = Total Revenue ÷ Number of Users. ARPU = ₹200 per user.',
    application:
      'Companies use ARPU to evaluate subscription pricing, customer segments, upgrades and opportunities to increase revenue per customer.',
  },
  {
    id: '064',
    code: '064',
    section: 'D',
    title: 'CAC (Customer Acquisition Cost)',
    meaning:
      'CAC measures the average amount a business spends to acquire one new customer. It generally includes relevant marketing and sales costs, such as advertising, sales salaries, promotional expenses and acquisition-related tools.',
    example:
      'A company spends ₹50,000 on customer acquisition and gains 100 new paying customers.',
    formula: 'CAC = Total Acquisition Costs ÷ New Customers Acquired. CAC = ₹500.',
    application:
      'Founders compare CAC with customer lifetime value to determine whether their acquisition strategy can support profitable growth.',
  },
  {
    id: '065',
    code: '065',
    section: 'D',
    title: 'LTV (Customer Lifetime Value)',
    meaning:
      'Customer Lifetime Value estimates the total economic value a business expects to receive from a customer throughout their relationship with the company. It helps businesses understand the long-term value of retaining customers.',
    example:
      'A subscription company earns ₹500 per month from a customer who remains subscribed for an average of 12 months. The simplified revenue-based LTV is ₹6,000.',
    formula:
      'Simplified LTV = Average Revenue per Customer per Period × Average Customer Lifetime in Periods.',
    application:
      'Companies use LTV to evaluate customer retention, pricing and acquisition spending. Contribution-margin-based LTV provides a more useful profitability measure than revenue alone.',
  },
  {
    id: '066',
    code: '066',
    section: 'D',
    title: 'Churn Rate',
    meaning:
      "Churn rate measures the percentage of customers or subscribers who stop using a company's product or service during a specified period. It is an important indicator of customer retention and satisfaction.",
    example:
      'A subscription platform starts the month with 1,000 customers and loses 50 during that month.',
    formula:
      'Customer Churn Rate = (Customers Lost ÷ Customers at Beginning of Period) × 100. Churn Rate = 5%.',
    application:
      'Businesses monitor churn to identify customer dissatisfaction, pricing problems, weak product value or competitors attracting existing customers.',
  },
  {
    id: '067',
    code: '067',
    section: 'D',
    title: 'Retention Rate',
    meaning:
      "Retention rate measures the percentage of existing customers who continue using a company's product or service over a specified period. It helps businesses understand whether customers find enough value to maintain their relationship.",
    example:
      'A business starts with 1,000 customers, acquires 100 new customers and ends with 950 customers. It retained 850 of its original customers.',
    formula:
      'Retention Rate = [(Ending Customers − New Customers) ÷ Beginning Customers] × 100. Retention Rate = 85%.',
    application:
      'High customer retention can support recurring revenue, repeat purchases and lower dependence on continuously acquiring new customers.',
  },
  {
    id: '068',
    code: '068',
    section: 'D',
    title: 'Conversion Rate',
    meaning:
      'Conversion rate measures the percentage of people who complete a desired action out of the total number who had an opportunity to perform it. The action could be purchasing a product, registering for a course or submitting an enquiry.',
    example: 'A website receives 1,000 visitors and 50 purchase a product.',
    formula:
      'Conversion Rate = (Number of Conversions ÷ Total Relevant Visitors) × 100. Conversion Rate = 5%.',
    application:
      'Marketing teams use conversion rates to evaluate landing pages, advertising campaigns, sales processes and website user experiences.',
  },
  {
    id: '069',
    code: '069',
    section: 'D',
    title: 'Lead',
    meaning:
      "A lead is an individual or organization that has shown potential interest in a company's product or service. Leads may be generated through advertisements, website enquiries, social media, referrals or direct outreach.",
    example:
      "A person fills out an enquiry form on a website development agency's website requesting a quotation.",
    application:
      'Sales teams collect and qualify leads, understand their requirements and guide suitable prospects toward purchasing decisions.',
  },
  {
    id: '070',
    code: '070',
    section: 'D',
    title: 'Prospect',
    meaning:
      "A prospect is a potential customer who has been identified as a suitable candidate for a company's offering. A prospect generally has a relevant need, potential purchasing ability or a reasonable likelihood of becoming a customer.",
    example:
      'A website development agency identifies a local business that has no website and has the budget to purchase website services.',
    application:
      'Sales teams prioritize prospects based on their needs, budget, authority and readiness to make a purchasing decision.',
  },
  {
    id: '071',
    code: '071',
    section: 'D',
    title: 'Sales Funnel',
    meaning:
      'A sales funnel represents the stages a potential customer moves through before becoming a paying customer. Common stages include awareness, interest, consideration, evaluation, purchase and sometimes post-purchase retention.',
    example:
      'A person discovers an online course through an advertisement, visits the website, reads the curriculum and eventually purchases the course.',
    application:
      'Businesses analyze each funnel stage to identify where potential customers lose interest and improve the overall purchasing journey.',
  },
  {
    id: '072',
    code: '072',
    section: 'D',
    title: 'Upselling',
    meaning:
      'Upselling is a sales technique in which a business encourages an existing or potential customer to purchase a higher-priced version of a product or service. The objective is to provide additional value while increasing the transaction value.',
    example:
      'A customer wants a basic website package, but the agency offers a premium package with a content management system and additional functionality.',
    application:
      'Upselling can increase average order value and revenue when the additional features genuinely match customer requirements.',
  },
  {
    id: '073',
    code: '073',
    section: 'D',
    title: 'Cross-Selling',
    meaning:
      'Cross-selling involves recommending complementary or related products and services to customers who are already purchasing something from a business.',
    example:
      'A customer purchasing a laptop may also be offered a compatible mouse, laptop bag or extended support service.',
    application:
      'Cross-selling helps companies increase revenue per customer and improve convenience when the additional offerings are relevant and useful.',
  },
  {
    id: '074',
    code: '074',
    section: 'D',
    title: 'Recurring Revenue',
    meaning:
      'Recurring revenue is income that a business receives repeatedly from customers through subscriptions, memberships, retainers or ongoing contractual arrangements. It offers greater revenue predictability than relying entirely on individual one-time transactions.',
    example:
      'A company charges customers ₹999 every month for access to its business learning platform.',
    application:
      'Recurring revenue models help businesses forecast income, plan operations and develop long-term customer relationships.',
  },
  {
    id: '075',
    code: '075',
    section: 'D',
    title: 'One-Time Revenue',
    meaning:
      'One-time revenue is income earned from a single transaction rather than from an ongoing subscription or repeated contractual payment. The business receives payment when the customer purchases a particular product or service.',
    example:
      'A web development agency charges ₹15,000 to design and deliver a website under a one-time project agreement.',
    application:
      'Businesses use one-time revenue models when products or services are naturally purchased as individual transactions. However, they must continuously generate new sales to maintain revenue.',
  },
  {
    id: '076',
    code: '076',
    section: 'D',
    title: 'Scalability',
    meaning:
      'Scalability is the ability of a business to increase its operations, customers or revenue without requiring a proportional increase in costs and resources. A scalable model can serve significantly more customers while maintaining operational efficiency.',
    example:
      'A digital course platform can serve 10,000 additional learners without hiring 10,000 additional instructors.',
    application:
      'Founders evaluate scalability when selecting technology, designing operations and choosing a business model that can support future growth.',
  },
  {
    id: '077',
    code: '077',
    section: 'D',
    title: 'Growth Rate',
    meaning:
      'Growth rate measures the percentage increase or decrease in a business metric over a specified period. Companies commonly track revenue growth, customer growth, profit growth and market expansion.',
    example:
      'A company increases its monthly revenue from ₹2 lakh to ₹3 lakh.',
    formula:
      'Growth Rate = [(New Value − Previous Value) ÷ Previous Value] × 100. Growth Rate = 50%.',
    application:
      'Management and investors use growth rates to evaluate business momentum, monitor performance and assess whether expansion strategies are working.',
  },
  {
    id: '078',
    code: '078',
    section: 'D',
    title: 'Market Share',
    meaning:
      "Market share represents the proportion of total sales or business activity in a particular market captured by a company during a specified period. It helps measure a company's competitive position relative to other market participants.",
    example:
      'If the total sales of a market are ₹100 crore and one company generates ₹20 crore, its market share by revenue is 20%.',
    formula: 'Market Share = (Company Sales ÷ Total Market Sales) × 100.',
    application:
      'Companies monitor market share to evaluate competitive strength, understand market positioning and measure the results of expansion strategies.',
  },
  {
    id: '079',
    code: '079',
    section: 'D',
    title: 'Customer Acquisition',
    meaning:
      'Customer acquisition is the process of attracting potential buyers and converting them into paying customers. It includes activities such as advertising, referrals, sales calls, promotional campaigns and digital marketing.',
    example:
      'An online pharmacy runs search advertisements, attracts website visitors and converts some of them into customers.',
    application:
      'Businesses develop customer acquisition strategies to generate demand, increase sales and build a sustainable customer base.',
  },
  {
    id: '080',
    code: '080',
    section: 'D',
    title: 'Customer Retention',
    meaning:
      'Customer retention refers to the strategies and activities a business uses to maintain existing customer relationships and encourage continued purchases or subscriptions. It focuses on delivering ongoing value and reducing the number of customers who leave.',
    example:
      'A software company provides regular product updates, responsive customer support and useful tutorials to encourage subscribers to continue using its service.',
    application:
      'Strong retention can improve customer lifetime value, stabilize revenue and reduce the need to spend continuously on acquiring replacement customers.',
  },

  // SECTION E — OPERATIONS & MANAGEMENT
  {
    id: '081',
    code: '081',
    section: 'E',
    title: 'Operations',
    meaning:
      "Operations include the everyday activities and processes required to produce and deliver a company's products or services. These activities may involve production, purchasing, inventory, logistics, quality control and customer service.",
    example:
      "A pharmacy's operations include purchasing medicines, checking stock, maintaining storage conditions, billing customers and managing inventory.",
    application:
      'Efficient operations help businesses deliver consistent quality, control costs and satisfy customers.',
  },
  {
    id: '082',
    code: '082',
    section: 'E',
    title: 'Management',
    meaning:
      'Management is the process of planning, organizing, directing and controlling people and resources to achieve organizational objectives. It involves coordinating different activities to ensure that business goals are achieved efficiently.',
    example:
      'A store manager allocates employee responsibilities, monitors sales, manages inventory and ensures that daily activities run smoothly.',
    application:
      'Effective management improves coordination, productivity, accountability and the overall performance of an organization.',
  },
  {
    id: '083',
    code: '083',
    section: 'E',
    title: 'KPI (Key Performance Indicator)',
    meaning:
      'A Key Performance Indicator is a measurable metric used to evaluate how effectively an individual, team or organization is progressing toward a specific objective. KPIs convert business goals into trackable performance measurements.',
    example:
      'An e-commerce company may track monthly revenue, order conversion rate, average order value and customer retention as important KPIs.',
    application:
      'Management uses KPIs to identify performance gaps, evaluate employees and departments and make evidence-based business decisions.',
  },
  {
    id: '084',
    code: '084',
    section: 'E',
    title: 'OKR (Objectives and Key Results)',
    meaning:
      'OKR is a goal-setting framework that connects an ambitious objective with measurable key results. The objective explains what an organization wants to achieve, while key results define how progress and success will be measured.',
    example:
      'Objective: Improve customer experience. Key Results: Increase customer satisfaction from 80% to 90%. Reduce average response time from 24 hours to 4 hours. Improve customer retention by 10 percentage points.',
    application:
      'Companies use OKRs to align teams, maintain focus and measure progress toward strategic priorities.',
  },
  {
    id: '085',
    code: '085',
    section: 'E',
    title: 'SOP (Standard Operating Procedure)',
    meaning:
      'A Standard Operating Procedure is a documented set of instructions explaining how a specific task or process should be performed. It establishes a consistent method of completing routine activities and maintaining operational standards.',
    example:
      'A pharmacy may maintain an SOP describing how incoming stock should be checked, recorded, stored and monitored.',
    application:
      'SOPs reduce operational confusion, support employee training, improve consistency and help businesses maintain quality and compliance.',
  },
  {
    id: '086',
    code: '086',
    section: 'E',
    title: 'Productivity',
    meaning:
      'Productivity measures how much output an individual, team or business generates using a particular amount of input, such as time, labour or resources. Higher productivity means generating more or better output from available resources.',
    example:
      'Employee A completes 20 customer orders in one hour, while Employee B completes 30 orders in the same period, assuming comparable quality.',
    formula: 'Productivity = Output ÷ Input.',
    application:
      'Companies monitor productivity to improve workflows, allocate resources and increase operational performance.',
  },
  {
    id: '087',
    code: '087',
    section: 'E',
    title: 'Efficiency',
    meaning:
      'Efficiency refers to the ability to achieve desired results while minimizing unnecessary use of time, money, energy and other resources. It focuses on reducing waste without compromising the required quality or outcome.',
    example:
      'A warehouse introduces an improved inventory system that reduces order processing time from 30 minutes to 10 minutes.',
    application:
      'Businesses improve efficiency through better processes, employee training, automation and effective resource management.',
  },
  {
    id: '088',
    code: '088',
    section: 'E',
    title: 'Optimization',
    meaning:
      'Optimization is the process of improving a system, activity or business process to achieve the best possible outcome under given conditions. It may involve increasing performance, reducing costs, improving speed or enhancing customer experience.',
    example:
      'An online store tests different checkout designs to identify the version that generates more completed purchases.',
    application:
      'Companies use optimization to improve advertising performance, pricing, production processes, inventory management and website conversion rates.',
  },
  {
    id: '089',
    code: '089',
    section: 'E',
    title: 'Supply Chain',
    meaning:
      'A supply chain is the complete network of organizations, people, resources and activities involved in sourcing raw materials, producing goods and delivering finished products to customers.',
    example:
      'A pharmaceutical supply chain may include manufacturers, distributors, stockists, transport providers and retail pharmacies.',
    application:
      'Businesses manage supply chains to ensure product availability, maintain quality, control costs and reduce delivery delays.',
  },
  {
    id: '090',
    code: '090',
    section: 'E',
    title: 'Inventory',
    meaning:
      'Inventory refers to the goods, raw materials, work-in-progress and finished products a business holds for production or sale. Inventory represents an important operational resource and may also involve significant financial investment.',
    example:
      'A pharmacy maintains inventory of medicines, healthcare products and other saleable items.',
    application:
      'Proper inventory management helps businesses avoid stockouts, reduce excess stock, minimize wastage and maintain smooth operations.',
  },
  {
    id: '091',
    code: '091',
    section: 'E',
    title: 'Logistics',
    meaning:
      'Logistics involves planning, implementing and controlling the movement and storage of goods, materials and related information from their origin to their final destination.',
    example:
      'An e-commerce company coordinates warehouse storage, packaging, transportation and final delivery to customers.',
    application:
      'Effective logistics improves delivery reliability, reduces transportation costs and strengthens customer satisfaction.',
  },
  {
    id: '092',
    code: '092',
    section: 'E',
    title: 'Procurement',
    meaning:
      'Procurement is the organized process of identifying requirements, selecting suppliers, negotiating commercial terms and purchasing goods or services needed by a business.',
    example:
      'A manufacturing company evaluates suppliers and purchases raw materials required for its production operations.',
    application:
      'Procurement helps businesses obtain the right products and services at suitable prices while managing quality, supplier reliability and purchasing risks.',
  },
  {
    id: '093',
    code: '093',
    section: 'E',
    title: 'Outsourcing',
    meaning:
      'Outsourcing is the practice of hiring an external company or professional to perform activities that could otherwise be handled internally. Businesses often outsource specialized or non-core functions to access expertise and manage costs.',
    example:
      'A startup hires an external accounting firm to manage bookkeeping and tax-related services instead of employing a full-time accounting department.',
    application:
      'Outsourcing can improve flexibility and access to specialized skills, but companies must manage service quality, confidentiality and contractual responsibilities.',
  },
  {
    id: '094',
    code: '094',
    section: 'E',
    title: 'Automation',
    meaning:
      'Automation involves using software, machines or technology to perform tasks with reduced manual intervention. It can be applied to repetitive activities, data processing, communication, manufacturing and business administration.',
    example:
      'An online store automatically sends order confirmations, payment receipts and shipping updates to customers.',
    application:
      'Automation helps businesses reduce repetitive work, improve consistency, save time and increase operational capacity.',
  },
  {
    id: '095',
    code: '095',
    section: 'E',
    title: 'Delegation',
    meaning:
      'Delegation is the process of assigning specific responsibilities and appropriate authority to another person or team member. It allows managers to distribute work while maintaining accountability for overall results.',
    example:
      'A business owner assigns customer support management to a trained team leader while focusing on strategic expansion.',
    application:
      'Effective delegation improves productivity, develops employee capabilities and allows founders to concentrate on high-priority decisions.',
  },
  {
    id: '096',
    code: '096',
    section: 'E',
    title: 'Leadership',
    meaning:
      'Leadership is the ability to influence, guide and motivate individuals or teams toward shared objectives. It involves setting direction, communicating expectations, making decisions and creating an environment where people can perform effectively.',
    example:
      'A startup founder motivates the team through a clear vision, supports employees during challenges and encourages innovation.',
    application:
      'Strong leadership helps organizations build trust, manage change, resolve conflicts and achieve long-term objectives.',
  },
  {
    id: '097',
    code: '097',
    section: 'E',
    title: 'Organizational Structure',
    meaning:
      'Organizational structure describes how roles, responsibilities, authority and reporting relationships are arranged within a company. It defines how different departments and employees coordinate their activities.',
    example:
      'A company may have separate departments for finance, marketing, sales, operations, technology and human resources.',
    application:
      'A suitable organizational structure improves accountability, communication, decision-making and coordination as a company grows.',
  },
  {
    id: '098',
    code: '098',
    section: 'E',
    title: 'Stakeholder',
    meaning:
      "A stakeholder is any individual or group that can influence or be affected by a company's activities, decisions or performance. Stakeholders may include employees, customers, investors, suppliers, government authorities and local communities.",
    example:
      'When a company changes its product pricing, the decision may affect customers, shareholders, employees and distribution partners.',
    application:
      'Businesses identify and manage stakeholder expectations to maintain trust, reduce conflicts and make responsible decisions.',
  },
  {
    id: '099',
    code: '099',
    section: 'E',
    title: 'Competitive Advantage',
    meaning:
      'Competitive advantage is a capability, resource or strategic position that enables a company to deliver greater value or perform better than its competitors. It may come from pricing, technology, brand reputation, distribution, customer experience or operational efficiency.',
    example:
      'A company with a highly efficient delivery network may offer faster deliveries than competing businesses.',
    application:
      'Businesses develop competitive advantages to attract customers, protect market position and achieve sustainable differentiation.',
  },
  {
    id: '100',
    code: '100',
    section: 'E',
    title: 'USP (Unique Selling Proposition)',
    meaning:
      'A Unique Selling Proposition is the distinctive benefit or characteristic that differentiates a company\'s product or service from competing alternatives. It communicates why a customer should select that particular offering.',
    example:
      'A website development agency may position itself around affordable custom websites with a defined delivery timeline and ongoing technical support.',
    application:
      'A clear USP helps businesses strengthen brand positioning, create memorable marketing messages and communicate their competitive differentiation.',
  },
];
