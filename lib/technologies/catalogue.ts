/**
 * Centralized Technology Catalogue for Javoodle Multi-Track Learning Platform
 * 
 * This module defines all 19 supported technologies with their metadata,
 * categories, difficulty levels, and configuration. All technology-specific
 * logic should reference this catalogue rather than hardcoded values.
 */

export type TechnologyCategory =
  | "web"
  | "programming"
  | "database"
  | "devtools"
  | "advanced";

export type ExperienceLevel = "complete_beginner" | "beginner" | "intermediate" | "advanced";

export type LearningObjective =
  | "academic_learning"
  | "career_preparation"
  | "interview_preparation"
  | "project_development"
  | "personal_interest";

export type RuntimeType =
  | "browser"
  | "node"
  | "python"
  | "java"
  | "cpp"
  | "php"
  | "sql"
  | "nosql"
  | "git"
  | "linux"
  | "matlab"
  | "visualization"
  | "simulator";

export interface DifficultyLevel {
  id: number;
  name: string;
  description: string;
  xpMultiplier: number;
}

export interface Technology {
  id: string;
  displayName: string;
  shortName: string;
  description: string;
  category: TechnologyCategory;
  icon: string;
  color: string;
  runtimeType: RuntimeType;
  difficultyLevels: DifficultyLevel[];
  learningObjectives: string[];
  hasCoding: boolean;
  hasDatabase: boolean;
  hasProjects: boolean;
  defaultXpPerLesson: number;
  defaultXpPerPractice: number;
  defaultXpPerProject: number;
}

export const DIFFICULTY_LEVELS: Record<number, DifficultyLevel> = {
  1: { id: 1, name: "Beginner", description: "No prior experience required", xpMultiplier: 1.0 },
  2: { id: 2, name: "Easy", description: "Basic understanding helpful", xpMultiplier: 1.2 },
  3: { id: 3, name: "Medium", description: "Some programming experience", xpMultiplier: 1.5 },
  4: { id: 4, name: "Hard", description: "Intermediate to advanced", xpMultiplier: 2.0 },
  5: { id: 5, name: "Expert", description: "Advanced concepts and patterns", xpMultiplier: 2.5 },
};

