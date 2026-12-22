import { Lesson } from '../../types';

export const MODULE_17_CONTENT: Partial<Lesson> = {
  title:
    'Business Law & Compliance: Protect Your Business. Understand the Law. Build With Confidence.',
  contentBlocks: [
    {
      id: 'b17-0',
      type: 'objectives',
      items: [
        'Adopt a preventive legal mindset and compare common Indian business structures (Sole Proprietorship, Partnership, LLP, OPC, Private Limited, Public Limited).',
        'Understand business registration and incorporation in India (MCA, MoA, AoA, Certificate of Incorporation, PAN/TAN, GST, Udyam).',
        'Apply the Indian Contract Act, 1872, essential elements of a valid contract, key clauses, and Co-Founder Agreements with vesting.',
        'Protect Intellectual Property Rights (Trademark, Copyright, Patent, Industrial Design, Trade Secrets) and clarify IP ownership.',
        'Manage employment & workplace responsibilities (EPF, ESI, POSH Act 2013), taxation (GST vs Income Tax), Consumer Protection, and DPDP Act 2023 privacy.',
        'Understand industry-specific licences, Competition Act 2002, truthful advertising, corporate governance, ADR dispute resolution, environmental compliance, and legal due diligence.',
        'Build a practical compliance calendar and apply the EPEEX L.E.G.A.L. framework.',
      ],
    },
    {
      id: 'b17-1',
      type: 'heading',
      level: 2,
      text: 'Welcome Back, Founder!',
    },
    {
      id: 'b17-2',
      type: 'paragraph',
      text: "Hello Founder! I'm Satyajit Das, and welcome back to EPEEX. Let me ask you something. Imagine you have spent two years building a technology startup. You have developed a product, attracted customers, hired a team and finally started generating revenue. Then one day, you discover:",
    },
    {
      id: 'b17-3',
      type: 'list',
      style: 'bullet',
      items: [
        'Another company is using a brand name confusingly similar to yours.',
        'Your co-founder claims ownership of the software.',
        'A former employee has taken confidential business information.',
        'A customer is demanding a refund because your terms were unclear.',
        "An investor's legal team discovers missing company documents.",
        'Your business has failed to complete an important regulatory requirement.',
      ],
    },
    {
      id: 'b17-4',
      type: 'paragraph',
      text: 'Your product may be excellent. Your marketing may be working. Your revenue may be growing. But these problems can threaten everything you have built. This is why business law and compliance are not optional subjects for serious founders.',
    },
    {
      id: 'b17-5',
      type: 'note',
      label: 'CORE DEFINITIONS',
      text: '**Business Law** refers to the legal rules governing how businesses are formed, operated, financed, managed and closed. **Compliance** means following the laws, regulations, licences, reporting requirements and contractual obligations applicable to your business.',
    },
    {
      id: 'b17-6',
      type: 'paragraph',
      text: 'A founder does not need to become a lawyer. However, a founder must understand where legal responsibilities begin, what risks exist and when professional legal advice is necessary. In this module, we will study the legal foundations of building a business in India.',
    },

    {
      id: 'b17-7',
      type: 'heading',
      level: 2,
      text: '1. The Legal Mindset: Build a Business That Can Survive Scrutiny',
    },
    {
      id: 'b17-8',
      type: 'paragraph',
      text: 'Many new entrepreneurs believe legal work should begin after the business becomes successful. This is a dangerous assumption. Legal planning should begin before important business decisions are made.',
    },
    {
      id: 'b17-9',
      type: 'compare',
      leftTitle: 'Founder A (Unprepared)',
      leftTone: 'rose',
      leftItems: [
        'Starts selling without checking the business name.',
        'Works with a co-founder based on verbal promises.',
        'Hires employees without clear agreements.',
        'Uses images and software without checking usage rights.',
        'Collects customer information without considering privacy.',
        'Maintains incomplete business records.',
      ],
      rightTitle: 'Founder B (Legally Prepared)',
      rightTone: 'green',
      rightItems: [
        'Selects an appropriate legal structure.',
        'Documents ownership and responsibilities.',
        'Uses clear customer and supplier agreements.',
        'Protects intellectual property.',
        'Identifies applicable registrations and licences.',
        'Maintains records and a compliance calendar.',
      ],
    },
    {
      id: 'b17-10',
      type: 'cards',
      items: [
        {
          title: '1. Prevention is better than dispute resolution',
          description:
            'It is usually better to clarify ownership, payment terms and responsibilities before a disagreement occurs.',
        },
        {
          title: '2. Documentation matters',
          description:
            'A verbal understanding may create expectations, but properly prepared written agreements provide much greater clarity.',
        },
        {
          title: '3. Responsibility cannot simply be ignored',
          description:
            "Delegating accounting, HR or legal work does not automatically remove the founder's or company's legal responsibilities.",
        },
        {
          title: '4. Compliance depends on the business',
          description:
            'A restaurant, pharmaceutical company, software platform and financial services business face different obligations depending on activities, entity structure, location, workforce and regulations.',
        },
      ],
    },

    {
      id: 'b17-11',
      type: 'heading',
      level: 2,
      text: '2. Understanding the Legal Structure of a Business',
    },
    {
      id: 'b17-12',
      type: 'paragraph',
      text: 'Before operating a business, founders should understand how the business will legally exist. In India, common business structures include:',
    },
    {
      id: 'b17-13',
      type: 'cards',
      items: [
        {
          title: 'A. Sole Proprietorship',
          description:
            'Owned and operated by one individual. Simple setup, owner controls decisions, owner and business are generally not separate legal persons, proprietor generally carries personal liability (e.g., local stationery shop).',
        },
        {
          title: 'B. Partnership Firm',
          description:
            'Two or more persons sharing profits via partnership agreement (capital, profit ratio, roles, decisions, admission/retirement, dissolution). Partners generally face personal liability under applicable partnership law.',
        },
        {
          title: 'C. Limited Liability Partnership (LLP)',
          description:
            'Combines partnership flexibility with a separate legal entity and limited liability for partners, governed by an LLP agreement and statutory filings. Suits professional services and growing businesses.',
        },
        {
          title: 'D. One Person Company (OPC)',
          description:
            'Allows a single person to establish a company under the Companies Act with a separate legal entity structure without multiple members.',
        },
        {
          title: 'E. Private Limited Company',
          description:
            'Separate legal entity under Companies Act, 2013 with shareholder ownership, limited liability (subject to legal exceptions), formal governance, and recognised structure for venture-backed startups.',
        },
        {
          title: 'F. Public Limited Company',
          description:
            'Subject to company law with broader ownership structure and more extensive regulatory and disclosure requirements, especially when listed.',
        },
      ],
    },
    {
      id: 'b17-14',
      type: 'table',
      headers: ['Factor', 'Questions to consider'],
      rows: [
        ['Ownership', 'Are you the only owner or are there co-founders?'],
        ['Liability', 'How much personal liability exposure exists?'],
        ['Funding', 'Will you seek external equity investment?'],
        ['Compliance', 'Can you manage the required reporting and filings?'],
        ['Tax', 'What tax treatment applies?'],
        ['Growth', 'Will the business expand significantly?'],
        ['Governance', 'What decision-making structure do you need?'],
      ],
    },
    {
      id: 'b17-15',
      type: 'note',
      label: 'LEGAL STRUCTURE LESSON',
      text: '**Important lesson:** Do not select a legal structure merely because another successful company uses it. Select it according to your **business needs, risk profile, ownership plans and professional advice**.',
    },

    {
      id: 'b17-16',
      type: 'heading',
      level: 2,
      text: '3. Business Registration and Incorporation in India',
    },
    {
      id: 'b17-17',
      type: 'paragraph',
      text: 'Registration is the formal process of establishing or recording a business with the relevant authority. The Ministry of Corporate Affairs (MCA) administers the Companies Act, 2013 and related company-law requirements.',
    },
    {
      id: 'b17-18',
      type: 'flow',
      title: 'Company Incorporation Process',
      steps: [
        { label: '1. Select & check proposed name' },
        { label: '2. Identify directors & subscribers' },
        { label: '3. Prepare incorporation documents' },
        { label: '4. Prepare MoA' },
        { label: '5. Prepare AoA' },
        { label: '6. File prescribed forms' },
        { label: '7. Receive Certificate of Incorporation' },
        { label: '8. Complete post-incorporation steps' },
      ],
    },
    {
      id: 'b17-19',
      type: 'compare',
      leftTitle: 'Memorandum of Association (MoA)',
      leftTone: 'blue',
      leftItems: [
        'Contains important constitutional information about the company: name, registered office state, objects and other prescribed matters.',
        'The important constitutional framework of the company.',
      ],
      rightTitle: 'Articles of Association (AoA)',
      rightTone: 'green',
      rightItems: [
        "Contains the company's internal regulations for management and governance, subject to the Companies Act.",
        'Rules governing how the company is internally managed.',
      ],
    },
    {
      id: 'b17-20',
      type: 'paragraph',
      text: "The Certificate of Incorporation is the official document issued by the Registrar of Companies establishing the company's incorporation under the applicable company-law framework.",
    },
    {
      id: 'b17-21',
      type: 'chips',
      label: 'Other possible registrations:',
      items: [
        'PAN and TAN',
        'GST registration',
        'Udyam registration (MSMEs)',
        'Shops and Establishments registration',
        'Professional tax registration',
        'Importer Exporter Code (IEC)',
        'Industry-specific registrations & licences',
        'Local trade & establishment permissions',
      ],
    },
    {
      id: 'b17-22',
      type: 'note',
      label: 'FOUNDER INSIGHT',
      text: '**Founder insight:** Incorporating a company does not automatically give you permission to conduct every type of business. **Industry-specific approvals may still be required.**',
    },

    {
      id: 'b17-23',
      type: 'heading',
      level: 2,
      text: '4. The Indian Contract Act: Understand Business Agreements',
    },
    {
      id: 'b17-24',
      type: 'paragraph',
      text: "Imagine you hire a software developer verbally (₹1 lakh, 45 days, source code belongs to your company), and after completion the developer claims the source code belongs to them. The problem is contractual. A contract is an agreement enforceable by law; in India, the **Indian Contract Act, 1872** provides the general legal framework for contracts.",
    },
    {
      id: 'b17-25',
      type: 'cards',
      items: [
        {
          title: '1. Offer and Acceptance',
          description:
            'One party makes a proposal, and the other accepts it according to legal requirements.',
        },
        {
          title: '2. Intention to Create Legal Relations',
          description:
            'The arrangement must be intended to create legal obligations, assessed in its context.',
        },
        {
          title: '3. Lawful Consideration',
          description:
            'There must generally be something of legal value exchanged, subject to recognised exceptions.',
        },
        {
          title: '4. Competent Parties',
          description: 'The parties must be legally competent to contract.',
        },
        {
          title: '5. Free Consent',
          description:
            'Consent must not be obtained through coercion, undue influence, fraud, misrepresentation or mistake.',
        },
        {
          title: '6. Lawful Object',
          description: 'The purpose of the agreement must be lawful.',
        },
        {
          title: '7. Certainty and Enforceability',
          description:
            'The agreement must satisfy legal requirements and not fall within categories declared void.',
        },
      ],
    },
    {
      id: 'b17-26',
      type: 'table',
      headers: ['Contract', 'Business purpose'],
      rows: [
        [
          "Founders' Agreement",
          'Defines relationships and responsibilities between founders',
        ],
        [
          "Shareholders' Agreement",
          'Regulates rights and obligations among shareholders',
        ],
        ['Employment Agreement', 'Defines employment terms'],
        ['Vendor Agreement', 'Establishes supplier obligations'],
        ['Service Agreement', 'Defines services, fees and responsibilities'],
        ['Non-Disclosure Agreement', 'Protects confidential information'],
        [
          'Licensing Agreement',
          'Defines permitted use of intellectual property',
        ],
        [
          'Distribution Agreement',
          'Establishes distribution rights and obligations',
        ],
        ['Lease Agreement', 'Defines rental and property-use terms'],
        [
          'Consultancy Agreement',
          'Defines independent professional services',
        ],
      ],
    },
    {
      id: 'b17-27',
      type: 'cards',
      items: [
        {
          title: '1. Scope of Work',
          description: 'What exactly must each party deliver?',
        },
        {
          title: '2. Payment Terms',
          description:
            'How much must be paid, when and through what method?',
        },
        {
          title: '3. Timeline and Deliverables',
          description: 'When must the work be completed?',
        },
        {
          title: '4. Intellectual Property Ownership',
          description:
            'Who owns the software, designs, content, brand assets or other deliverables?',
        },
        {
          title: '5. Confidentiality',
          description: 'What information must remain confidential?',
        },
        {
          title: '6. Termination',
          description: 'Under what conditions can the agreement end?',
        },
        {
          title: '7. Dispute Resolution and Liability',
          description:
            'How will disputes be handled, and what responsibilities or limitations apply? (Also consider warranties, indemnities, force majeure, governing law and jurisdiction.)',
        },
      ],
    },
    {
      id: 'b17-28',
      type: 'note',
      label: 'CONTRACT GOLDEN RULE',
      text: "Never sign an important agreement without understanding its obligations. **A long contract is not necessarily a good contract. A good contract clearly defines the parties, responsibilities, risks and outcomes.**",
    },

    {
      id: 'b17-29',
      type: 'heading',
      level: 2,
      text: '5. Co-Founder Agreements: Protect the Relationship Before the Conflict',
    },
    {
      id: 'b17-30',
      type: 'paragraph',
      text: 'Many startups begin with friends, classmates or professional colleagues. Without a proper agreement, questions about a founder stopping work, leaving, disagreeing on strategy, selling shares, or bringing in investors can become serious disputes.',
    },
    {
      id: 'b17-31',
      type: 'list',
      style: 'numbered',
      items: [
        'Founder names and responsibilities.',
        'Initial capital contributions.',
        'Shareholding or profit-sharing arrangements.',
        'Roles and decision-making authority.',
        'Intellectual property ownership.',
        'Confidentiality.',
        'Founder compensation.',
        'Vesting arrangements, where appropriate.',
        'Founder departure and share transfer.',
        'Deadlock resolution.',
        'Dispute resolution.',
        'Business continuity and exit arrangements.',
      ],
    },
    {
      id: 'b17-32',
      type: 'paragraph',
      text: 'Understand vesting: Vesting is a mechanism through which a founder or employee earns the right to retain equity over an agreed period or according to specified conditions (e.g., over four years). If two founders each hold 50% immediately and one leaves after three months, the remaining founder still builds the business while half remains with a non-contributor. Properly designed vesting and departure provisions help address this risk, documented in compliance with company and securities laws. **Remember:** Friendship can start a business, but clear agreements help protect the business relationship.',
    },

    {
      id: 'b17-33',
      type: 'heading',
      level: 2,
      text: '6. Intellectual Property Rights: Protect What You Create',
    },
    {
      id: 'b17-34',
      type: 'paragraph',
      text: 'Intellectual Property Rights (IPR) are legal rights that protect certain creations, innovations, brands and designs. India’s major IP laws include the Trade Marks Act, 1999; Copyright Act, 1957; Patents Act, 1970; and Designs Act, 2000.',
    },
    {
      id: 'b17-35',
      type: 'cards',
      items: [
        {
          title: 'A. Trademark',
          description:
            'Identifies and distinguishes goods or services (brand names, logos, certain slogans, distinctive signs). Search conflicting marks, select classes, file, monitor and maintain. Company name, domain name and trademark are different.',
        },
        {
          title: 'B. Copyright',
          description:
            'Protects original expression in qualifying creative works (books, course material, software code, videos, photos, music, artwork, website content). Protects expression, not the underlying idea or method.',
        },
        {
          title: 'C. Patent',
          description:
            'Protects an invention meeting novelty, inventive step and industrial applicability (technical process, machine, product). Not every business idea or software concept is patentable.',
        },
        {
          title: 'D. Industrial Design',
          description:
            'Applies to the visual appearance or aesthetic features of an article, subject to statutory requirements.',
        },
        {
          title: 'E. Trade Secrets',
          description:
            'Valuable confidential business information (formulas, pricing methods, supplier terms, confidential customer info, proprietary processes) protected through secrecy and reasonable protective steps.',
        },
      ],
    },
    {
      id: 'b17-36',
      type: 'table',
      headers: ['Type', 'What it protects'],
      rows: [
        ['Trademark', 'Brand identifiers'],
        ['Copyright', 'Original creative expression'],
        ['Patent', 'Qualifying inventions'],
        ['Industrial Design', 'Qualifying visual design'],
        ['Trade Secret', 'Valuable confidential information'],
      ],
    },
    {
      id: 'b17-37',
      type: 'note',
      label: 'IP OWNERSHIP LESSON',
      text: '**The IP ownership problem in startups:** Paying a freelancer, developer, designer, editor or agency alone does not always mean every IP right automatically transferred. The contract should clearly address ownership, assignment, licensing and deliverables. **Protect not only what your business creates, but also establish who legally owns what is created for the business.**',
    },

    {
      id: 'b17-38',
      type: 'heading',
      level: 2,
      text: '7. Employment Law and Workplace Responsibilities',
    },
    {
      id: 'b17-39',
      type: 'paragraph',
      text: 'When a business hires people, it takes on legal and ethical responsibilities. Important employment areas include:',
    },
    {
      id: 'b17-40',
      type: 'cards',
      items: [
        {
          title: '1. Employment Terms',
          description:
            'Define job role, compensation, working arrangements, leave, notice periods and other conditions.',
        },
        {
          title: '2. Wages and Payment',
          description:
            'Pay employees according to applicable wage laws and contractual obligations.',
        },
        {
          title: '3. Working Hours and Leave',
          description:
            'Follow applicable rules for working hours, weekly rest, holidays and leave.',
        },
        {
          title: '4. Social Security',
          description:
            'Assess whether provident fund (EPF), employee insurance (ESI), gratuity and other statutory benefits apply.',
        },
        {
          title: '5. Workplace Safety',
          description:
            'Maintain appropriate safety measures according to the nature of the workplace.',
        },
        {
          title: '6. Equal & Fair Treatment / 7. Termination',
          description:
            'Avoid unlawful discrimination, harassment and unfair practices; follow law and contract when employment ends.',
        },
      ],
    },
    {
      id: 'b17-41',
      type: 'paragraph',
      text: "Important Indian employment frameworks include EPF & MP Act 1952, ESI Act 1948, Payment of Gratuity Act 1972, Maternity Benefit Act 1961, minimum wage/wage-payment laws, Shops & Establishments legislation, industrial relations & occupational safety laws, and India's four Labour Codes (assess applicability using commencement notifications, rules and current government guidance). EPF (Employees' Provident Fund) and ESI (Employees' State Insurance) applicability depends on law, establishment type, employee strength, wage limits and conditions — do not decide using a random online threshold alone.",
    },

    {
      id: 'b17-42',
      type: 'heading',
      level: 2,
      text: '8. POSH: Prevent Sexual Harassment at the Workplace',
    },
    {
      id: 'b17-43',
      type: 'paragraph',
      text: "India's Sexual Harassment of Women at Workplace (Prevention, Prohibition and Redressal) Act, 2013 (POSH Act) creates a legal framework for preventing and addressing sexual harassment of women at the workplace. For establishments with ten or more employees, the law generally requires an Internal Committee; otherwise the Local Committee mechanism may apply.",
    },
    {
      id: 'b17-44',
      type: 'list',
      style: 'numbered',
      items: [
        'Establish a clear anti-harassment policy.',
        'Provide awareness and training.',
        'Set up the legally required complaint mechanism.',
        'Treat complaints seriously.',
        'Maintain confidentiality.',
        'Follow the prescribed procedure.',
        'Avoid retaliation against complainants or witnesses.',
      ],
    },
    {
      id: 'b17-45',
      type: 'paragraph',
      text: 'POSH compliance is not merely a formality. It is part of responsible leadership.',
    },

    {
      id: 'b17-46',
      type: 'heading',
      level: 2,
      text: '9. Taxation and Regulatory Compliance',
    },
    {
      id: 'b17-47',
      type: 'paragraph',
      text: 'Every business must understand its applicable tax responsibilities — GST (registration, rates, tax invoices, ITC eligibility, returns, e-invoicing, e-way bill where applicable), Income Tax (proprietorship vs company vs LLP/partnership, plus TDS obligations), and maintaining accurate tax records (sales/purchase invoices, bank statements, expense records, payroll, tax returns, supporting documents, contracts).',
    },
    {
      id: 'b17-48',
      type: 'table',
      headers: ['GST', 'Income Tax'],
      rows: [
        ['Indirect tax framework', 'Direct tax framework'],
        ['Connected to taxable supplies', 'Connected to taxable income'],
        [
          'Collected and paid according to GST rules',
          'Paid according to income-tax provisions',
        ],
        [
          'Includes input tax credit mechanisms subject to conditions',
          'Includes applicable deductions and tax adjustments',
        ],
      ],
    },
    {
      id: 'b17-49',
      type: 'paragraph',
      text: '**Founder lesson:** Revenue, profit, taxable income and cash received are not interchangeable concepts. Understand the difference and maintain accurate records.',
    },

    {
      id: 'b17-50',
      type: 'heading',
      level: 2,
      text: '10. Consumer Protection: Your Customers Have Legal Rights',
    },
    {
      id: 'b17-51',
      type: 'paragraph',
      text: 'The Consumer Protection Act, 2019 addresses consumer rights, unfair trade practices, misleading advertisements, product liability and consumer dispute redressal. Online sellers and platforms must also examine the Consumer Protection (E-Commerce) Rules, 2020.',
    },
    {
      id: 'b17-52',
      type: 'cards',
      items: [
        {
          title: '1. Accurate Information',
          description:
            'Do not make false or misleading claims about products or services.',
        },
        {
          title: '2. Product Quality',
          description:
            'Supply products that meet applicable legal and contractual requirements.',
        },
        {
          title: '3. Fair Pricing',
          description:
            'Communicate prices and applicable charges transparently.',
        },
        {
          title: '4. Clear Refund and Return Terms',
          description:
            'Explain relevant policies accurately and comply with applicable consumer law.',
        },
        {
          title: '5. Grievance Redressal',
          description: 'Provide appropriate channels for customer complaints.',
        },
        {
          title: '6. Product Liability',
          description:
            'Understand legal responsibilities when defective products or deficient services cause harm.',
        },
      ],
    },

    {
      id: 'b17-53',
      type: 'heading',
      level: 2,
      text: '11. Data Protection and Privacy: Treat Customer Information Responsibly',
    },
    {
      id: 'b17-54',
      type: 'paragraph',
      text: "Modern businesses collect names, phone numbers, email addresses, addresses, account information and purchase history. India's **Digital Personal Data Protection Act, 2023** establishes a legal framework for processing digital personal data (Data Principal, Data Fiduciary, consent, legitimate uses, notice, security safeguards, data breach responsibilities, individual rights and duties of data fiduciaries — check latest commencement notifications and rules).",
    },
    {
      id: 'b17-55',
      type: 'cards',
      items: [
        {
          title: '1. Collect only what you need',
          description: 'Do not collect unnecessary customer information.',
        },
        {
          title: '2. Explain why information is collected',
          description: 'Provide appropriate notices and information.',
        },
        {
          title: '3. Control access',
          description:
            'Only authorised people should access sensitive business and customer information.',
        },
        {
          title: '4. Protect information',
          description:
            'Use suitable technical and organisational safeguards.',
        },
        {
          title: '5. Define retention practices',
          description:
            'Do not retain personal information indefinitely without an appropriate legal basis.',
        },
        {
          title: '6. Handle incidents responsibly',
          description:
            'Prepare procedures for security incidents and applicable breach obligations.',
        },
        {
          title: '7. Respect applicable individual rights',
          description:
            'Provide mechanisms required by the applicable legal framework.',
        },
      ],
    },
    {
      id: 'b17-56',
      type: 'note',
      label: 'DATA PRIVACY INSIGHT',
      text: '**Founder insight:** Customer data is not simply a marketing asset. **It is information that must be handled responsibly and lawfully.**',
    },

    {
      id: 'b17-57',
      type: 'heading',
      level: 2,
      text: '12. Industry-Specific Licences: Different Businesses, Different Rules',
    },
    {
      id: 'b17-58',
      type: 'cards',
      items: [
        {
          title: 'Food Business',
          description:
            'May need to comply with FSSAI requirements, including appropriate registration or licence.',
        },
        {
          title: 'Pharmaceutical Business',
          description:
            'May require drug licences and compliance with the Drugs and Cosmetics Act and applicable rules.',
        },
        {
          title: 'Import and Export Business',
          description:
            'May need an Importer Exporter Code (IEC), customs compliance and applicable approvals.',
        },
        {
          title: 'Manufacturing Business',
          description:
            'Factory/workplace requirements, pollution-control permissions, fire/safety, product standards, local permissions, labour & environmental obligations.',
        },
        {
          title: 'Financial Services Business',
          description:
            'May need to assess RBI, SEBI, IRDAI or other regulatory requirements depending on exact activities.',
        },
        {
          title: 'Education and Digital Learning',
          description:
            'Consumer protection, advertising claims, content ownership, privacy/data protection, payment & refund terms, sector rules.',
        },
      ],
    },
    {
      id: 'b17-59',
      type: 'paragraph',
      text: 'Important lesson: A business registration certificate is not a universal operating licence. Before entering a regulated industry, identify the regulator, applicable laws, licences and ongoing obligations.',
    },

    {
      id: 'b17-60',
      type: 'heading',
      level: 2,
      text: '13. Competition Law: Compete Fairly',
    },
    {
      id: 'b17-61',
      type: 'paragraph',
      text: "India's Competition Act, 2002 protects competition and prevents practices having an appreciable adverse effect on competition: Anti-Competitive Agreements (price-fixing, market allocation, bid-rigging), Abuse of Dominant Position (dominance is not illegal; abuse is), and Combinations (mergers/acquisitions requiring assessment or approval).",
    },
    {
      id: 'b17-62',
      type: 'note',
      label: 'COMPETITION LESSON',
      text: '**Founder lesson:** Build your competitive advantage through **value creation, not unlawful market coordination**.',
    },

    {
      id: 'b17-63',
      type: 'heading',
      level: 2,
      text: '14. Advertising, Branding and Business Claims',
    },
    {
      id: 'b17-64',
      type: 'paragraph',
      text: 'Marketing creates legal exposure when it misleads customers ("India\'s number one product", "Guaranteed to double your income", "100% scientifically proven", "Certified by an international university" without support). Use truthful product descriptions, substantiate objective claims, disclose important conditions, avoid misleading comparisons, respect copyright and image rights, follow influencer/endorsement rules, and avoid deceptive pricing and fake reviews. **A strong brand should build trust through accurate communication.**',
    },

    {
      id: 'b17-65',
      type: 'heading',
      level: 2,
      text: '15. Corporate Governance: How a Business Should Be Managed',
    },
    {
      id: 'b17-66',
      type: 'paragraph',
      text: 'Corporate governance refers to the systems and processes through which a company is directed, controlled and held accountable.',
    },
    {
      id: 'b17-67',
      type: 'cards',
      items: [
        {
          title: 'Shareholders',
          description:
            'Own shares in the company and exercise rights under applicable law and company documents.',
        },
        {
          title: 'Board of Directors',
          description:
            'Provides oversight, participates in important corporate decisions and performs duties under applicable law.',
        },
        {
          title: 'Management',
          description:
            "Runs the company's daily operations and executes business plans.",
        },
        {
          title: 'Auditors',
          description:
            'Perform their role under applicable legal and professional standards.',
        },
      ],
    },
    {
      id: 'b17-68',
      type: 'chips',
      label: 'Good governance practices:',
      items: [
        'Maintain accurate company records',
        'Document important decisions',
        'Separate personal and business finances',
        'Follow approval processes',
        'Disclose conflicts of interest',
        'Proper accounting & audit arrangements',
        'Follow statutory filing requirements',
        'Respect shareholder & stakeholder rights',
      ],
    },

    {
      id: 'b17-69',
      type: 'heading',
      level: 2,
      text: '16. Business Disputes and Legal Risk Management',
    },
    {
      id: 'b17-70',
      type: 'paragraph',
      text: 'Disagreements may arise with customers, employees, co-founders, investors, suppliers, landlords or competitors (Contract, Payment, Employment, Intellectual Property, Consumer, and Shareholder disputes).',
    },
    {
      id: 'b17-71',
      type: 'cards',
      items: [
        {
          title: 'Negotiation',
          description: 'Direct discussions to reach an agreement.',
        },
        {
          title: 'Mediation',
          description:
            'A neutral mediator assists the parties in reaching a voluntary settlement.',
        },
        {
          title: 'Conciliation',
          description:
            'A neutral third party assists in resolving the dispute under the applicable legal framework.',
        },
        {
          title: 'Arbitration',
          description:
            'A neutral arbitrator or tribunal decides the dispute according to the arbitration agreement and applicable law.',
        },
      ],
    },
    {
      id: 'b17-72',
      type: 'paragraph',
      text: 'Business agreements can specify how disputes are notified, whether negotiation/mediation is required first, whether arbitration applies, seat and venue, governing law, and court jurisdiction — carefully drafted to avoid uncertainty.',
    },

    {
      id: 'b17-73',
      type: 'heading',
      level: 2,
      text: '17. Environmental and Social Compliance',
    },
    {
      id: 'b17-74',
      type: 'paragraph',
      text: 'India has environmental laws such as the Environment (Protection) Act, 1986, the Water (Prevention and Control of Pollution) Act, 1974 and the Air (Prevention and Control of Pollution) Act, 1981. Responsible founders understand environmental impact, obtain applicable permissions before starting regulated activities, dispose of waste responsibly, maintain required records, avoid false sustainability claims, review supplier practices, and treat employee safety and community impact seriously.',
    },

    {
      id: 'b17-75',
      type: 'heading',
      level: 2,
      text: '18. Legal Due Diligence: Would an Investor Trust Your Documents?',
    },
    {
      id: 'b17-76',
      type: 'paragraph',
      text: "**Legal due diligence** is the examination of a business's legal position, documents, obligations, risks and compliance history before fundraising, acquisition or expansion.",
    },
    {
      id: 'b17-77',
      type: 'table',
      headers: ['Area', 'Example documents'],
      rows: [
        ['Incorporation', 'Certificate, MoA, AoA'],
        ['Ownership', 'Shareholding records, shareholder agreements'],
        ['Governance', 'Board minutes, resolutions, statutory registers'],
        ['Finance', 'Audited financial statements, relevant tax records'],
        [
          'Contracts',
          'Customer, supplier, employment and lease agreements',
        ],
        [
          'Intellectual Property',
          'Trademark, patent and copyright records; IP assignments',
        ],
        [
          'Employment',
          'Employment terms and applicable statutory records',
        ],
        ['Compliance', 'Licences, registrations, filings and returns'],
        ['Disputes', 'Legal notices, claims and litigation records'],
        ['Data', 'Privacy policies, relevant contracts and security practices'],
      ],
    },
    {
      id: 'b17-78',
      type: 'paragraph',
      text: '**Founder insight:** Investors do not evaluate only your product and revenue. They also examine whether the business is legally and operationally prepared for investment.',
    },

    {
      id: 'b17-79',
      type: 'heading',
      level: 2,
      text: '19. The Founder’s Legal Compliance System',
    },
    {
      id: 'b17-80',
      type: 'flow',
      title: 'Seven-Step Legal Compliance System',
      steps: [
        { label: '1. Identify Applicable Laws' },
        { label: '2. Identify Required Registrations' },
        { label: '3. Assign Responsibility' },
        { label: '4. Set Deadlines' },
        { label: '5. Maintain Evidence' },
        { label: '6. Review Changes' },
        { label: '7. Seek Professional Advice' },
      ],
    },
    {
      id: 'b17-81',
      type: 'table',
      headers: ['Compliance area', 'Responsible person', 'Review frequency'],
      rows: [
        [
          'Corporate filings',
          'Company Secretary / authorised professional',
          'As prescribed',
        ],
        ['GST obligations', 'Finance team / CA', 'As applicable'],
        [
          'Employment compliance',
          'HR / authorised professional',
          'Regularly',
        ],
        ['Licence renewals', 'Operations manager', 'Before expiry'],
        [
          'Contracts',
          'Management / legal counsel',
          'Before signing and when changed',
        ],
        [
          'IP protection',
          'Founder / IP professional',
          'At creation and periodically',
        ],
        ['Data protection', 'Designated responsible team', 'Ongoing'],
      ],
    },
    {
      id: 'b17-82',
      type: 'paragraph',
      text: 'The frequencies shown are planning categories, not statutory filing deadlines. Actual due dates must be verified for the particular business.',
    },

    {
      id: 'b17-83',
      type: 'heading',
      level: 2,
      text: '20. Learn From Real Business Situations',
    },
    {
      id: 'b17-84',
      type: 'example',
      company: 'Coca-Cola',
      title: 'Case A — Coca-Cola: Protecting Brand Identity',
      text: 'A recognisable brand is a major business asset. Trademark protection helps businesses distinguish their products and services and take action against certain unauthorised uses. Lesson: Brand building should go together with brand protection — do not invest years in a brand without checking whether you can legally use and protect its identity.',
    },
    {
      id: 'b17-85',
      type: 'example',
      company: 'Microsoft',
      title: 'Case B — Microsoft: Intellectual Property as a Business Asset',
      text: 'Technology companies rely on intellectual property such as software, patents, trademarks and confidential know-how. Lesson: Your code, designs, product documentation and proprietary technology should have clear ownership and protection arrangements — do not assume paying a contractor automatically resolves every IP ownership question.',
    },
    {
      id: 'b17-86',
      type: 'example',
      company: 'Infosys',
      title: 'Case C — Infosys: Governance and Corporate Discipline',
      text: 'Large publicly listed companies operate under extensive governance, disclosure and accountability requirements. Lesson: Smaller businesses may not need the same governance structure as a listed company, but accurate records, clear authority, responsible decisions and accountability should begin early.',
    },
    {
      id: 'b17-87',
      type: 'example',
      company: 'E-commerce Startup',
      title: 'Case D — A Small E-commerce Startup',
      text: 'An online business selling electronic accessories uses an unchecked brand name, has no clear refund policy, lacks a proper privacy approach, makes unsupported ad claims, and has undocumented supplier agreements. As it grows, each weakness creates a different legal risk. Lesson: Legal readiness should grow alongside the business.',
    },

    {
      id: 'b17-88',
      type: 'heading',
      level: 2,
      text: '21. The EPEEX L.E.G.A.L. Framework',
    },
    {
      id: 'b17-89',
      type: 'cards',
      items: [
        {
          title: 'L — Legal Structure',
          description:
            'Select and maintain the appropriate business entity and ownership structure.',
        },
        {
          title: 'E — Agreements',
          description:
            'Document relationships with co-founders, customers, employees, suppliers and partners.',
        },
        {
          title: 'G — Governance',
          description:
            'Maintain accountability, records, approvals and responsible decision-making.',
        },
        {
          title: 'A — Applicable Compliance',
          description:
            'Identify registrations, licences, tax obligations and industry-specific requirements.',
        },
        {
          title: 'L — Legal Protection',
          description:
            'Protect intellectual property, customer information, confidential material and contractual rights.',
        },
      ],
    },

    {
      id: 'b17-90',
      type: 'heading',
      level: 2,
      text: 'FOUNDER CHALLENGE — The Legal Readiness Audit',
    },
    {
      id: 'b17-91',
      type: 'callout',
      variant: 'application',
      title: 'Founder Challenge — Nexora Technologies Legal Readiness Audit',
      text: 'Imagine you are building Nexora Technologies Private Limited, an Indian cloud-based software startup with two co-founders, five employees, one freelance software developer, 500 registered customers, a monthly subscription model, a website/mobile app, and plans to raise external investment — without organised legal documentation.\n\n• Task 1 — Entity and Ownership: Why Private Limited suits Nexora, incorporation & ownership documents to verify, and why a co-founder agreement is needed.\n• Task 2 — Contract Management: List at least five agreements (parties, coverage, and business risk addressed).\n• Task 3 — Intellectual Property Audit: Audit brand name, logo, software code, website content, product design, and confidential business info.\n• Task 4 — Employee and Workplace Compliance: Employment terms, wages, social security, workplace safety, and POSH (identify what must be checked).\n• Task 5 — Customer and Data Protection: Checklist for customer terms, privacy info, data access controls, security, complaints, and refund/cancellation terms.\n• Task 6 — Compliance Calendar: Tracker with obligation, authority, responsible person, deadline/frequency, required evidence, and status.\n• Task 7 — Investor Due Diligence: List of documents Nexora should organise before investment discussions.\n\nFinal deliverable: "Nexora Technologies — Legal & Compliance Readiness Report" (covering all 7 tasks + five major legal risks and recommended actions). Note: This is an educational exercise; verify actual legal, tax, and regulatory decisions with qualified professionals.',
    },

    {
      id: 'b17-92',
      type: 'heading',
      level: 2,
      text: 'A FINAL MESSAGE FROM SATYAJIT DAS',
    },
    {
      id: 'b17-93',
      type: 'paragraph',
      text: 'Founder, there is one thing I want you to understand. Building a business is not only about creating something valuable. It is also about protecting what you create. Your brand deserves protection. Your customers deserve transparency. Your employees deserve fair treatment. Your partners deserve clear agreements. Your investors deserve accurate information. And your business deserves a legal foundation that supports its growth.',
    },
    {
      id: 'b17-94',
      type: 'paragraph',
      text: 'Do not treat legal compliance as paperwork that slows you down. Treat it as part of professional business management. A founder who understands legal responsibilities can make better decisions, avoid preventable mistakes and build stronger relationships with customers, employees, partners and investors. You do not have to know every section of every Act. But you must know when a legal issue exists, why it matters and which qualified professional can help you address it.',
    },
    {
      id: 'b17-95',
      type: 'note',
      label: "SATYAJIT DAS'S MESSAGE",
      text: '**Build boldly, but build responsibly. Protect your business before a problem becomes a crisis.**',
    },
    {
      id: 'b17-96',
      type: 'paragraph',
      text: "I'll see you in the next module, Founder!",
    },
  ],
  summary: [
    'Why legal awareness is important for every founder.',
    'How different business structures work in India.',
    'How business incorporation and registration take place.',
    'Why the Indian Contract Act matters.',
    'What makes an agreement legally enforceable.',
    'Why co-founder agreements and ownership clarity matter.',
    'How trademarks, copyrights, patents, designs and trade secrets differ.',
    'Why employee agreements and workplace compliance are important.',
    'How POSH supports a safer workplace.',
    'Why GST, income tax and business records require attention.',
    'How consumer protection laws influence customer-facing businesses.',
    'Why privacy and data protection matter in digital businesses.',
    'Why industry-specific licences cannot be ignored.',
    'How competition law supports fair markets.',
    'Why advertising claims must be accurate.',
    'How corporate governance creates accountability.',
    'How businesses can prepare for legal disputes.',
    'Why environmental and social responsibilities matter.',
    'How legal due diligence affects investment readiness.',
    'How to build a practical compliance management system.',
  ],
  references: [],
};
