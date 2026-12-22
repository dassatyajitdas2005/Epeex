import { Lesson } from '../../types';

export const MODULE_21_CONTENT: Partial<Lesson> = {
  title:
    'Business Analytics: The World Runs on Data. Are You Learning to Read It?',
  contentBlocks: [
    {
      id: 'b21-0',
      type: 'objectives',
      items: [
        'Define Business Analytics and act like a detective investigating evidence and patterns.',
        'Distinguish Descriptive, Diagnostic, Predictive, and Prescriptive Analytics.',
        'Differentiate Quantitative vs Qualitative data and Primary vs Secondary data sources.',
        'Calculate and interpret Conversion Rate, Average Order Value (AOV), and Customer Acquisition Cost (CAC).',
        'Select meaningful KPIs and diagnose drop-offs using Funnel Analysis and Cohort Analysis.',
        'Use scenario-based Business Forecasting and A/B Testing to validate assumptions before scaling.',
        'Organise a 5-area CEO Analytics Dashboard and apply the EPEEX D.A.T.A. framework.',
      ],
    },
    {
      id: 'b21-1',
      type: 'heading',
      level: 2,
      text: "Let's Start With Something You Do Every Day",
    },
    {
      id: 'b21-2',
      type: 'paragraph',
      text: 'Hello Founder! Let me ask you something. What did you do today? Maybe you woke up and checked your phone, opened Instagram, watched reels, searched Google, ordered food, checked your bank balance or booked a cab. Every time you search, click a product, watch a video, make a payment or visit a website, information may be generated (YouTube watch time, Amazon search & shopping activity, Google Maps location/traffic estimates, online payment transaction records).',
    },
    {
      id: 'b21-3',
      type: 'note',
      label: 'DATA REALITY',
      text: '**Data is everywhere. Even when you are not thinking about it, businesses are generating, collecting and analysing data.** You are using these platforms every day — now let’s understand how businesses use information to make decisions.',
    },
    {
      id: 'b21-4',
      type: 'paragraph',
      text: "I'm Satyajit Das, and welcome to Module 21 of EPEEX. Today, I don't want you to think like someone who is simply learning a subject. I want you to think like a founder who wants to understand what is happening inside a business.",
    },

    {
      id: 'b21-5',
      type: 'heading',
      level: 2,
      text: '1. First, Understand What Business Analytics Actually Means',
    },
    {
      id: 'b21-6',
      type: 'paragraph',
      text: 'Imagine you own a small clothing store and generate ₹3 lakh in revenue this month. Can you understand business performance just from ₹3 lakh revenue? No — you need to know how many customers purchased, which product sold most, what remained unsold, marketing spend, repeat customers, and actual profit.',
    },
    {
      id: 'b21-7',
      type: 'note',
      label: 'CORE DEFINITION',
      text: '**Business Analytics is the process of using data, analytical methods and business thinking to understand performance, identify problems, discover opportunities and make better decisions.** Think of yourself as a detective: collect evidence, investigate patterns, ask questions and develop conclusions.',
    },

    {
      id: 'b21-8',
      type: 'heading',
      level: 2,
      text: '2. Your Favourite Platforms Are Already Using Analytics',
    },
    {
      id: 'b21-9',
      type: 'example',
      company: 'Netflix',
      title: 'Netflix — Engagement & Viewing Patterns',
      text: 'Netflix analyses viewing patterns, engagement and content preferences: What are people watching? Which content categories attract viewers? At what point do users stop watching? How frequently do subscribers return? Objective: understand engagement and improve the user experience.',
    },
    {
      id: 'b21-10',
      type: 'example',
      company: 'Amazon',
      title: 'Amazon — Product Discovery & Merchandising',
      text: 'Search for a laptop and see related products, accessories or recommendations. E-commerce platforms use customer and product information to support product discovery, merchandising and personalised experiences.',
    },
    {
      id: 'b21-11',
      type: 'example',
      company: 'Spotify',
      title: 'Spotify — Listening Behaviour & Discovery',
      text: 'Spotify studies listening behaviour and engagement to support music discovery and personalised recommendations.',
    },
    {
      id: 'b21-12',
      type: 'example',
      company: 'Uber',
      title: 'Uber — Demand, Availability & Routing',
      text: 'Ride-hailing platforms analyse demand, driver availability and location to support matching, routing and operational decisions.',
    },
    {
      id: 'b21-13',
      type: 'paragraph',
      text: '**That is why data has become an important business asset.** But collecting data does not automatically create value — the quality of the analysis and the decisions made from it matter.',
    },

    {
      id: 'b21-14',
      type: 'heading',
      level: 2,
      text: '3. Four Questions That Every Founder Must Learn to Answer',
    },
    {
      id: 'b21-15',
      type: 'cards',
      items: [
        {
          title: '1. Descriptive Analytics — What happened?',
          description:
            'Suppose your business had 1,000 customers last month, but this month has only 800. You have identified a decline.',
        },
        {
          title: '2. Diagnostic Analytics — Why did it happen?',
          description:
            'Investigate reasons: product quality declined, delivery slowed, complaints increased, or competitors introduced better offers.',
        },
        {
          title: '3. Predictive Analytics — What might happen next?',
          description:
            'Analyse historical customer behaviour to estimate whether customer numbers may decline further if the pattern continues.',
        },
        {
          title: '4. Prescriptive Analytics — What should we do?',
          description:
            'Compare possible solutions (improve product quality, change delivery partners, introduce loyalty) and select an appropriate response.',
        },
      ],
    },
    {
      id: 'b21-16',
      type: 'table',
      headers: ['Analytics', 'Ask yourself'],
      rows: [
        ['Descriptive', 'What happened?'],
        ['Diagnostic', 'Why did it happen?'],
        ['Predictive', 'What might happen?'],
        ['Prescriptive', 'What should we do?'],
      ],
    },

    {
      id: 'b21-17',
      type: 'heading',
      level: 2,
      text: '4. Data Is Not Always Useful — Learn to Identify the Right Data',
    },
    {
      id: 'b21-18',
      type: 'paragraph',
      text: '50,000 rows of unrelated data will not solve a restaurant’s retention problem (where customer feedback, order history, food quality complaints, delivery experience, wait time, and purchase frequency matter).',
    },
    {
      id: 'b21-19',
      type: 'compare',
      leftTitle: 'Quantitative Data',
      leftTone: 'blue',
      leftItems: [
        'Numerical information.',
        'Examples: Monthly revenue, Number of orders, Delivery time, Product returns.',
      ],
      rightTitle: 'Qualitative Data',
      rightTone: 'green',
      rightItems: [
        'Describes experiences, opinions and characteristics.',
        'Examples: Customer reviews, Reasons for complaints, Employee feedback, Brand perception.',
      ],
    },
    {
      id: 'b21-20',
      type: 'compare',
      leftTitle: 'Primary Data',
      leftTone: 'blue',
      leftItems: [
        'Information you collect directly for your research, such as customer interviews and surveys.',
      ],
      rightTitle: 'Secondary Data',
      rightTone: 'green',
      rightItems: [
        'Existing information collected by another organisation, such as published industry reports, government statistics and company annual reports.',
      ],
    },

    {
      id: 'b21-21',
      type: 'heading',
      level: 2,
      text: '5. The Most Important Question: What Are Your Numbers Telling You?',
    },
    {
      id: 'b21-22',
      type: 'table',
      headers: ['Business metric (Monthly Performance)', 'Result'],
      rows: [
        ['Website visitors', '10,000'],
        ['Orders', '300'],
        ['Revenue', '₹3,00,000'],
        ['Marketing expenditure', '₹45,000'],
        ['New customers', '250'],
      ],
    },
    {
      id: 'b21-23',
      type: 'formula',
      label: 'CORE ANALYTICS CALCULATIONS',
      lines: [
        {
          label: 'Conversion Rate',
          expression:
            'Conversion Rate = (Orders ÷ Visitors) × 100 = (300 ÷ 10,000) × 100 = 3%',
          tone: 'blue',
        },
        {
          label: 'Average Order Value (AOV)',
          expression: 'AOV = Revenue ÷ Orders = ₹3,00,000 ÷ 300 = ₹1,000',
          tone: 'green',
        },
        {
          label: 'Customer Acquisition Cost (CAC)',
          expression:
            'CAC = Marketing Acquisition Cost ÷ New Customers = ₹45,000 ÷ 250 = ₹180',
          tone: 'white',
        },
      ],
    },
    {
      id: 'b21-24',
      type: 'paragraph',
      text: 'These three measurements help us understand how effectively the business attracts visitors, converts orders and spends money to acquire customers (assuming the entire ₹45,000 expenditure is attributable to acquiring those 250 customers).',
    },

    {
      id: 'b21-25',
      type: 'heading',
      level: 2,
      text: '6. KPIs — The Numbers You Should Never Ignore',
    },
    {
      id: 'b21-26',
      type: 'paragraph',
      text: 'A **Key Performance Indicator (KPI)** is a measurable indicator used to track progress towards an important objective. Do not select KPIs just because other companies use them — choose KPIs according to your own business model and objectives.',
    },
    {
      id: 'b21-27',
      type: 'cards',
      items: [
        {
          title: 'Revenue Growth',
          description:
            'How quickly is your business revenue increasing or decreasing?',
        },
        {
          title: 'Customer Acquisition Cost',
          description: 'How much does it cost to acquire a new customer?',
        },
        {
          title: 'Customer Retention Rate & Churn Rate',
          description:
            'Percentage of existing customers retained vs lost over a defined period.',
        },
        {
          title: 'Conversion Rate',
          description:
            'What percentage of relevant visitors complete a desired action?',
        },
        {
          title: 'Gross Profit Margin & Inventory Turnover',
          description:
            'Gross profit relative to revenue, and how frequently inventory is sold and replaced.',
        },
      ],
    },

    {
      id: 'b21-28',
      type: 'heading',
      level: 2,
      text: "7. Don't Just Watch the Numbers. Find the Reason Behind Them.",
    },
    {
      id: 'b21-29',
      type: 'paragraph',
      text: 'Example (Online Education Platform): In January, 10,000 visited → 1,000 registered → 300 started learning → 100 purchased. In February, 12,000 visited → 1,200 registered → 500 started learning → only 90 purchased. Traffic, registrations and learners increased, yet paid subscriptions fell. Possible explanations (not proven facts until investigated): unclear paid offering, unsuitable pricing, insufficient value, or complicated payment process.',
    },
    {
      id: 'b21-30',
      type: 'compare',
      leftTitle: 'Funnel Analysis',
      leftTone: 'blue',
      leftItems: [
        'Helps you understand how customers move from one stage to another and identify exactly where people drop out.',
      ],
      rightTitle: 'Cohort Analysis',
      rightTone: 'green',
      rightItems: [
        'Divides customers into groups by registration month and compares how many remain active over time — vital for digital products, SaaS, learning platforms and subscriptions.',
      ],
    },

    {
      id: 'b21-31',
      type: 'heading',
      level: 2,
      text: '8. Can Data Predict the Future? & 9. Testing Your Assumptions',
    },
    {
      id: 'b21-32',
      type: 'table',
      headers: ['Forecasting Scenario', 'Estimated monthly sales'],
      rows: [
        ['Conservative', '₹2.4 lakh'],
        ['Expected', '₹2.8 lakh'],
        ['Optimistic', '₹3.2 lakh'],
      ],
    },
    {
      id: 'b21-33',
      type: 'paragraph',
      text: '**Business Forecasting** uses historical data, assumptions and relevant factors to estimate possible outcomes rather than depending on one prediction.',
    },
    {
      id: 'b21-34',
      type: 'table',
      headers: ['A/B Testing Result (Checkout Button)', 'Version A', 'Version B'],
      rows: [
        ['Visitors', '2,000', '2,000'],
        ['Purchases', '100', '130'],
        ['Conversion rate', '5%', '6.5%'],
      ],
    },
    {
      id: 'b21-35',
      type: 'note',
      label: 'EXPERIMENTATION RULE',
      text: 'Before making a final decision from an A/B test, check whether the sample was sufficient, the test was fair and the difference is statistically reliable. **Don\'t build your business around assumptions when you can test important assumptions.**',
    },

    {
      id: 'b21-36',
      type: 'heading',
      level: 2,
      text: '10. The Tools That Help You Understand Business Data',
    },
    {
      id: 'b21-37',
      type: 'cards',
      items: [
        {
          title: '1. Excel / Google Sheets',
          description:
            'Organise data, calculate revenue and expenses, create reports, use formulas, build charts and pivot tables.',
        },
        {
          title: '2. Basic Statistics',
          description:
            'Understand averages, variation, trends and reliable comparisons.',
        },
        {
          title: '3. SQL',
          description:
            'Retrieve and analyse information stored in databases containing millions of customer and transaction records.',
        },
        {
          title: '4. Power BI / Tableau',
          description:
            'Create interactive dashboards, data visualisations and business reports.',
        },
        {
          title: '5. Python (and pandas)',
          description:
            'Clean datasets, automate repetitive work and perform statistical analysis.',
        },
      ],
    },
    {
      id: 'b21-38',
      type: 'paragraph',
      text: 'Remember, Founder: You are learning business analytics, not collecting software certificates.',
    },

    {
      id: 'b21-39',
      type: 'heading',
      level: 2,
      text: '11. How Would a CEO Use Analytics?',
    },
    {
      id: 'b21-40',
      type: 'cards',
      items: [
        {
          title: 'Financial Performance',
          description:
            'Revenue • Gross profit • Net profit • Operating expenses • Cash position',
        },
        {
          title: 'Customer Performance',
          description:
            'New customers • Repeat customers • Retention • Customer complaints',
        },
        {
          title: 'Marketing Performance',
          description:
            'Marketing expenditure • Leads generated • Conversion rate • Customer acquisition cost',
        },
        {
          title: 'Operational & Strategic Performance',
          description:
            'Delivery time, inventory, returns, fulfilment; plus progress towards objectives, market growth, opportunities and risks.',
        },
      ],
    },
    {
      id: 'b21-41',
      type: 'paragraph',
      text: 'A dashboard should not become a decoration. Every important KPI should help someone understand a problem, make a decision or take responsibility for an action.',
    },

    {
      id: 'b21-42',
      type: 'heading',
      level: 2,
      text: '12. Business Analytics Lessons from Successful Companies',
    },
    {
      id: 'b21-43',
      type: 'example',
      company: 'Walmart',
      title: 'Walmart (and Amazon, Netflix, Spotify)',
      text: '• Amazon: Uses demand, customer and operational data to improve product availability and fulfilment decisions.\n• Netflix: Analyses engagement and viewing patterns to understand content consumption and user behaviour.\n• Walmart: Uses analytical approaches to support inventory, supply chain and demand planning.\n• Spotify: Studies engagement and listening behaviour to improve discovery and user experience.\n\nDifferent businesses use different data because their customers, business models and objectives are different. Identify what information matters in your industry.',
    },

    {
      id: 'b21-44',
      type: 'heading',
      level: 2,
      text: '13. The EPEEX D.A.T.A. Framework',
    },
    {
      id: 'b21-45',
      type: 'cards',
      items: [
        {
          title: 'D — Define the Decision',
          description:
            'What problem are you trying to solve? What decision needs to improve? (e.g., Why are customers not returning?)',
        },
        {
          title: 'A — Assemble the Data',
          description:
            'Collect relevant information and check whether it is accurate, complete and useful (order history, feedback, complaint records).',
        },
        {
          title: 'T — Translate into Insights',
          description:
            'Identify patterns, compare performance and understand possible causes across customer groups.',
        },
        {
          title: 'A — Act and Assess',
          description:
            'Take action, measure the outcome and learn from the result (improve customer experience and monitor retention).',
        },
      ],
    },

    {
      id: 'b21-46',
      type: 'heading',
      level: 2,
      text: '14. Your Founder Challenge — Become the Data-Driven CEO',
    },
    {
      id: 'b21-47',
      type: 'table',
      headers: [
        'NovaCart India Metric (Fictional)',
        'January',
        'February',
        'March',
      ],
      rows: [
        ['Website visitors', '10,000', '12,000', '15,000'],
        ['Orders', '300', '360', '375'],
        ['Revenue', '₹3,00,000', '₹3,60,000', '₹3,75,000'],
        ['Marketing spend', '₹45,000', '₹60,000', '₹75,000'],
        ['New customers', '250', '300', '310'],
        ['Returning customers', '50', '60', '65'],
        ['Customer complaints', '20', '28', '45'],
      ],
    },
    {
      id: 'b21-48',
      type: 'callout',
      variant: 'application',
      title: 'Founder Challenge — NovaCart Business Analytics & CEO Decision Report',
      text: 'You are the founder of NovaCart India (lifestyle and home products). Website traffic is increasing, but the business is not growing as expected.\n\n• First — Calculate: Conversion rate (all 3 months), Average order value (all 3 months), Marketing spend per new customer, and Revenue growth from January to March.\n• Second — Investigate: Why is traffic increasing while order growth slows? Why are customer complaints increasing? Is marketing spend producing proportionate growth? What additional info do you need?\n• Third — Build: Prepare a dashboard containing five important KPIs and explain why each matters.\n• Fourth — Decide: Recommend three actions for the next 30 days (separate facts from assumptions and explain what you would investigate next).\n\nFinal Submission: "NovaCart — Business Analytics & CEO Decision Report" (1. Performance analysis, 2. Important findings, 3. Possible causes requiring investigation, 4. Five KPIs, 5. Three business recommendations, 6. 30-day measurement plan).',
    },

    {
      id: 'b21-49',
      type: 'heading',
      level: 2,
      text: '15. What I Want You to Remember',
    },
    {
      id: 'b21-50',
      type: 'paragraph',
      text: "Having data does not automatically make someone intelligent. The real skill is knowing which question to ask, which data to trust, which pattern matters, which conclusion is justified, and which decision should follow. You don't need to become a professional data scientist to become a better founder, but you must become comfortable with numbers.",
    },
    {
      id: 'b21-51',
      type: 'note',
      label: 'ANALYTICS TRUTH',
      text: '**Remember this: Don\'t just collect data. Understand it. Don\'t just understand it. Use it to make better decisions.**',
    },
    {
      id: 'b21-52',
      type: 'paragraph',
      text: "I'll see you in the next module, Founder!",
    },
  ],
  summary: [
    'Business Analytics uses data, analytical methods, and business thinking to understand performance and make better decisions.',
    'Descriptive, Diagnostic, Predictive, and Prescriptive analytics answer what happened, why, what might happen, and what to do.',
    'Combine Quantitative and Qualitative data from Primary and Secondary sources.',
    'Track core metrics like Conversion Rate, AOV, CAC, Retention Rate, Churn Rate, and Gross Margin.',
    'Use Funnel Analysis and Cohort Analysis to locate where and why users drop off.',
    'Test important assumptions with A/B experiments and plan with multi-scenario forecasts.',
    'Apply the EPEEX D.A.T.A. framework (Define → Assemble → Translate → Act & Assess) so dashboards drive action.',
  ],
  references: [],
};