export const TECHNOLOGIES: Technology[] = [
  // Web Development
  {
    id: "html",
    displayName: "HTML",
    shortName: "HTML",
    description: "The standard markup language for creating web pages and web applications.",
    category: "web",
    icon: "🌐",
    color: "#E34F26",
    runtimeType: "browser",
    difficultyLevels: [DIFFICULTY_LEVELS[1], DIFFICULTY_LEVELS[2]],
    learningObjectives: [
      "Structure web content with semantic HTML",
      "Create accessible and SEO-friendly pages",
      "Work with forms and multimedia elements",
      "Understand HTML5 modern features",
    ],
    hasCoding: true,
    hasDatabase: false,
    hasProjects: true,
    defaultXpPerLesson: 15,
    defaultXpPerPractice: 10,
    defaultXpPerProject: 50,
  },
  {
    id: "css",
    displayName: "CSS",
    shortName: "CSS",
    description: "Cascading Style Sheets for styling and layout of web pages.",
    category: "web",
    icon: "🎨",
    color: "#1572B6",
    runtimeType: "browser",
    difficultyLevels: [DIFFICULTY_LEVELS[1], DIFFICULTY_LEVELS[2], DIFFICULTY_LEVELS[3]],
    learningObjectives: [
      "Style HTML elements with CSS selectors",
      "Create responsive layouts with Flexbox and Grid",
      "Apply animations and transitions",
      "Use modern CSS features and frameworks",
    ],
    hasCoding: true,
    hasDatabase: false,
    hasProjects: true,
    defaultXpPerLesson: 15,
    defaultXpPerPractice: 10,
    defaultXpPerProject: 50,
  },
  {
    id: "javascript",
    displayName: "JavaScript",
    shortName: "JS",
    description: "The programming language of the web, enabling interactive and dynamic content.",
    category: "web",
    icon: "⚡",
    color: "#F7DF1E",
    runtimeType: "node",
    difficultyLevels: [DIFFICULTY_LEVELS[1], DIFFICULTY_LEVELS[2], DIFFICULTY_LEVELS[3], DIFFICULTY_LEVELS[4]],
    learningObjectives: [
      "Understand JavaScript fundamentals and syntax",
      "Work with DOM manipulation and events",
      "Master asynchronous programming with Promises",
      "Build interactive web applications",
    ],
    hasCoding: true,
    hasDatabase: false,
    hasProjects: true,
    defaultXpPerLesson: 20,
    defaultXpPerPractice: 15,
    defaultXpPerProject: 75,
  },
  {
    id: "typescript",
    displayName: "TypeScript",
    shortName: "TS",
    description: "A strongly typed superset of JavaScript that compiles to plain JavaScript.",
    category: "web",
    icon: "📘",
    color: "#3178C6",
    runtimeType: "node",
    difficultyLevels: [DIFFICULTY_LEVELS[2], DIFFICULTY_LEVELS[3], DIFFICULTY_LEVELS[4]],
    learningObjectives: [
      "Add type safety to JavaScript code",
      "Work with interfaces, generics, and advanced types",
      "Configure TypeScript with tsconfig",
      "Build scalable applications with TypeScript",
    ],
    hasCoding: true,
    hasDatabase: false,
    hasProjects: true,
    defaultXpPerLesson: 25,
    defaultXpPerPractice: 20,
    defaultXpPerProject: 100,
  },

  // Programming Languages
  {
    id: "python",
    displayName: "Python",
    shortName: "Python",
    description: "A versatile, high-level programming language known for readability and simplicity.",
    category: "programming",
    icon: "🐍",
    color: "#3776AB",
    runtimeType: "python",
    difficultyLevels: [DIFFICULTY_LEVELS[1], DIFFICULTY_LEVELS[2], DIFFICULTY_LEVELS[3], DIFFICULTY_LEVELS[4]],
    learningObjectives: [
      "Master Python syntax and fundamentals",
      "Work with data structures and algorithms",
      "Use popular libraries and frameworks",
      "Build automation scripts and applications",
    ],
    hasCoding: true,
    hasDatabase: false,
    hasProjects: true,
    defaultXpPerLesson: 20,
    defaultXpPerPractice: 15,
    defaultXpPerProject: 75,
  },
  {
    id: "java",
    displayName: "Java",
    shortName: "Java",
    description: "A robust, object-oriented programming language used in enterprise applications.",
    category: "programming",
    icon: "☕",
    color: "#007396",
    runtimeType: "java",
    difficultyLevels: [DIFFICULTY_LEVELS[1], DIFFICULTY_LEVELS[2], DIFFICULTY_LEVELS[3], DIFFICULTY_LEVELS[4]],
    learningObjectives: [
      "Understand OOP principles and Java syntax",
      "Work with collections, streams, and APIs",
      "Build multi-threaded applications",
      "Develop enterprise-grade Java applications",
    ],
    hasCoding: true,
    hasDatabase: false,
    hasProjects: true,
    defaultXpPerLesson: 20,
    defaultXpPerPractice: 15,
    defaultXpPerProject: 75,
  },
  {
    id: "c",
    displayName: "C",
    shortName: "C",
    description: "A powerful, low-level programming language for system programming.",
    category: "programming",
    icon: "⚙️",
    color: "#A8B9CC",
    runtimeType: "cpp",
    difficultyLevels: [DIFFICULTY_LEVELS[2], DIFFICULTY_LEVELS[3], DIFFICULTY_LEVELS[4], DIFFICULTY_LEVELS[5]],
    learningObjectives: [
      "Master pointers, memory management, and low-level operations",
      "Understand compilation and linking",
      "Work with system-level programming",
      "Build efficient, performance-critical applications",
    ],
    hasCoding: true,
    hasDatabase: false,
    hasProjects: true,
    defaultXpPerLesson: 25,
    defaultXpPerPractice: 20,
    defaultXpPerProject: 100,
  },
  {
    id: "cpp",
    displayName: "C++",
    shortName: "C++",
    description: "An extension of C with object-oriented features and modern enhancements.",
    category: "programming",
    icon: "🔧",
    color: "#00599C",
    runtimeType: "cpp",
    difficultyLevels: [DIFFICULTY_LEVELS[2], DIFFICULTY_LEVELS[3], DIFFICULTY_LEVELS[4], DIFFICULTY_LEVELS[5]],
    learningObjectives: [
      "Master OOP, templates, and modern C++ features",
      "Understand memory management and RAII",
      "Work with STL and modern C++ standards",
      "Build high-performance applications",
    ],
    hasCoding: true,
    hasDatabase: false,
    hasProjects: true,
    defaultXpPerLesson: 25,
    defaultXpPerPractice: 20,
    defaultXpPerProject: 100,
  },
  {
    id: "php",
    displayName: "PHP",
    shortName: "PHP",
    description: "A server-side scripting language designed for web development.",
    category: "programming",
    icon: "🐘",
    color: "#777BB4",
    runtimeType: "php",
    difficultyLevels: [DIFFICULTY_LEVELS[1], DIFFICULTY_LEVELS[2], DIFFICULTY_LEVELS[3]],
    learningObjectives: [
      "Build dynamic web applications with PHP",
      "Work with databases and forms",
      "Understand MVC frameworks like Laravel",
      "Deploy and secure PHP applications",
    ],
    hasCoding: true,
    hasDatabase: false,
    hasProjects: true,
    defaultXpPerLesson: 20,
    defaultXpPerPractice: 15,
    defaultXpPerProject: 75,
  },

  // Databases
  {
    id: "sql",
    displayName: "SQL",
    shortName: "SQL",
    description: "Standard Query Language for managing and manipulating relational databases.",
    category: "database",
    icon: "🗃️",
    color: "#336791",
    runtimeType: "sql",
    difficultyLevels: [DIFFICULTY_LEVELS[1], DIFFICULTY_LEVELS[2], DIFFICULTY_LEVELS[3]],
    learningObjectives: [
      "Write SQL queries to retrieve and manipulate data",
      "Understand database design and normalization",
      "Work with joins, subqueries, and aggregations",
      "Optimize query performance",
    ],
    hasCoding: true,
    hasDatabase: true,
    hasProjects: true,
    defaultXpPerLesson: 20,
    defaultXpPerPractice: 15,
    defaultXpPerProject: 75,
  },
  {
    id: "mysql",
    displayName: "MySQL",
    shortName: "MySQL",
    description: "A popular open-source relational database management system.",
    category: "database",
    icon: "🐬",
    color: "#4479A1",
    runtimeType: "sql",
    difficultyLevels: [DIFFICULTY_LEVELS[1], DIFFICULTY_LEVELS[2], DIFFICULTY_LEVELS[3]],
    learningObjectives: [
      "Design and manage MySQL databases",
      "Write efficient MySQL-specific queries",
      "Work with indexes and transactions",
      "Administer MySQL servers",
    ],
    hasCoding: true,
    hasDatabase: true,
    hasProjects: true,
    defaultXpPerLesson: 20,
    defaultXpPerPractice: 15,
    defaultXpPerProject: 75,
  },
  {
    id: "mongodb",
    displayName: "MongoDB",
    shortName: "MongoDB",
    description: "A NoSQL document database for modern applications.",
    category: "database",
    icon: "🍃",
    color: "#47A248",
    runtimeType: "nosql",
    difficultyLevels: [DIFFICULTY_LEVELS[2], DIFFICULTY_LEVELS[3], DIFFICULTY_LEVELS[4]],
    learningObjectives: [
      "Work with document-oriented data structures",
      "Write MongoDB queries and aggregations",
      "Design scalable NoSQL schemas",
      "Build applications with MongoDB",
    ],
    hasCoding: true,
    hasDatabase: true,
    hasProjects: true,
    defaultXpPerLesson: 25,
    defaultXpPerPractice: 20,
    defaultXpPerProject: 100,
  },
  {
    id: "postgresql",
    displayName: "PostgreSQL",
    shortName: "PostgreSQL",
    description: "An advanced, open-source relational database with enterprise features.",
    category: "database",
    icon: "🐘",
    color: "#336791",
    runtimeType: "sql",
    difficultyLevels: [DIFFICULTY_LEVELS[2], DIFFICULTY_LEVELS[3], DIFFICULTY_LEVELS[4]],
    learningObjectives: [
      "Leverage PostgreSQL's advanced features",
      "Work with JSON, arrays, and custom types",
      "Write complex queries and stored procedures",
      "Administer PostgreSQL databases",
    ],
    hasCoding: true,
    hasDatabase: true,
    hasProjects: true,
    defaultXpPerLesson: 25,
    defaultXpPerPractice: 20,
    defaultXpPerProject: 100,
  },
  {
    id: "sqlite",
    displayName: "SQLite",
    shortName: "SQLite",
    description: "A lightweight, embedded SQL database engine.",
    category: "database",
    icon: "📦",
    color: "#003B57",
    runtimeType: "sql",
    difficultyLevels: [DIFFICULTY_LEVELS[1], DIFFICULTY_LEVELS[2]],
    learningObjectives: [
      "Use SQLite for embedded and mobile applications",
      "Write efficient SQL for lightweight databases",
      "Understand SQLite-specific features",
      "Build offline-first applications",
    ],
    hasCoding: true,
    hasDatabase: true,
    hasProjects: true,
    defaultXpPerLesson: 15,
    defaultXpPerPractice: 10,
    defaultXpPerProject: 50,
  },

  // Developer Tools
  {
    id: "git",
    displayName: "Git & GitHub",
    shortName: "Git",
    description: "Version control system and collaborative development platform.",
    category: "devtools",
    icon: "🔀",
    color: "#F05032",
    runtimeType: "git",
    difficultyLevels: [DIFFICULTY_LEVELS[1], DIFFICULTY_LEVELS[2], DIFFICULTY_LEVELS[3]],
    learningObjectives: [
      "Use Git for version control",
      "Work with branches, merges, and rebasing",
      "Collaborate with GitHub pull requests",
      "Manage CI/CD workflows",
    ],
    hasCoding: false,
    hasDatabase: false,
    hasProjects: true,
    defaultXpPerLesson: 15,
    defaultXpPerPractice: 10,
    defaultXpPerProject: 50,
  },
  {
    id: "linux",
    displayName: "Linux Fundamentals",
    shortName: "Linux",
    description: "Essential Linux command-line skills for developers and system administrators.",
    category: "devtools",
    icon: "🐧",
    color: "#FCC624",
    runtimeType: "linux",
    difficultyLevels: [DIFFICULTY_LEVELS[1], DIFFICULTY_LEVELS[2], DIFFICULTY_LEVELS[3]],
    learningObjectives: [
      "Navigate and manipulate the Linux filesystem",
      "Use essential Linux commands",
      "Understand file permissions and processes",
      "Work with shell scripting",
    ],
    hasCoding: false,
    hasDatabase: false,
    hasProjects: true,
    defaultXpPerLesson: 15,
    defaultXpPerPractice: 10,
    defaultXpPerProject: 50,
  },

  // Advanced Learning
  {
    id: "matlab",
    displayName: "MATLAB",
    shortName: "MATLAB",
    description: "A programming environment for numerical computation and visualization.",
    category: "advanced",
    icon: "📊",
    color: "#E77E23",
    runtimeType: "matlab",
    difficultyLevels: [DIFFICULTY_LEVELS[2], DIFFICULTY_LEVELS[3], DIFFICULTY_LEVELS[4]],
    learningObjectives: [
      "Perform numerical computations in MATLAB",
      "Create data visualizations and plots",
      "Work with matrices and linear algebra",
      "Build MATLAB applications and scripts",
    ],
    hasCoding: true,
    hasDatabase: false,
    hasProjects: true,
    defaultXpPerLesson: 25,
    defaultXpPerPractice: 20,
    defaultXpPerProject: 100,
  },
  {
    id: "dsa",
    displayName: "Data Structures & Algorithms",
    shortName: "DSA",
    description: "Fundamental data structures and algorithmic problem-solving techniques.",
    category: "advanced",
    icon: "🧩",
    color: "#5C4D7D",
    runtimeType: "visualization",
    difficultyLevels: [DIFFICULTY_LEVELS[2], DIFFICULTY_LEVELS[3], DIFFICULTY_LEVELS[4], DIFFICULTY_LEVELS[5]],
    learningObjectives: [
      "Master arrays, linked lists, trees, and graphs",
      "Understand sorting and searching algorithms",
      "Analyze time and space complexity",
      "Solve algorithmic problems efficiently",
    ],
    hasCoding: true,
    hasDatabase: false,
    hasProjects: true,
    defaultXpPerLesson: 30,
    defaultXpPerPractice: 25,
    defaultXpPerProject: 150,
  },
  {
    id: "cybersecurity",
    displayName: "Cybersecurity Fundamentals",
    shortName: "Security",
    description: "Essential concepts in defensive security and secure coding practices.",
    category: "advanced",
    icon: "🔒",
    color: "#1E88E5",
    runtimeType: "simulator",
    difficultyLevels: [DIFFICULTY_LEVELS[2], DIFFICULTY_LEVELS[3], DIFFICULTY_LEVELS[4]],
    learningObjectives: [
      "Understand common security vulnerabilities",
      "Practice secure coding techniques",
      "Learn network security fundamentals",
      "Identify and mitigate security risks",
    ],
    hasCoding: false,
    hasDatabase: false,
    hasProjects: true,
    defaultXpPerLesson: 25,
    defaultXpPerPractice: 20,
    defaultXpPerProject: 100,
  },
];

