import type { Lesson } from '@/types';

export const MODULE_01_LESSON_01: Partial<Lesson> = {
  title: 'Understanding the Entrepreneurial Mindset',
  description:
    'What an entrepreneurial mindset means, its five key characteristics, and how to apply it in everyday life.',
  readingTime: 8,
  contentBlocks: [
    {
      id: 'm1-l1-obj',
      type: 'objectives',
      items: [
        'Understand what a business is and why it exists.',
        'Identify the key functions involved in running a business.',
        'Differentiate between B2B, B2C and C2C business models.',
        'Understand how businesses generate revenue, manage costs and earn profit.',
        'Identify different forms of business ownership and their key stakeholders.',
      ],
    },
    // 01. Welcome to Your Entrepreneurial Journey
    {
      id: 'm1-l1-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Welcome to Your Entrepreneurial Journey',
    },
    {
      id: 'm1-l1-s1-p1',
      type: 'paragraph',
      text: 'Finally, your learning starts here!',
    },
    {
      id: 'm1-l1-s1-p2',
      type: 'paragraph',
      text: "Hello Founder! I'm Satyajit Das, and welcome to EPEEX.",
    },
    {
      id: 'm1-l1-s1-p3',
      type: 'paragraph',
      text: 'Before we talk about building a business, becoming a founder or starting a company, I want you to understand something important.',
    },
    {
      id: 'm1-l1-s1-p4',
      type: 'paragraph',
      text: 'Entrepreneurship does not begin with money, an office, a product or even a business idea.',
    },
    {
      id: 'm1-l1-s1-n1',
      type: 'note',
      label: 'Core Truth',
      variant: 'blue',
      text: '**It begins with the way you think.**',
    },
    {
      id: 'm1-l1-s1-p5',
      type: 'paragraph',
      text: 'Think about this: Two people notice the same problem. One person ignores it, while the other starts thinking about how to solve it.',
    },
    {
      id: 'm1-l1-s1-p6',
      type: 'paragraph',
      text: 'That difference in thinking can be the beginning of an entrepreneurial journey.',
    },
    {
      id: 'm1-l1-s1-p7',
      type: 'paragraph',
      text: 'In this lesson, we will understand what an entrepreneurial mindset really means, how entrepreneurs approach problems and decisions, and how you can start developing this way of thinking in your everyday life.',
    },
    {
      id: 'm1-l1-s1-p8',
      type: 'paragraph',
      text: "So, let's begin.",
    },

    // 02. What Is an Entrepreneurial Mindset?
    {
      id: 'm1-l1-s2-h',
      type: 'heading',
      level: 2,
      text: '02. What Is an Entrepreneurial Mindset?',
    },
    {
      id: 'm1-l1-s2-p1',
      type: 'paragraph',
      text: 'An **entrepreneurial mindset** is a way of thinking that helps a person identify opportunities, solve problems, take calculated risks and create value.',
    },
    {
      id: 'm1-l1-s2-p2',
      type: 'paragraph',
      text: 'It is not limited to people who own companies or call themselves entrepreneurs.',
    },
    {
      id: 'm1-l1-s2-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'A student who identifies a problem in their college and develops a solution is showing entrepreneurial thinking.',
        'An employee who finds a better way to complete a task is also demonstrating it.',
        'A shop owner who improves the customer experience by understanding customer needs is using the same mindset.',
      ],
    },
    {
      id: 'm1-l1-s2-n1',
      type: 'note',
      label: 'Important Point',
      variant: 'blue',
      text: '**Entrepreneurial thinking is not about your job title. It is about how you recognise problems, take initiative and create solutions.**',
    },

    // 03. The Five Key Characteristics of an Entrepreneurial Mindset
    {
      id: 'm1-l1-s3-h',
      type: 'heading',
      level: 2,
      text: '03. The Five Key Characteristics of an Entrepreneurial Mindset',
    },
    {
      id: 'm1-l1-s3-intro',
      type: 'paragraph',
      text: "Let's understand the five important characteristics that shape entrepreneurial thinking.",
    },
    {
      id: 'm1-l1-s3-1-h',
      type: 'heading',
      level: 3,
      text: '1. Opportunity Recognition',
    },
    {
      id: 'm1-l1-s3-1-p1',
      type: 'paragraph',
      text: 'Entrepreneurs learn to notice opportunities where other people may only see problems. They observe customer behaviour, market changes, everyday difficulties and unmet needs.',
    },
    {
      id: 'm1-l1-s3-1-ex',
      type: 'example',
      company: 'Campus Example',
      title: 'Spotting Opportunity in a Daily Struggle',
      text: 'Imagine students in a college regularly struggle to find affordable and reliable study materials. Instead of simply accepting the problem, someone identifies an opportunity to create a platform where students can access organised study resources. The ability to recognise a possible solution within a problem is opportunity recognition.',
    },
    {
      id: 'm1-l1-s3-2-h',
      type: 'heading',
      level: 3,
      text: '2. Problem-Solving',
    },
    {
      id: 'm1-l1-s3-2-p1',
      type: 'paragraph',
      text: 'Entrepreneurs do not focus only on what is wrong. They focus on understanding why something is wrong and how it can be improved. A good problem-solving approach includes:',
    },
    {
      id: 'm1-l1-s3-2-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Understanding the actual problem.',
        'Identifying its possible causes.',
        'Exploring different solutions.',
        'Evaluating which solution is practical.',
        'Testing and improving the solution.',
      ],
    },
    {
      id: 'm1-l1-s3-2-ex',
      type: 'example',
      company: 'Small Business Example',
      title: 'Solving the Root Cause',
      text: 'A small business receives customer orders through WhatsApp but frequently misses messages. Instead of hiring more employees immediately, the owner explores a simple order-management system to organise incoming requests. The goal is not just to work harder. It is to solve the underlying problem.',
    },
    {
      id: 'm1-l1-s3-3-h',
      type: 'heading',
      level: 3,
      text: '3. Calculated Risk-Taking',
    },
    {
      id: 'm1-l1-s3-3-p1',
      type: 'paragraph',
      text: 'Every business decision involves some uncertainty. Entrepreneurs cannot predict every outcome, but they can study the available information before making a decision. This is called calculated risk-taking.',
    },
    {
      id: 'm1-l1-s3-3-ex',
      type: 'example',
      company: 'Stationery Startup',
      title: 'Testing Before Scaling Investment',
      text: 'Suppose you want to start an online stationery business. Instead of investing ₹2 lakh immediately, you begin with a small inventory, test customer demand and study the results. You are still taking a risk, but you are controlling how much you expose yourself to uncertainty.',
    },
    {
      id: 'm1-l1-s3-3-n1',
      type: 'note',
      label: 'Remember',
      variant: 'amber',
      text: '**Taking risks without thinking is not entrepreneurship. Understanding risks and making informed decisions is.**',
    },
    {
      id: 'm1-l1-s3-4-h',
      type: 'heading',
      level: 3,
      text: '4. Adaptability and Continuous Learning',
    },
    {
      id: 'm1-l1-s3-4-p1',
      type: 'paragraph',
      text: 'Markets, technology and customer expectations keep changing. A business idea that works today may need improvement tomorrow. Entrepreneurs must be willing to learn new skills, accept feedback and change their approach when necessary.',
    },
    {
      id: 'm1-l1-s3-4-ex',
      type: 'example',
      company: 'Netflix',
      title: 'Adapting as Markets Evolve',
      text: 'Netflix originally operated as a DVD rental business. As technology and customer preferences changed, the company moved towards online streaming and later expanded into original content. The lesson is simple: an entrepreneur should not become so attached to an idea that they refuse to improve it.',
    },
    {
      id: 'm1-l1-s3-5-h',
      type: 'heading',
      level: 3,
      text: '5. Ownership and Accountability',
    },
    {
      id: 'm1-l1-s3-5-p1',
      type: 'paragraph',
      text: 'Entrepreneurs take responsibility for their decisions, actions and results. When something goes wrong, they do not spend all their time blaming others. They try to understand what happened, accept their role and identify what can be improved.',
    },
    {
      id: 'm1-l1-s3-5-ex',
      type: 'example',
      company: 'Customer Delivery Example',
      title: 'Taking Ownership of Mistakes',
      text: "If a customer receives a damaged product, a responsible business owner focuses on resolving the customer's issue and improving the packaging process. Ownership means taking responsibility, not pretending that mistakes never happen.",
    },

    // 04. Employee Mindset vs Entrepreneurial Mindset
    {
      id: 'm1-l1-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Employee Mindset vs Entrepreneurial Mindset',
    },
    {
      id: 'm1-l1-s4-p1',
      type: 'paragraph',
      text: 'You may have heard people say that entrepreneurs think differently from employees. There can be differences in their approach, but this does not mean every employee has a limited mindset or every entrepreneur thinks entrepreneurially.',
    },
    {
      id: 'm1-l1-s4-p2',
      type: 'paragraph',
      text: "An employee can demonstrate entrepreneurial thinking, and a founder can sometimes fail to do so. Let's understand the difference in approach.",
    },
    {
      id: 'm1-l1-s4-tbl',
      type: 'table',
      headers: ['Employee-focused approach', 'Entrepreneurial approach'],
      rows: [
        ['Focuses on assigned responsibilities', 'Looks for ways to create additional value'],
        ['Follows an established process', 'Questions how a process can improve'],
        ['May wait for instructions', 'Takes initiative when appropriate'],
        ['Focuses on completing a task', 'Also considers the result and impact'],
        ['Works within a defined role', 'Looks beyond immediate responsibilities'],
      ],
    },
    {
      id: 'm1-l1-s4-p3',
      type: 'paragraph',
      text: 'Both approaches are important in an organisation. A successful company needs people who perform their responsibilities well and people who continuously identify opportunities for improvement. The key lesson is to develop ownership and initiative, regardless of your professional role.',
    },

    // 05. Understanding the Growth Mindset
    {
      id: 'm1-l1-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Understanding the Growth Mindset',
    },
    {
      id: 'm1-l1-s5-p1',
      type: 'paragraph',
      text: 'Another important part of entrepreneurial thinking is the **growth mindset**. A growth mindset is the belief that your abilities and skills can improve through learning, practice, feedback and effort.',
    },
    {
      id: 'm1-l1-s5-cmp',
      type: 'compare',
      leftTitle: 'Fixed Mindset',
      leftTone: 'rose',
      leftItems: ['"I\'m not good at business. I cannot do this."'],
      rightTitle: 'Growth Mindset',
      rightTone: 'green',
      rightItems: ['"I don\'t understand business yet, but I can learn and improve."'],
    },
    {
      id: 'm1-l1-s5-p2',
      type: 'paragraph',
      text: 'The difference is not about pretending that everything is easy. It is about recognising that your current ability does not have to define your future ability.',
    },
    {
      id: 'm1-l1-s5-p3',
      type: 'paragraph',
      text: 'For example: You may not know how to manage finances, build a website or communicate with customers today. But you can learn these skills step by step. Entrepreneurs do not necessarily begin with every skill required to build a company. They develop their capabilities over time.',
    },

    // 06. Failure Is Feedback, Not the Final Result
    {
      id: 'm1-l1-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Failure Is Feedback, Not the Final Result',
    },
    {
      id: 'm1-l1-s6-p1',
      type: 'paragraph',
      text: 'One of the most important lessons in entrepreneurship is understanding failure. Not every business idea works. Not every product attracts customers. Not every decision produces the expected result. But a failed attempt can provide useful information if you analyse it properly.',
    },
    {
      id: 'm1-l1-s6-p2',
      type: 'paragraph',
      text: 'Consider this example: You launch an online clothing store, but very few customers purchase anything. Instead of immediately concluding that online business does not work, ask:',
    },
    {
      id: 'm1-l1-s6-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Was the product relevant to the target customers?',
        'Was the pricing appropriate?',
        'Did customers trust the website?',
        'Was the marketing reaching the right audience?',
        'Was the purchasing process too complicated?',
      ],
    },
    {
      id: 'm1-l1-s6-n1',
      type: 'note',
      label: 'Key Lesson',
      variant: 'blue',
      text: '**Failure becomes useful when you understand its cause and apply what you learn to your next decision.** However, remember that repeating the same mistake without learning from it is not progress.',
    },

    // 07. You Do Not Need to Know Everything
    {
      id: 'm1-l1-s7-h',
      type: 'heading',
      level: 2,
      text: '07. You Do Not Need to Know Everything',
    },
    {
      id: 'm1-l1-s7-p1',
      type: 'paragraph',
      text: 'Many people delay starting something because they believe they must learn everything first. But entrepreneurship involves working with different skills and people. You may understand technology but need help with marketing, understand customers but need support with accounting, or have a strong business idea but need someone with technical expertise to develop it.',
    },
    {
      id: 'm1-l1-s7-p2',
      type: 'paragraph',
      text: 'That is why entrepreneurs learn to:',
    },
    {
      id: 'm1-l1-s7-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Recognise their strengths.',
        'Identify their skill gaps.',
        'Learn what they can.',
        'Collaborate with people who have different expertise.',
        'Seek professional support when necessary.',
      ],
    },
    {
      id: 'm1-l1-s7-p3',
      type: 'paragraph',
      text: 'For example, a founder developing a healthcare technology product may need support from software developers, healthcare professionals, designers and business experts.',
    },
    {
      id: 'm1-l1-s7-n1',
      type: 'note',
      label: 'Key Insight',
      variant: 'blue',
      text: '**You do not need to become an expert in everything. You need to understand what is required and how to bring the right people and resources together.**',
    },

    // 08. Applying Entrepreneurial Thinking in Everyday Life
    {
      id: 'm1-l1-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Applying Entrepreneurial Thinking in Everyday Life',
    },
    {
      id: 'm1-l1-s8-p1',
      type: 'paragraph',
      text: "Now, let's connect these concepts to something practical. Imagine you notice that a local pharmacy manages its medicine inventory manually. The owner sometimes discovers that important medicines are out of stock only when customers ask for them. How would an entrepreneurial thinker approach this situation?",
    },
    {
      id: 'm1-l1-s8-flow',
      type: 'flow',
      title: 'Entrepreneurial Thinking in Action',
      steps: [
        {
          label: 'Step 1 – Observe the Problem',
          detail: 'Understand why medicines are frequently unavailable.',
        },
        {
          label: 'Step 2 – Identify the Opportunity',
          detail: 'Recognise that better inventory management could help the pharmacy.',
        },
        {
          label: 'Step 3 – Explore Solutions',
          detail: 'Consider a simple digital inventory system that tracks stock levels and expiry dates.',
        },
        {
          label: 'Step 4 – Test the Idea',
          detail: 'Start with a small version and check whether it actually improves daily operations.',
        },
        {
          label: 'Step 5 – Improve the Solution',
          detail: 'Collect feedback from the pharmacy owner and employees, then improve the system.',
        },
      ],
    },
    {
      id: 'm1-l1-s8-p2',
      type: 'paragraph',
      text: 'Notice that this process does not begin with building a large company. It begins with observing a real problem and thinking about a practical solution. That is entrepreneurial thinking in action.',
    },

    // 09. Key Takeaways
    {
      id: 'm1-l1-s9-takeaway',
      type: 'takeaway',
      title: '09. Key Takeaways',
      points: [
        '1. An entrepreneurial mindset is a way of thinking focused on identifying opportunities and creating value.',
        '2. Entrepreneurship is not limited to business owners or founders.',
        '3. Opportunity recognition helps identify possibilities within everyday problems.',
        '4. Problem-solving focuses on understanding the real cause and developing practical solutions.',
        '5. Calculated risk-taking means making informed decisions while understanding uncertainty.',
        '6. Adaptability helps entrepreneurs respond to changing markets and customer needs.',
        '7. Ownership means accepting responsibility for decisions and results.',
        '8. A growth mindset encourages continuous learning and improvement.',
        '9. Failure can provide valuable feedback when properly analysed.',
        '10. Entrepreneurs do not need to know everything; they need to learn, collaborate and use resources effectively.',
      ],
    },

    // Final Thought
    {
      id: 'm1-l1-s10-h',
      type: 'heading',
      level: 2,
      text: 'Final Thought',
    },
    {
      id: 'm1-l1-s10-p1',
      type: 'paragraph',
      text: 'I want you to remember one thing as you continue your EPEEX journey.',
    },
    {
      id: 'm1-l1-s10-p2',
      type: 'paragraph',
      text: 'You do not have to start a company tomorrow to begin thinking like an entrepreneur. Start by observing the world around you. Notice problems. Ask questions. Think about possible solutions. Take responsibility for your actions and remain open to learning. Over time, these small habits can help you develop a stronger entrepreneurial mindset.',
    },
    {
      id: 'm1-l1-s10-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: 'Your journey does not begin when you register a company. **It begins when you start thinking differently.**',
    },
    {
      id: 'm1-l1-s10-p3',
      type: 'paragraph',
      text: "I'm Satyajit Das, and this is EPEEX. See you in the next lesson!",
    },
  ],
};

