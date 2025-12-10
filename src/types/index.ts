export interface Startup {
  id: string;
  name: string;
  description: string;
  industry: string;
  stage: string;
  fundingGoal: number;
  foundedYear: number;
  location: string;
  website: string;
  founderName: string;
  founderEmail: string;
  teamSize: number;
  isCertified: boolean;
  certifiedBy?: string;
  createdAt: Date;
}

export interface Investor {
  id: string;
  name: string;
  email: string;
  company: string;
  investmentFocus: string[];
  minInvestment: number;
  maxInvestment: number;
  portfolio: string[];
  bio: string;
  location: string;
  isVerified: boolean;
  createdAt: Date;
}

export type StartupStage = 
  | "idea"
  | "mvp"
  | "seed"
  | "series-a"
  | "series-b"
  | "growth";

export type Industry =
  | "fintech"
  | "healthtech"
  | "edtech"
  | "ecommerce"
  | "saas"
  | "ai-ml"
  | "cleantech"
  | "biotech"
  | "other";