// Helper functions
export function getTechnologyById(id: string): Technology | undefined {
  return TECHNOLOGIES.find((t) => t.id === id);
}

export function getTechnologiesByCategory(category: TechnologyCategory): Technology[] {
  return TECHNOLOGIES.filter((t) => t.category === category);
}

export function getTechnologyByShortName(shortName: string): Technology | undefined {
  return TECHNOLOGIES.find((t) => t.shortName.toLowerCase() === shortName.toLowerCase());
}

export function getDifficultyLevel(id: number): DifficultyLevel | undefined {
  return DIFFICULTY_LEVELS[id];
}

export const TECHNOLOGY_CATEGORIES: TechnologyCategory[] = [
  "web",
  "programming",
  "database",
  "devtools",
  "advanced",
];

export const CATEGORY_LABELS: Record<TechnologyCategory, string> = {
  web: "Web Development",
  programming: "Programming Languages",
  database: "Databases",
  devtools: "Developer Tools",
  advanced: "Advanced Learning",
};

export const EXPERIENCE_LEVEL_LABELS: Record<ExperienceLevel, string> = {
  complete_beginner: "Complete Beginner",
  beginner: "Beginner",
  intermediate: "Intermediate",
  advanced: "Advanced",
};

export const LEARNING_OBJECTIVE_LABELS: Record<LearningObjective, string> = {
  academic_learning: "Academic Learning",
  career_preparation: "Career Preparation",
  interview_preparation: "Interview Preparation",
  project_development: "Project Development",
  personal_interest: "Personal Interest",
};
