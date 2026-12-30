/**
 * Section Compétences
 */

import { useTranslation } from "../../hooks/useTranslation";
import { useLanguage } from "../../context/useLanguage";
import { skills } from "../../data/skills";
import styles from "./SkillsSection.module.css";

const levelPercent = { beginner: 30, intermediate: 60, advanced: 100 } as const;

export const SkillsSection = () => {
  const t = useTranslation();
  const { language } = useLanguage();

  const categories = [
    { key: "frontend", label: t.skills.frontend, icon: "</>" },
    { key: "backend", label: t.skills.backend, icon: "{ }" },
    { key: "tools", label: t.skills.tools, icon: "/ /" },
  ];

  return (
    <section id="skills" className={styles.skills}>
      <div className={styles.container}>
        <h2 className={styles.title} data-motion>{t.skills.title}</h2>

        <div className={styles.content}>
          {categories.map((category) => (
            <div key={category.key} className={styles.category} data-motion>
              <div className={styles.categoryHeader}>
                <span className={styles.icon} aria-hidden="true">{category.icon}</span>
                <h3>{category.label}</h3>
              </div>

              <div className={styles.skillsList}>
                {skills
                  .filter((skill) => skill.category === category.key)
                  .map((skill) => {
                    const name = language === "en" ? skill.translations?.en?.name ?? skill.name : skill.name;
                    return (
                      <div key={skill.id} className={styles.skill}>
                        <span className={styles.skillName}>{name}</span>
                        <span className={styles.skillLevel} aria-hidden="true">
                          {t.skills.levels[skill.level]}
                        </span>
                        <div
                          className={styles.skillBar}
                          role="progressbar"
                          aria-label={name}
                          aria-valuemin={0}
                          aria-valuemax={100}
                          aria-valuenow={levelPercent[skill.level]}
                          aria-valuetext={t.skills.levels[skill.level]}
                        >
                          <div
                            className={`${styles.skillFill} ${
                              styles[`level-${skill.level}`]
                            }`}
                          ></div>
                        </div>
                      </div>
                    );
                  })}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
