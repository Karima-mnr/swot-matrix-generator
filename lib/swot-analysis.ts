import type { SWOTData } from "@/types/swot";

const STRENGTH_KEYWORDS = [
  "strong brand", "market leader", "leading", "dominant", "advantage", "superior",
  "innovative", "patent", "proprietary", "unique", "differentiated", "efficient",
  "high quality", "premium", "loyal customer", "high margin", "profitable",
  "skilled team", "expert", "talented", "experienced", "strong financial",
  "low cost", "economies of scale", "global reach", "extensive network",
  "exclusive", "partnership", "vertical integration", "strong r&d", "technology leadership"
];

const WEAKNESS_KEYWORDS = [
  "weak", "limited", "lack", "insufficient", "poor", "outdated", "inefficient",
  "high cost", "expensive", "low margin", "unprofitable", "declining",
  "dependent", "reliant", "concentrated", "narrow", "small", "fragmented",
  "high turnover", "inexperienced", "legacy system", "bureaucratic", "slow",
  "low brand awareness", "negative reputation", "supply chain issues", "quality issues"
];

const OPPORTUNITY_KEYWORDS = [
  "opportunity", "opportunities", "expand", "expansion", "growth", "grow", "new market", 
  "emerging", "untapped", "acquisition", "merge", "strategic alliance", "partnership",
  "digital transformation", "innovation", "innovate", "new technology", "trend",
  "changing consumer", "sustainability", "green", "e-commerce", "mobile",
  "global expansion", "international", "diversification", "vertical integration",
  "government incentive", "tax benefit", "subsidy", "talented workforce",
  "potential", "avenue", "develop", "launch", "introduce"
];

const THREAT_KEYWORDS = [
  "threat", "threats", "competition", "competitor", "rival", "new entrant", "substitute",
  "regulation", "compliance", "legal", "lawsuit", "trade war", "tariff",
  "economic downturn", "recession", "inflation", "supply chain disruption",
  "cyber attack", "data breach", "security risk", "reputation risk",
  "changing preference", "market saturation", "price war", "commoditization",
  "currency fluctuation", "raw material cost", "labor shortage", "climate risk",
  "risk", "danger", "uncertainty", "volatility"
];

function extractItems(text: string, keywords: string[], maxItems: number = 5): string[] {
  const lowerText = text.toLowerCase();
  const foundItems = new Set<string>();
  
  const sentences = text.match(/[^.!?]+[.!?]+/g) || [text];
  
  for (const keyword of keywords) {
    if (foundItems.size >= maxItems) break;
    
    for (const sentence of sentences) {
      if (foundItems.size >= maxItems) break;
      
      if (sentence.toLowerCase().includes(keyword)) {
        let item = sentence.trim();
        item = item.replace(/\s+/g, " ");
        item = item.charAt(0).toUpperCase() + item.slice(1);
        if (item.length > 120) {
          item = item.substring(0, 117) + "...";
        }
        foundItems.add(item);
      }
    }
  }
  
  return Array.from(foundItems).slice(0, maxItems);
}

export function analyzeSWOT(enterpriseText: string): SWOTData {
  const cleanText = enterpriseText.trim();
  
  let strengths = extractItems(cleanText, STRENGTH_KEYWORDS, 5);
  let weaknesses = extractItems(cleanText, WEAKNESS_KEYWORDS, 5);
  let opportunities = extractItems(cleanText, OPPORTUNITY_KEYWORDS, 5);
  let threats = extractItems(cleanText, THREAT_KEYWORDS, 5);
  
  // Ensure each category has at least 2 items
  if (strengths.length < 2) {
    strengths = ["Core competencies identified", "Market position established", ...strengths];
  }
  if (weaknesses.length < 2) {
    weaknesses = ["Resource optimization needed", "Process improvements possible", ...weaknesses];
  }
  if (opportunities.length < 2) {
    opportunities = ["Market expansion potential", "Strategic growth avenues", ...opportunities];
  }
  if (threats.length < 2) {
    threats = ["Competitive dynamics to monitor", "External risk factors present", ...threats];
  }
  
  return {
    strengths: [...new Set(strengths)].slice(0, 5),
    weaknesses: [...new Set(weaknesses)].slice(0, 5),
    opportunities: [...new Set(opportunities)].slice(0, 5),
    threats: [...new Set(threats)].slice(0, 5),
  };
}