export const MODULE_01_LESSON_02: Partial<Lesson> = {
  title: 'Entrepreneurial Self-Discovery & Personal Readiness',
  description:
    'Understand your strengths, skill gaps, motivations, values, resources, and personal readiness before building a business.',
  readingTime: 10,
  contentBlocks: [
    {
      id: 'm1-l2-obj',
      type: 'objectives',
      items: [
        'Understand the meaning and importance of business value creation.',
        'Explain how businesses identify and solve customer problems.',
        'Identify the key elements of a strong customer value proposition.',
        'Understand how businesses deliver value through products and services.',
        'Explain the relationship between customer value, business costs and profitability.',
      ],
    },
    // 01. Welcome Back
    {
      id: 'm1-l2-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Welcome Back: Understand Yourself Before Building a Business',
    },
    {
      id: 'm1-l2-s1-p1',
      type: 'paragraph',
      text: "Hello Founder! I'm Satyajit Das, and welcome back to EPEEX.",
    },
    {
      id: 'm1-l2-s1-p2',
      type: 'paragraph',
      text: 'In our previous lesson, we explored the entrepreneurial mindset and understood how entrepreneurs approach problems, opportunities and decisions. Now, let’s take a step further.',
    },
    {
      id: 'm1-l2-s1-p3',
      type: 'paragraph',
      text: 'Imagine two people have the same business idea. Both are equally interested in starting a company. However, one understands their strengths, financial situation and responsibilities, while the other starts without considering these things. Who is better prepared to make informed decisions?',
    },
    {
      id: 'm1-l2-s1-p4',
      type: 'paragraph',
      text: 'This brings us to an important part of entrepreneurship: understanding yourself.',
    },
    {
      id: 'm1-l2-s1-n1',
      type: 'note',
      label: 'Core Principle',
      variant: 'blue',
      text: '**Before evaluating whether a business idea is ready, you should understand whether you are personally prepared to pursue it.** This does not mean you need to be perfect or have everything figured out. It means knowing where you stand, what you can offer and what you need to develop.',
    },

    // 02. Know Your Strengths
    {
      id: 'm1-l2-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Know Your Strengths',
    },
    {
      id: 'm1-l2-s2-p1',
      type: 'paragraph',
      text: 'Your strengths are the abilities, qualities and resources that can help you perform tasks effectively. They may come from your education, experience, interests or natural abilities.',
    },
    {
      id: 'm1-l2-s2-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Communication:** You can explain ideas clearly and connect with people.',
        '**Technical skills:** You can develop websites, software or digital solutions.',
        '**Financial understanding:** You can work with budgets and financial information.',
        '**Creativity:** You can develop new approaches to existing problems.',
        '**Organisation:** You can plan activities and manage responsibilities.',
      ],
    },
    {
      id: 'm1-l2-s2-ex',
      type: 'example',
      company: 'Digital Marketing Agency',
      title: 'Using Your Existing Advantage',
      text: 'Now, imagine you want to start a digital marketing agency. If you already understand social media, content creation and basic design, these skills can give you an initial advantage. However, having strengths does not mean you should ignore the skills you lack. The purpose of identifying strengths is to understand what you can use effectively.',
    },
    {
      id: 'm1-l2-s2-n1',
      type: 'note',
      label: 'Key Insight',
      variant: 'blue',
      text: '**Entrepreneurial self-discovery begins with recognising what you can already bring to the table.**',
    },

    // 03. Identify Your Weaknesses and Skill Gaps
    {
      id: 'm1-l2-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Identify Your Weaknesses and Skill Gaps',
    },
    {
      id: 'm1-l2-s3-p1',
      type: 'paragraph',
      text: 'Knowing your strengths is important, but understanding your limitations is equally valuable. A **skill gap** is the difference between the skills you currently have and the skills required to achieve a particular goal.',
    },
    {
      id: 'm1-l2-s3-ex',
      type: 'example',
      company: 'E-Commerce Launch',
      title: 'Spotting Missing Capabilities Early',
      text: 'Imagine you want to launch an e-commerce business. You may understand product selection and social media marketing, but you might not understand inventory management, payment systems, customer support, financial planning, or logistics and delivery. These are not permanent limitations—they are areas where you need to improve, collaborate or seek professional support.',
    },
    {
      id: 'm1-l2-s3-p2',
      type: 'paragraph',
      text: 'A useful way to identify your skill gaps is to ask:',
    },
    {
      id: 'm1-l2-s3-l1',
      type: 'list',
      style: 'numbered',
      items: [
        'What can I do confidently?',
        'What can I do, but still need practice?',
        'What do I not know yet?',
        'Which missing skill could create the biggest problem for my business?',
      ],
    },
    {
      id: 'm1-l2-s3-n1',
      type: 'note',
      label: 'Remember',
      variant: 'amber',
      text: 'Do not treat weaknesses as personal failures. **A weakness becomes a serious problem when you refuse to recognise or manage it.**',
    },

    // 04. Understand Your Motivation
    {
      id: 'm1-l2-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Understand Your Motivation',
    },
    {
      id: 'm1-l2-s4-p1',
      type: 'paragraph',
      text: "People enter entrepreneurship for different reasons. Some want financial independence. Others want to solve problems, build something innovative or create a positive impact. Understanding your motivation helps you recognise what you are actually trying to achieve. Let's explore five common motivations.",
    },
    {
      id: 'm1-l2-s4-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Financial Motivation:** You want to build a business that generates income, creates wealth and improves your financial independence.',
        '**Problem-Solving Motivation:** You notice a problem and genuinely want to develop a solution (for example, making healthcare services more accessible in smaller cities).',
        '**Innovation Motivation:** You enjoy developing new products, services or methods that improve existing solutions.',
        '**Independence Motivation:** You want greater control over your professional direction, decisions and working environment.',
        '**Social Impact Motivation:** You want your business to contribute towards solving social or environmental challenges while maintaining financial sustainability.',
      ],
    },
    {
      id: 'm1-l2-s4-p2',
      type: 'paragraph',
      text: 'There is no single correct motivation. However, you should understand the difference between wanting to build a business and being prepared for the responsibilities involved.',
    },
    {
      id: 'm1-l2-s4-n1',
      type: 'note',
      label: 'Ask Yourself',
      variant: 'blue',
      text: '**Am I interested only in the idea of owning a business, or am I also willing to handle the work and responsibilities required to operate one?** That distinction matters.',
    },

    // 05. Understand Your Personal Values and Priorities
    {
      id: 'm1-l2-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Understand Your Personal Values and Priorities',
    },
    {
      id: 'm1-l2-s5-p1',
      type: 'paragraph',
      text: 'Your values are the principles and beliefs that influence your decisions. They affect how you treat customers, employees, partners and other people connected to your business.',
    },
    {
      id: 'm1-l2-s5-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Honesty:** Communicating truthfully with customers and partners.',
        '**Responsibility:** Accepting accountability for your actions.',
        '**Quality:** Maintaining standards in products and services.',
        '**Customer respect:** Understanding and respecting customer needs.',
        '**Fairness:** Treating employees, suppliers and partners responsibly.',
        '**Long-term thinking:** Considering the future impact of business decisions.',
      ],
    },
    {
      id: 'm1-l2-s5-ex',
      type: 'example',
      company: 'Practical Situation',
      title: 'Short-Term Profit vs Customer Trust',
      text: 'Imagine your company can increase short-term profit by selling a product that does not meet the promised quality. You have two choices: earn more money immediately by ignoring the quality problem, or address the problem, protect customer trust and maintain your standards. Your values influence which decision you make.',
    },
    {
      id: 'm1-l2-s5-p2',
      type: 'paragraph',
      text: 'Personal priorities also matter. For example, your business ambitions should be considered alongside your education, family responsibilities, financial needs and personal commitments.',
    },
    {
      id: 'm1-l2-s5-n1',
      type: 'note',
      label: 'Core Reminder',
      variant: 'blue',
      text: '**A business should be built with a clear understanding of what matters to you, not at the cost of every other responsibility.**',
    },

    // 06. Evaluate Your Available Resources
    {
      id: 'm1-l2-s6-h',
      type: 'heading',
      level: 2,
      text: '06. Evaluate Your Available Resources',
    },
    {
      id: 'm1-l2-s6-p1',
      type: 'paragraph',
      text: "An entrepreneur needs more than an idea. Building a business requires resources—the assets, capabilities and support available to help you achieve a business objective. Let's understand five important categories.",
    },
    {
      id: 'm1-l2-s6-cards',
      type: 'cards',
      items: [
        {
          title: '1. Financial Resources',
          description: 'Money available to start and operate a business: personal savings, business investment, loans, or funds from business partners.',
        },
        {
          title: '2. Human Resources',
          description: 'The people and skills available to support your business: co-founders, employees, freelancers, and professional advisors.',
        },
        {
          title: '3. Knowledge Resources',
          description: 'The information and expertise required to make decisions: industry knowledge, technical expertise, market understanding, and financial knowledge.',
        },
        {
          title: '4. Time Resources',
          description: 'The amount of time you can realistically dedicate—for instance, full-time students have fewer working hours than full-time founders.',
        },
        {
          title: '5. Network Resources',
          description: 'Professional and personal connections that provide knowledge, introductions, or support: mentors, industry professionals, potential customers, and business communities.',
        },
      ],
    },
    {
      id: 'm1-l2-s6-p2',
      type: 'paragraph',
      text: 'You do not need to possess every resource personally. You need to understand what is available, what is missing and how to access the resources required.',
    },

    // 07. Three Dimensions of Entrepreneurial Readiness
    {
      id: 'm1-l2-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Three Dimensions of Entrepreneurial Readiness',
    },
    {
      id: 'm1-l2-s7-p1',
      type: 'paragraph',
      text: "Cornell University's eCornell entrepreneurship material explains personal readiness through three important dimensions: psychological, social and economic readiness.",
    },
    {
      id: 'm1-l2-s7-1-h',
      type: 'heading',
      level: 3,
      text: '1. Psychological Readiness',
    },
    {
      id: 'm1-l2-s7-1-p1',
      type: 'paragraph',
      text: 'This relates to your personal mindset, emotional preparation and ability to handle the challenges of entrepreneurship. Psychological readiness does not mean you must always feel confident—it means developing the ability to respond constructively to challenges.',
    },
    {
      id: 'm1-l2-s7-1-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Can you make decisions when outcomes are uncertain?',
        'Can you accept criticism and feedback?',
        'Can you manage disappointment?',
        'Are you willing to learn from mistakes?',
        'Can you remain committed when progress is slow?',
      ],
    },
    {
      id: 'm1-l2-s7-2-h',
      type: 'heading',
      level: 3,
      text: '2. Social Readiness',
    },
    {
      id: 'm1-l2-s7-2-p1',
      type: 'paragraph',
      text: 'This relates to the people and relationships around you. Entrepreneurship often requires cooperation, and your ability to build and maintain relationships can make a meaningful difference.',
    },
    {
      id: 'm1-l2-s7-2-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Do you have people who can support your journey?',
        'Can you build professional relationships?',
        'Are your family responsibilities understood?',
        'Can you communicate effectively with different people?',
        'Do you have access to mentors or experienced professionals?',
      ],
    },
    {
      id: 'm1-l2-s7-3-h',
      type: 'heading',
      level: 3,
      text: '3. Economic Readiness',
    },
    {
      id: 'm1-l2-s7-3-p1',
      type: 'paragraph',
      text: 'This relates to your financial position and ability to handle the economic responsibilities of starting and operating a business. Economic readiness does not mean you must be wealthy—it means understanding your financial position before making commitments.',
    },
    {
      id: 'm1-l2-s7-3-l1',
      type: 'list',
      style: 'bullet',
      items: [
        'Do you have savings or access to funding?',
        'Can you manage your personal expenses?',
        'Do you understand the initial cost of your business?',
        'Can you handle a period of low or uncertain income?',
        'Have you considered the financial risks?',
      ],
    },

    // 08. Understand Your Risk Capacity and Responsibilities
    {
      id: 'm1-l2-s8-h',
      type: 'heading',
      level: 2,
      text: '08. Understand Your Risk Capacity and Responsibilities',
    },
    {
      id: 'm1-l2-s8-p1',
      type: 'paragraph',
      text: 'Every entrepreneur faces uncertainty, but every person has a different ability to handle risk. Your **risk capacity** refers to how much financial, personal or professional uncertainty you can realistically manage without putting essential responsibilities at unacceptable risk.',
    },
    {
      id: 'm1-l2-s8-cmp',
      type: 'compare',
      leftTitle: 'Person A',
      leftTone: 'green',
      leftItems: [
        'Has stable personal savings.',
        'Has limited financial responsibilities.',
        'Can dedicate more time to the business.',
      ],
      rightTitle: 'Person B',
      rightTone: 'blue',
      rightItems: [
        'Has monthly family responsibilities.',
        'Has existing financial commitments.',
        'Cannot afford to lose their current income.',
      ],
    },
    {
      id: 'm1-l2-s8-p2',
      type: 'paragraph',
      text: 'Both may have the same business opportunity, but their circumstances are different. Person B may need to start part-time, validate customer demand first or build additional savings before making a major commitment. There is no universal risk level that works for everyone.',
    },
    {
      id: 'm1-l2-s8-p3',
      type: 'paragraph',
      text: 'Before making a major business decision, consider:',
    },
    {
      id: 'm1-l2-s8-l1',
      type: 'list',
      style: 'numbered',
      items: [
        'What could I lose?',
        'Can I afford that loss?',
        'What responsibilities must I protect?',
        'Can I test the idea on a smaller scale?',
        'What is my alternative if the plan does not work?',
      ],
    },
    {
      id: 'm1-l2-s8-n1',
      type: 'note',
      label: 'Remember',
      variant: 'amber',
      text: '**Good entrepreneurial preparation is not about avoiding every risk. It is about understanding which risks you can responsibly take.**',
    },

    // 09. Build Your Personal Development Plan
    {
      id: 'm1-l2-s9-h',
      type: 'heading',
      level: 2,
      text: '09. Build Your Personal Development Plan',
    },
    {
      id: 'm1-l2-s9-p1',
      type: 'paragraph',
      text: 'Now that you understand your strengths, weaknesses, motivations and resources, the next step is to decide what you need to develop. You can organise your learning into three categories.',
    },
    {
      id: 'm1-l2-s9-cards',
      type: 'cards',
      items: [
        {
          title: 'Learn Now',
          highlight: 'Immediate Priority',
          description: 'Skills or knowledge you need immediately for your current goals—for example, customer research and pricing for a small online business.',
        },
        {
          title: 'Learn Next',
          highlight: 'Growth Stage',
          description: 'Skills that will become important as your business develops—such as hiring, team management and advanced financial planning.',
        },
        {
          title: 'Get Expert Support',
          highlight: 'Specialist Help',
          description: 'Areas where professional knowledge or experience is necessary—such as legal compliance, taxation or specialised technical development.',
        },
      ],
    },
    {
      id: 'm1-l2-s9-p2',
      type: 'paragraph',
      text: 'This approach prevents you from trying to learn everything at once. It also helps you focus on what matters most at each stage.',
    },

    // 10. Is There a Perfect Entrepreneur Profile?
    {
      id: 'm1-l2-s10-h',
      type: 'heading',
      level: 2,
      text: '10. Is There a Perfect Entrepreneur Profile?',
    },
    {
      id: 'm1-l2-s10-p1',
      type: 'paragraph',
      text: 'You may wonder whether successful entrepreneurs share one fixed personality or background. The answer is no.',
    },
    {
      id: 'm1-l2-s10-p2',
      type: 'paragraph',
      text: 'Entrepreneurs come from different educational backgrounds, industries, financial situations and professional experiences. Some are technical experts; others come from sales, finance, healthcare, manufacturing or creative industries. Some start immediately after education, while others begin after years of professional experience.',
    },
    {
      id: 'm1-l2-s10-p3',
      type: 'paragraph',
      text: "What matters is not matching a perfect founder profile. It is understanding your own capabilities, recognising the requirements of the opportunity and building the skills and support needed to move forward. Harvard Business School highlights the importance of self-awareness, complementary team capabilities and managing risk. Stanford's entrepreneurship research also emphasises the importance of understanding yourself and developing personal resilience.",
    },
    {
      id: 'm1-l2-s10-n1',
      type: 'note',
      label: 'Simple Lesson',
      variant: 'blue',
      text: '**Do not waste time trying to become someone else\'s version of an entrepreneur. Understand your own strengths and build from there.**',
    },

    // 11. Practical Self-Reflection: Understand Your Readiness
    {
      id: 'm1-l2-s11-h',
      type: 'heading',
      level: 2,
      text: '11. Practical Self-Reflection: Understand Your Readiness',
    },
    {
      id: 'm1-l2-s11-p1',
      type: 'paragraph',
      text: 'Before moving forward, take a few minutes to reflect on yourself. You do not need perfect answers. Be honest.',
    },
    {
      id: 'm1-l2-s11-cards',
      type: 'cards',
      items: [
        {
          title: 'Your Strengths',
          description: 'What are three things you can do well? Which of your skills could be useful in a business?',
        },
        {
          title: 'Your Development Areas',
          description: 'Which skills do you currently lack? What is one important skill you should start developing?',
        },
        {
          title: 'Your Motivation',
          description: 'Why are you interested in entrepreneurship? What do you want to achieve through it?',
        },
        {
          title: 'Your Resources',
          description: 'How much time can you realistically dedicate? What knowledge, people or financial resources can you access?',
        },
        {
          title: 'Your Readiness',
          description: 'What responsibilities must you consider before starting? What is one practical step you can take towards your goal?',
        },
      ],
    },
    {
      id: 'm1-l2-s11-p2',
      type: 'paragraph',
      text: 'The objective is not to decide whether you are ready to start a company tomorrow. The objective is to understand where you are today and what you need to improve.',
    },

    // 12. Key Takeaways
    {
      id: 'm1-l2-s12-takeaway',
      type: 'takeaway',
      title: '12. Key Takeaways',
      points: [
        '1. Entrepreneurial self-discovery means understanding your abilities, motivations, values and limitations.',
        '2. Strengths help you identify what you can contribute to a business.',
        '3. Skill gaps show where you need learning, collaboration or professional support.',
        '4. Understanding your motivation helps clarify why you want to pursue entrepreneurship.',
        '5. Personal values influence business decisions and relationships.',
        '6. Resources include financial, human, knowledge, time and network resources.',
        '7. Entrepreneurial readiness has three dimensions: psychological, social and economic.',
        '8. Risk capacity depends on your personal circumstances and responsibilities.',
        '9. A personal development plan helps you prioritise what to learn now, what to learn next and where to seek expert support.',
        '10. There is no single perfect profile for becoming an entrepreneur.',
      ],
    },

    // Final Thought
    {
      id: 'm1-l2-s13-h',
      type: 'heading',
      level: 2,
      text: 'Final Thought',
    },
    {
      id: 'm1-l2-s13-p1',
      type: 'paragraph',
      text: 'Before we finish, I want you to remember something.',
    },
    {
      id: 'm1-l2-s13-p2',
      type: 'paragraph',
      text: 'You do not need to have all the money, skills, connections or experience before beginning your entrepreneurial journey. But you should understand what you have, what you lack and what you need to develop.',
    },
    {
      id: 'm1-l2-s13-p3',
      type: 'paragraph',
      text: 'Be honest about your strengths. Accept your limitations. Understand your responsibilities and keep improving yourself. Because building a business is not only about developing a product or finding customers—it is also about developing the person who will make the decisions behind that business.',
    },
    {
      id: 'm1-l2-s13-p4',
      type: 'paragraph',
      text: "I'm Satyajit Das, and this is EPEEX. See you in the next learning stage!",
    },
  ],
};

