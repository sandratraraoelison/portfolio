/**
 * Section Contact
 */

import { useState } from "react";
import { useTranslation } from "../../hooks/useTranslation";
import { Button } from "../common/Button";
import styles from "./ContactSection.module.css";

const CONTACT_EMAIL = "raoelisonsandratra@gmail.com";

const iconProps = {
  viewBox: "0 0 24 24",
  width: 18,
  height: 18,
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 1.8,
  strokeLinecap: "round",
  strokeLinejoin: "round",
  "aria-hidden": true,
  focusable: "false",
} as const;

const MailIcon = () => (
  <svg {...iconProps}>
    <rect x="3" y="5" width="18" height="14" rx="2" />
    <path d="m3 7 9 6 9-6" />
  </svg>
);

const PhoneIcon = () => (
  <svg {...iconProps}>
    <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1 1 .4 2 .7 2.9a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.2-1.2a2 2 0 0 1 2.1-.5c.9.3 1.9.6 2.9.7a2 2 0 0 1 1.7 2Z" />
  </svg>
);

const PinIcon = () => (
  <svg {...iconProps}>
    <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
);

const LinkIcon = () => (
  <svg {...iconProps}>
    <path d="M14 3h7v7" />
    <path d="M10 14 21 3" />
    <path d="M21 14v5a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h5" />
  </svg>
);

export const ContactSection = () => {
  const t = useTranslation();
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [draftReady, setDraftReady] = useState(false);

  const subject = encodeURIComponent(`Portfolio contact — ${formData.name}`);
  const body = encodeURIComponent(
    `${formData.message}\n\n— ${formData.name}\n${formData.email}`,
  );
  const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setDraftReady(true);
    window.location.assign(mailtoHref);
  };

  return (
    <section id="contact" className={styles.contact}>
      <div className={styles.container}>
        <h2 className={styles.title} data-motion>{t.contact.title}</h2>
        <p className={styles.subtitle}>{t.contact.subtitle}</p>

        <div className={styles.content}>
          <div className={styles.info} data-motion>
            <div className={styles.infoItem}>
              <span className={styles.infoIcon}><MailIcon /></span>
              <div>
                <h3>{t.contact.email}</h3>
                <a href={`mailto:${CONTACT_EMAIL}`}>
                  {CONTACT_EMAIL}
                </a>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.infoIcon}><PhoneIcon /></span>
              <div>
                <h3>{t.contact.phone}</h3>
                <p>{t.contact.phoneValue}</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.infoIcon}><PinIcon /></span>
              <div>
                <h3>{t.contact.location}</h3>
                <p>{t.contact.locationValue}</p>
              </div>
            </div>

            <div className={styles.infoItem}>
              <span className={styles.infoIcon}><LinkIcon /></span>
              <div>
                <h3>{t.contact.networks}</h3>
                <div className={styles.socialLinks}>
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
                </div>
              </div>
            </div>
          </div>

          <form className={styles.form} data-motion data-motion-delay="100" onSubmit={handleSubmit} aria-describedby="contact-mailto-note">
            <p className={styles.formNote} id="contact-mailto-note">{t.contact.mailtoNote}</p>
            <div className={styles.formGroup}>
              <label htmlFor="name">{t.contact.name}</label>
              <input
                type="text"
                id="name"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                autoComplete="name"
                autoCapitalize="words"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="email">{t.contact.email}</label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                required
                autoComplete="email"
                autoCapitalize="none"
              />
            </div>

            <div className={styles.formGroup}>
              <label htmlFor="message">{t.contact.message}</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                rows={5}
                required
              ></textarea>
            </div>

            <Button type="submit" variant="primary" size="lg">
              {t.contact.send}
            </Button>

            {draftReady && (
              <div className={styles.successMessage} role="status" aria-live="polite">
                <p>{t.contact.draftReady}</p>
                <p>
                  {t.contact.fallback}{" "}
                  <a href={mailtoHref}>{CONTACT_EMAIL}</a>
                </p>
              </div>
            )}
          </form>
        </div>
      </div>
    </section>
  );
};
