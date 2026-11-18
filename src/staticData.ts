export const weekLetters: string[] = ["Su", "Mo", "Tu", "We", "Th", "Fr", "Sa"];

export const daysNums: number[] = [
  1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22,
  23, 24, 25, 26, 27, 28, 29, 30, 31,
];

export const week: Record<number, string> = {
  0: "Sunday",
  1: "Monday",
  2: "Tuesday",
  3: "Wednesday",
  4: "Thursday",
  5: "Friday",
  6: "Saturday",
};

export const weekColors: string[] = [
  "#eef2ff", // very light indigo
  "#e0e7ff",
  "#c7d2fe",
  "#a5b4fc",
  "#818cf8", // closer to primary
];
export const weekColorsDark: string[] = [
  "#1a1c3a",
  "#23265a",
  "#2d317a",
  "#373c9a",
  "#4448b5",
];

export const monMap: { [key: number]: string } = {
  1: "January",
  2: "February",
  3: "March",
  4: "April",
  5: "May",
  6: "June",
  7: "July",
  8: "August",
  9: "September",
  10: "October",
  11: "November",
  12: "December",
};

export const shortMonthName: { [key: number]: string } = {
  1: "Jan",
  2: "Feb",
  3: "Mar",
  4: "Apr",
  5: "May",
  6: "June",
  7: "July",
  8: "Aug",
  9: "Sep",
  10: "Oct",
  11: "Nov",
  12: "Dec",
};

// testing data
export const roadmapDataTest = [
  {
    id: "roadmap-01",
    name: "Python Development",
    icon: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR28V8INnCIvfOPBow76ToKNv_i8V-MfetSkCgxuY3qFQ&s=10",
    total_tasks: 12,
    completed_tasks: 4,
  },
  {
    id: "roadmap-02",
    name: "Frontend Fundamentals",
    icon: "https://www.gstatic.com/devrel-devsite/prod/v8390b16bb9b7c87c71128ee3e9ef0fcf3cb662d51eeaeae577242e88a38ae2b8/developers/images/touchicon-180.png",
    total_tasks: 15,
    completed_tasks: 10,
  },
  {
    id: "roadmap-03",
    name: "Data Structures & Algorithms",
    icon: "https://www.gstatic.com/devrel-devsite/prod/v8390b16bb9b7c87c71128ee3e9ef0fcf3cb662d51eeaeae577242e88a38ae2b8/developers/images/touchicon-180.png",
    total_tasks: 20,
    completed_tasks: 6,
  },
  {
    id: "roadmap-04",
    name: "Full Stack Web Architecture",
    icon: "https://www.gstatic.com/devrel-devsite/prod/v8390b16bb9b7c87c71128ee3e9ef0fcf3cb662d51eeaeae577242e88a38ae2b8/developers/images/touchicon-180.png",
    total_tasks: 18,
    completed_tasks: 2,
  },
  {
    id: "roadmap-05",
    name: "Machine Learning Basics",
    icon: "https://www.gstatic.com/devrel-devsite/prod/v8390b16bb9b7c87c71128ee3e9ef0fcf3cb662d51eeaeae577242e88a38ae2b8/developers/images/touchicon-180.png",
    total_tasks: 14,
    completed_tasks: 14,
  },
  {
    id: "roadmap-06",
    name: "DevOps & Cloud Computing",
    icon: "https://www.gstatic.com/devrel-devsite/prod/v8390b16bb9b7c87c71128ee3e9ef0fcf3cb662d51eeaeae577242e88a38ae2b8/developers/images/touchicon-180.png",
    total_tasks: 10,
    completed_tasks: 3,
  },
  {
    id: "roadmap-07",
    name: "UI/UX Design Principles",
    icon: "https://www.gstatic.com/devrel-devsite/prod/v8390b16bb9b7c87c71128ee3e9ef0fcf3cb662d51eeaeae577242e88a38ae2b8/developers/images/touchicon-180.png",
    total_tasks: 8,
    completed_tasks: 5,
  },
  {
    id: "roadmap-08",
    name: "Cyber Security Fundamentals",
    icon: "https://www.gstatic.com/devrel-devsite/prod/v8390b16bb9b7c87c71128ee3e9ef0fcf3cb662d51eeaeae577242e88a38ae2b8/developers/images/touchicon-180.png",
    total_tasks: 16,
    completed_tasks: 1,
  },
];

