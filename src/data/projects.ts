export interface Project {
  number: string;
  title: string;
  category: string;
  description: string;
  tools: string;
}

export const projects: Project[] = [
  {
    number: "01",
    title: "ERP Implementation",
    category: "Digital Transformation",
    description:
      "Led finance involvement in Microsoft Dynamics 365 ERP implementation, replacing inefficient manual processes. Achieved a 30% reduction in manual tasks and 25% boost in reporting efficiency through automation and standardized data structures.",
    tools: "Microsoft Dynamics 365, Azure, Power BI",
  },
  {
    number: "02",
    title: "Airport Boutique Opening",
    category: "Strategic Finance",
    description:
      "Providing financial planning and commercial support for the launch of an airport retail boutique. Addressing high-cost structures, complex logistics, and strict regulatory requirements through feasibility analysis and profitability planning.",
    tools: "Financial Modeling, Business Case Analysis, Excel",
  },
  {
    number: "03",
    title: "Financial Reporting Automation",
    category: "Process Improvement",
    description:
      "Streamlined financial reporting for two legal entities, overcoming compliance challenges through collaboration with cross-functional teams. Reduced reporting errors by 20% and improved close cycle time.",
    tools: "Advanced Excel, VBA Macros, Power BI",
  },
  {
    number: "04",
    title: "Monopoly Venture",
    category: "Entrepreneurship",
    description:
      "Founded and operated an independent business venture, handling all financial operations, strategic planning, and business development. Built the company from inception through full operational capacity.",
    tools: "Business Strategy, Financial Planning, Operations Management",
  },
];
