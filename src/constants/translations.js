
const en = {
  nav: {
    home: 'Home',
    about: 'About',
    experience: 'Experience',
    projects: 'Projects',
    skills: 'Skills',
    contact: 'Contact',
  },
  theme: {
    switchToLight: 'Switch to light mode',
    switchToDark: 'Switch to dark mode',
  },
  lang: {
    label: 'Language',
    en: 'English',
    de: 'Deutsch',
  },
  hero: {
    headline: 'Shashank Prakash',
    summary:
      'Data & Analytics Engineer specializing in Databricks, Snowflake, and scalable data platforms',
    titleLine: 'Data Analyst | Data Engineer | Analytics Engineer',
    ctaContact: 'Get in touch',
    ctaProjects: 'View projects',
    portraitAlt: 'Portrait of Shashank Prakash',
  },
  about: {
    title: 'About',
    bio: [
      "I am a Data & Analytics professional with over three years of experience bridging the gap between complex engineering and actionable business strategy. My expertise lies in architecting scalable ETL pipelines and high-performance BI solutions using tools like SQL, dbt, Snowflake, and Power BI.",
      'From driving an $20M retention increase through advanced Churn Analysis to helping global clients automate 60% of their manual workflows via Python and Selenium, I specialize in turning raw data into measurable growth.',
      "Currently based in Berlin, holding a Master's in Data Science, I combine technical rigor with a product-driven mindset ensuring that every dashboard and pipeline I build serves a clear, real-world purpose.",
    ],
    education: [
      {
        degree: 'Master of Science (M.Sc.) Data Science',
        school: 'Berlin School of Business and Innovation (University of Creative Arts)',
        years: 'October 2022 — May 2024',
        detail: 'Focus on Predictive Analytics, Big Data & Analytics, and Computer Vision',
      },
      {
        degree: 'Bachelor of Engineering (B.E.) Computer Science & Engineering',
        school: 'Visvesvaraya Technological University',
        years: 'August 2015 — August 2019',
        detail: 'Focus on Algorithms, Statistics, and Software Engineering.',
      },
    ],
  },
  experience: {
    title: 'Experience',
    jobs: [
      {
        company: 'Upwork Global LLC (Remote)',
        role: 'Freelance Data Consultant',
        date: 'April 2025 — Present',
        bullets: [
          'Engineered end-to-end data solutions for 6+ clients, focusing on scalable ETL pipelines, advanced BI Visualization, and process automation to drive operational efficiency.',
          'Applied best practices to analytics code, including version control (GitHub) and testing, to ensure data integrity for stakeholder reporting.',
          'Developed and managed high-performance data pipelines using dbt, Airflow, BigQuery and Azure Synapse environments.',
          'Designed, deployed, and optimized interactive real-time dashboards using Power BI and Looker and translated various complex findings into actionable KPIs for non-technical stakeholders.',
        ],
      },
      {
        company: "Lowe's India",
        role: 'Data Analyst',
        date: 'August 2019 — September 2022',
        bullets: [
          'Engineered scalable ETL pipelines for datasets exceeding 100 million rows using dbt and PySpark, utilizing Airflow and Azure Data Factory to automate workflows and maintain high data integrity.',
          'Increased reporting speed by 40% through advanced SQL query optimization and efficient data modeling (DAX/MDX) for global Power BI, and Looker dashboards.',
          'Automated manual business processes using Python (Selenium), Power Automate, and UiPath, which reduced manual operational workloads by 60%.',
          'Architected cloud workflows on BigQuery and Snowflake, ensuring rigorous data governance and validation for stakeholder-driven BI delivery.',
          'Partnered with Finance, Marketing, and Supply Chain leaders in an Agile environment to translate complex analytical findings into strategic product roadmaps and logistical solutions.',
          'Directed B2B stakeholder management and vendor onboarding, bridging the gap between technical data requirements and operational business needs.',
        ],
      },
      {
        company: 'Benchmark ESG (Gensuite)',
        role: 'Associate Product Developer',
        date: 'June 2018 — June 2019',
        bullets: [
          'Developed responsive front-end applications using JavaScript and React, ensuring high-quality user interfaces and seamless integration with backend services.',
          'Owned the full project lifecycle, translating complex business requirements into Functional Requirement Documents (FRD) and technical specifications.',
          'Conducted User Acceptance Testing (UAT) and A/B testing to validate product features, resulting in improved customer satisfaction and smooth vendor onboarding.',
        ],
      },
    ],
  },
  projects: {
    title: 'Projects',
    byId: {
      p1: {
        title: 'Resume Builder',
        description:
          'Resume Builder is a tool that helps you build your resume quickly and easily. It also helps you analse keyword density from a job description and improve your resume.',
        tags: ['Next.js', 'Tailwind CSS', 'React'],
        imageAlt: 'Resume Builder project preview',
      },
      p2: {
        title: 'Agentic Churn Platform',
        description:
          'A full-stack, leakage-free churn prediction platform that turns raw e-commerce transactions into explainable risk scores and agent-generated, schema-validated retention offers',
        tags: ['Python', 'Scikit-learn', 'XGBoost', 'SHAP', 'Streamlit', 'AWS', 'Snowflake', 'dbt', 'FastAPI'],
        imageAlt: 'Agentic Churn Platform project preview',
      },
      p3: {
        title: 'CMS (Content Management System) for Boutique',
        description: 'CMS (Content Management System) for Boutique is a tool that helps you manage your boutique content and products.',
        tags: ['Java', 'HTML', 'CSS', 'JavaScript', 'JDBC', 'MySQL'],
        imageAlt: 'CMS (Content Management System) for Boutique project preview',
      },
      p4: {
        title: 'Gamepulse Analytics',
        description:
          'End-to-end analytics platform: ingest raw data from AWS S3 into Databricks as Delta tables, model curated marts with dbt (including data tests), and visualize KPIs in Power BI.',
        tags: ['AWS S3', 'Databricks', 'Delta Lake', 'dbt', 'Power BI', 'Python'],
        imageAlt: 'Gamepulse Analytics project preview',
      },
      p5: {
        title: 'PickAPill',
        description:
          'PickAPill is a local-first Android app that helps you track multiple medication courses, manage dosing schedules, and stay on top of adherence entirely offline, with no account or cloud sync required.',
        tags: ['React Native', 'TypeScript', 'Zustand', 'MMKV', 'Notifee', 'react-native-svg', 'react-native-paper', 'react-native-vector-icons'],
        imageAlt: 'PickA-Pill project preview',
      },
      p6: {
        title: 'Stock Market ELT',
        description:
          'A serverless ELT pipeline that ingests daily OHLCV stock data and moves it through S3, AWS Glue, Snowflake, and dbt into a Streamlit dashboard.',
        tags: ['AWS Lambda', 'S3', 'AWS Glue', 'PySpark', 'Snowflake', 'dbt', 'Streamlit'],
        imageAlt: 'Stock Market ELT project preview',
      },
    },
  },
  skills: {
    sectionTitle: 'Skills & Certifications',
    certsTitle: 'Certifications',
    langsTitle: 'Languages',
    hobbiesTitle: 'Hobbies',
    categoryTitles: {
      programming: 'Programming & Scripting',
      analytics_bi: 'Data Analytics & BI Tools',
      data_eng: 'Data Engineering & Data Warehouse',
      rpa: 'RPA',
      tools: 'Tools',
    },
    skillLabels: {
      sql: 'SQL (T-SQL, P-SQL)',
      python: 'Python',
      javascript: 'JavaScript',
      react: 'React',
      node: 'Node',
      viz: 'Visualisation & Storytelling',
      excel: 'MS Excel & Power Query',
      powerbi: 'Power BI',
      looker: 'Looker',
      statistics: 'Statistics',
      mssql_wh: 'Microsoft SQL Server',
      snowflake: 'Snowflake',
      databricks: 'Databricks',
      delta_lake: 'Delta Lake',
      bigquery: 'BigQuery',
      dbt: 'dbt',
      pyspark: 'Apache PySpark',
      airflow: 'Apache Airflow',
      selenium: 'Selenium WebDriver',
      uipath: 'UiPath',
      powerautomate: 'Microsoft Power Automate',
      jupyter: 'Jupyter Notebook / JupyterLab',
      vscode: 'VS Code',
      mssql_tools: 'MS SQL Server',
      mysql: 'MySQL',
      postgres: 'PostgreSQL',
      mongo: 'MongoDB',
      aws: 'AWS',
      azure: 'Azure',
      streamlit: 'Streamlit',
    },
  },
  languages: {
    english: 'English',
    kannada: 'Kannada',
    hindi: 'Hindi',
    german: 'German',
  },
  hobbies: {
    guitar: 'Guitar',
    badminton: 'Badminton',
    cooking: 'Cooking',
    travel: 'Traveling',
  },
  certifications: {
    ibm_de: {
      name: 'Data Engineering Foundations Specialization',
      issuer: 'IBM',
    },
    snow_adv: {
      name: 'Advanced Data Engineering with Snowflake',
      issuer: 'Snowflake',
    },
    snow_de: {
      name: 'Snowflake Data Engineering',
      issuer: 'Snowflake',
    },
    udemy_marketing: {
      name: 'Marketing Analytics and Retail Business Management',
      issuer: 'Udemy',
    },
    udemy_php: {
      name: 'PHP Full Stack Web Developer Boot camp',
      issuer: 'Udemy',
    },
    linkedin_mongo: {
      name: 'MongoDB for MEAN Stack Developers',
      issuer: 'LinkedIn',
    },
  },
  contact: {
    title: 'Contact',
    connect: 'Connect',
    preferEmail: 'Prefer email? Reach me at',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send message',
    sending: 'Sending...',
    thanks: 'Thanks — Your message has been sent successfully!',
    emailLabel: 'Email',
    linkedin: 'LinkedIn',
    github: 'GitHub',
    copyLink: 'Copy to clipboard',
    errors: {
      name: 'Name is required.',
      emailRequired: 'Email is required.',
      emailInvalid: 'Enter a valid email address.',
      message: 'Please write at least a short message (8+ characters).',
    },
  },
  footer: {
    line: 'Portfolio. Built with React, Tailwind CSS, and Framer Motion.',
  },
  toast: {
    copied: 'Text copied to clipboard',
    copyFailed: 'Could not copy',
    sent: 'Message successfully sent!',
    sendFailed: 'Failed to send message. Please try again.',
  },
}