export const fullStackRoadmap = {
  id: "roadmap-fullstack-01",
  name: "Full-Stack Web Development",
  icon: "https://www.gstatic.com/devrel-devsite/prod/v8390b16bb9b7c87c71128ee3e9ef0fcf3cb662d51eeaeae577242e88a38ae2b8/developers/images/touchicon-180.png",
  description:
    "A comprehensive journey from absolute beginner to building production-ready web applications across the client and server side.",
  total_tasks: 54,
  completed_tasks: 18,
  nodes: [
    {
      node_id: "node-01",
      node_name: "Internet & Web Fundamentals",
      node_description:
        "Understand how the internet works under the hood, DNS, HTTP/HTTPS protocols, and how browsers render web pages.",
      node_icon: "globe",
      tasks: [
        {
          id: "t-101",
          title: "How the internet works (TCP/IP, DNS)",
          completed: true,
        },
        { id: "t-102", title: "Client-server architecture", completed: true },
        {
          id: "t-103",
          title: "HTTP request and response lifecycle",
          completed: true,
        },
        {
          id: "t-104",
          title: "Domain names, hosting, and SSL certificates",
          completed: false,
        },
      ],
    },
    {
      node_id: "node-02",
      node_name: "HTML5 & Semantic Markup",
      node_description:
        "Master document structure, semantic elements, accessibility (a11y) standards, and form handling.",
      node_icon: "code",
      tasks: [
        {
          id: "t-201",
          title: "HTML document structure and boilerplate",
          completed: true,
        },
        {
          id: "t-202",
          title: "Semantic tags (header, nav, article, section)",
          completed: true,
        },
        {
          id: "t-203",
          title: "Forms, inputs, validation, and labels",
          completed: true,
        },
        {
          id: "t-204",
          title: "Web Accessibility (ARIA roles and screen readers)",
          completed: false,
        },
        {
          id: "t-205",
          title: "SEO meta tags and Open Graph protocols",
          completed: false,
        },
      ],
    },
    {
      node_id: "node-03",
      node_name: "CSS3 & Modern Styling",
      node_description:
        "Style modern interfaces with CSS Grid, Flexbox, media queries, and animations.",
      node_icon: "layout",
      tasks: [
        {
          id: "t-301",
          title: "Selectors, specificity, and the cascade",
          completed: true,
        },
        { id: "t-302", title: "Flexbox layout system", completed: true },
        {
          id: "t-303",
          title: "CSS Grid layouts and complex placements",
          completed: false,
        },
        {
          id: "t-304",
          title: "Media queries and mobile-first responsive design",
          completed: false,
        },
        {
          id: "t-305",
          title: "CSS variables, transitions, and keyframe animations",
          completed: false,
        },
      ],
    },
    {
      node_id: "node-04",
      node_name: "JavaScript Fundamentals",
      node_description:
        "Learn core programming concepts in JavaScript including variables, control flow, functions, and arrays.",
      node_icon: "cpu",
      tasks: [
        {
          id: "t-401",
          title: "Variables (let, const, var) and data types",
          completed: true,
        },
        {
          id: "t-402",
          title: "Control flow (if/else, switch, loops)",
          completed: true,
        },
        {
          id: "t-403",
          title: "Functions, scope, and closures",
          completed: false,
        },
        {
          id: "t-404",
          title: "Arrays and high-order methods (map, filter, reduce)",
          completed: false,
        },
        {
          id: "t-405",
          title: "Objects and prototype chains",
          completed: false,
        },
      ],
    },
    {
      node_id: "node-05",
      node_name: "Advanced JavaScript & DOM",
      node_description:
        "Manipulate the Document Object Model, handle events, and understand asynchronous JavaScript.",
      node_icon: "zap",
      tasks: [
        {
          id: "t-501",
          title: "DOM selection and manipulation",
          completed: false,
        },
        {
          id: "t-502",
          title: "Event handling and event delegation",
          completed: false,
        },
        {
          id: "t-503",
          title: "Asynchronous JS (Promises, async/await)",
          completed: false,
        },
        {
          id: "t-504",
          title: "Fetching data with Fetch API and Axios",
          completed: false,
        },
        {
          id: "t-505",
          title: "ES6+ modules and modern syntax",
          completed: false,
        },
      ],
    },
    {
      node_id: "node-06",
      node_name: "Git, GitHub & Version Control",
      node_description:
        "Track changes, collaborate with teams, and manage workflows using Git and GitHub.",
      node_icon: "git-branch",
      tasks: [
        {
          id: "t-601",
          title: "Core Git commands (init, add, commit, status)",
          completed: false,
        },
        {
          id: "t-602",
          title: "Branching strategies and merging",
          completed: false,
        },
        { id: "t-603", title: "Resolving merge conflicts", completed: false },
        {
          id: "t-604",
          title: "Remote repositories and Pull Requests on GitHub",
          completed: false,
        },
      ],
    },
    {
      node_id: "node-07",
      node_name: "Frontend Library: React.js",
      node_description:
        "Build component-driven user interfaces using React, state hooks, and side-effect management.",
      node_icon: "box",
      tasks: [
        {
          id: "t-701",
          title: "JSX and component lifecycle basics",
          completed: false,
        },
        {
          id: "t-702",
          title: "Props and component composition",
          completed: false,
        },
        {
          id: "t-703",
          title: "State management with useState hook",
          completed: false,
        },
        {
          id: "t-704",
          title: "Side effects and data fetching with useEffect",
          completed: false,
        },
        {
          id: "t-705",
          title: "Client-side routing with React Router",
          completed: false,
        },
      ],
    },
    {
      node_id: "node-08",
      node_name: "Backend Basics with Node.js & Express",
      node_description:
        "Build fast, scalable server-side applications and routing APIs using Node.js and Express.",
      node_icon: "server",
      tasks: [
        {
          id: "t-801",
          title: "Introduction to Node.js runtime and npm",
          completed: false,
        },
        {
          id: "t-802",
          title: "Setting up an Express server",
          completed: false,
        },
        { id: "t-803", title: "Routing and URL parameters", completed: false },
        {
          id: "t-804",
          title: "Middleware creation and application flow",
          completed: false,
        },
        {
          id: "t-805",
          title: "Error handling and logging middleware",
          completed: false,
        },
      ],
    },
    {
      node_id: "node-09",
      node_name: "Databases: SQL & NoSQL",
      node_description:
        "Store, query, and manage data efficiently using relational databases like PostgreSQL and document databases like MongoDB.",
      node_icon: "database",
      tasks: [
        {
          id: "t-901",
          title: "Relational concepts and PostgreSQL setup",
          completed: false,
        },
        {
          id: "t-902",
          title: "Writing SQL queries (SELECT, INSERT, JOIN)",
          completed: false,
        },
        {
          id: "t-903",
          title: "NoSQL concepts with MongoDB and Mongoose",
          completed: false,
        },
        {
          id: "t-904",
          title: "Data modeling, schemas, and indexing",
          completed: false,
        },
      ],
    },
    {
      node_id: "node-10",
      node_name: "API Design & Authentication",
      node_description:
        "Design RESTful APIs and implement secure user sessions using JWT and OAuth.",
      node_icon: "shield",
      tasks: [
        {
          id: "t-1001",
          title: "REST architectural constraints and best practices",
          completed: false,
        },
        {
          id: "t-1002",
          title: "Password hashing with bcrypt",
          completed: false,
        },
        {
          id: "t-1003",
          title: "JSON Web Tokens (JWT) implementation",
          completed: false,
        },
        {
          id: "t-1004",
          title: "OAuth 2.0 and social logins (Google/GitHub)",
          completed: false,
        },
        {
          id: "t-1005",
          title: "API rate limiting and security headers (Helmet)",
          completed: false,
        },
      ],
    },
    {
      node_id: "node-11",
      node_name: "Testing & Debugging",
      node_description:
        "Write reliable software through unit testing, integration testing, and debugging techniques.",
      node_icon: "check-circle",
      tasks: [
        {
          id: "t-1101",
          title: "Debugging techniques using browser/Node dev tools",
          completed: false,
        },
        { id: "t-1102", title: "Unit testing with Jest", completed: false },
        {
          id: "t-1103",
          title: "Component testing with React Testing Library",
          completed: false,
        },
        {
          id: "t-1104",
          title: "End-to-end (E2E) testing with Cypress",
          completed: false,
        },
      ],
    },
    {
      node_id: "node-12",
      node_name: "Deployment & DevOps Basics",
      node_description:
        "Containerize applications using Docker and deploy your full-stack app to modern cloud platforms.",
      node_icon: "cloud",
      tasks: [
        {
          id: "t-1201",
          title: "Containerization fundamentals with Docker",
          completed: false,
        },
        {
          id: "t-1202",
          title: "Writing Dockerfiles for frontend and backend",
          completed: false,
        },
        {
          id: "t-1203",
          title: "Deploying frontend to Vercel/Netlify",
          completed: false,
        },
        {
          id: "t-1204",
          title: "Deploying backend and databases to cloud hosts",
          completed: false,
        },
        {
          id: "t-1205",
          title: "Setting up CI/CD pipelines with GitHub Actions",
          completed: false,
        },
      ],
    },
  ],
};

export interface Task {
  id: string;
  title: string;
  completed: boolean;
}

export interface RoadmapNode {
  node_id: string;
  node_name: string;
  node_description: string;
  node_icon: string;
  tasks: Task[];
}

export interface Roadmap {
  id: string;
  name: string;
  icon: string;
  description: string;
  total_tasks: number;
  completed_tasks: number;
  nodes: RoadmapNode[];
}
