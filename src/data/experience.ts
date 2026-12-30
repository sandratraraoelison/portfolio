import type { Experience } from "../types/portfolio";

export const experiences: Experience[] = [
  {
    id: "1", company: "UBITIK", position: "Développeur / Testeur", period: "Février 2023 - Présent",
    description: "Développer, faire évoluer, déboguer et maintenir des applications web. Reproduire les anomalies signalées, valider les correctifs et contribuer aux tests fonctionnels et de non-régression avant livraison.",
    technologies: ["JavaScript", "TypeScript", "Node.js", "PHP", "Tests fonctionnels", "Régression"],
    translations: {
      en: {
        position: "Developer / Tester", period: "February 2023 - Present",
        description: "Develop, improve, debug and maintain web applications. Reproduce reported issues, validate fixes and contribute to functional and non-regression testing before release.",
        technologies: ["JavaScript", "TypeScript", "Node.js", "PHP", "Functional testing", "Regression"],
      },
    },
  },
  {
    id: "2", company: "MAKI AGENCY", position: "Développeur PHP / WordPress", period: "Novembre 2022 - Janvier 2023",
    description: "Développement back-end avec WordPress/PHP et participation aux corrections applicatives.",
    technologies: ["PHP", "WordPress"],
    translations: {
      en: {
        position: "PHP / WordPress Developer", period: "November 2022 - January 2023",
        description: "Back-end development with WordPress/PHP and support for application fixes.",
      },
    },
  },
  {
    id: "3", company: "Freelance", position: "Développeur freelance", period: "2020 - 2022",
    description: "Missions ponctuelles de développement, maintenance et débogage selon les besoins des clients.",
    technologies: ["React.js", "Next.js", "Node.js", "PHP"],
    translations: {
      en: {
        position: "Freelance developer", period: "2020 - 2022",
        description: "Occasional development, maintenance and debugging assignments based on client needs.",
      },
    },
  },
  {
    id: "4", company: "NOVOCOMM OGILVY", position: "Conseil en informatique", period: "2019 - 2020",
    description: "Développement informatique, assistance technique et maintenance des réseaux.",
    technologies: ["Assistance", "Réseaux", "Maintenance"],
    translations: {
      en: {
        position: "IT consultant", period: "2019 - 2020",
        description: "Software development, technical support and network maintenance.",
        technologies: ["Support", "Networks", "Maintenance"],
      },
    },
  },
];
