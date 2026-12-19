import type { Lesson } from '@/types';

export const MODULE_17_LESSON_01: Partial<Lesson> = {
  title: 'Understanding Business Law, Legal Structures & Regulatory Compliance',
  description:
    'Navigate Indian business structures (Sole Proprietorship, Partnership, LLP, OPC, Pvt Ltd, Public Ltd), MCA SPICe+ incorporation, industry licences (Drugs & Cosmetics, FSSAI), GST & TDS, contracts & NDAs, IPR, Labour Codes & POSH, Consumer Protection, DPDP Act/Rules, and the EPEEX L.E.G.A.L. Framework.',
  readingTime: 28,
  contentBlocks: [
    {
      id: 'm17-l1-obj',
      type: 'objectives',
      items: [
        'Explain the importance of business law and regulatory compliance.',
        'Differentiate major business structures available in India.',
        'Understand business registration and licensing requirements.',
        'Identify the legal foundations of commercial contracts.',
        'Recognise important taxation and GST responsibilities.',
        'Understand employment, intellectual property and consumer protection laws.',
        'Identify privacy and data protection responsibilities.',
        'Prepare a basic legal compliance checklist for a new business.',
      ],
    },

    // Introduction
    {
      id: 'm17-l1-intro-h',
      type: 'heading',
      level: 2,
      text: 'Introduction',
    },
    {
      id: 'm17-l1-intro-p1',
      type: 'paragraph',
      text: "**Hi Founder! I'm Satyajit Das, and welcome back to EPEEX.** Imagine you've developed a great business idea, found customers, created your product, hired a small team and started generating revenue. Everything looks promising—until one day your business name conflicts with another registered brand, a customer disputes your refund policy, an employee complains about unpaid wages, and tax records are missing. Suddenly, your biggest problem isn't marketing, sales or competition—it's legal compliance.",
    },
    {
      id: 'm17-l1-intro-note',
      type: 'note',
      label: 'Core Principle',
      text: '**A business is not legally strong simply because it makes money. It becomes stronger when it operates responsibly, protects its rights and fulfils its obligations.** Let’s understand how this works in India.',
    },

    // 1. What Is Business Law?
    {
      id: 'm17-l1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. What Is Business Law?',
    },
    {
      id: 'm17-l1-s1-p1',
      type: 'paragraph',
      text: 'Business law refers to the legal rules and regulations governing how businesses are established, operated, managed and closed—influencing starting a company, hiring employees, purchasing materials, signing agreements, selling products/services, collecting customer data, protecting IP, paying taxes, and resolving disputes. Even a simple ₹20,000/month social-media agency contract immediately raises legal questions: deliverables, payment timing, ownership of designs/videos, revision limits, cancellation terms, and confidentiality.',
    },
    {
      id: 'm17-l1-s1-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Legal identity:** Establishes the recognised form under which your business operates.',
        '**Protection:** Protects business assets, brand, intellectual property and contractual rights.',
        '**Trust:** Builds confidence among customers, suppliers, employees and investors.',
        '**Risk reduction:** Reduces penalties, disputes and operational interruptions.',
        '**Accountability:** Establishes responsibilities between the business, owners, employees and stakeholders.',
      ],
    },

    // 2. Choosing the Right Business Structure in India
    {
      id: 'm17-l1-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Choosing the Right Business Structure in India',
    },
    {
      id: 'm17-l1-s2-list',
      type: 'list',
      style: 'bullet',
      items: [
        "**A. Sole Proprietorship:** One owner, simple setup, full control, profits belong to proprietor, but **generally unlimited personal liability**—personal assets may be exposed if debts go unpaid. Suitable for small shops, consultants, freelancers.",
        '**B. Partnership Firm:** Two or more partners sharing ownership and profits under a written **partnership deed** (capital, profit share, roles, decision-making, exit). Traditional partnerships generally carry personal liability.',
        '**C. Limited Liability Partnership (LLP):** Governed by the **Limited Liability Partnership Act, 2008**. Separate legal entity, limited liability (subject to law), flexible internal management, prescribed filing requirements.',
        '**D. One Person Company (OPC):** Governed by the **Companies Act, 2013**. One member, separate legal entity, limited liability (subject to law), formal corporate compliance.',
        '**E. Private Limited Company:** Separate legal entity owned by shareholders and managed by directors. Limited liability, able to issue shares and raise equity investment legally, more formal compliance and reporting—ideal for growing startups.',
        '**F. Public Limited Company:** Can raise capital from the public (and list on stock exchanges), involving extensive governance, disclosure and regulatory obligations.',
      ],
    },
    {
      id: 'm17-l1-s2-table',
      type: 'table',
      headers: ['Structure', 'Ownership', 'Liability', 'General Suitability'],
      rows: [
        ['Sole Proprietorship', 'One individual', 'Generally unlimited', 'Small individual business'],
        ['Partnership', 'Two or more partners', 'Generally unlimited for traditional partners', 'Shared small business'],
        ['LLP', 'Two or more partners', 'Limited, subject to law', 'Professional or partner-led business'],
        ['OPC', 'One member', 'Limited, subject to law', 'Individual entrepreneur'],
        ['Private Limited', 'Shareholders', 'Limited, subject to law', 'Growing startup'],
        ['Public Limited', 'Public shareholders may participate', 'Limited, subject to law', 'Larger businesses'],
      ],
    },
    {
      id: 'm17-l1-s2-note',
      type: 'note',
      variant: 'amber',
      label: 'Founder Insight',
      text: 'Never choose a business structure simply because someone says it sounds the most professional. Think about **ownership, personal risk, fundraising, management, future expansion and compliance costs.**',
    },

    // 3. Business Registration
    {
      id: 'm17-l1-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Business Registration: From Idea to Legal Existence',
    },
    {
      id: 'm17-l1-s3-p1',
      type: 'paragraph',
      text: "For companies incorporated in India, the **Ministry of Corporate Affairs (MCA)** provides the electronic **SPICe+** system supporting company incorporation, DIN applications, PAN/TAN allocation, and linked registrations:",
    },
    {
      id: 'm17-l1-s3-flow',
      type: 'flow',
      title: 'Simplified Company Incorporation Journey (MCA SPICe+)',
      steps: [
        { label: '1. Select Name', detail: 'Choose a distinctive name; check existing company names and trademarks.' },
        { label: '2. Prepare Docs', detail: 'Prepare Memorandum of Association (MOA) and Articles of Association (AOA).' },
        { label: '3. Digital Formalities', detail: 'Obtain Digital Signature Certificates (DSCs) and complete electronic forms.' },
        { label: '4. Submit Application', detail: 'File the relevant documents through the MCA system.' },
        { label: '5. Receive Certificate', detail: 'Get Certificate of Incorporation and Corporate Identification Number (CIN).' },
        { label: '6. Post-Incorporation', detail: 'Open bank account, keep statutory registers, accounts, tax registrations & filings.' },
      ],
    },
    {
      id: 'm17-l1-s3-p2',
      type: 'paragraph',
      text: '**Remember: Incorporation is the beginning of compliance, not the end of it.**',
    },

    // 4. Registrations, Licences and Permissions
    {
      id: 'm17-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Registrations, Licences and Permissions',
    },
    {
      id: 'm17-l1-s4-p1',
      type: 'paragraph',
      text: 'Company registration alone does not authorise every business activity. Different industries require specific licences or approvals:',
    },
    {
      id: 'm17-l1-s4-table',
      type: 'table',
      headers: ['Business Activity', 'Possible Requirement'],
      rows: [
        ['General company operations', 'MCA incorporation, where applicable'],
        ['Taxable goods or services', 'GST registration, when legally required'],
        ['Food manufacturing or selling', 'FSSAI licence or registration, as applicable'],
        ['Pharmaceutical manufacturing or sale', 'Applicable drug licences and regulatory permissions'],
        ['Import and export', 'Importer Exporter Code (IEC), where required'],
        ['Shops and commercial establishments', 'Applicable state-level registration or compliance'],
        ['Certain factories or industrial operations', 'Applicable industrial, safety and environmental approvals'],
      ],
    },
    {
      id: 'm17-l1-s4-p2',
      type: 'paragraph',
      text: '**Example — Starting a Pharmaceutical Business:** Registration alone does not authorise selling medicines. You must comply with the **Drugs and Cosmetics Act, 1940** and **Drugs Rules, 1945**, covering appropriate drug sale licence, qualified/registered pharmacist requirements, proper storage conditions, purchase/sale records, prescription/restricted-drug handling, and labelling standards. **Founder lesson:** Before entering a regulated industry, understand its regulatory environment before investing heavily.',
    },

    // 5. Taxation and GST
    {
      id: 'm17-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Understanding Taxation and GST',
    },
    {
      id: 'm17-l1-s5-compare',
      type: 'compare',
      leftTitle: 'A. Direct Taxes',
      leftItems: [
        'Imposed directly on income or profits of the person or entity.',
        'Examples: Income tax and corporate income tax, based on legal structure.',
      ],
      rightTitle: 'B. Indirect Taxes (GST)',
      rightItems: [
        'Goods and Services Tax — destination-based consumption tax on taxable supplies.',
        'Components: CGST (Central), SGST (State), IGST (Integrated).',
      ],
    },
    {
      id: 'm17-l1-s5-f1',
      type: 'formula',
      label: 'Illustrative GST Calculation (Assumed 18% Rate — Check Current CBIC Rules)',
      lines: [
        {
          label: 'Service value ₹10,000 + 18% GST ₹1,800',
          expression: 'Total Invoice Value = ₹10,000 + ₹1,800 = ₹11,800',
          tone: 'blue',
        },
      ],
    },
    {
      id: 'm17-l1-s5-list',
      type: 'list',
      style: 'numbered',
      items: [
        'Obtain GST registration when legally required (depends on turnover, supply type, location & compulsory rules—not every small business has the same threshold).',
        'Issue compliant tax invoices.',
        'Maintain sales and purchase records.',
        'Report taxable supplies and file applicable GST returns.',
        'Pay tax within prescribed deadlines.',
        'Maintain documentation for input tax credit claims, where eligible.',
        '**C. TDS (Tax Deducted at Source):** Deduct tax at applicable rates on specified payments (salaries, professional fees, rent, contractors), deposit with government, report and issue certificates.',
      ],
    },
    {
      id: 'm17-l1-s5-note',
      type: 'note',
      variant: 'amber',
      label: 'Remember',
      text: '**Tax collected is not automatically business income.** Money collected or deducted on behalf of the government must be handled according to applicable tax rules.',
    },

    // 6. Contracts
    {
      id: 'm17-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Contracts: The Foundation of Business Agreements',
    },
    {
      id: 'm17-l1-s6-p1',
      type: 'paragraph',
      text: 'In India, the **Indian Contract Act, 1872** governs contracts—customer, supplier, employment, partnership, service, NDA, and distribution agreements. Seven essential elements of a valid contract: **(1) Offer**, **(2) Acceptance**, **(3) Lawful consideration**, **(4) Capacity**, **(5) Free consent** (no coercion, undue influence, fraud, misrepresentation, or relevant mistake), **(6) Lawful object**, and **(7) Legal enforceability**.',
    },
    {
      id: 'm17-l1-s6-p2',
      type: 'paragraph',
      text: '**Example — Website Development Contract (MERO, ₹25,000):** Clearly specify project scope, pages & features, payment schedule, delivery timeline, revision limits, client responsibilities, ownership of code & design, third-party licence costs, maintenance/support, confidentiality, termination, and dispute resolution. Written agreements prevent scope-creep disputes.',
    },
    {
      id: 'm17-l1-s6-p3',
      type: 'paragraph',
      text: '**What is an NDA?** A **Non-Disclosure Agreement** protects confidential information shared with external developers or partners—though its wording and scope matter. **Founder principle:** Do not rely on verbal promises when meaningful money, IP or confidential info is involved.',
    },

    // 7. Intellectual Property Rights (IPR)
    {
      id: 'm17-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Intellectual Property Rights: Protect What You Create',
    },
    {
      id: 'm17-l1-s7-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**A. Trademark:** Distinguishes goods/services—brand names, logos, words, symbols, distinctive visual/sound elements (e.g., Nike name and Swoosh). Search before choosing a name.',
        '**B. Copyright:** Protects qualifying original creative expression (writing, photos, videos, music, illustrations, software code)—**protects expression, not the general idea itself.**',
        '**C. Patent:** Protects qualifying inventions meeting novelty, inventive step, and industrial applicability (not every business idea or ordinary software concept is patentable).',
        '**D. Industrial Design:** Protects visual features of an article (shape, configuration, pattern, ornamentation) where legal conditions are met.',
      ],
    },
    {
      id: 'm17-l1-s7-note',
      type: 'note',
      label: 'Important Ownership Rule',
      text: '**Paying someone to create a logo, software or website does not always settle every question of ownership.** Your written agreement should clearly address intellectual property rights.',
    },

    // 8. Employment Law & Labour Codes
    {
      id: 'm17-l1-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Employment Law and Responsibilities Towards Workers',
    },
    {
      id: 'm17-l1-s8-p1',
      type: 'paragraph',
      text: "Hiring creates obligations around wages, employment terms, working conditions, safety, social security, leave/hours, harassment prevention, and termination. **India's four Labour Codes** were brought into effect from **21 November 2025** (Central Rules notified in May 2026; check applicable state rules):",
    },
    {
      id: 'm17-l1-s8-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Code on Wages, 2019:** Minimum wages, payment of wages and bonus provisions.',
        '**Industrial Relations Code, 2020:** Industrial relations, trade unions, standing orders and industrial disputes.',
        '**Code on Social Security, 2020:** Framework for social security protections and schemes.',
        '**Occupational Safety, Health and Working Conditions Code, 2020:** Workplace safety, health and working conditions.',
      ],
    },
    {
      id: 'm17-l1-s8-p2',
      type: 'paragraph',
      text: 'When hiring your first developers, establish written terms, roles, salary arrangements, confidentiality, IP ownership, workplace policies, and statutory registrations. Also comply with the **POSH Act, 2013** (*Prevention of Sexual Harassment of Women at Workplace*) covering workplace policies, complaint procedures, and Internal Committee requirements.',
    },

    // 9. Consumer Protection
    {
      id: 'm17-l1-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Consumer Protection and Fair Business Practices',
    },
    {
      id: 'm17-l1-s9-p1',
      type: 'paragraph',
      text: "India's **Consumer Protection Act, 2019** covers consumer rights, unfair trade practices, misleading ads (e.g., claiming *\"Complete this course and become a guaranteed millionaire in 6 months\"* creates legal risk), product liability, and dispute redressal. The **Consumer Protection (E-Commerce) Rules, 2020** cover seller info, descriptions, pricing transparency, refund/return policies, grievance redressal, and fair trade practices. **Founder insight: A strong brand does not need false promises.**",
    },

    // 10. Data Protection & Privacy
    {
      id: 'm17-l1-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Data Protection and Customer Privacy (DPDP Framework)',
    },
    {
      id: 'm17-l1-s10-p1',
      type: 'paragraph',
      text: "India's **Digital Personal Data Protection Act, 2023** and **DPDP Rules, 2025** govern digital personal data—defining the **Data Principal** (the individual), **Data Fiduciary** (the entity deciding purpose/means of processing), and **Consent** (a legally recognised basis subject to the Act). Note that the Act and Rules have phased commencement dates—check the current schedule.",
    },
    {
      id: 'm17-l1-s10-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Consent and transparency:** People should understand how their data is used.',
        '**Purpose limitation:** Collect and use data only for legitimate specified purposes.',
        '**Data minimisation:** Do not collect unnecessary information.',
        '**Accuracy:** Take appropriate steps to keep data accurate.',
        '**Storage limitation:** Do not retain personal data indefinitely without a valid basis.',
        '**Security safeguards:** Protect information against unauthorised access and misuse.',
        '**Accountability:** Take responsibility for compliance.',
      ],
    },

    // 11. Consequences of Non-Compliance
    {
      id: 'm17-l1-s11-h',
      type: 'heading',
      level: 2,
      text: '11. What Happens When a Business Breaks the Law?',
    },
    {
      id: 'm17-l1-s11-p1',
      type: 'paragraph',
      text: 'Consequences may include monetary penalties, interest and extra tax liabilities, licence suspension/cancellation, civil disputes, contractual claims, regulatory investigations, criminal liability where provided by law, and lasting reputation damage. Compliance is not mere paperwork—it protects your long-term ability to operate.',
    },

    // 12. Building a Business Compliance System
    {
      id: 'm17-l1-s12-h',
      type: 'heading',
      level: 2,
      text: '12. Building a Business Compliance System (EPEEX L.E.G.A.L.)',
    },
    {
      id: 'm17-l1-s12-flow',
      type: 'flow',
      title: 'The EPEEX L.E.G.A.L. Framework',
      steps: [
        { label: 'L — Legal Structure', detail: 'Choose the right business form; understand ownership & liability.' },
        { label: 'E — Establishment', detail: 'Complete applicable registration, licences & permissions.' },
        { label: 'G — Governance', detail: 'Define responsibilities, records & decision-making processes.' },
        { label: 'A — Agreements', detail: 'Use clear written contracts with customers, staff, suppliers & partners.' },
        { label: 'L — Laws & Liabilities', detail: 'Monitor tax, labour, IP, consumer, privacy & sector obligations.' },
      ],
    },
    {
      id: 'm17-l1-s12-table',
      type: 'table',
      headers: ['Compliance Area', 'What to Review'],
      rows: [
        ['Business structure', 'Proprietorship, partnership, LLP or company'],
        ['Registration', 'Applicable registration and incorporation'],
        ['Licences', 'Industry-specific permissions'],
        ['Taxation', 'Income tax, GST, TDS, as applicable'],
        ['Contracts', 'Customer, supplier and employee agreements'],
        ['Employment', 'Wages, workplace policies and statutory obligations'],
        ['Intellectual property', 'Trademark, copyright, patent or design rights'],
        ['Consumer protection', 'Fair advertising and grievance handling'],
        ['Data protection', 'Privacy, security and applicable DPDP obligations'],
        ['Records', 'Accounts, invoices, statutory registers and filings'],
      ],
    },
    {
      id: 'm17-l1-s12-p1',
      type: 'paragraph',
      text: 'Maintain a **compliance calendar** tracking what must be filed/renewed, deadline, owner, required documents, and whether professional review is needed.',
    },

    // 13. Real-World Founder Scenario
    {
      id: 'm17-l1-s13-h',
      type: 'heading',
      level: 2,
      text: '13. A Real-World Founder Scenario',
    },
    {
      id: 'm17-l1-s13-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Ownership:** Three founders contributing unequal money/time—choose structure and document ownership, voting and exits.',
        '**Brand:** Check name conflicts and trademarks before spending on logos, website and ads.',
        '**Customers:** App collects names, emails and learning activity—evaluate privacy and DPDP responsibilities.',
        '**Revenue:** Monthly subscriptions—check income tax, GST and TDS applicability.',
        '**Employees:** Hire developers/marketers—establish written terms, workplace obligations and IP ownership.',
      ],
    },

    // 14. Your Founder Challenge
    {
      id: 'm17-l1-ch-h',
      type: 'heading',
      level: 2,
      text: '14. Your Founder Challenge — Build a Legal Foundation',
    },
    {
      id: 'm17-l1-ch-p1',
      type: 'paragraph',
      text: 'Imagine starting an Indian subscription-based digital learning platform with two co-founders. Prepare a **Business Legal Foundation Plan**:',
    },
    {
      id: 'm17-l1-ch-list',
      type: 'list',
      style: 'numbered',
      items: [
        '**Task 1 — Choose the structure:** Partnership, LLP, or Private Limited Company—justify via ownership, liability, investment & compliance.',
        '**Task 2 — Identify registrations:** List registrations and permissions to check before launching.',
        '**Task 3 — Prepare agreements:** Identify at least 5 agreements/legal documents needed.',
        '**Task 4 — Protect your brand:** Explain how to check & protect name, logo, software, and content.',
        '**Task 5 — Protect customer information:** List personal data collected and responsible management steps.',
        '**Task 6 — Create a compliance calendar:** Table with compliance area, owner, deadline, and required docs.',
        '**Final Question:** Would you rather invest time/money building a proper legal foundation today, or risk paying far more fixing preventable legal problems later?',
      ],
    },

    // 15. Recommended Books & Official Resources
    {
      id: 'm17-l1-ref-h',
      type: 'heading',
      level: 2,
      text: '15. Recommended Books & Official Indian Resources',
    },
    {
      id: 'm17-l1-ref-list',
      type: 'list',
      style: 'bullet',
      items: [
        '**Books:** *Business Law Today* (Roger LeRoy Miller), *Business Law* (Robert W. Emerson), *The Legal Environment of Business* (Frank B. Cross & Roger LeRoy Miller).',
        '**Official Indian Resources:** Ministry of Corporate Affairs (MCA), CBIC (GST), IP India (trademarks/IP), Ministry of Labour & Employment (Labour Codes), MeitY (DPDP), Department of Consumer Affairs.',
      ],
    },

    // Final Thought
    {
      id: 'm17-l1-final-h',
      type: 'heading',
      level: 2,
      text: 'Final Thought',
    },
    {
      id: 'm17-l1-final-note',
      type: 'note',
      variant: 'amber',
      label: 'Founder Takeaway · Satyajit Das',
      text: 'Starting requires courage; building requires discipline; surviving and earning trust requires responsibility. You do not need to memorise every legal provision—just recognise when a decision has legal consequences and involve a qualified professional. **A smart entrepreneur does not wait for a legal problem to learn the law. A smart entrepreneur prepares before the problem arrives.**',
    },
  ],
  summary: [
    'Business law establishes legal identity, protects assets and IP, builds stakeholder trust, reduces penalty risk, and enforces accountability.',
    'Choose Indian business structures (Sole Proprietorship, Partnership, LLP, OPC, Private Limited, Public Limited) by liability, ownership, fundraising, and compliance—not prestige.',
    'Company incorporation via MCA SPICe+ is the beginning of compliance, not the end; regulated sectors (food, pharma, import/export) require separate licences such as FSSAI or Drugs & Cosmetics approvals.',
    'Understand direct taxes, GST (CGST/SGST/IGST—collected tax is not business income), and TDS obligations using current CBIC rules.',
    'Put meaningful business deals, scope, payment schedules, confidentiality (NDAs), and IP ownership into clear written contracts under the Indian Contract Act, 1872.',
    'Protect brand and creations via Trademark, Copyright (expression, not ideas), Patent, and Design rights, and comply with India’s four Labour Codes (effective 21 Nov 2025), POSH, Consumer Protection Act 2019, and DPDP Act/Rules.',
    'Use the EPEEX L.E.G.A.L. Framework and a maintained compliance calendar to stay proactive before problems arise.',
  ],
  references: [],
};
