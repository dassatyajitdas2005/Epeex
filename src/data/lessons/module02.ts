import type { Chapter, Lesson } from '@/types';
import { createChapter } from '../curriculumHelpers';

export const MODULE_02_CHAPTERS: Chapter[] = [
  createChapter({
    chapterId: 'ch-02-01',
    moduleId: 'mod-02',
    title: 'Company & Structures',
    description:
      'Six core lessons covering what a company is, its legal characteristics, governing laws, company types, new company formation, and conglomerates.',
    order: 1,
  }),
];

export const MODULE_02_LESSONS: Lesson[] = [
  // Lesson 1: What is a Company?
  {
    lessonId: 'les-02-01',
    moduleId: 'mod-02',
    chapterId: 'ch-02-01',
    title: 'What is a Company?',
    slug: 'what-is-a-company',
    description:
      'Understand what a company is, why entrepreneurs incorporate a company, and how it differs from simpler business forms.',
    readingTime: 10,
    order: 1,
    status: 'published',
    accessTier: 'free',
    createdAt: '2026-01-15T00:00:00.000Z',
    updatedAt: '2026-01-15T00:00:00.000Z',
    contentBlocks: [
      {
        id: 'm2l1-obj',
        type: 'objectives',
        items: [
          'Define what a company is in business and law.',
          'Understand why founders form companies instead of operating informally.',
          'Identify the key participants inside a company.',
          'Compare a company with a sole proprietorship and partnership.',
          'Recognise real-world examples of companies.',
        ],
      },
      {
        id: 'm2l1-def-h',
        type: 'heading',
        level: 2,
        text: 'Definition — What Is a Company?',
      },
      {
        id: 'm2l1-def-p1',
        type: 'paragraph',
        text: 'A **company** is a formal, legally recognised organisation formed by one or more people (or entities) to carry out business, commercial, or social activities under a separate legal identity.',
      },
      {
        id: 'm2l1-def-note',
        type: 'note',
        variant: 'blue',
        label: 'In Simple Words',
        text: 'A company is an official business entity created under the law that exists independently from the people who own or run it.',
      },
      {
        id: 'm2l1-def-p2',
        type: 'paragraph',
        text: 'Unlike a casual shop or freelance activity, a company is registered with a government authority (such as the Registrar of Companies in India). Once registered, the company can own property, open bank accounts, hire employees, sign contracts, and raise investment in its own name.',
      },
      {
        id: 'm2l1-why-h',
        type: 'heading',
        level: 2,
        text: 'Why Do Entrepreneurs Form a Company?',
      },
      {
        id: 'm2l1-why-list',
        type: 'list',
        style: 'bullet',
        items: [
          '**Personal Asset Protection:** Losses or debts of the company generally stay within the company rather than risking the founder’s personal home or savings.',
          '**Raising Capital:** Investors, venture capital funds, and banks prefer investing in registered companies because ownership can be divided into shares.',
          '**Credibility & Trust:** Customers, large corporate clients, and suppliers trust registered companies more for long-term contracts.',
          '**Continuity:** A company does not automatically shut down if a founder leaves, retires, or sells their shares.',
        ],
      },
      {
        id: 'm2l1-who-h',
        type: 'heading',
        level: 2,
        text: 'Key Participants in a Company',
      },
      {
        id: 'm2l1-who-table',
        type: 'table',
        headers: ['Participant', 'Role in the Company'],
        rows: [
          ['Shareholders / Members', 'Own shares in the company and provide capital.'],
          ['Board of Directors', 'Elected or appointed leaders who make major strategic decisions.'],
          ['Management & Employees', 'Run daily operations, build products, and serve customers.'],
          ['Creditors & Lenders', 'Provide loans or credit and expect timely repayment.'],
          ['Customers', 'Purchase the company’s goods or services and generate revenue.'],
        ],
      },
      {
        id: 'm2l1-who-note',
        type: 'note',
        variant: 'amber',
        label: 'Important Insight',
        text: 'In a small startup, the same founder is often both the main shareholder and a director. In a large company, thousands of shareholders may own shares while professional directors and executives run operations.',
      },
      {
        id: 'm2l1-comp-h',
        type: 'heading',
        level: 2,
        text: 'Company vs Informal Business',
      },
      {
        id: 'm2l1-comp-block',
        type: 'compare',
        leftTitle: 'Sole Proprietorship / Informal Shop',
        leftTone: 'rose',
        leftItems: [
          'Owner and business are legally the same person',
          'Owner is personally liable for all business debts',
          'Harder to raise equity investment from outsiders',
          'Business may end if the owner stops working',
        ],
        rightTitle: 'Registered Company',
        rightTone: 'green',
        rightItems: [
          'Separate legal identity distinct from its owners',
          'Owners enjoy limited liability protection',
          'Can issue shares to raise capital from investors',
          'Continues operating even when owners change',
        ],
      },
      {
        id: 'm2l1-ex-h',
        type: 'heading',
        level: 2,
        text: 'Real-World Example',
      },
      {
        id: 'm2l1-ex-p',
        type: 'paragraph',
        text: '**Infosys Limited** was started in 1981 by seven founders in Pune. Because it was structured as a company, it could bring in outside investors, list shares on stock exchanges, hire hundreds of thousands of employees, and continue thriving long after its original founders stepped back from daily management.',
      },
      {
        id: 'm2l1-vocab-h',
        type: 'heading',
        level: 2,
        text: 'Important Vocabulary',
      },
      {
        id: 'm2l1-vocab-table',
        type: 'table',
        headers: ['Term', 'Simple Meaning'],
        rows: [
          ['Incorporation', 'The legal process of registering a new company.'],
          ['Share', 'A unit of ownership in a company.'],
          ['Shareholder', 'A person or entity that owns shares in a company.'],
          ['Director', 'A person appointed to manage and oversee a company’s affairs.'],
          ['Separate Legal Entity', 'Legal recognition that a company is distinct from its owners.'],
        ],
      },
    ],
    summary: [
      'A company is a legally registered entity with a separate identity from its owners.',
      'Key participants include shareholders (owners), directors (decision-makers), employees, creditors, and customers.',
      'Companies protect personal assets, make fundraising easier, build credibility, and outlive individual founders.',
    ],
    quiz: [
      {
        id: 'q-02-01-1',
        question: 'What is a company in business terms?',
        options: [
          'An informal arrangement between friends without registration.',
          'A legally recognised organisation with a separate identity from its owners.',
          'Only a factory that manufactures physical goods.',
          'A temporary project that ends after one sale.',
        ],
        correctIndex: 1,
        explanation:
          'A company is an incorporated legal entity registered under law, distinct from the people who own or manage it.',
      },
      {
        id: 'q-02-01-2',
        question: 'Who owns shares in a company?',
        options: ['Shareholders.', 'Only customers.', 'Only suppliers.', 'Government inspectors.'],
        correctIndex: 0,
        explanation:
          'Shareholders (also called members) hold shares representing ownership in the company.',
      },
      {
        id: 'q-02-01-3',
        question: 'Why do investors prefer investing in a registered company over a sole proprietorship?',
        options: [
          'A registered company never pays taxes.',
          'A company can divide ownership into shares and has a clear legal structure.',
          'A company cannot have employees.',
          'A sole proprietorship is illegal.',
        ],
        correctIndex: 1,
        explanation:
          'Companies can issue shares to investors and operate under transparent governance rules.',
      },
      {
        id: 'q-02-01-4',
        question: 'Who is responsible for major strategic decisions and oversight in a company?',
        options: ['The Board of Directors.', 'Only delivery partners.', 'Competitors.', 'Retail shoppers.'],
        correctIndex: 0,
        explanation:
          'The Board of Directors oversees corporate strategy, governance, and executive leadership.',
      },
      {
        id: 'q-02-01-5',
        question: 'What does incorporation mean?',
        options: [
          'Closing a business permanently.',
          'The legal process of forming and registering a company.',
          'Buying raw materials from a supplier.',
          'Advertising a product on social media.',
        ],
        correctIndex: 1,
        explanation:
          'Incorporation is the formal legal registration that brings a company into existence.',
      },
      {
        id: 'q-02-01-6',
        question: 'Can the same person be both a shareholder and a director in a startup?',
        options: [
          'No, that is strictly prohibited.',
          'Yes, founders commonly serve as both shareholders and directors.',
          'Only after 50 years of operation.',
          'Only in nonprofit organisations.',
        ],
        correctIndex: 1,
        explanation:
          'In early-stage companies, founders typically hold shares (owners) and sit on the board as directors.',
      },
    ],
    references: [],
  },

  // Lesson 2: Company Characteristics
  {
    lessonId: 'les-02-02',
    moduleId: 'mod-02',
    chapterId: 'ch-02-01',
    title: 'Company Characteristics',
    slug: 'company-characteristics',
    description:
      'Explore the defining features of a company: separate legal entity, limited liability, perpetual succession, and share transferability.',
    readingTime: 11,
    order: 2,
    status: 'published',
    accessTier: 'free',
    createdAt: '2026-01-15T00:00:00.000Z',
    updatedAt: '2026-01-15T00:00:00.000Z',
    contentBlocks: [
      {
        id: 'm2l2-obj',
        type: 'objectives',
        items: [
          'Explain the concept of a Separate Legal Entity.',
          'Understand Limited Liability and how it protects founders.',
          'Explain Perpetual Succession.',
          'Understand Transferability of Shares and Separation of Ownership and Management.',
        ],
      },
      {
        id: 'm2l2-intro-h',
        type: 'heading',
        level: 2,
        text: 'What Makes a Company Unique?',
      },
      {
        id: 'm2l2-intro-p',
        type: 'paragraph',
        text: 'A company is treated by law as an **artificial legal person**. It has no physical body, yet it enjoys specific legal rights and responsibilities that make large-scale entrepreneurship possible.',
      },
      {
        id: 'm2l2-c1-h',
        type: 'heading',
        level: 2,
        text: '1. Separate Legal Entity',
      },
      {
        id: 'm2l2-c1-p',
        type: 'paragraph',
        text: 'Once incorporated, a company has an identity completely separate from its shareholders and directors. It can own land, open bank accounts, enter contracts, borrow money, sue others, and be sued in its own name.',
      },
      {
        id: 'm2l2-c1-note',
        type: 'note',
        variant: 'blue',
        label: 'Key Principle',
        text: 'The company’s assets belong to the company—not to individual shareholders. Similarly, the company’s debts belong to the company.',
      },
      {
        id: 'm2l2-c2-h',
        type: 'heading',
        level: 2,
        text: '2. Limited Liability',
      },
      {
        id: 'm2l2-c2-p',
        type: 'paragraph',
        text: 'In a company limited by shares, a shareholder’s financial risk is strictly limited to the amount they agreed to invest in their shares. If the company faces losses or goes bankrupt, creditors cannot seize the shareholders’ personal houses, cars, or personal bank savings (unless personal guarantees were signed or fraud occurred).',
      },
      {
        id: 'm2l2-c2-formula',
        type: 'formula',
        label: 'LIABILITY RULE',
        lines: [
          {
            label: 'Maximum Risk =',
            expression: 'Unpaid amount on shares held by the member',
            tone: 'green',
          },
          {
            label: 'Personal Assets =',
            expression: 'Protected from normal business debts',
            tone: 'blue',
          },
        ],
      },
      {
        id: 'm2l2-c2-compare',
        type: 'compare',
        leftTitle: 'Unlimited Liability (Proprietorship)',
        leftTone: 'rose',
        leftItems: [
          'Personal savings and property are at risk',
          'One major business loss can bankrupt the owner personally',
          'Harder to take bold innovation risks',
        ],
        rightTitle: 'Limited Liability (Company)',
        rightTone: 'green',
        rightItems: [
          'Risk capped at capital invested in shares',
          'Personal family assets stay shielded',
          'Encourages entrepreneurship and investment',
        ],
      },
      {
        id: 'm2l2-c3-h',
        type: 'heading',
        level: 2,
        text: '3. Perpetual Succession',
      },
      {
        id: 'm2l2-c3-p',
        type: 'paragraph',
        text: '**Perpetual succession** means a company continues to exist regardless of changes in its owners or directors. Members may come and go, sell their shares, or pass away, yet the company remains the same legal entity until it is formally wound up by law.',
      },
      {
        id: 'm2l2-c4-h',
        type: 'heading',
        level: 2,
        text: '4. Transferability of Shares',
      },
      {
        id: 'm2l2-c4-p',
        type: 'paragraph',
        text: 'Ownership in a company is divided into shares, which can be transferred from one person to another:',
      },
      {
        id: 'm2l2-c4-list',
        type: 'list',
        style: 'bullet',
        items: [
          '**Public Companies:** Shares are freely transferable and can be bought or sold on stock exchanges (such as NSE or BSE).',
          '**Private Companies:** Share transfers are allowed, but usually require approval or follow restrictions set in the Articles of Association.',
        ],
      },
      {
        id: 'm2l2-c5-h',
        type: 'heading',
        level: 2,
        text: '5. Separation of Ownership & Management',
      },
      {
        id: 'm2l2-c5-p',
        type: 'paragraph',
        text: 'Shareholders own the company, but they do not have to run every daily operation themselves. They appoint a **Board of Directors** and professional managers to operate the business on their behalf.',
      },
      {
        id: 'm2l2-c6-h',
        type: 'heading',
        level: 2,
        text: '6. Capacity to Contract & Own Property',
      },
      {
        id: 'm2l2-c6-p',
        type: 'paragraph',
        text: 'A company can sign leases, own trademarks and patents, purchase machinery, and execute agreements in its own corporate name—authenticated by authorised directors or company officers.',
      },
      {
        id: 'm2l2-check-h',
        type: 'heading',
        level: 2,
        text: 'Quick Summary of Characteristics',
      },
      {
        id: 'm2l2-check',
        type: 'checklist',
        title: 'Six Core Characteristics of a Company',
        items: [
          'Separate Legal Entity — distinct from founders and shareholders',
          'Limited Liability — personal wealth protected from business losses',
          'Perpetual Succession — survives changes in ownership',
          'Transferable Shares — enables investment and exits',
          'Delegated Management — Board of Directors runs strategy',
          'Corporate Capacity — owns property and signs contracts in its own name',
        ],
      },
    ],
    summary: [
      'A company is an artificial legal person with a separate legal entity from its owners.',
      'Limited liability caps investor risk to their share commitment and protects personal assets.',
      'Perpetual succession ensures the company outlives founders and ownership changes.',
      'Shares allow ownership to be transferred and management to be separated from ownership.',
    ],
    quiz: [
      {
        id: 'q-02-02-1',
        question: 'What does Separate Legal Entity mean?',
        options: [
          'The founder and the company share the same personal PAN.',
          'The company has its own legal identity distinct from its owners.',
          'The company cannot own property.',
          'Only one person can work in the company.',
        ],
        correctIndex: 1,
        explanation:
          'Separate legal entity means the company is recognised by law as independent of its shareholders and directors.',
      },
      {
        id: 'q-02-02-2',
        question: 'In a company limited by shares, what is a shareholder’s maximum liability?',
        options: [
          'Unlimited personal wealth.',
          'The unpaid amount on the shares they hold.',
          'Double the company’s annual revenue.',
          'All employee salaries forever.',
        ],
        correctIndex: 1,
        explanation:
          'Limited liability limits a shareholder’s financial responsibility to the amount unpaid on their shares.',
      },
      {
        id: 'q-02-02-3',
        question: 'What does Perpetual Succession mean?',
        options: [
          'A company must close after 10 years.',
          'A company continues to exist even if shareholders or directors change.',
          'Only family members can join the company.',
          'A company never needs to file annual returns.',
        ],
        correctIndex: 1,
        explanation:
          'Perpetual succession means the company’s legal existence is unaffected by changes in membership or management.',
      },
      {
        id: 'q-02-02-4',
        question: 'Where are shares usually freely transferable without board restrictions?',
        options: [
          'Public Limited Companies.',
          'Sole Proprietorships.',
          'Informal street stalls.',
          'General Partnerships.',
        ],
        correctIndex: 0,
        explanation:
          'Public companies allow free transferability of shares, often traded on public stock exchanges.',
      },
      {
        id: 'q-02-02-5',
        question: 'Why does limited liability encourage entrepreneurship?',
        options: [
          'It guarantees profits every year.',
          'It protects founders’ personal family assets if a venture fails.',
          'It removes all government laws.',
          'It eliminates the need for customers.',
        ],
        correctIndex: 1,
        explanation:
          'By shielding personal assets, limited liability reduces the personal financial ruin risk of starting a venture.',
      },
      {
        id: 'q-02-02-6',
        question: 'In a large company, who manages day-to-day strategy on behalf of shareholders?',
        options: [
          'The Board of Directors and appointed executives.',
          'Every customer who buys a product.',
          'Competitors in the market.',
          'Unrelated third-party vendors.',
        ],
        correctIndex: 0,
        explanation:
          'Ownership and management are separated: shareholders elect the Board of Directors to oversee management.',
      },
    ],
    references: [],
  },

  // Lesson 3: Governing Laws
  {
    lessonId: 'les-02-03',
    moduleId: 'mod-02',
    chapterId: 'ch-02-01',
    title: 'Governing Laws',
    slug: 'governing-laws',
    description:
      'Learn about the Companies Act, Ministry of Corporate Affairs, MoA & AoA, and key regulatory laws that govern companies.',
    readingTime: 11,
    order: 3,
    status: 'published',
    accessTier: 'free',
    createdAt: '2026-01-15T00:00:00.000Z',
    updatedAt: '2026-01-15T00:00:00.000Z',
    contentBlocks: [
      {
        id: 'm2l3-obj',
        type: 'objectives',
        items: [
          'Understand why companies are governed by corporate and regulatory laws.',
          'Identify the role of the Companies Act, 2013, MCA, and ROC in India.',
          'Distinguish between the Memorandum of Association (MoA) and Articles of Association (AoA).',
          'Recognise tax, securities, labour, and insolvency laws affecting companies.',
        ],
      },
      {
        id: 'm2l3-why-h',
        type: 'heading',
        level: 2,
        text: 'Why Do Companies Need Governing Laws?',
      },
      {
        id: 'm2l3-why-p',
        type: 'paragraph',
        text: 'Because a company enjoys separate legal status and limited liability, laws are necessary to ensure transparency, fairness, and accountability. Governing laws protect shareholders, employees, lenders, customers, and the wider economy from fraud and mismanagement.',
      },
      {
        id: 'm2l3-ca-h',
        type: 'heading',
        level: 2,
        text: '1. The Companies Act, 2013 & Regulators',
      },
      {
        id: 'm2l3-ca-p',
        type: 'paragraph',
        text: 'In India, the primary law governing companies is **The Companies Act, 2013**. It lays down rules for how companies are formed, managed, audited, and closed.',
      },
      {
        id: 'm2l3-ca-table',
        type: 'table',
        headers: ['Authority', 'Main Role'],
        rows: [
          [
            'Ministry of Corporate Affairs (MCA)',
            'Central ministry that administers the Companies Act and corporate governance.',
          ],
          [
            'Registrar of Companies (ROC)',
            'Handles company registration, filings, annual returns, and public corporate records.',
          ],
          [
            'SEBI (Securities and Exchange Board of India)',
            'Regulates listed public companies and protects stock market investors.',
          ],
          [
            'NCLT (National Company Law Tribunal)',
            'Handles corporate disputes, mergers, restructuring, and insolvency cases.',
          ],
        ],
      },
      {
        id: 'm2l3-doc-h',
        type: 'heading',
        level: 2,
        text: '2. Constitutional Documents: MoA vs AoA',
      },
      {
        id: 'm2l3-doc-p',
        type: 'paragraph',
        text: 'Every company has two foundational legal documents filed at the time of registration:',
      },
      {
        id: 'm2l3-doc-compare',
        type: 'compare',
        leftTitle: 'Memorandum of Association (MoA)',
        leftTone: 'green',
        leftItems: [
          'The company’s external charter with the outside world',
          'States name, registered office state, and main business objects',
          'Defines the capital clause and liability of members',
          'Actions outside the MoA are invalid (ultra vires)',
        ],
        rightTitle: 'Articles of Association (AoA)',
        rightTone: 'green',
        rightItems: [
          'The internal rulebook for managing the company',
          'Covers board meetings, voting rights, and share transfers',
          'Defines powers and duties of directors',
          'Can be updated by shareholders via special resolution',
        ],
      },
      {
        id: 'm2l3-other-h',
        type: 'heading',
        level: 2,
        text: '3. Other Key Laws Every Company Follows',
      },
      {
        id: 'm2l3-other-table',
        type: 'table',
        headers: ['Law / Framework', 'What It Regulates'],
        rows: [
          ['Income Tax Act, 1961', 'Corporate income tax, TDS deductions, and tax filings.'],
          ['GST Laws', 'Indirect tax on supply of goods and services across India.'],
          ['Labour & Employment Laws', 'Minimum wages, PF, ESI, workplace safety, and employee rights.'],
          ['Competition Act, 2002', 'Prevents monopolies and unfair anti-competitive practices.'],
          ['Insolvency & Bankruptcy Code (IBC)', 'Time-bound resolution or liquidation if a company cannot pay debts.'],
          ['Intellectual Property Laws', 'Trademarks, copyrights, and patents protecting company innovations.'],
        ],
      },
      {
        id: 'm2l3-note',
        type: 'note',
        variant: 'amber',
        label: 'Founder Guidance',
        text: 'Educational overviews help you ask the right questions, but always verify live statutory rules on official portals (MCA, GST, Income Tax) and work with a qualified Company Secretary (CS) or Chartered Accountant (CA) for filings.',
      },
    ],
    summary: [
      'The Companies Act, 2013 is the core corporate law in India, administered by the MCA and ROC.',
      'MoA defines the company’s external scope and objectives; AoA defines internal governance rules.',
      'Companies also comply with tax (Income Tax, GST), labour, competition, IP, and insolvency laws.',
    ],
    quiz: [
      {
        id: 'q-02-03-1',
        question: 'Which primary law governs company formation and compliance in India?',
        options: [
          'The Companies Act, 2013.',
          'The Traffic Motor Act.',
          'The Copyright Act only.',
          'The Municipal Water Act.',
        ],
        correctIndex: 0,
        explanation:
          'The Companies Act, 2013 is the primary legislation governing companies in India.',
      },
      {
        id: 'q-02-03-2',
        question: 'Which document acts as the internal rulebook for directors and shareholders?',
        options: [
          'Articles of Association (AoA).',
          'Sales Invoice.',
          'Purchase Order.',
          'Marketing Brochure.',
        ],
        correctIndex: 0,
        explanation:
          'The Articles of Association (AoA) contain the internal rules for governance, meetings, and share transfers.',
      },
      {
        id: 'q-02-03-3',
        question: 'What does the Memorandum of Association (MoA) define?',
        options: [
          'Daily employee lunch timings.',
          'The company’s name, registered state, capital, liability, and main business objectives.',
          'Social media advertising budgets.',
          'Customer discount coupons.',
        ],
        correctIndex: 1,
        explanation:
          'The MoA is the company’s charter defining its scope, objectives, capital, and relationship with the outside world.',
      },
      {
        id: 'q-02-03-4',
        question: 'Which regulator oversees listed public companies and stock market investors in India?',
        options: ['SEBI.', 'Postal Department.', 'Railway Board.', 'Sports Authority.'],
        correctIndex: 0,
        explanation:
          'SEBI (Securities and Exchange Board of India) regulates listed companies and capital markets.',
      },
      {
        id: 'q-02-03-5',
        question: 'Which authority handles company registration and annual statutory filings?',
        options: [
          'Registrar of Companies (ROC) under MCA.',
          'Local Grocery Association.',
          'District Transport Office.',
          'University Grants Commission.',
        ],
        correctIndex: 0,
        explanation:
          'The Registrar of Companies (ROC) under the Ministry of Corporate Affairs processes incorporations and annual filings.',
      },
      {
        id: 'q-02-03-6',
        question: 'Which framework deals with resolving a company that cannot pay its debts?',
        options: [
          'Insolvency and Bankruptcy Code (IBC).',
          'Consumer Packaging Act.',
          'Tourism Promotion Policy.',
          'Patent Design Manual.',
        ],
        correctIndex: 0,
        explanation:
          'The Insolvency and Bankruptcy Code (IBC) provides a structured process for insolvency resolution or liquidation.',
      },
    ],
    references: [],
  },

  // Lesson 4: Types of Company
  {
    lessonId: 'les-02-04',
    moduleId: 'mod-02',
    chapterId: 'ch-02-01',
    title: 'Types of Company',
    slug: 'types-of-company',
    description:
      'Compare Private Limited, Public Limited, One Person Company (OPC), Section 8, and liability-based company structures.',
    readingTime: 12,
    order: 4,
    status: 'published',
    accessTier: 'free',
    createdAt: '2026-01-15T00:00:00.000Z',
    updatedAt: '2026-01-15T00:00:00.000Z',
    contentBlocks: [
      {
        id: 'm2l4-obj',
        type: 'objectives',
        items: [
          'Understand the difference between Private Limited, Public Limited, and One Person Company (OPC).',
          'Learn how companies are classified by liability (shares, guarantee, unlimited).',
          'Understand Section 8 (nonprofit), Government, and Holding/Subsidiary companies.',
          'Choose the right company type for a startup stage.',
        ],
      },
      {
        id: 'm2l4-own-h',
        type: 'heading',
        level: 2,
        text: '1. Classification by Ownership & Membership',
      },
      {
        id: 'm2l4-own-list',
        type: 'list',
        style: 'bullet',
        items: [
          '**One Person Company (OPC):** Designed for a solo founder who wants limited liability and separate legal status with only 1 shareholder (and a nominee).',
          '**Private Limited Company (Pvt Ltd):** The most popular structure for startups. Requires minimum 2 members (up to 200), restricts share transfers, and cannot invite the public to buy shares.',
          '**Public Limited Company (Ltd):** Requires minimum 7 members with no upper limit. Can raise funds from the general public and list on stock exchanges.',
        ],
      },
      {
        id: 'm2l4-own-table',
        type: 'table',
        headers: ['Feature', 'OPC', 'Private Limited', 'Public Limited'],
        rows: [
          ['Minimum Members', '1', '2', '7'],
          ['Maximum Members', '1', '200', 'Unlimited'],
          ['Minimum Directors', '1', '2', '3'],
          ['Public Share Issue', 'Not Allowed', 'Not Allowed', 'Allowed'],
          ['Best For', 'Solo founders', 'Funded startups & SMEs', 'Large enterprises & IPOs'],
        ],
      },
      {
        id: 'm2l4-liab-h',
        type: 'heading',
        level: 2,
        text: '2. Classification by Liability',
      },
      {
        id: 'm2l4-liab-list',
        type: 'list',
        style: 'bullet',
        items: [
          '**Company Limited by Shares:** Members’ liability is limited to any unpaid amount on their shares (most common commercial form).',
          '**Company Limited by Guarantee:** Members promise to contribute a fixed amount only if the company winds up (common for clubs, associations, and charities).',
          '**Unlimited Company:** Members have no limit on liability (rare in practice).',
        ],
      },
      {
        id: 'm2l4-spec-h',
        type: 'heading',
        level: 2,
        text: '3. Special Purpose Companies',
      },
      {
        id: 'm2l4-spec-table',
        type: 'table',
        headers: ['Company Type', 'Purpose & Key Feature'],
        rows: [
          [
            'Section 8 Company',
            'Nonprofit company formed to promote art, science, education, charity, or social welfare; profits are reinvested in the mission.',
          ],
          [
            'Government Company',
            'At least 51% of paid-up share capital is held by the Central or State Government (e.g., BHEL, ONGC).',
          ],
          [
            'Foreign Company',
            'Incorporated outside India but has a place of business or operations in India.',
          ],
        ],
      },
      {
        id: 'm2l4-flow-h',
        type: 'heading',
        level: 2,
        text: '4. Typical Startup Growth Path',
      },
      {
        id: 'm2l4-flow',
        type: 'flow',
        title: 'EVOLUTION OF COMPANY STRUCTURE',
        steps: [
          { label: 'OPC / Proprietorship', detail: 'Solo testing & early freelance revenue' },
          { label: 'Private Limited', detail: 'Co-founders, ESOPs & angel/VC funding' },
          { label: 'Public Limited', detail: 'Large scale & IPO on stock exchanges' },
        ],
      },
      {
        id: 'm2l4-note',
        type: 'note',
        variant: 'blue',
        label: 'Startup Tip',
        text: 'Most venture-backed startups in India incorporate as a Private Limited Company because it supports multiple co-founders, employee stock options (ESOPs), and equity investment.',
      },
    ],
    summary: [
      'OPC serves solo founders; Private Limited suits co-founders and startups; Public Limited enables public fundraising and stock market listing.',
      'Most commercial companies are limited by shares, protecting personal assets.',
      'Section 8 companies operate for social or charitable missions without distributing dividends to owners.',
    ],
    quiz: [
      {
        id: 'q-02-04-1',
        question: 'Which company type is designed specifically for a single solo founder?',
        options: [
          'Public Limited Company.',
          'One Person Company (OPC).',
          'Government Company.',
          'Cooperative Society.',
        ],
        correctIndex: 1,
        explanation:
          'One Person Company (OPC) allows a single entrepreneur to enjoy limited liability and corporate status.',
      },
      {
        id: 'q-02-04-2',
        question: 'What is the maximum number of members allowed in a Private Limited Company in India?',
        options: ['10', '50', '200', 'Unlimited'],
        correctIndex: 2,
        explanation:
          'Under the Companies Act, 2013, a Private Limited Company can have up to 200 members (excluding certain current/former employees).',
      },
      {
        id: 'q-02-04-3',
        question: 'Which company structure can raise capital from the general public through an IPO?',
        options: [
          'Public Limited Company.',
          'One Person Company.',
          'Private Limited Company.',
          'Sole Proprietorship.',
        ],
        correctIndex: 0,
        explanation:
          'Only a Public Limited Company can invite the general public to subscribe to its shares.',
      },
      {
        id: 'q-02-04-4',
        question: 'What is a Section 8 Company?',
        options: [
          'A company that must pay 80% dividend.',
          'A nonprofit company formed to promote charitable, educational, or social objectives.',
          'A company owned only by banks.',
          'A temporary partnership.',
        ],
        correctIndex: 1,
        explanation:
          'Section 8 companies apply their profits toward promoting charitable, educational, scientific, or social goals.',
      },
      {
        id: 'q-02-04-5',
        question: 'Why do venture-backed startups usually choose a Private Limited Company?',
        options: [
          'It allows multiple co-founders, ESOPs, and equity funding from investors.',
          'It never has to keep financial accounts.',
          'It has unlimited liability.',
          'It cannot hire employees.',
        ],
        correctIndex: 0,
        explanation:
          'Private Limited structures easily accommodate multiple shareholders, ESOP pools, and angel/VC investments.',
      },
      {
        id: 'q-02-04-6',
        question: 'What defines a Government Company in India?',
        options: [
          'At least 51% of paid-up share capital is held by the government.',
          'It sells products only to government staff.',
          'It has no Board of Directors.',
          'It cannot earn revenue.',
        ],
        correctIndex: 0,
        explanation:
          'A Government Company has at least 51% paid-up share capital held by the Central or State Government.',
      },
    ],
    references: [],
  },

  // Lesson 5: New Company Formation
  {
    lessonId: 'les-02-05',
    moduleId: 'mod-02',
    chapterId: 'ch-02-01',
    title: 'New Company Formation',
    slug: 'new-company-formation',
    description:
      'Step-by-step guide to forming a new company: name approval, DSC, MoA & AoA, SPICe+ filing, Certificate of Incorporation, and post-setup steps.',
    readingTime: 12,
    order: 5,
    status: 'published',
    accessTier: 'free',
    createdAt: '2026-01-15T00:00:00.000Z',
    updatedAt: '2026-01-15T00:00:00.000Z',
    contentBlocks: [
      {
        id: 'm2l5-obj',
        type: 'objectives',
        items: [
          'Understand the sequential steps to incorporate a new company.',
          'Identify required documents and digital approvals (DSC, DIN, MoA, AoA).',
          'Understand what the Certificate of Incorporation (COI) and CIN signify.',
          'Complete essential post-incorporation setup steps.',
        ],
      },
      {
        id: 'm2l5-flow-h',
        type: 'heading',
        level: 2,
        text: 'Step-by-Step Company Formation Process',
      },
      {
        id: 'm2l5-flow',
        type: 'flow',
        title: 'COMPANY INCORPORATION JOURNEY',
        steps: [
          { label: '1. Name Check & Reservation', detail: 'Choose a unique name via MCA SPICe+ Part A' },
          { label: '2. Digital Signatures (DSC)', detail: 'Obtain DSC for proposed directors & subscribers' },
          { label: '3. Draft MoA & AoA', detail: 'Prepare e-MoA (INC-33) and e-AoA (INC-34)' },
          { label: '4. File SPICe+ Application', detail: 'Submit incorporation, DIN, PAN & TAN together' },
          { label: '5. Certificate of Incorporation', detail: 'ROC issues COI with unique CIN number' },
          { label: '6. Bank & Commencement', detail: 'Open bank account, deposit capital & file INC-20A' },
        ],
      },
      {
        id: 'm2l5-steps-h',
        type: 'heading',
        level: 2,
        text: 'Understanding Each Stage',
      },
      {
        id: 'm2l5-steps-list',
        type: 'list',
        style: 'numbered',
        items: [
          '**Name Selection:** Pick a name that is unique, not identical to an existing company or registered trademark, and clearly reflects your business.',
          '**DSC & DIN:** Directors need a **Digital Signature Certificate (DSC)** to sign electronic forms and a **Director Identification Number (DIN)**.',
          '**MoA & AoA:** Define your business objectives (MoA) and internal governance rules (AoA).',
          '**Integrated Filing (SPICe+):** In India, MCA’s SPICe+ portal combines company registration, DIN allotment, PAN, TAN, EPFO, ESIC, and bank account setup in one workflow.',
          '**Certificate of Incorporation (COI):** Once approved, the ROC issues the COI along with a 21-digit **Corporate Identity Number (CIN)**—the legal birth certificate of your company.',
        ],
      },
      {
        id: 'm2l5-docs-h',
        type: 'heading',
        level: 2,
        text: 'Documents Needed for Incorporation',
      },
      {
        id: 'm2l5-docs-table',
        type: 'table',
        headers: ['Category', 'Common Documents'],
        rows: [
          ['Directors / Shareholders', 'PAN Card, Aadhaar / Passport / Voter ID, recent address proof (bank statement or utility bill), and photograph.'],
          ['Registered Office', 'Utility bill (electricity/water/gas), rent agreement (if rented), and No Objection Certificate (NOC) from the property owner.'],
          ['Corporate Filings', 'Signed declarations (INC-9), consent of directors (DIR-2), e-MoA, and e-AoA.'],
        ],
      },
      {
        id: 'm2l5-post-h',
        type: 'heading',
        level: 2,
        text: 'Post-Incorporation Checklist',
      },
      {
        id: 'm2l5-post-check',
        type: 'checklist',
        title: 'First 30 Days After Incorporation',
        items: [
          'Open a corporate current bank account in the company’s name',
          'Deposit subscribed share capital from founders into the company bank account',
          'File Declaration of Commencement of Business (Form INC-20A) within 180 days',
          'Issue official share certificates to shareholders',
          'Appoint the company’s first statutory auditor within 30 days',
          'Apply for GST, Startup India DPIIT, or industry licences if required',
        ],
      },
      {
        id: 'm2l5-note',
        type: 'note',
        variant: 'amber',
        label: 'Common Mistake to Avoid',
        text: 'Do not use a company name without checking trademark records first. Even if a name is available on MCA, an existing trademark conflict can force an expensive rebrand later.',
      },
    ],
    summary: [
      'Company formation moves from name reservation and DSC to drafting MoA/AoA, filing SPICe+, and receiving the Certificate of Incorporation (COI).',
      'The Corporate Identity Number (CIN) acts as the company’s unique legal registration ID.',
      'Post-incorporation steps include opening a bank account, depositing share capital, filing commencement declaration, and appointing an auditor.',
    ],
    quiz: [
      {
        id: 'q-02-05-1',
        question: 'What serves as the legal birth certificate of a newly registered company?',
        options: [
          'Certificate of Incorporation (COI).',
          'Office Rent Receipt.',
          'Product Price List.',
          'Employee ID Card.',
        ],
        correctIndex: 0,
        explanation:
          'The Certificate of Incorporation (COI) issued by the ROC officially brings the company into legal existence.',
      },
      {
        id: 'q-02-05-2',
        question: 'Why is a Digital Signature Certificate (DSC) required during formation?',
        options: [
          'To design the company logo.',
          'To digitally sign electronic incorporation forms submitted to the MCA.',
          'To print paper invoices.',
          'To apply for a personal driving licence.',
        ],
        correctIndex: 1,
        explanation:
          'All electronic corporate filings on the MCA portal are authenticated using the directors’ and subscribers’ DSCs.',
      },
      {
        id: 'q-02-05-3',
        question: 'Before finalising a company name, what should founders check alongside MCA availability?',
        options: [
          'Registered trademarks to avoid brand conflicts.',
          'Only local weather forecasts.',
          'Competitor office furniture.',
          'Personal social media followers.',
        ],
        correctIndex: 0,
        explanation:
          'Checking trademark databases prevents future legal disputes or forced rebranding.',
      },
      {
        id: 'q-02-05-4',
        question: 'What is a CIN?',
        options: [
          'Customer Invoice Number.',
          'Corporate Identity Number assigned by the ROC upon incorporation.',
          'Company Internet Network.',
          'Central Insurance Notice.',
        ],
        correctIndex: 1,
        explanation:
          'CIN (Corporate Identity Number) is a unique 21-character identifier assigned to every registered Indian company.',
      },
      {
        id: 'q-02-05-5',
        question: 'Which action must happen shortly after opening the company bank account?',
        options: [
          'Depositing the subscribed share capital and filing Commencement of Business.',
          'Closing the company immediately.',
          'Distributing free products to everyone.',
          'Deleting the MoA and AoA.',
        ],
        correctIndex: 0,
        explanation:
          'Shareholders must deposit their subscribed capital into the corporate bank account before filing Form INC-20A.',
      },
      {
        id: 'q-02-05-6',
        question: 'Within how many days should a newly incorporated company appoint its first statutory auditor?',
        options: ['Within 30 days.', 'After 5 years.', 'Never.', 'Only when listing on NSE.'],
        correctIndex: 0,
        explanation:
          'Under the Companies Act, 2013, the Board of Directors must appoint the first auditor within 30 days of incorporation.',
      },
    ],
    references: [],
  },

  // Lesson 6: Companies & Conglomerates
  {
    lessonId: 'les-02-06',
    moduleId: 'mod-02',
    chapterId: 'ch-02-01',
    title: 'Companies & Conglomerates',
    slug: 'companies-and-conglomerates',
    description:
      'Understand holding companies, subsidiaries, corporate groups, and how conglomerates operate across multiple industries.',
    readingTime: 10,
    order: 6,
    status: 'published',
    accessTier: 'free',
    createdAt: '2026-01-15T00:00:00.000Z',
    updatedAt: '2026-01-15T00:00:00.000Z',
    contentBlocks: [
      {
        id: 'm2l6-obj',
        type: 'objectives',
        items: [
          'Define a conglomerate and explain how it differs from a single-business company.',
          'Understand Holding, Subsidiary, and Associate company relationships.',
          'Explain why businesses expand into groups and conglomerates.',
          'Identify real-world Indian and global conglomerates.',
          'Recognise the advantages and risks of conglomerate structures.',
        ],
      },
      {
        id: 'm2l6-def-h',
        type: 'heading',
        level: 2,
        text: 'What Is a Conglomerate?',
      },
      {
        id: 'm2l6-def-p',
        type: 'paragraph',
        text: 'A **conglomerate** is a large corporate group made up of a parent company and multiple separate businesses operating across different, often unrelated industries (such as software, automobiles, retail, steel, and hospitality).',
      },
      {
        id: 'm2l6-def-note',
        type: 'note',
        variant: 'blue',
        label: 'Key Idea',
        text: 'A single company usually focuses on one core industry. A conglomerate owns and oversees a portfolio of companies across many industries under one umbrella.',
      },
      {
        id: 'm2l6-rel-h',
        type: 'heading',
        level: 2,
        text: 'Holding, Subsidiary & Associate Companies',
      },
      {
        id: 'm2l6-rel-formula',
        type: 'formula',
        label: 'CORPORATE GROUP CONTROL THRESHOLDS',
        lines: [
          {
            label: 'Subsidiary Company =',
            expression: 'Parent holds > 50% voting power or controls Board composition',
            tone: 'green',
          },
          {
            label: 'Associate Company =',
            expression: 'Investor holds 20% to 50% significant influence',
            tone: 'blue',
          },
        ],
      },
      {
        id: 'm2l6-rel-table',
        type: 'table',
        headers: ['Entity Type', 'Meaning'],
        rows: [
          ['Holding / Parent Company', 'A company that controls one or more other companies through majority share ownership or board control.'],
          ['Subsidiary Company', 'A separate legal company controlled by a holding company.'],
          ['Wholly-Owned Subsidiary', 'A subsidiary whose shares are 100% owned by the parent company.'],
          ['Associate Company', 'A company in which another company has significant influence (typically 20%–50% ownership) without full control.'],
        ],
      },
      {
        id: 'm2l6-ex-h',
        type: 'heading',
        level: 2,
        text: 'Real-World Conglomerate Examples',
      },
      {
        id: 'm2l6-ex-table',
        type: 'table',
        headers: ['Conglomerate', 'Industries Covered'],
        rows: [
          ['Tata Group', 'IT services (TCS), automobiles (Tata Motors), steel, hospitality (Taj), consumer goods, airlines.'],
          ['Reliance Industries', 'Energy & petrochemicals, telecom (Jio), retail, digital media.'],
          ['ITC Limited', 'FMCG foods & personal care, hotels, paperboards, agribusiness.'],
          ['Alphabet Inc.', 'Search & ads (Google), video (YouTube), cloud, autonomous vehicles (Waymo), health tech.'],
        ],
      },
      {
        id: 'm2l6-why-h',
        type: 'heading',
        level: 2,
        text: 'Why Do Companies Form Subsidiaries & Conglomerates?',
      },
      {
        id: 'm2l6-why-list',
        type: 'list',
        style: 'bullet',
        items: [
          '**Risk Isolation:** Putting a new risky venture inside a separate subsidiary shields the main parent company from direct liability.',
          '**Diversification:** If one industry slows down, profits from other industries keep the group stable.',
          '**Brand Leverage:** A trusted group name helps new businesses win customers and bank credit faster.',
          '**Focused Leadership:** Each subsidiary can have its own CEO, team, and specialised culture.',
        ],
      },
      {
        id: 'm2l6-comp-h',
        type: 'heading',
        level: 2,
        text: 'Advantages vs Challenges of Conglomerates',
      },
      {
        id: 'm2l6-comp',
        type: 'compare',
        leftTitle: 'Advantages',
        leftTone: 'green',
        leftItems: [
          'Diversified revenue across multiple sectors',
          'Strong capital allocation and shared brand trust',
          'Legal risk isolation via separate subsidiaries',
        ],
        rightTitle: 'Challenges',
        rightTone: 'rose',
        rightItems: [
          'Complex management and slower decision-making',
          'Risk of losing focus across too many unrelated industries',
          'Higher regulatory and consolidated accounting costs',
        ],
      },
    ],
    summary: [
      'A conglomerate owns multiple companies across different industries under a parent group.',
      'A holding company controls a subsidiary (>50% voting power or board control), while 20%–50% influence creates an associate relationship.',
      'Separate subsidiaries isolate legal risk, diversify revenue, and allow focused management, though complexity increases.',
    ],
    quiz: [
      {
        id: 'q-02-06-1',
        question: 'What is a conglomerate?',
        options: [
          'A single small shop selling one product.',
          'A corporate group owning multiple businesses across diverse or unrelated industries.',
          'A government tax department.',
          'A temporary student project.',
        ],
        correctIndex: 1,
        explanation:
          'Conglomerates operate across multiple industries through a parent company and various subsidiaries.',
      },
      {
        id: 'q-02-06-2',
        question: 'When does a company generally become a subsidiary of a holding company?',
        options: [
          'When the holding company owns more than 50% voting power or controls its Board.',
          'When both companies are in the same city.',
          'When it buys one product from the holding company.',
          'When it owns 1% of shares.',
        ],
        correctIndex: 0,
        explanation:
          'A subsidiary is controlled by a parent/holding company through >50% voting power or control over the Board of Directors.',
      },
      {
        id: 'q-02-06-3',
        question: 'What is a wholly-owned subsidiary?',
        options: [
          'A subsidiary where 100% of shares are held by the parent company.',
          'A company with no shareholders.',
          'A nonprofit charity.',
          'A partnership with 10 equal partners.',
        ],
        correctIndex: 0,
        explanation:
          'In a wholly-owned subsidiary, the parent company owns 100% of the share capital.',
      },
      {
        id: 'q-02-06-4',
        question: 'Why do large companies launch risky new ventures in separate subsidiaries?',
        options: [
          'To isolate legal and financial risks from the parent company.',
          'To avoid hiring employees.',
          'To eliminate all customer support.',
          'To stop filing taxes.',
        ],
        correctIndex: 0,
        explanation:
          'Because each subsidiary is a separate legal entity, losses in a new venture do not automatically endanger the parent’s core assets.',
      },
      {
        id: 'q-02-06-5',
        question: 'Which of these is a well-known Indian conglomerate?',
        options: ['Tata Group.', 'A local single-branch bakery.', 'An individual freelancer.', 'A single-room tutoring centre.'],
        correctIndex: 0,
        explanation:
          'Tata Group operates across IT, automobiles, steel, hospitality, retail, aviation, and more.',
      },
      {
        id: 'q-02-06-6',
        question: 'What is a common challenge faced by conglomerates?',
        options: [
          'Complex management and risk of losing focus across unrelated industries.',
          'Inability to hire managers.',
          'Complete ban on owning subsidiaries.',
          'Zero competition in every sector.',
        ],
        correctIndex: 0,
        explanation:
          'Managing many diverse businesses increases organisational complexity and can dilute strategic focus.',
      },
    ],
    references: [],
  },

  // Final Item: Module 2 Smart Revision
  {
    lessonId: 'les-02-07',
    moduleId: 'mod-02',
    chapterId: 'ch-02-01',
    title: 'Module 02: Smart Revision',
    slug: 'module-2-complete-smart-revision',
    description: 'Six lessons. One complete understanding of company structures.',
    readingTime: 5,
    order: 7,
    status: 'published',
    accessTier: 'free',
    createdAt: '2026-01-15T00:00:00.000Z',
    updatedAt: '2026-01-15T00:00:00.000Z',
    contentBlocks: [
      {
        id: 'rev2-s1-h',
        type: 'heading',
        level: 2,
        text: '01. What Is a Company?',
      },
      {
        id: 'rev2-s1-core',
        type: 'note',
        variant: 'blue',
        label: 'CORE IDEA',
        text: 'A company is a legally registered business entity with an identity separate from its owners and managers.',
      },
      {
        id: 'rev2-s1-list',
        type: 'list',
        style: 'bullet',
        items: [
          '**Shareholders:** Own shares and provide capital.',
          '**Board of Directors:** Lead strategy and governance.',
          '**Management & Employees:** Run daily operations.',
        ],
      },
      {
        id: 'rev2-s1-think',
        type: 'note',
        variant: 'amber',
        label: 'THINK',
        text: 'Why should my venture be a separate legal entity rather than an informal setup?',
      },

      {
        id: 'rev2-s2-h',
        type: 'heading',
        level: 2,
        text: '02. Company Characteristics',
      },
      {
        id: 'rev2-s2-core',
        type: 'note',
        variant: 'blue',
        label: 'CORE IDEA',
        text: 'Law gives a company special powers: separate identity, limited liability, continuity, and transferable shares.',
      },
      {
        id: 'rev2-s2-chips',
        type: 'chips',
        label: 'SIX CORE PILLARS',
        items: [
          '1. Separate Legal Entity',
          '2. Limited Liability',
          '3. Perpetual Succession',
          '4. Transferable Shares',
          '5. Ownership vs Management',
          '6. Capacity to Contract',
        ],
      },
      {
        id: 'rev2-s2-think',
        type: 'note',
        variant: 'amber',
        label: 'THINK',
        text: 'How does limited liability protect my personal savings while allowing bold growth?',
      },

      {
        id: 'rev2-s3-h',
        type: 'heading',
        level: 2,
        text: '03. Governing Laws',
      },
      {
        id: 'rev2-s3-core',
        type: 'note',
        variant: 'blue',
        label: 'CORE IDEA',
        text: 'Corporate laws protect shareholders, employees, creditors, and customers through clear rules.',
      },
      {
        id: 'rev2-s3-table',
        type: 'table',
        headers: ['Pillar', 'Purpose'],
        rows: [
          ['Companies Act, 2013', 'Primary corporate law administered by MCA & ROC'],
          ['MoA (External Charter)', 'Name, registered state, capital, and business objectives'],
          ['AoA (Internal Rules)', 'Meetings, voting rights, directors’ powers, share transfers'],
          ['Other Laws', 'Income Tax, GST, SEBI, Labour Laws, IBC, IP Laws'],
        ],
      },
      {
        id: 'rev2-s3-think',
        type: 'note',
        variant: 'amber',
        label: 'THINK',
        text: 'Which legal filings and compliance habits must my company build from day one?',
      },

      {
        id: 'rev2-s4-h',
        type: 'heading',
        level: 2,
        text: '04. Types of Company',
      },
      {
        id: 'rev2-s4-core',
        type: 'note',
        variant: 'blue',
        label: 'CORE IDEA',
        text: 'Choose a company structure based on founders, funding plans, liability, and mission.',
      },
      {
        id: 'rev2-s4-table',
        type: 'table',
        headers: ['Type', 'Best Use Case'],
        rows: [
          ['OPC', 'Solo founder wanting limited liability (1 member)'],
          ['Private Limited', 'Co-founders, ESOPs & angel/VC investment (2–200 members)'],
          ['Public Limited', 'Large scale & public stock exchange listing (7+ members)'],
          ['Section 8', 'Nonprofit social, educational, or charitable mission'],
        ],
      },
      {
        id: 'rev2-s4-think',
        type: 'note',
        variant: 'amber',
        label: 'THINK',
        text: 'Which structure matches my team size and fundraising roadmap?',
      },

      {
        id: 'rev2-s5-h',
        type: 'heading',
        level: 2,
        text: '05. New Company Formation',
      },
      {
        id: 'rev2-s5-core',
        type: 'note',
        variant: 'blue',
        label: 'CORE IDEA',
        text: 'Incorporation transforms an idea into a registered corporate entity with a CIN and bank account.',
      },
      {
        id: 'rev2-s5-flow',
        type: 'flow',
        title: 'INCORPORATION FLOW',
        steps: [
          { label: 'Name + Trademark Check', detail: 'Verify uniqueness' },
          { label: 'DSC & DIN', detail: 'Digital approvals' },
          { label: 'MoA + AoA + SPICe+', detail: 'File with ROC' },
          { label: 'COI + CIN', detail: 'Legal birth' },
          { label: 'Bank + INC-20A', detail: 'Commence business' },
        ],
      },
      {
        id: 'rev2-s5-think',
        type: 'note',
        variant: 'amber',
        label: 'THINK',
        text: 'Are my brand name, founder documents, and registered office ready for incorporation?',
      },

      {
        id: 'rev2-s6-h',
        type: 'heading',
        level: 2,
        text: '06. Companies & Conglomerates',
      },
      {
        id: 'rev2-s6-core',
        type: 'note',
        variant: 'blue',
        label: 'CORE IDEA',
        text: 'Growing companies can expand into holding-subsidiary groups and multi-industry conglomerates.',
      },
      {
        id: 'rev2-s6-formula',
        type: 'formula',
        label: 'GROUP OWNERSHIP THRESHOLDS',
        lines: [
          {
            label: 'Subsidiary =',
            expression: 'Parent holds > 50% voting power or controls Board',
            tone: 'green',
          },
          {
            label: 'Associate =',
            expression: '20% to 50% ownership (significant influence)',
            tone: 'blue',
          },
        ],
      },
      {
        id: 'rev2-s6-think',
        type: 'note',
        variant: 'amber',
        label: 'THINK',
        text: 'When does creating a separate subsidiary help isolate risk or scale into a new sector?',
      },

      {
        id: 'rev2-s7-h',
        type: 'heading',
        level: 2,
        text: "07. The Founder's Structure Picture",
      },
      {
        id: 'rev2-s7-flow',
        type: 'flow',
        title: 'FROM IDEA TO CORPORATE GROUP',
        steps: [
          { label: 'Define Entity', detail: 'Separate legal identity' },
          { label: 'Protect Risk', detail: 'Limited liability' },
          { label: 'Comply', detail: 'Companies Act, MoA & AoA' },
          { label: 'Select Type', detail: 'OPC, Pvt Ltd, Public or Sec 8' },
          { label: 'Incorporate', detail: 'SPICe+, COI & Bank' },
          { label: 'Scale Group', detail: 'Subsidiaries & Conglomerates' },
        ],
      },
    ],
    summary: [
      'FINAL TAKEAWAY: A company is a legal vehicle built for trust, protection, fundraising, and long-term survival.',
      'Choosing the right structure, following governing laws, and incorporating cleanly lays the foundation for scalable growth.',
      'MODULE 02 — REVISION COMPLETE',
    ],
    quiz: [],
    references: [],
  },
];
