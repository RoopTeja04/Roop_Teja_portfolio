export const PROFILE = {
  linkedin: "https://www.linkedin.com/in/roop-teja-g-796013299/",
  github: "https://github.com/RoopTeja04"
};

export const WHAT = [
  { t: "Full stack apps", d: "React.js interfaces connected to Node.js, Express.js and MongoDB.", c: "--p1" },
  { t: "APIs and access control", d: "RESTful APIs with authentication and role-based authorization.", c: "--p2" },
  { t: "WordPress and PHP", d: "Custom plugins, themes and client-specific features.", c: "--p3" },
  { t: "AI and automation", d: "RAG based apps and n8n workflow automation.", c: "--p4" },
  { t: "CI/CD and cloud", d: "GitHub Actions pipelines and AWS EC2, S3 and VPC.", c: "--p5" }
];

export const SKILLS = [
  { n: "Frontend", a: "Fe", c: "#5B4BF5", pc: "--p1", wide: 1, items: ["React.js", "JavaScript (ES6+)", "HTML5", "CSS3", "Tailwind CSS", "Zustand"] },
  { n: "Backend", a: "Be", c: "#0FA3D4", pc: "--p2", items: ["Node.js", "Express.js", "RESTful APIs"] },
  { n: "WordPress and PHP", a: "WP", c: "#FF6B3D", pc: "--p3", items: ["WordPress development", "PHP", "Custom plugin development", "Theme customization", "Plugin integration"] },
  { n: "AI applications", a: "AI", c: "#17A06A", pc: "--p4", wide: 1, items: ["Retrieval-Augmented Generation", "Document processing", "Text chunking", "Embeddings", "Similarity search", "Context based LLM responses", "Gemini API"] },
  { n: "Workflow automation", a: "n8n", c: "#E0457B", pc: "--p6", items: ["n8n", "AI integrated workflow automation"] },
  { n: "Cloud and database", a: "Db", c: "#C99200", pc: "--p5", items: ["MongoDB", "Data modeling", "AWS EC2", "S3", "VPC"] },
  { n: "DevOps and CI/CD", a: "CI", c: "#12142B", pc: "--p2", wide: 1, items: ["Git", "GitHub", "GitHub Actions", "CI/CD workflows", "Matrix builds", "GitHub Rulesets", "Secrets and environment variables"] },
  { n: "Ways of working", a: "Wk", c: "#5B4BF5", pc: "--p1", wide: 1, items: ["Client requirement gathering", "Workflow planning", "Problem solving", "Debugging", "Collaboration", "Technical communication"] }
];

export const EXPERIENCE = [
  { badge: "BQ", c: "#5B4BF5", title: "Junior Full Stack Developer", org: "Brain Quest Consultancy and Training", when: "Apr 2026 – Present", now: true, where: "Remote",
    points: [
      "Develop and maintain full-stack web applications with React.js, Node.js, Express.js and MongoDB, connecting frontend workflows to backend business logic.",
      "Build and integrate RESTful APIs for application features, data management, dashboards and CRM-style workflows.",
      "Implement login authentication and role-based authorization to control access to application features and user workflows.",
      "Develop and customize WordPress solutions, including PHP-based plugin functionality and client-specific enhancements.",
      "Contributed to a RAG based AI application, working with document processing, chunking, embeddings, similarity search and context based LLM responses.",
      "Worked on an application that uses n8n for AI integrated workflow automation, connecting application processes.",
      "Configure and maintain CI/CD workflows in GitHub Actions, including workflow checks, secrets, environment variables and deployment-related automation."
    ] },
  { badge: "BQ", c: "#0FA3D4", title: "Web App Developer, Intern", org: "Brain Quest Consultancy and Training", when: "Sep 2025 – Mar 2026", where: "Remote",
    points: [
      "Started with WordPress development and progressed to MERN stack application development, implementing features based on client requirements.",
      "Gathered and clarified client requirements, translated them into development tasks and aligned features with expected application workflows.",
      "Customized WordPress websites, integrated plugins, and used PHP to build or extend plugin functionality where required.",
      "Developed React.js interfaces and integrated them with Node.js, Express APIs and MongoDB-backed features.",
      "Created reusable frontend components and contributed to debugging, feature refinement and maintainable application development."
    ] },
  { badge: "WM", c: "#FF6B3D", title: "Business Analyst", org: "The Website Makers", when: "Jun 2025 – Sep 2025", where: "Bangalore, Karnataka",
    points: [
      "Gathered and analyzed client requirements and translated them into technical features, user stories and application workflows.",
      "Contributed to WordPress and MERN application development and helped improve UI responsiveness and user experience.",
      "Worked across requirement clarification and implementation to support delivery of client-focused web solutions."
    ] },
  { badge: "BS", c: "#17A06A", title: "AWS Intern", org: "Brainovision Solutions India Pvt. Ltd", when: "Jan 2024 – Apr 2024", where: "Remote",
    points: [
      "Independently designed and configured secure AWS infrastructure, including VPCs, EC2 instances and Elastic Load Balancers for high availability.",
      "Gained practical exposure to networking concepts, IAM roles and cloud architecture through hands-on implementation."
    ] }
];

