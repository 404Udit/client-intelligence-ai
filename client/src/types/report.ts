export type ConfidenceLevel = 'High' | 'Medium' | 'Low';

export type InformationType =
  | 'Confirmed Fact'
  | 'Client Reported'
  | 'AI Inference'
  | 'Missing / Unavailable';

export interface InsightSection {
  summary: string;
  confidence: ConfidenceLevel;
  informationType: InformationType;
  evidence: string[];
}

export interface RiskItem {
  flag: string;
  severity: 'Low' | 'Medium' | 'High';
  evidence: string;
}

export interface RiskSection extends InsightSection {
  riskFlags: RiskItem[];
}

export interface CoachRecommendationSection extends InsightSection {
  actions: string[];
}

export interface ClientIntelligenceReport {
  weeklySummary: string;
  nutrition: InsightSection;
  exercise: InsightSection;
  sleep: InsightSection;
  hydration: InsightSection;
  symptoms: InsightSection;
  engagement: InsightSection;
  barriers: InsightSection;
  risks: RiskSection;
  recommendations: CoachRecommendationSection;
  metadata?: {
    parsedMessageCount: number;
    processedAt: string;
    llmModelUsed: string;
  };
}

export type ReviewStatus = 'Approve' | 'Edit' | 'Reject' | 'Pending';
