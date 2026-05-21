export interface Challenge {
  id: string; // e.g., "01"
  title: string;
  description: string;
  image: string;
  hasButton?: boolean;
}

export interface TimelineStep {
  id: number;
  title: string;
  date: string;
  timestamp: string;
}

export interface FAQItem {
  id: string; // "01", "02"
  question: string;
  answer: string;
}

export interface InfoCard {
  title: string;
  description?: string;
  iconName?: string;
}