export const FEATURED = [
  { name: "Care Connect", eyebrow: "Freelance", mock: "care", slug: "care-connect", pc: "--p2",
    text: "A full-stack healthcare platform with registration flows, role-based dashboards, emergency alerts and memory-related features.",
    points: ["Integrated Web Speech API voice commands and Framer Motion animations.", "Implemented file uploads and real-time chat with backend integration."],
    tags: ["React.js", "Tailwind CSS", "Cloudinary", "Node.js", "MongoDB"], code: "https://github.com/RoopTeja04/Care_Connect_Free_Lancing_Project" },
  { name: "DBM", eyebrow: "Developer tool", mock: "dbm", slug: "database-diagram-maker", pc: "--p1",
    text: "A browser-based database schema visualizer. Write lightweight DBML and see tables, keys and relationships as an interactive diagram.",
    points: ["Live DBML editing with automatic graph layout, resizable panels, dark and light themes, and local browser persistence.", "Exports the schema as SQL and the diagram as a PNG image."],
    tags: ["React.js", "Vite", "Tailwind CSS", "React Flow", "Dagre", "Monaco Editor"] },
  { name: "System Design App", eyebrow: "Monorepo with CI/CD", mock: "mono", slug: "system-design-app", pc: "--p4",
    text: "A scalable full-stack monorepo that keeps the frontend and backend separate and enforces how code reaches the main branch.",
    points: ["Configured matrix CI workflows to test across multiple environments, with GitHub Secrets and environment variables for secure CI/CD.", "Integrated GitHub Rulesets for branch protection and workflow enforcement."],
    tags: ["React.js", "Node.js", "Express.js", "MongoDB", "GitHub Actions"], code: "https://github.com/RoopTeja04/System_Design_App", live: "https://system-design-app-omega.vercel.app" }
];

export const MORE = [
  { name: "Leave Management", mock: "leave", slug: "leave-management", pc: "--p3", code: "https://github.com/RoopTeja04/Employee_Leave_Manager",
    text: "An employee leave app with balance tracking, approval and rejection updates, an admin dashboard and JWT role-based access." },
  { name: "Wellness Session", mock: "wellness", slug: "wellness-session", pc: "--p6", code: "https://github.com/RoopTeja04/Wellness_Session_Platform_Full_Stack_App",
    text: "A full-stack wellness platform with user authentication, CRUD operations and sentiment analysis of session feedback." },
  { name: "Banking App", mock: "bank", slug: "banking-app", pc: "--p2", code: "https://github.com/RoopTeja04/bank_app",
    text: "A banking application where new users create an account, record transactions and update their details." },
  { name: "Weather App", mock: "weather", slug: "weather-app", pc: "--p5", code: "https://github.com/RoopTeja04/Weather_API_App",
    text: "A weather app showing current conditions for major Indian metro cities such as Delhi, Mumbai and Bangalore." }
];

