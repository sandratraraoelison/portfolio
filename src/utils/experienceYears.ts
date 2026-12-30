import { experiences } from "../data/experience";

/** Years of professional developer experience, counted from the earliest developer role. */
export const getExperienceYears = () => {
  const years = experiences
    .filter((item) => /développeur|developer/i.test(item.position))
    .map((item) => {
      const match = item.period.match(/\d{4}/g);
      return match ? Number(match[0]) : null;
    })
    .filter((year): year is number => year !== null);

  if (years.length === 0) {
    return 3;
  }

  const earliest = Math.min(...years);
  const currentYear = new Date().getFullYear();
  return Math.max(1, currentYear - earliest);
};
