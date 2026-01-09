// utils/skillExtractor.js
// utils/skillExtractor.js

import { SKILLS_LIST } from "./skillsList.js";

export function extractSkillsFromText(text = "") {
  if (!text || typeof text !== "string") return [];

  // Normalize the text for better matching
  const cleanText = text
    .replace(/\s+/g, " ") // collapse weird spacing
    .normalize("NFKD")    // remove unicode formatting
    .toLowerCase();       // make matching case insensitive

  const found = [];

  

  SKILLS_LIST.forEach((skill) => {
    const escapedSkill = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`\\b${escapedSkill.toLowerCase()}\\b`, "i");

    if (regex.test(cleanText)) {
      found.push(skill);
    }
  });

  return [...new Set(found)];
}



/**import { SKILLS_LIST } from "./skillsList.js";

export function extractSkillsFromText(text = "") {
  const found = [];

  SKILLS_LIST.forEach((skill) => {
    const escapedSkill = skill.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
    const regex = new RegExp(`\\b${escapedSkill}\\b`, "i");

    if (regex.test(text)) {
      found.push(skill);
    }
  });

  return [...new Set(found)];
}
*/