export const MOCKS = {
  care: '<div class="mock m-care"><div class="top"><b>Care Connect</b><span>Dashboard</span><span>Alerts</span><span>Memories</span><span>Chat</span></div><div class="body"><div class="col"><div class="card"><h5>Emergency alert</h5><div class="sos">SOS</div></div><div class="card"><h5>Memories</h5><div class="mem"><i></i><i></i><i></i></div></div></div><div class="card chatcard"><h5>Care team chat</h5><div class="chat"><div class="b in">Good morning, how are you feeling today?</div><div class="b out">Feeling better, thank you.</div><div class="b in">Great. Your medicine reminder is at 9.</div><div class="b out">Got it.</div></div></div></div></div>',
  mono: '<div class="mock m-mono"><div class="top">system-design-app / main</div><div class="body"><div class="tree"><b>apps/</b><br>&nbsp;&nbsp;web <span style="color:#6b749f">React.js</span><br>&nbsp;&nbsp;api <span style="color:#6b749f">Express.js</span><br><b>.github/workflows/</b><br>&nbsp;&nbsp;ci.yml<br><b>rulesets</b><br>&nbsp;&nbsp;protect main</div><div class="ci"><h5>CI matrix build</h5><div class="matrix"><div>test, env 1 <span>pass</span></div><div>test, env 2 <span>pass</span></div><div>test, env 3 <span>pass</span></div><div>lint <span>pass</span></div></div><div class="rule">Branch protection: checks must pass before merge</div></div></div></div>',
  dbm: '<div class="mock m-dbm"><div class="head"><b>DBM</b><span>Export SQL</span><span>Export PNG</span></div><div class="body"><pre>Table users {\n  id int [pk]\n  email varchar [unique]\n  created_at timestamp\n}\n\nTable orders {\n  id int [pk]\n  user_id int\n  total decimal\n}\n\nRef: orders.user_id &gt; users.id</pre><div class="canvas"><svg viewBox="0 0 300 350"><path d="M150 130 C150 180 150 160 150 210"/></svg><div class="tb t1"><h5>users</h5><p><b>id</b><i>int PK</i></p><p><b>email</b><i>varchar U</i></p><p><b>created_at</b><i>timestamp</i></p></div><div class="tb t2"><h5>orders</h5><p><b>id</b><i>int PK</i></p><p><b>user_id</b><i>int</i></p><p><b>total</b><i>decimal</i></p></div></div></div></div>',
  wellness: '<div class="mock m-well"><div class="card"><strong>Welcome Back</strong><div class="f">Email</div><div class="f">Password</div><div class="go">Login</div></div></div>',
  leave: '<div class="mock m-leave"><div class="head">Employee Dashboard</div><div class="rows"><div class="r">Casual leave, 2 days <span class="ok">Approved</span></div><div class="r">Sick leave, 1 day <span class="wait">Pending</span></div><div class="r">Earned leave, 5 days <span class="no">Rejected</span></div></div></div>',
  bank: '<div class="mock m-bank"><div class="nav2"><span>Create Account</span><span>Transactions</span><span>Update Account</span></div><strong>Welcome New User</strong><div class="sel">Select type of account</div><div class="go">Create account</div></div>',
  weather: '<div class="mock m-weather"><div class="top">WeatherApp</div><h4>Metro Cities</h4><div class="cities"><div class="c">Delhi<small>Weather</small></div><div class="c">Mumbai<small>Weather</small></div><div class="c">Bangalore<small>Weather</small></div></div></div>'
};

// Where each group of skills shows up in the resume
export const USED = {
  "Frontend": ["Care Connect", "DBM", "Leave Management System", "System Design App", "Brain Quest"],
  "Backend": ["Care Connect", "Leave Management System", "System Design App", "Brain Quest"],
  "WordPress and PHP": ["Brain Quest", "The Website Makers"],
  "AI applications": ["RAG based app at Brain Quest"],
  "Workflow automation": ["n8n app at Brain Quest"],
  "Cloud and database": ["AWS internship", "Care Connect", "Leave Management System"],
  "DevOps and CI/CD": ["System Design App", "Brain Quest GitHub Actions"],
  "Ways of working": ["Business Analyst role", "Brain Quest"]
};

export const MARQUEE = ["React.js", "Node.js", "Express.js", "MongoDB", "WordPress", "RAG", "n8n", "Tailwind CSS", "GitHub Actions", "AWS", "Gemini API", "REST APIs"];
