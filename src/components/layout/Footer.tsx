/**
 * Composant Footer
 */

import { useTranslation } from "../../hooks/useTranslation";
import styles from "./Footer.module.css";

export const Footer = () => {
  const t = useTranslation();
  const currentYear = new Date().getFullYear();

  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.content}>
          <span className={styles.logo} aria-hidden="true">S.</span>
          <div>
            <h3>Sandratra Rolando RAOELISON</h3>
            <p>{t.footer.role}</p>
          </div>
        </div>

        <div className={styles.links}>
          <a
            href="https://github.com/sandratraraoelison"
            target="_blank"
            rel="noopener noreferrer"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/sandratra-raoelison-55815a175"
            target="_blank"
            rel="noopener noreferrer"
          >
            LinkedIn
          </a>
          <a href="mailto:raoelisonsandratra@gmail.com">Email</a>
        </div>

        <div className={styles.bottom}>
          <p>
            &copy; {currentYear} Sandratra Rolando RAOELISON. {t.footer.rights}
          </p>
          <a href="#home" className={styles.backToTop}>
            {t.footer.backToTop} <span aria-hidden="true">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
};
