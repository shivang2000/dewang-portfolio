export interface ExpertiseArea {
  title: string;
  subtitle: string;
  description: string;
  skills: string[];
}

export const expertise: ExpertiseArea[] = [
  {
    title: "FINANCIAL PLANNING & ANALYSIS",
    subtitle: "Strategic Financial Guidance",
    description:
      "Driving business performance through rigorous financial planning, budgeting, forecasting, and variance analysis. Translating complex financial data into actionable business insights for a USD 30M+ revenue portfolio.",
    skills: [
      "Budgeting & Forecasting",
      "Variance Analysis",
      "Financial Modeling",
      "P&L Management",
      "MIS Reporting",
      "KPI Tracking",
    ],
  },
  {
    title: "AUDIT & ASSURANCE",
    subtitle: "Risk & Compliance Excellence",
    description:
      "Comprehensive audit experience spanning statutory, internal, forensic, and cost audits across pharmaceutical, manufacturing, and services sectors. Ensuring financial integrity and regulatory adherence.",
    skills: [
      "Statutory Audit",
      "Internal Audit",
      "Risk Assessment",
      "Regulatory Compliance",
      "Due Diligence",
      "Forensic Audit",
    ],
  },
  {
    title: "BUSINESS PARTNERING",
    subtitle: "Cross-Functional Strategy",
    description:
      "Partnering with leadership teams to drive strategic decision-making through financial insights. Leading ERP implementations, process automation, and cross-functional transformation initiatives.",
    skills: [
      "ERP Systems (D365)",
      "Project Management",
      "Stakeholder Management",
      "Forex & Treasury",
      "Process Automation",
      "MS Excel Expert",
    ],
  },
];
