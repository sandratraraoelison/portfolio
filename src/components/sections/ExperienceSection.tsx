/**
 * Section Expérience
 */

import { useTranslation } from "../../hooks/useTranslation";
import { useLanguage } from "../../context/useLanguage";
import { experiences } from "../../data/experience";
import styles from "./ExperienceSection.module.css";

export const ExperienceSection = () => {
  const t = useTranslation();
  const { language } = useLanguage();

  return (
    <section id="experience" className={styles.experience}>
      <div className={styles.container}>
        <h2 className={styles.title} data-motion>{t.experience.title}</h2>

        <div className={styles.timeline} data-timeline>
          <div className={styles.timelineTrack} aria-hidden="true" />
          {experiences.map((exp) => {
            const content = language === "en" ? { ...exp, ...exp.translations?.en } : exp;
            return (
              <div key={exp.id} className={styles.timelineItem} data-timeline-step>
                <div className={styles.timelineMarker}></div>
                <div className={styles.timelineContent} data-motion>
                  <h3 className={styles.position}>{content.position}</h3>
                  <p className={styles.company}>{exp.company}</p>
                  <p className={styles.period}>{content.period}</p>
                  <p className={styles.description}>{content.description}</p>
                  <div className={styles.technologies}>
                    {content.technologies.map((tech) => (
                      <span key={tech} className={styles.tech}>
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

              </div>
            );
          })}
        </div>
        <div className={styles.education} data-motion>
          <p className={styles.educationEyebrow}>{t.experience.education}</p>
          <h3>{t.experience.educationTitle}</h3>
          <p className={styles.educationPlace}>{t.experience.educationPlace}</p>
          <ul className={styles.educationProjects}>
            <li>{t.experience.educationProject1}</li>
            <li>{t.experience.educationProject2}</li>
            <li>{t.experience.educationProject3}</li>
          </ul>
        </div>
      </div>
    </section>
  );
};
