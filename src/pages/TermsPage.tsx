import React from 'react';
import { ArrowLeft, FileText, Mail, Shield } from 'lucide-react';
import { Link } from 'react-router-dom';
import { AppShell } from '@/components/layout/AppShell';

export const TERMS_VERSION = '2026-12-24';

interface TermsSection {
  number: number;
  title: string;
  content: React.ReactNode;
}

const SupportEmailLink: React.FC = () => (
  <a
    href="mailto:epeexofficial@gmail.com"
    className="font-semibold text-[#FF5A5F] hover:underline"
  >
    epeexofficial@gmail.com
  </a>
);

const SECTIONS: TermsSection[] = [
  {
    number: 1,
    title: 'Introduction and Acceptance',
    content: (
      <>
        <p>Welcome to EPEEX.</p>
        <p>
          EPEEX is an online entrepreneurship education platform designed to help individuals
          understand business, develop entrepreneurial thinking, explore business opportunities,
          and learn practical business execution.
        </p>
        <p>
          These Terms &amp; Conditions govern your access to and use of the EPEEX website,
          application, educational materials, courses, membership plans, business resources, and
          related services.
        </p>
        <p>
          By accessing, registering for, or using EPEEX, you acknowledge that you have read,
          understood, and agreed to these Terms &amp; Conditions.
        </p>
        <p>
          If you do not agree with any part of these terms, please discontinue using the platform.
        </p>
      </>
    ),
  },
  {
    number: 2,
    title: 'About EPEEX',
    content: (
      <>
        <p>EPEEX is an independent entrepreneurship education platform.</p>
        <p>
          Our objective is to provide structured learning and practical business knowledge through
          educational modules, business examples, case studies, strategic frameworks, and
          execution-oriented resources.
        </p>
        <p>EPEEX may provide:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Entrepreneurship education.</li>
          <li>Business fundamentals and strategic learning.</li>
          <li>A structured 24-module entrepreneurship curriculum.</li>
          <li>A 12-week learning roadmap.</li>
          <li>Educational summaries and practice quizzes.</li>
          <li>Business cases and venture playbooks.</li>
          <li>Business Ideas (BI) and related execution resources.</li>
          <li>Business communication and professional learning.</li>
          <li>Other educational resources introduced in the future.</li>
        </ul>
        <p>
          EPEEX is an educational platform and does not operate as a university, government
          institution, financial institution, investment advisor, or professional consulting firm.
        </p>
      </>
    ),
  },
  {
    number: 3,
    title: 'Eligibility and User Responsibility',
    content: (
      <>
        <p>By using EPEEX, you confirm that:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>You provide accurate and truthful registration information.</li>
          <li>You have the legal capacity to accept these terms.</li>
          <li>
            If you are under 18 years of age, you use the platform with appropriate parental or
            guardian involvement and any legally required consent.
          </li>
          <li>You will use the platform for lawful educational purposes.</li>
          <li>You will not misuse, exploit, or interfere with platform services.</li>
        </ul>
        <p>Users are responsible for maintaining the accuracy of their account information.</p>
      </>
    ),
  },
  {
    number: 4,
    title: 'Account Registration and Security',
    content: (
      <>
        <p>Some EPEEX features may require account registration.</p>
        <p>Users are responsible for:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Maintaining the confidentiality of their login credentials.</li>
          <li>Protecting access to their accounts.</li>
          <li>Providing accurate account information.</li>
          <li>Not sharing their accounts with unauthorized individuals.</li>
          <li>Informing EPEEX if they suspect unauthorized account access.</li>
        </ul>
        <p>
          Each account is intended for individual use unless EPEEX expressly permits otherwise.
        </p>
        <p>
          EPEEX reserves the right to investigate suspicious account activity and restrict access
          where necessary to protect users and platform security.
        </p>
      </>
    ),
  },
  {
    number: 5,
    title: 'Free Membership and EPEEX Pro',
    content: (
      <>
        <p>EPEEX may provide both free and paid educational access.</p>
        <div className="space-y-2 pt-1">
          <h3 className="font-display text-sm font-bold text-[#0F1E3E]">Free Access</h3>
          <p>
            Free users may access the features and educational content designated as free within the
            platform.
          </p>
          <p>The current course access structure includes:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Course overview.</li>
            <li>Entrepreneurship Modules 01–02.</li>
            <li>Other features specifically designated as free.</li>
          </ul>
        </div>
        <div className="space-y-2 pt-2">
          <h3 className="font-display text-sm font-bold text-[#0F1E3E]">EPEEX Pro</h3>
          <p>
            EPEEX Pro is a paid membership that provides access to additional educational resources.
          </p>
          <p>The currently displayed membership price is:</p>
          <p className="font-semibold text-[#0F1E3E]">₹89 per 4-month membership period.</p>
          <p>EPEEX Pro may include:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Full access to all 24 entrepreneurship modules.</li>
            <li>The complete 12-week learning roadmap.</li>
            <li>Lesson summaries and practice quizzes.</li>
            <li>Learning progress and bookmarks.</li>
            <li>Business cases and venture playbooks.</li>
            <li>India-specific business structures and compliance education.</li>
            <li>Other features expressly included in the Pro membership.</li>
          </ul>
          <p>
            The exact benefits available to a subscriber will be those displayed at the time of
            purchase.
          </p>
          <p>
            EPEEX may introduce additional benefits, modify features, or improve educational
            resources over time.
          </p>
        </div>
      </>
    ),
  },
  {
    number: 6,
    title: 'Membership Duration and Renewal',
    content: (
      <>
        <p>EPEEX Pro currently provides a 4-month membership period.</p>
        <p>Membership access begins after successful payment verification and activation.</p>
        <p>The following conditions apply:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Membership validity is calculated from the activation date.</li>
          <li>Access may expire after the applicable membership period.</li>
          <li>
            Renewal requires a new successful payment or an explicitly authorized recurring payment
            arrangement.
          </li>
          <li>
            EPEEX will not treat a payment as recurring unless the applicable payment arrangement
            has been clearly disclosed and authorized.
          </li>
          <li>Users should review their membership status before purchasing another membership.</li>
          <li>
            Changes in membership pricing will not retroactively change an already completed
            purchase.
          </li>
          <li>Membership activation and expiry are subject to verified payment records.</li>
        </ul>
      </>
    ),
  },
  {
    number: 7,
    title: 'Payments and Payment Processing',
    content: (
      <>
        <p>
          EPEEX may use UPI QR or other authorized payment service providers to process membership
          payments.
        </p>
        <p>By making a payment, you acknowledge that:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>You are authorized to use the selected payment method.</li>
          <li>Payment information may be processed by the payment service provider.</li>
          <li>Payment verification may occur through secure server-side payment verification.</li>
          <li>
            A successful payment initiation does not necessarily mean membership has been activated.
          </li>
          <li>Membership activation depends on confirmation of the payment.</li>
        </ul>
        <p>EPEEX does not store complete card numbers, UPI PINs, or banking passwords.</p>
        <p>
          Users should not share OTPs, passwords, UPI PINs, or other confidential banking
          information with anyone claiming to represent EPEEX.
        </p>
        <p>
          If payment is deducted but membership is not activated, contact: <SupportEmailLink />
        </p>
        <p>
          Please provide the registered email address and payment reference or transaction ID. Do
          not send confidential banking credentials.
        </p>
      </>
    ),
  },
  {
    number: 8,
    title: 'Cancellation and Refund Policy',
    content: (
      <>
        <p>EPEEX aims to maintain a transparent payment and cancellation process.</p>
        <div className="space-y-2 pt-1">
          <h3 className="font-display text-sm font-bold text-[#0F1E3E]">Membership Cancellation</h3>
          <p>
            Users may request cancellation of their membership or any authorized recurring payment
            arrangement through the available account or payment management options.
          </p>
          <p>
            Cancellation of a recurring payment arrangement does not automatically mean that a
            previously completed payment will be refunded.
          </p>
          <p>
            Where applicable, access may continue until the end of the already-paid membership
            period.
          </p>
        </div>
        <div className="space-y-2 pt-2">
          <h3 className="font-display text-sm font-bold text-[#0F1E3E]">Refund Requests</h3>
          <p>Refund requests will be reviewed individually.</p>
          <p>Refund eligibility may depend on:</p>
          <ul className="list-disc pl-5 space-y-1.5">
            <li>Duplicate transactions.</li>
            <li>Incorrect or unauthorized charges.</li>
            <li>Payment deducted without successful membership activation.</li>
            <li>Technical errors preventing access to purchased services.</li>
            <li>Incorrect membership activation.</li>
            <li>Other circumstances recognized under applicable law.</li>
          </ul>
          <p>
            A request may be declined where the service has been correctly delivered and no legal or
            contractual refund entitlement applies.
          </p>
          <p>
            However, nothing in this policy removes any refund, cancellation, or consumer rights
            available under applicable Indian law.
          </p>
        </div>
        <div className="space-y-2 pt-2">
          <h3 className="font-display text-sm font-bold text-[#0F1E3E]">Refund Processing</h3>
          <p>Approved refunds will be processed through the applicable payment channel.</p>
          <p>
            The time taken for the amount to appear in the user&apos;s account may depend on the
            payment provider and banking system.
          </p>
          <p>
            To request assistance, email: <SupportEmailLink />
          </p>
          <p>
            Include your transaction reference, registered email address, and a description of the
            issue.
          </p>
        </div>
      </>
    ),
  },
  {
    number: 9,
    title: 'Course Content and Educational Structure',
    content: (
      <>
        <p>EPEEX provides an organized entrepreneurship curriculum consisting of 24 learning modules.</p>
        <p>The curriculum covers:</p>
        <ul className="list-disc pl-5 space-y-1.5 grid grid-cols-1 sm:grid-cols-2 gap-x-4">
          <li>Entrepreneurial Mindset.</li>
          <li>Business Fundamentals.</li>
          <li>Opportunity Discovery.</li>
          <li>Creative Innovation.</li>
          <li>Market Intelligence.</li>
          <li>Customer Discovery.</li>
          <li>Business Models.</li>
          <li>Lean Business Design.</li>
          <li>Product Development.</li>
          <li>Competitive Strategy.</li>
          <li>Strategic Management.</li>
          <li>Marketing &amp; Branding.</li>
          <li>Sales &amp; Acquisition.</li>
          <li>Financial Literacy &amp; Accounting.</li>
          <li>Financial Management.</li>
          <li>Operations Management.</li>
          <li>Business Law &amp; Compliance.</li>
          <li>Leadership &amp; People.</li>
          <li>Business Communication.</li>
          <li>Digital Transformation.</li>
          <li>Business Analytics.</li>
          <li>Risk &amp; Resilience.</li>
          <li>Business Expansion.</li>
          <li>Governance &amp; Sustainability.</li>
        </ul>
        <p>
          EPEEX may update, reorganize, improve, or supplement educational content to maintain its
          quality and relevance.
        </p>
        <p>Course completion depends on the user&apos;s participation and learning progress.</p>
      </>
    ),
  },
  {
    number: 10,
    title: 'Business Ideas (BI)',
    content: (
      <>
        <p>
          The Business Ideas section is intended to provide users with curated business
          opportunities and practical execution resources.
        </p>
        <p>Business ideas may cover areas such as:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Healthcare and pharmacy.</li>
          <li>Website development and digital services.</li>
          <li>Video production and content creation.</li>
          <li>Technology and artificial intelligence.</li>
          <li>E-commerce.</li>
          <li>Digital marketing.</li>
          <li>Business services.</li>
          <li>Other entrepreneurial opportunities.</li>
        </ul>
        <p>
          EPEEX may publish business ideas and their associated educational execution plans.
        </p>
        <p>These resources may include:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Business overview.</li>
          <li>Market opportunity.</li>
          <li>Target customer identification.</li>
          <li>Competitor analysis.</li>
          <li>Business model.</li>
          <li>Investment estimates.</li>
          <li>Revenue opportunities.</li>
          <li>Marketing strategy.</li>
          <li>Required resources.</li>
          <li>Operational requirements.</li>
          <li>Potential challenges.</li>
          <li>Execution roadmap.</li>
        </ul>
        <p>
          Business Ideas are educational resources, not guaranteed commercial opportunities.
        </p>
        <p>
          Investment estimates, market information, and revenue projections are illustrative and
          may change according to location, market conditions, competition, and execution.
        </p>
        <p>
          Users must independently validate an opportunity before investing money or starting a
          business.
        </p>
      </>
    ),
  },
  {
    number: 11,
    title: 'Intellectual Property and Copyright',
    content: (
      <>
        <p>
          All original EPEEX materials are protected by applicable intellectual property and
          copyright laws.
        </p>
        <p>This may include:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Course content.</li>
          <li>Written educational materials.</li>
          <li>Business frameworks.</li>
          <li>Learning modules.</li>
          <li>Platform design.</li>
          <li>Branding and logos.</li>
          <li>Original graphics and illustrations.</li>
          <li>Website structure.</li>
          <li>Original business resources.</li>
          <li>Proprietary educational documents.</li>
        </ul>
        <p>Unless expressly permitted, users may not:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Copy or reproduce complete course materials for commercial distribution.</li>
          <li>Resell EPEEX educational content.</li>
          <li>Publish or distribute paid resources without authorization.</li>
          <li>Modify and redistribute original EPEEX materials as their own work.</li>
          <li>Use EPEEX branding without written permission.</li>
          <li>Scrape, systematically download, or extract protected platform content.</li>
          <li>Create competing commercial products using copied proprietary materials.</li>
        </ul>
        <p>
          Users may use their knowledge and skills gained through EPEEX for their own education,
          employment, and business activities.
        </p>
        <p>Nothing in these terms transfers ownership of EPEEX intellectual property to users.</p>
      </>
    ),
  },
  {
    number: 12,
    title: 'User Conduct and Prohibited Activities',
    content: (
      <>
        <p>Users agree not to:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Attempt unauthorized access to platform systems.</li>
          <li>Hack, damage, or disrupt platform services.</li>
          <li>Upload malicious software or harmful code.</li>
          <li>Misuse platform features.</li>
          <li>Impersonate another individual.</li>
          <li>Use false registration information.</li>
          <li>Distribute spam or fraudulent content.</li>
          <li>Violate copyright or intellectual property rights.</li>
          <li>Share paid course materials without authorization.</li>
          <li>Exploit technical vulnerabilities.</li>
          <li>Engage in unlawful activities through the platform.</li>
        </ul>
        <p>
          EPEEX may investigate suspected violations and take proportionate action, including
          restricting or suspending accounts where justified.
        </p>
      </>
    ),
  },
  {
    number: 13,
    title: 'Educational Disclaimer',
    content: (
      <>
        <p>EPEEX is an educational platform.</p>
        <p>All information is provided for general learning and informational purposes.</p>
        <p>The content does not constitute:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Professional legal advice.</li>
          <li>Financial or investment advice.</li>
          <li>Tax advice.</li>
          <li>Accounting services.</li>
          <li>Guaranteed business consulting.</li>
          <li>Personalized professional services.</li>
        </ul>
        <p>
          Users should consult qualified professionals when making important legal, financial,
          taxation, or regulatory decisions.
        </p>
        <p>
          Learning from EPEEX does not replace professional qualifications, licenses, or regulated
          professional services.
        </p>
      </>
    ),
  },
  {
    number: 14,
    title: 'No Guarantee of Business Success',
    content: (
      <>
        <p>EPEEX does not guarantee:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Business success.</li>
          <li>Revenue generation.</li>
          <li>Profitability.</li>
          <li>Investment returns.</li>
          <li>Startup funding.</li>
          <li>Customer acquisition.</li>
          <li>Employment.</li>
          <li>Business growth.</li>
          <li>Unicorn or billion-dollar company creation.</li>
        </ul>
        <p>
          Business outcomes depend on multiple factors, including execution, market conditions,
          competition, financial resources, management, timing, and individual decisions.
        </p>
        <p>
          EPEEX provides educational knowledge and practical frameworks to support better
          entrepreneurial decision-making.
        </p>
        <p>The final responsibility for business decisions remains with the user.</p>
      </>
    ),
  },
  {
    number: 15,
    title: 'Third-Party Services and External Links',
    content: (
      <>
        <p>EPEEX may integrate or link to third-party services, including:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>UPI payment applications.</li>
          <li>Authentication providers.</li>
          <li>Hosting providers.</li>
          <li>Analytics services.</li>
          <li>External educational resources.</li>
          <li>Other technology services.</li>
        </ul>
        <p>
          Third-party services operate under their respective terms, policies, and privacy
          practices.
        </p>
        <p>
          EPEEX does not control all third-party systems and cannot guarantee their uninterrupted
          availability.
        </p>
        <p>
          Users should review the applicable terms of external services before using them.
        </p>
      </>
    ),
  },
  {
    number: 16,
    title: 'Privacy and Personal Information',
    content: (
      <>
        <p>EPEEX may collect and process personal information necessary to operate the platform.</p>
        <p>This may include:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Name.</li>
          <li>Email address.</li>
          <li>Account information.</li>
          <li>Membership status.</li>
          <li>Learning progress.</li>
          <li>Bookmarks.</li>
          <li>Payment transaction references.</li>
          <li>Technical and device information.</li>
          <li>Support communications.</li>
        </ul>
        <p>
          Personal information will be handled according to the EPEEX Privacy Policy and applicable
          data protection laws.
        </p>
        <p>
          EPEEX will take reasonable steps to protect user information and restrict unauthorized
          access.
        </p>
        <p>
          Users should refer to the separate{' '}
          <Link to="/privacy" className="font-semibold text-[#FF5A5F] hover:underline">
            Privacy Policy
          </Link>{' '}
          for information about data collection, processing, retention, security, and applicable
          user rights.
        </p>
      </>
    ),
  },
  {
    number: 17,
    title: 'Account Suspension and Termination',
    content: (
      <>
        <p>
          EPEEX may restrict, suspend, or terminate an account where there is reasonable
          justification, including:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Serious violations of these terms.</li>
          <li>Fraudulent transactions.</li>
          <li>Unauthorized account sharing.</li>
          <li>Copyright infringement.</li>
          <li>Security threats.</li>
          <li>Illegal activity.</li>
          <li>Abuse of platform services.</li>
        </ul>
        <p>
          Where reasonably possible, EPEEX may provide notice and an opportunity to resolve the
          issue.
        </p>
        <p>
          Termination does not remove any rights or obligations that legally survive termination.
        </p>
        <p>
          Any treatment of remaining paid membership access or refunds will remain subject to
          applicable law and the circumstances of termination.
        </p>
      </>
    ),
  },
  {
    number: 18,
    title: 'Platform Availability and Technical Issues',
    content: (
      <>
        <p>EPEEX aims to provide reliable access to its educational platform.</p>
        <p>However, uninterrupted availability cannot be guaranteed.</p>
        <p>Temporary interruptions may occur because of:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Scheduled maintenance.</li>
          <li>Server problems.</li>
          <li>Internet connectivity issues.</li>
          <li>Third-party service failures.</li>
          <li>Security updates.</li>
          <li>Technical improvements.</li>
          <li>Events beyond reasonable control.</li>
        </ul>
        <p>EPEEX will make reasonable efforts to restore services when interruptions occur.</p>
        <p>
          Where an interruption materially affects a paid service, applicable consumer rights and
          remedies will remain available.
        </p>
      </>
    ),
  },
  {
    number: 19,
    title: 'Limitation of Liability',
    content: (
      <>
        <p>
          To the extent permitted by applicable law, EPEEX shall not be responsible for indirect or
          consequential losses arising from:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Independent business decisions.</li>
          <li>Incorrect implementation of educational information.</li>
          <li>Market changes.</li>
          <li>Business competition.</li>
          <li>Third-party service interruptions.</li>
          <li>User negligence.</li>
          <li>Unauthorized access resulting from compromised user credentials.</li>
        </ul>
        <p>
          Nothing in these terms excludes or limits liability where such exclusion or limitation is
          prohibited by law, including applicable consumer rights and remedies.
        </p>
      </>
    ),
  },
  {
    number: 20,
    title: 'Changes to Terms and Conditions',
    content: (
      <>
        <p>EPEEX may revise these Terms &amp; Conditions to reflect:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Changes in platform features.</li>
          <li>New membership options.</li>
          <li>Changes in applicable laws.</li>
          <li>Security improvements.</li>
          <li>Operational requirements.</li>
          <li>New educational services.</li>
        </ul>
        <p>
          Updated terms will be published on the platform with a revised Last Updated date.
        </p>
        <p>
          Where a material change requires user notification or consent, EPEEX will provide the
          applicable notice or obtain consent as required by law.
        </p>
        <p>
          Continued use of the platform after an update will be subject to applicable legal
          requirements concerning acceptance of revised terms.
        </p>
      </>
    ),
  },
  {
    number: 21,
    title: 'Grievance Redressal and Customer Support',
    content: (
      <>
        <p>EPEEX is committed to addressing genuine user concerns.</p>
        <p>Users may contact the support and grievance team regarding:</p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Account-related problems.</li>
          <li>Membership activation.</li>
          <li>Payment failures.</li>
          <li>Refund requests.</li>
          <li>Unauthorized charges.</li>
          <li>Technical issues.</li>
          <li>Course access.</li>
          <li>Content-related complaints.</li>
          <li>Privacy concerns.</li>
          <li>Other platform-related matters.</li>
        </ul>
        <p>
          Official Support and Grievance Email: <SupportEmailLink />
        </p>
        <p>
          EPEEX will acknowledge and address grievances within the timelines required under
          applicable law, including the applicable 48-hour acknowledgment and one-month redressal
          requirements under the Consumer Protection (E-Commerce) Rules, 2020, where applicable.
        </p>
        <p>
          A designated grievance officer&apos;s name and other required contact details will be
          displayed on the platform once formally appointed.
        </p>
        <div className="rounded-xl border border-[#E5E7EB] bg-[#FAF8F5] p-3.5 text-xs text-slate-600 space-y-1">
          <p className="font-bold text-[#0F1E3E]">Administrative Details (Pending Formal Filing)</p>
          <p>Grievance Officer: [To be updated upon formal appointment]</p>
          <p>Registered Entity / Office Address: [To be updated upon registration]</p>
          <p>GSTIN (if applicable): [To be updated if applicable]</p>
        </div>
      </>
    ),
  },
  {
    number: 22,
    title: 'Force Majeure',
    content: (
      <>
        <p>
          EPEEX shall not be held responsible for delays or failures caused by circumstances beyond
          reasonable control, including:
        </p>
        <ul className="list-disc pl-5 space-y-1.5">
          <li>Natural disasters.</li>
          <li>Government restrictions.</li>
          <li>Internet infrastructure failures.</li>
          <li>Major server outages.</li>
          <li>War or civil disturbances.</li>
          <li>Public emergencies.</li>
          <li>Power failures.</li>
          <li>Other unforeseen events.</li>
        </ul>
        <p>EPEEX will make reasonable efforts to minimize disruption.</p>
        <p>This clause does not remove rights or obligations that cannot legally be excluded.</p>
      </>
    ),
  },
  {
    number: 23,
    title: 'Governing Law and Jurisdiction',
    content: (
      <>
        <p>These Terms &amp; Conditions shall be governed by the laws of India.</p>
        <p>Any disputes shall be handled in accordance with applicable Indian laws.</p>
        <p>
          Subject to mandatory consumer protection laws and the jurisdiction of competent consumer
          commissions and other statutory authorities, courts having appropriate jurisdiction over
          the location of EPEEX&apos;s registered or principal business office may hear disputes.
        </p>
        <p>
          Nothing in this clause prevents users from exercising statutory rights before competent
          consumer forums or authorities.
        </p>
      </>
    ),
  },
  {
    number: 24,
    title: 'Severability',
    content: (
      <>
        <p>
          If any provision of these Terms &amp; Conditions is determined to be invalid, unlawful, or
          unenforceable, the remaining provisions shall continue to apply to the extent legally
          permissible.
        </p>
        <p>
          The invalid provision shall be interpreted or modified only to the extent necessary to
          make it legally enforceable, where permitted.
        </p>
      </>
    ),
  },
  {
    number: 25,
    title: 'Entire Agreement',
    content: (
      <>
        <p>
          These Terms &amp; Conditions, together with the EPEEX{' '}
          <Link to="/privacy" className="font-semibold text-[#FF5A5F] hover:underline">
            Privacy Policy
          </Link>{' '}
          and any applicable membership or purchase-specific terms, form the agreement governing
          your use of EPEEX.
        </p>
        <p>
          Where additional terms apply to a particular feature or service, those terms will be
          communicated to users.
        </p>
      </>
    ),
  },
  {
    number: 26,
    title: 'Contact Information',
    content: (
      <>
        <p>
          For any questions, complaints, legal notices, or support requests concerning these Terms
          &amp; Conditions, contact:
        </p>
        <div className="rounded-xl border border-[#E5E7EB] bg-[#FAF8F5] p-4 space-y-1.5 text-sm">
          <p>
            <span className="font-semibold text-[#0F1E3E]">Platform:</span> EPEEX – Learn
            Entrepreneurship
          </p>
          <p>
            <span className="font-semibold text-[#0F1E3E]">Email:</span> <SupportEmailLink />
          </p>
          <p>
            <span className="font-semibold text-[#0F1E3E]">Country of Operation:</span> India
          </p>
        </div>
        <p className="pt-2 font-display font-bold text-[#0F1E3E]">
          Thank you for being part of EPEEX.
          <br />
          <span className="text-[#FF5A5F]">Learn. Plan. Execute. Grow.</span>
        </p>
      </>
    ),
  },
];

