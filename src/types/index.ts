export type UserRole = 'free' | 'pro' | 'admin';

export type PublishStatus = 'draft' | 'published';

export type AccessTier = 'free' | 'pro';

export type JourneyStage =
  | 'Discover'
  | 'Validate'
  | 'Build'
  | 'Launch'
  | 'Operate'
  | 'Scale';

export type WeekRange = 'Weeks 1 - 4' | 'Weeks 5 - 8' | 'Weeks 9 - 12';

export type DifficultyLevel = 'Beginner' | 'Intermediate' | 'Advanced' | 'Expert';

export type AccentColor = 'purple' | 'orange' | 'blue' | 'green';

export interface UserProfile {
  uid: string;
  displayName: string;
  email: string;
  photoURL?: string;
  role: UserRole;
  termsVersion?: string;
  termsAcceptedAt?: string;
  createdAt: string;
  updatedAt: string;
}

export interface Module {
  moduleId: string;
  title: string;
  slug: string;
  description: string;
  order: number;
  level: JourneyStage;
  phase?: string;
  weekGroup?: WeekRange;
  difficultyLevel?: DifficultyLevel;
  status: PublishStatus;
  objectives: string[];
  estimatedDuration: string;
  accentColor: AccentColor;
  accessTier: AccessTier;
  createdAt: string;
  updatedAt: string;
}

export interface Chapter {
  chapterId: string;
  moduleId: string;
  title: string;
  description: string;
  order: number;
  status: PublishStatus;
}

export interface LessonReference {
  title: string;
  url: string;
  source?: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export type ContentBlock =
  | {
      id: string;
      type: 'heading';
      level: 2 | 3;
      text: string;
    }
  | {
      id: string;
      type: 'paragraph';
      text: string;
    }
  | {
      id: string;
      type: 'list';
      style: 'bullet' | 'numbered';
      items: string[];
    }
  | {
      id: string;
      type: 'table';
      headers: string[];
      rows: string[][];
    }
  | {
      id: string;
      type: 'image';
      url: string;
      alt: string;
      caption?: string;
    }
  | {
      id: string;
      type: 'callout';
      variant: 'info' | 'warning' | 'legal' | 'application';
      title: string;
      text: string;
    }
  | {
      id: string;
      type: 'example';
      company: string;
      title: string;
      text: string;
      source?: string;
    }
  | {
      id: string;
      type: 'terminology';
      terms: { term: string; definition: string }[];
    }
  | {
      id: string;
      type: 'takeaway';
      title?: string;
      points: string[];
    }
  | {
      id: string;
      type: 'objectives';
      items: string[];
    }
  | {
      id: string;
      type: 'flow';
      title?: string;
      steps: { label: string; detail?: string }[];
    }
  | {
      id: string;
      type: 'note';
      label?: string;
      variant?: 'blue' | 'amber';
      text: string;
    }
  | {
      id: string;
      type: 'checklist';
      title?: string;
      items: string[];
    }
  | {
      id: string;
      type: 'cards';
      items: { title: string; description: string; highlight?: string }[];
    }
  | {
      id: string;
      type: 'chips';
      label?: string;
      items: string[];
    }
  | {
      id: string;
      type: 'compare';
      leftTitle: string;
      leftTone?: 'green' | 'rose' | 'blue';
      leftItems: string[];
      rightTitle: string;
      rightTone?: 'green' | 'rose' | 'blue';
      rightItems: string[];
    }
  | {
      id: string;
      type: 'formula';
      label: string;
      lines: { label?: string; expression: string; tone?: 'blue' | 'green' | 'white' }[];
    };

export interface Lesson {
  lessonId: string;
  moduleId: string;
  chapterId: string;
  title: string;
  slug: string;
  description: string;
  contentBlocks: ContentBlock[];
  summary?: string[];
  quiz?: QuizQuestion[];
  readingTime: number;
  order: number;
  status: PublishStatus;
  accessTier: AccessTier;
  references: LessonReference[];
  createdAt: string;
  updatedAt: string;
}

export interface UserProgress {
  id: string;
  uid: string;
  lessonId: string;
  moduleId: string;
  chapterId: string;
  completed: boolean;
  completedAt?: string;
  lastOpenedAt: string;
}

export interface Bookmark {
  id: string;
  uid: string;
  lessonId: string;
  createdAt: string;
}

export type SubscriptionStatus =
  | 'inactive'
  | 'created'
  | 'authenticated'
  | 'active'
  | 'pending'
  | 'halted'
  | 'cancelled'
  | 'completed'
  | 'expired';

export interface Subscription {
  uid: string;
  planId: string;
  razorpaySubscriptionId?: string;
  razorpayOrderId?: string;
  status: SubscriptionStatus;
  currentPeriodStart?: string;
  currentPeriodEnd?: string;
  expiryWarningSentFor?: string;
  expiredNoticeSentFor?: string;
  lastApprovedRequestId?: string;
  lastApprovedUtr?: string;
  renewedAt?: string;
  updatedAt: string;
}

export interface PaymentRecord {
  paymentId: string;
  uid: string;
  orderId: string;
  subscriptionId?: string;
  amount: number;
  currency: string;
  status: 'created' | 'authorized' | 'captured' | 'failed' | 'refunded';
  createdAt: string;
}

export interface AppSettings {
  pricing: {
    monthlyPriceInr: number;
    currency: string;
    razorpayPlanId: string;
    recurringEnabled: boolean;
  };
  accessRules: {
    freeModuleLimit: number;
    requireAuthForLessons: boolean;
  };
  platformConfiguration: {
    brandName: string;
    tagline: string;
    supportEmail: string;
    maintenanceMode: boolean;
    indiaLegalDisclaimer: string;
  };
}

export interface ModuleProgressSummary {
  moduleId: string;
  totalLessons: number;
  completedLessons: number;
  percentage: number;
  status: 'Not Started' | 'In Progress' | 'Completed';
}

export interface ChapterProgressSummary {
  chapterId: string;
  totalLessons: number;
  completedLessons: number;
  percentage: number;
}