const de = {
  nav: {
    home: 'Start',
    about: 'Über mich',
    experience: 'Erfahrung',
    projects: 'Projekte',
    skills: 'Kompetenzen',
    contact: 'Kontakt',
  },
  theme: {
    switchToLight: 'Heller Modus',
    switchToDark: 'Dunkler Modus',
  },
  lang: {
    label: 'Sprache',
    en: 'English',
    de: 'Deutsch',
  },
  hero: {
    headline: 'Shashank Prakash',
    summary:
      'Daten- und Analyseingenieur mit Spezialisierung auf Databricks, Snowflake und skalierbare Datenplattformen',
    titleLine: 'Data Analyst | Data Engineer | Analytics Engineer',
    ctaContact: 'Kontakt aufnehmen',
    ctaProjects: 'Projekte ansehen',
    portraitAlt: 'Porträt von Shashank Prakash',
  },
  about: {
    title: 'Über mich',
    bio: [
      'Ich bin ein Data-&-Analytics-Profi mit über drei Jahren Erfahrung zwischen komplexer Datenarchitektur und messbarer Business-Wirkung. Mein Fokus: skalierbare ETL-Pipelines und leistungsstarke BI-Lösungen mit SQL, dbt, Snowflake und Power BI.',
      'Von einer Steigerung der Kundenbindung um 20 Mio. USD durch fortgeschrittene Churn-Analysen bis hin zur Automatisierung von 60% manueller Arbeitsabläufe für globale Kunden mit Python und Selenium, ich spezialisiere mich darauf, Rohdaten in messbares Wachstum zu verwandeln.',
      'Aktuell in Berlin, mit M.Sc. Data Science: technische Präzision gepaart mit Produktmindset, damit jedes Dashboard und jede Pipeline einen klaren Zweck erfüllt.',
    ],
    education: [
      {
        degree: 'Master of Science (M.Sc.) Data Science',
        school: 'Berlin School of Business and Innovation (University of Creative Arts)',
        years: 'Oktober 2022 — Mai 2024',
        detail: 'Schwerpunkte Predictive Analytics, Big Data & Analytics sowie Computer Vision',
      },
      {
        degree: 'Bachelor of Engineering (B.E.) Computer Science & Engineering',
        school: 'Visvesvaraya Technological University',
        years: 'August 2015 — August 2019',
        detail: 'Schwerpunkte Algorithmen, Statistik und Software Engineering.',
      },
    ],
  },
  experience: {
    title: 'Erfahrung',
    jobs: [
      {
        company: 'Upwork Global LLC',
        role: 'Freelance Data Consultant',
        date: 'April 2025 — heute',
        bullets: [
          'End-to-end Datenlösungen für 6+ Kund:innen: skalierbare ETL-Pipelines, BI-Visualisierung und Prozessautomatisierung.',
          'Best Practices (GitHub, Tests) für belastbare Stakeholder-Reports.',
          'Pipelines mit dbt, Airflow, BigQuery und Azure Synapse.',
          'Echtzeit-Dashboards in Power BI und Looker; KPIs für Fachbereiche.',
        ],
      },
      {
        company: "Lowe's India",
        role: 'Data Analyst',
        date: 'August 2019 — September 2022',
        bullets: [
          'ETL-Pipelines für >100 Mio. Zeilen mit dbt und PySpark; Orchestrierung mit Airflow und Azure Data Factory.',
          'Reporting ~40% schneller durch SQL-Optimierung und Datenmodellierung (DAX/MDX) für Power BI und Looker.',
          'Automatisierung mit Python (Selenium), Power Automate und UiPath; ~60% weniger manuelle Arbeit.',
          'Cloud-Workflows auf BigQuery und Snowflake mit Governance und Validierung.',
          'Enge Zusammenarbeit mit Finance, Marketing und Supply Chain in agilen Teams.',
          'B2B-Stakeholder und Vendor-Onboarding zwischen Fachwelt und Technik.',
        ],
      },
      {
        company: 'Benchmark ESG (Gensuite)',
        role: 'Associate Product Developer',
        date: 'Juni 2018 — Juni 2019',
        bullets: [
          'Responsive Frontends mit JavaScript und React; saubere UI-Integration.',
          'Anforderungen in FRDs und technische Spezifikationen übersetzt.',
          'UAT und A/B-Tests zur Validierung neuer Features.',
        ],
      },
    ],
  },
  projects: {
    title: 'Projekte',
    byId: {
      p1: {
        title: 'Resume Builder',
        description:
          'Resume Builder ist ein Werkzeug, das Ihnen hilft, Ihren Lebenslauf schnell und einfach zu erstellen. Es hilft Ihnen auch, die Schlüsselwortdichte aus einer Stellenbeschreibung zu analysieren und Ihren Lebenslauf zu verbessern.',
        tags: ['Next.js', 'Tailwind CSS', 'React'],
        imageAlt: 'Vorschau Resume Builder',
      },
      p2: {
        title: 'Agentic Churn Platform',
        description:
          'Eine Full-Stack-Churn-Prediction-Plattform ohne Data Leakage, die Rohdaten aus E-Commerce-Transaktionen in erklärbare Risiko-Scores und von Agenten generierte, schema-validierte Retentionsangebote überführt',
        tags: ['Python', 'Scikit-learn', 'XGBoost', 'SHAP', 'Streamlit', 'AWS', 'Snowflake', 'dbt', 'FastAPI'],
        imageAlt: 'Vorschau Agentic Churn Platform',
      },
      p3: {
        title: 'CMS (Content-Management-System) für Boutique',
        description: 'CMS (Content-Management-System) für Boutiquen ist ein Werkzeug, das Ihnen hilft, Ihre Boutique-Inhalte und Produkte zu verwalten.',
        tags: ['Java', 'HTML', 'CSS', 'JavaScript', 'JDBC', 'MySQL'],
        imageAlt: 'Vorschau CMS',
      },
      p4: {
        title: 'Gamepulse Analytics',
        description:
          'End-to-End-Analytics-Plattform: Rohdaten aus AWS S3 nach Databricks laden und als Delta-Tabellen speichern, kuratierte Marts mit dbt modellieren (inkl. Tests) und KPIs in Power BI visualisieren.',
        tags: ['AWS S3', 'Databricks', 'Delta Lake', 'dbt', 'Power BI', 'Python'],
        imageAlt: 'Vorschau Gamepulse Analytics',
      },
      p5: {
        title: 'PickAPill',
        description:
          'PickAPill ist eine lokale Android-App, die Ihnen hilft, mehrere Medikamentenkurse zu verwalten, Dosispläne zu verwalten und Adhärenz vollständig offline zu verfolgen, ohne eine Konto- oder Cloud-Synchronisierung erforderlich ist.',
        tags: ['React Native', 'TypeScript', 'Zustand', 'MMKV', 'Notifee', 'react-native-svg', 'react-native-paper', 'react-native-vector-icons'],
        imageAlt: 'Vorschau PickAPill',
      },
      p6: {
        title: 'Stock Market ELT',
        description:
          'Eine serverlose ELT-Pipeline, die tägliche OHLCV-Aktiendaten erfasst und über S3, AWS Glue, Snowflake und dbt in ein Streamlit-Dashboard überführt.',
        tags: ['AWS Lambda', 'S3', 'AWS Glue', 'PySpark', 'Snowflake', 'dbt', 'Streamlit'],
        imageAlt: 'Vorschau Stock Market ELT',
      },
    },
  },
  skills: {
    sectionTitle: 'Kompetenzen & Zertifikate',
    certsTitle: 'Zertifikate',
    langsTitle: 'Sprachen',
    hobbiesTitle: 'Hobbys',
    categoryTitles: {
      programming: 'Programmierung & Scripting',
      analytics_bi: 'Data Analytics & BI',
      data_eng: 'Data Engineering & Data Warehouse',
      rpa: 'RPA',
      tools: 'Tools',
    },
    skillLabels: {
      sql: 'SQL (T-SQL, P-SQL, MySQL)',
      python: 'Python',
      javascript: 'JavaScript',
      react: 'React',
      node: 'Node',
      viz: 'Visualisierung & Storytelling',
      excel: 'MS Excel & Power Query',
      powerbi: 'Power BI',
      looker: 'Looker',
      statistics: 'Statistik',
      mssql_wh: 'Microsoft SQL Server',
      snowflake: 'Snowflake',
      databricks: 'Databricks',
      delta_lake: 'Delta Lake',
      bigquery: 'BigQuery',
      dbt: 'dbt',
      pyspark: 'Apache PySpark',
      airflow: 'Apache Airflow',
      selenium: 'Selenium WebDriver',
      uipath: 'UiPath',
      powerautomate: 'Microsoft Power Automate',
      jupyter: 'Jupyter Notebook / JupyterLab',
      vscode: 'VS Code',
      mssql_tools: 'MS SQL Server',
      mysql: 'MySQL',
      postgres: 'PostgreSQL',
      mongo: 'MongoDB',
      aws: 'AWS',
      azure: 'Azure',
      streamlit: 'Streamlit',
    },
  },
  languages: {
    english: 'Englisch',
    kannada: 'Kannada',
    hindi: 'Hindi',
    german: 'Deutsch',
  },
  hobbies: {
    guitar: 'Gitarre',
    badminton: 'Badminton',
    cooking: 'Kochen',
    travel: 'Reisen',
  },
  certifications: {
    ibm_de: {
      name: 'Data Engineering Foundations Specialization',
      issuer: 'IBM',
    },
    snow_adv: {
      name: 'Advanced Data Engineering with Snowflake',
      issuer: 'Snowflake',
    },
    snow_de: {
      name: 'Snowflake Data Engineering',
      issuer: 'Snowflake',
    },
    udemy_marketing: {
      name: 'Marketing Analytics and Retail Business Management',
      issuer: 'Udemy',
    },
    udemy_php: {
      name: 'PHP Full Stack Web Developer Boot camp',
      issuer: 'Udemy',
    },
    linkedin_mongo: {
      name: 'MongoDB for MEAN Stack Developers',
      issuer: 'LinkedIn',
    },
  },
  contact: {
    title: 'Kontakt',
    connect: 'Netzwerke',
    preferEmail: 'Lieber per E-Mail? Erreichbar unter',
    name: 'Name',
    email: 'E-Mail',
    message: 'Nachricht',
    send: 'Nachricht senden',
    sending: 'Wird gesendet...',
    thanks:
      'Danke — Ihre Nachricht wurde erfolgreich gesendet!',
    github: 'GitHub',
    linkedin: 'LinkedIn',
    emailLabel: 'E-Mail',
    copyLink: 'In die Zwischenablage kopieren',
    errors: {
      name: 'Name ist erforderlich.',
      emailRequired: 'E-Mail ist erforderlich.',
      emailInvalid: 'Bitte eine gültige E-Mail-Adresse eingeben.',
      message: 'Bitte eine kurze Nachricht (mind. 8 Zeichen).',
    },
  },
  footer: {
    line: 'Portfolio. Erstellt mit React, Tailwind CSS und Framer Motion.',
  },
  toast: {
    copied: 'In die Zwischenablage kopiert',
    copyFailed: 'Kopieren fehlgeschlagen',
    sent: 'Nachricht erfolgreich gesendet!',
    sendFailed: 'Fehler beim Senden der Nachricht. Bitte versuchen Sie es erneut.',
  },
}

export const translations = {
  en,
  de,
}