export const TermsPage: React.FC = () => {
  return (
    <AppShell title="Terms & Conditions">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 py-5 space-y-5">
        <Link
          to="/profile"
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#FF5A5F] hover:text-[#E0484D] transition-colors"
        >
          <ArrowLeft className="h-4 w-4" />
          Back
        </Link>

        {/* Charcoal Header Card */}
        <div className="rounded-2xl bg-gradient-to-br from-[#1E293B] to-[#334155] p-5 sm:p-7 text-white shadow-md">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-widest text-[#FF5A5F]">
                <FileText className="h-3.5 w-3.5" />
                Legal Documentation
              </span>
              <h1 className="mt-1 font-display text-2xl sm:text-3xl font-extrabold tracking-tight">
                TERMS &amp; CONDITIONS
              </h1>
              <p className="mt-1.5 text-xs sm:text-sm text-slate-300">
                Last Updated: <span className="font-semibold text-white">24 December 2026</span>
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-2 shrink-0">
              <Link
                to="/privacy"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <Shield className="h-3.5 w-3.5 text-[#FF5A5F]" />
                Privacy Policy
              </Link>
              <a
                href="mailto:epeexofficial@gmail.com"
                className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-white/10 px-3.5 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors"
              >
                <Mail className="h-3.5 w-3.5 text-[#FF5A5F]" />
                epeexofficial@gmail.com
              </a>
            </div>
          </div>
        </div>

        {/* All 26 Sections */}
        <div className="space-y-4">
          {SECTIONS.map((section) => (
            <section
              key={section.number}
              id={`section-${section.number}`}
              className="rounded-2xl border border-[#E5E7EB] bg-white p-5 sm:p-6 shadow-[0_2px_10px_-2px_rgba(17,24,39,0.05)]"
            >
              <div className="flex items-start gap-3">
                <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#FFF1F1] border border-[#FFD6D8] font-display text-xs font-extrabold text-[#FF5A5F]">
                  {section.number}
                </span>
                <div className="min-w-0 flex-1">
                  <h2 className="font-display text-base sm:text-lg font-extrabold text-[#0F1E3E] leading-snug">
                    {section.number}. {section.title}
                  </h2>
                  <div className="mt-3 space-y-2.5 text-sm text-slate-700 leading-relaxed">
                    {section.content}
                  </div>
                </div>
              </div>
            </section>
          ))}
        </div>
      </div>
    </AppShell>
  );
};
