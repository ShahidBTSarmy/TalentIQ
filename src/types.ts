export interface Employee {
  id: string;
  name: string;
  role: string;
  department: 'Engineering' | 'Strategy' | 'Experience' | 'Product' | 'Data' | 'Marketing' | 'Sales & Growth' | 'People Operations';
  avatar: string;
  verified: boolean;
  starred: boolean;
  performanceScore: number;
  engagementLevel: number;
  attritionRisk: 'Low' | 'Moderate' | 'High' | 'Zero' | 'Critical';
  attritionRiskValue: number; // 0 - 100
  tenure: string;
  roleCriticality: number; // 0.0 - 10.0
  compGap: number; // e.g. -15 for -15%
  skills: string[];
  recent1on1s: string;
  growthStatus: string;
}

export interface KPI {
  id: string;
  title: string;
  value: string;
  change: string;
  isNegative: boolean;
  icon: string;
  sparklinePath: string;
}

export interface AIInsight {
  id: string;
  badge: 'URGENT' | 'STRATEGIC' | 'OPTIMIZATION';
  badgeColor: string;
  timeframe: string;
  title: string;
  description: string;
  actionText: string;
  type: 'simulation' | 'slate' | 'workflow';
}

export interface PlaybookRecommendation {
  id: string;
  title: string;
  impact: 'High Impact' | 'Medium Impact' | 'Retention Focus';
  impactColor: string;
  description: string;
  iconName: string;
  primaryAction: string;
  secondaryAction?: string;
}