export const MODULE_01_SMART_REVISION: Partial<Lesson> = {
  title: 'Smart Revision – What Have You Learned?',
  description:
    'Connect all key concepts from Module 01: entrepreneurial mindset, self-discovery, readiness, and your personal development plan.',
  readingTime: 6,
  contentBlocks: [
    // Welcome, Founder!
    {
      id: 'm1-sr-s0-h',
      type: 'heading',
      level: 2,
      text: 'Welcome, Founder!',
    },
    {
      id: 'm1-sr-s0-p1',
      type: 'paragraph',
      text: "Hi Founder! I'm Satyajit Das, and welcome to your first Smart Revision session at EPEEX.",
    },
    {
      id: 'm1-sr-s0-p2',
      type: 'paragraph',
      text: "You have completed both lessons of Module 01. Now, let's connect everything you have learned and understand what you should remember before moving forward.",
    },
    {
      id: 'm1-sr-s0-p3',
      type: 'paragraph',
      text: 'This is not about repeating the lessons word for word. It is about remembering the most important concepts and understanding how they work together.',
    },

    // 01. Think Like an Entrepreneur
    {
      id: 'm1-sr-s1-h',
      type: 'heading',
      level: 2,
      text: '01. Think Like an Entrepreneur',
    },
    {
      id: 'm1-sr-s1-p1',
      type: 'paragraph',
      text: 'An entrepreneurial mindset is the ability to recognise opportunities, solve problems, take calculated risks and create value. You learned five essential characteristics:',
    },
    {
      id: 'm1-sr-s1-l1',
      type: 'list',
      style: 'numbered',
      items: [
        '**Opportunity Recognition** – Identifying possibilities within problems and market needs.',
        '**Problem-Solving** – Understanding challenges and developing practical solutions.',
        '**Calculated Risk-Taking** – Making informed decisions while understanding uncertainty.',
        '**Adaptability** – Learning, improving and responding to change.',
        '**Ownership** – Taking responsibility for decisions and results.',
      ],
    },
    {
      id: 'm1-sr-s1-n1',
      type: 'note',
      label: 'Remember',
      variant: 'blue',
      text: 'Entrepreneurship is not defined by your job title. **It is defined by how you think and act.**',
    },

    // 02. Develop the Right Mindset
    {
      id: 'm1-sr-s2-h',
      type: 'heading',
      level: 2,
      text: '02. Develop the Right Mindset',
    },
    {
      id: 'm1-sr-s2-p1',
      type: 'paragraph',
      text: 'You also explored two important ideas:',
    },
    {
      id: 'm1-sr-s2-cards',
      type: 'cards',
      items: [
        {
          title: 'Growth Mindset',
          description:
            'Your abilities can improve through learning, practice and feedback. Do not treat your current limitations as permanent.',
        },
        {
          title: 'Learning from Failure',
          description:
            'A failed attempt can provide useful information. Analyse what went wrong, identify the reason and improve your next decision.',
        },
      ],
    },
    {
      id: 'm1-sr-s2-p2',
      type: 'paragraph',
      text: 'An entrepreneur does not need to know everything. They need to recognise what they know, what they do not know and how to develop or access the missing skills.',
    },

    // 03. Understand Yourself Before Starting
    {
      id: 'm1-sr-s3-h',
      type: 'heading',
      level: 2,
      text: '03. Understand Yourself Before Starting',
    },
    {
      id: 'm1-sr-s3-p1',
      type: 'paragraph',
      text: 'Entrepreneurial self-discovery means understanding your personal capabilities and circumstances. Remember these five areas:',
    },
    {
      id: 'm1-sr-s3-l1',
      type: 'list',
      style: 'bullet',
      items: [
        '**Strengths:** What skills and abilities can you contribute?',
        '**Weaknesses:** Which skills or areas need improvement?',
        '**Motivation:** Why do you want to become an entrepreneur?',
        '**Values:** What principles will guide your decisions?',
        '**Resources:** What money, time, knowledge, people and connections can you access?',
      ],
    },
    {
      id: 'm1-sr-s3-p2',
      type: 'paragraph',
      text: 'Understanding these areas helps you make realistic business decisions.',
    },

    // 04. Evaluate Your Entrepreneurial Readiness
    {
      id: 'm1-sr-s4-h',
      type: 'heading',
      level: 2,
      text: '04. Evaluate Your Entrepreneurial Readiness',
    },
    {
      id: 'm1-sr-s4-p1',
      type: 'paragraph',
      text: 'Your readiness can be understood through three dimensions:',
    },
    {
      id: 'm1-sr-s4-tbl',
      type: 'table',
      headers: ['Dimension', 'What it means'],
      rows: [
        ['Psychological', 'Your mindset, resilience and ability to handle challenges.'],
        ['Social', 'Your relationships, support system and professional network.'],
        ['Economic', 'Your financial position and ability to manage business commitments.'],
      ],
    },
    {
      id: 'm1-sr-s4-p2',
      type: 'paragraph',
      text: 'You also learned about **risk capacity**. Not everyone can take the same financial or personal risks. Your decisions should reflect your responsibilities, available resources and financial circumstances.',
    },

    // 05. Build Your Personal Development Plan
    {
      id: 'm1-sr-s5-h',
      type: 'heading',
      level: 2,
      text: '05. Build Your Personal Development Plan',
    },
    {
      id: 'm1-sr-s5-p1',
      type: 'paragraph',
      text: 'You do not have to learn everything at once. Organise your development into three categories:',
    },
    {
      id: 'm1-sr-s5-cards',
      type: 'cards',
      items: [
        {
          title: 'Learn Now',
          description: 'Skills required for your immediate goals.',
        },
        {
          title: 'Learn Next',
          description: 'Skills that will become important as your business develops.',
        },
        {
          title: 'Get Expert Support',
          description: 'Areas where professional knowledge or experience is necessary.',
        },
      ],
    },
    {
      id: 'm1-sr-s5-p2',
      type: 'paragraph',
      text: 'This approach helps you focus on the most important development areas instead of trying to master everything simultaneously.',
    },

    // 06. The Complete Learning Framework
    {
      id: 'm1-sr-s6-h',
      type: 'heading',
      level: 2,
      text: '06. The Complete Learning Framework',
    },
    {
      id: 'm1-sr-s6-p1',
      type: 'paragraph',
      text: "Let's connect both lessons into one simple entrepreneurial development journey:",
    },
    {
      id: 'm1-sr-s6-flow',
      type: 'flow',
      title: 'Think → Discover → Prepare → Develop → Act',
      steps: [
        { label: 'Think', detail: 'Develop an entrepreneurial mindset.' },
        { label: 'Discover', detail: 'Understand your strengths, weaknesses and motivations.' },
        { label: 'Prepare', detail: 'Evaluate your resources, responsibilities and readiness.' },
        { label: 'Develop', detail: 'Build the skills and support you need.' },
        { label: 'Act', detail: 'Start taking informed and practical steps.' },
      ],
    },
    {
      id: 'm1-sr-s6-p2',
      type: 'paragraph',
      text: 'This is the foundation you will carry into the remaining EPEEX modules.',
    },

    // 07. Founder Reflection
    {
      id: 'm1-sr-s7-h',
      type: 'heading',
      level: 2,
      text: '07. Founder Reflection',
    },
    {
      id: 'm1-sr-s7-p1',
      type: 'paragraph',
      text: 'Before moving to Module 02, take a moment to answer these questions honestly:',
    },
    {
      id: 'm1-sr-s7-l1',
      type: 'list',
      style: 'numbered',
      items: [
        'What is one strength you can use to build a business?',
        'What is one important skill you need to improve?',
        'Why do you want to become an entrepreneur?',
        'What is one resource you currently have, and one you still need?',
        'What is one practical step you can take towards your entrepreneurial goal?',
      ],
    },
    {
      id: 'm1-sr-s7-p2',
      type: 'paragraph',
      text: 'You do not need perfect answers. The purpose is to understand yourself better.',
    },

    // Final Takeaway
    {
      id: 'm1-sr-s8-h',
      type: 'heading',
      level: 2,
      text: 'Final Takeaway',
    },
    {
      id: 'm1-sr-s8-p1',
      type: 'paragraph',
      text: 'Founder, remember this: a business may begin with an idea, but building it requires the right thinking, self-awareness, preparation and continuous development. Do not focus only on becoming a business owner. Focus on becoming someone capable of identifying problems, making informed decisions, learning continuously and creating value.',
    },
    {
      id: 'm1-sr-s8-n1',
      type: 'note',
      label: 'Module 01 Complete',
      variant: 'blue',
      text: '**Your first step towards entrepreneurship is not building a company. It is building yourself.**',
    },
    {
      id: 'm1-sr-s8-p2',
      type: 'paragraph',
      text: "I'm Satyajit Das, and this is EPEEX. Congratulations on completing Module 01. Your entrepreneurial foundation starts here. See you in Module 02!",
    },
  ],
};
