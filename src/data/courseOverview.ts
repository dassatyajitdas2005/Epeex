export interface CourseParticipantItem {
  id: string;
  title: string;
  subtitle: string;
}

export interface CourseBenefitItem {
  id: string;
  title: string;
  subtitle: string;
}

export interface CourseOverviewData {
  courseTitle: string;
  totalWeeks: number;
  totalModules: number;
  tagline: string;
  description: string;
  participants: CourseParticipantItem[];
  benefitsCenterLabel: string;
  benefits: CourseBenefitItem[];
  followUpLabel: string;
  followUpSteps: string[];
}

export const COURSE_OVERVIEW: CourseOverviewData = {
  courseTitle: 'Entrepreneurship & Business Building',
  totalWeeks: 12,
  totalModules: 24,
  tagline: '12 Weeks · 24 Structured Modules',
  description:
    'A comprehensive 12-week entrepreneurship curriculum designed to take learners from core business fundamentals, finance, marketing, and operations to launching technology or social ventures.',
  participants: [
    {
      id: 'students',
      title: 'STUDENTS',
      subtitle: 'Make Informed Career Choices',
    },
    {
      id: 'professionals',
      title: 'WORKING PROFESSIONALS',
      subtitle: 'Build Cross-Functional Skills',
    },
    {
      id: 'entrepreneurs',
      title: 'ENTREPRENEURS',
      subtitle: 'Learn Startup and Business Skills',
    },
  ],
  benefitsCenterLabel: 'ELEVATE YOUR CAREER',
  benefits: [
    {
      id: 'choices',
      title: 'INFORMED CAREER CHOICES',
      subtitle: 'Gain perspective to plan Career Goals',
    },
    {
      id: 'corporate',
      title: 'HIGHER CORPORATE ROLES',
      subtitle: 'Take broader responsibility',
    },
    {
      id: 'startups',
      title: 'SUCCESSFUL START UPS',
      subtitle: 'Understand the Startup Methodology',
    },
  ],
  followUpLabel: 'Career Acceleration',
  followUpSteps: [
    'Explore Broader, Cross-Functional Roles & Opportunities',
    'Enrol into specialised Management or Entrepreneurship program',
    "Approach an Incubator with 'Startup Idea'",
  ],
};
