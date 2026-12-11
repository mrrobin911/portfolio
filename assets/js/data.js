// =========================================================================
// Single Source of Truth — Abhay Singh Portfolio Data
// =========================================================================

window.PORTFOLIO_DATA = {
  profile: {
    name: "Abhay Singh",
    firstName: "Abhay",
    role: "Full Stack Developer",
    rotatingRoles: [
      "PHP & Laravel Specialist",
      "Full Stack Web Developer",
      "MySQL Database Architect",
      "Frontend & React Developer",
      "RESTful API Engineer"
    ],
    tagline: "Building fast, reliable web apps and clean digital experiences with modern code.",
    bio: "I am a Full Stack PHP & Laravel Developer based in Lucknow, Uttar Pradesh. I have completed my Diploma in Computer Science & Engineering and I am working as a Full Stack Developer Intern at DigiCoders Technologies Pvt. Ltd., Lucknow. I build complete web products with secure login, dynamic carts, order systems, and responsive design.",
    location: "Lucknow, Uttar Pradesh, India",
    email: "abhayyverse@gmail.com",
    whatsapp: "918423650158",
    whatsappDisplay: "+91 8423650158",
    phone: "+91 8423650158",
    github: "https://github.com/mrrobin911",
    githubUsername: "mrrobin911",
    linkedin: "https://linkedin.com/in/abhayyverse",
    resumeUrl: "assets/resume.pdf",
    photo: "assets/img/profile.jpg",
    internshipCompany: "DigiCoders Technologies Pvt. Ltd., Lucknow",
    internshipDuration: "Active Internship",
    educationSummary: "Diploma in Computer Science & Engineering (Completed)",
    availability: "Available for Internships, Freelance & Full-Time Roles",
    responseGuarantee: "24-Hour Guaranteed Response"
  },

  stats: [
    { value: 6, suffix: "+ Months", label: "DigiCoders Internship", icon: "fa-solid fa-briefcase" },
    { value: 2, suffix: "+", label: "Featured Projects", icon: "fa-solid fa-diagram-project" },
    { value: 100, suffix: "%", label: "Diploma CS (Completed)", icon: "fa-solid fa-graduation-cap" },
    { value: 24, suffix: "h", label: "Response Guarantee", icon: "fa-solid fa-clock" }
  ],

  // =========================================================================
  // DEDICATED EDUCATION MODULE DATA
  // =========================================================================
  education: [
    {
      id: "polytechnic",
      degree: "Diploma in Computer Science & Engineering",
      institution: "Mahamaya Polytechnic of Information Technology",
      location: "Siddharth Nagar, Uttar Pradesh",
      board: "Board of Technical Education Uttar Pradesh (BTEUP)",
      duration: "Polytechnic",
      status: "Completed",
      badge: "Completed",
      icon: "fa-solid fa-graduation-cap",
      accent: "blue",
      highlights: [
        "Core subjects: Data Structures & Algorithms, Object-Oriented Programming (PHP, C), Relational Databases (RDBMS), Operating Systems, Web Technologies.",
        "Hands-on semester projects covering full-stack web development and database management.",
        "Active member of the technical coding & computer science project group."
      ],
      skillsLearned: ["PHP", "C Programming", "MySQL", "Data Structures", "Computer Networks", "Software Engineering"]
    },
    {
      id: "class-12",
      degree: "Senior Secondary (Class XII) — Science Stream",
      institution: "L.P.N.I.C, Pandiya Khas",
      location: "Basti, Uttar Pradesh",
      board: "Uttar Pradesh State Board (U.P. Board)",
      duration: "Intermediate",
      status: "Completed",
      badge: "Higher Secondary",
      icon: "fa-solid fa-school",
      accent: "amber",
      highlights: [
        "Focused coursework in Physics, Chemistry, Mathematics, and Computer Science fundamentals.",
        "Built solid analytical, logic-building, and problem-solving foundations for engineering.",
        "Participated in regional science exhibitions and academic competitions."
      ],
      skillsLearned: ["Mathematics", "Physics", "Analytical Thinking", "Computer Fundamentals"]
    },
    {
      id: "class-10",
      degree: "High School Examination (Class X)",
      institution: "L.P.N.I.C, Pandiya Khas",
      location: "Basti, Uttar Pradesh",
      board: "Uttar Pradesh State Board (U.P. Board)",
      duration: "Secondary",
      status: "Completed",
      badge: "Secondary Education",
      icon: "fa-solid fa-book-open",
      accent: "blue",
      highlights: [
        "Core academic curriculum with distinction in Mathematics and Science.",
        "First introduction to computer applications and basic software operations."
      ],
      skillsLearned: ["General Science", "Basic IT Skills", "Foundational Mathematics"]
    }
  ],

  // =========================================================================
  // WORK EXPERIENCE & INTERNSHIPS
  // =========================================================================
  experience: [
    {
      role: "Full Stack Developer Intern",
      company: "DigiCoders Technologies Pvt. Ltd.",
      location: "Lucknow, Uttar Pradesh (Hybrid / Onsite)",
      duration: "Active Internship",
      type: "Active Internship",
      current: true,
      description: "Developing dynamic, data-driven web applications and client portals using PHP, Laravel, MySQL, JavaScript, and Tailwind CSS. Working on live client features, API integrations, and database performance optimizations.",
      responsibilities: [
        "Engineered backend business logic, session-based auth, and relational database schemas.",
        "Collaborated on live client projects implementing responsive UI with JavaScript & Tailwind CSS.",
        "Created RESTful endpoints and optimized complex MySQL queries for high performance.",
        "Maintained version control with Git and participated in agile code review sessions."
      ],
      technologies: ["PHP 8", "Laravel 12", "MySQL", "JavaScript", "HTML5/CSS3", "Git"]
    },
    {
      role: "PHP Web Development Industrial Training Intern",
      company: "DigiCoders Technologies Pvt. Ltd.",
      location: "Lucknow, Uttar Pradesh",
      duration: "45 Days Intensive",
      type: "Summer Training & Internship",
      current: false,
      description: "Intensive 45-day summer industrial internship training focusing on full-stack web development with core PHP, MySQL relational database architecture, session security, and dynamic web application delivery.",
      responsibilities: [
        "Mastered server-side programming with PHP 8 and secure database interactions using MySQL PDO.",
        "Engineered CRUD applications with user authentication, input sanitization, and session tracking.",
        "Designed relational database schemas, foreign keys, and optimized indexing for fast queries.",
        "Awarded industrial training certification upon successful live project evaluation."
      ],
      technologies: ["PHP 8", "MySQL", "Apache/XAMPP", "Authentication", "CRUD Systems", "JavaScript"]
    },
    {
      role: "Freelance Web Developer",
      company: "Independent Client Engagements",
      location: "Remote / Lucknow, U.P.",
      duration: "Independent Projects",
      type: "Freelance",
      current: false,
      description: "Designed and delivered custom websites, landing pages, and CRUD management portals for small businesses and academic requirements.",
      responsibilities: [
        "Built fully responsive e-commerce storefronts and interactive task tracking portals.",
        "Designed relational database tables, automated email forms, and WhatsApp inquiry buttons.",
        "Provided client onboarding, deployment support on live servers, and documentation."
      ],
      technologies: ["PHP", "JavaScript", "Bootstrap 5", "Tailwind CSS", "MySQL"]
    }
  ],

  // =========================================================================
  // SKILLS MATRIX
  // =========================================================================
  skills: [
    {
      category: "Backend & Core",
      icon: "fa-solid fa-server",
      accent: "blue",
      items: [
        { name: "PHP 8+", level: 90, tag: "Advanced" },
        { name: "Laravel 12", level: 85, tag: "Framework" },
        { name: "RESTful APIs", level: 85, tag: "APIs" },
        { name: "MVC Architecture", level: 90, tag: "Pattern" },
        { name: "Session Auth & Security", level: 88, tag: "Security" },
        { name: "C Programming", level: 75, tag: "Foundation" }
      ]
    },
    {
      category: "Frontend & UI",
      icon: "fa-solid fa-code",
      accent: "blue",
      items: [
        { name: "HTML5 & Semantic Markup", level: 95, tag: "Core" },
        { name: "CSS3 & Glassmorphism", level: 92, tag: "Styling" },
        { name: "JavaScript (ES6+)", level: 85, tag: "Interactive" },
        { name: "Tailwind CSS", level: 90, tag: "Utility-First" },
        { name: "React.js", level: 80, tag: "Library" },
        { name: "Bootstrap 5", level: 88, tag: "Responsive" }
      ]
    },
    {
      category: "Databases & Storage",
      icon: "fa-solid fa-database",
      accent: "amber",
      items: [
        { name: "MySQL", level: 90, tag: "Primary DB" },
        { name: "Relational Modeling (RDBMS)", level: 88, tag: "Schema Design" },
        { name: "Query Optimization & Joins", level: 85, tag: "Performance" },
        { name: "Prepared Statements & PDO", level: 90, tag: "Data Security" }
      ]
    },
    {
      category: "Tools & Workflow",
      icon: "fa-solid fa-toolbox",
      accent: "blue",
      items: [
        { name: "Git & GitHub", level: 88, tag: "Version Control" },
        { name: "VS Code", level: 92, tag: "IDE" },
        { name: "Postman", level: 85, tag: "API Testing" },
        { name: "XAMPP / Apache", level: 90, tag: "Local Server" },
        { name: "Vite / Composer", level: 82, tag: "Build Tools" }
      ]
    }
  ],

  // =========================================================================
  // PROJECTS CATALOG
  // =========================================================================
  projects: [
    {
      id: 1,
      title: "Food Delivery Web Application",
      category: "PHP & Laravel",
      badge: "Full-Stack Web App",
      featured: true,
      subtitle: "Online Food Ordering Website with Live Cart & Admin Panel",
      description: "A complete food ordering website built with PHP, MySQL, and JavaScript. Users can sign up, browse dishes by category, add items to their cart, place orders, and track order status. It also includes an admin panel to manage menus and customer orders.",
      features: [
        "Safe user login and registration using PHP sessions",
        "Easy menu browsing with category filters and search",
        "Live shopping cart with automatic price and quantity updates",
        "Admin panel to add dishes, manage orders, and view users",
        "Secure MySQL database queries using PDO prepared statements",
        "Order status tracking from checkout to delivery"
      ],
      technologies: ["PHP 8", "MySQL", "JavaScript", "Tailwind CSS", "Session Auth", "XAMPP"],
      image: "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=900&auto=format&fit=crop&q=80",
      githubUrl: "https://github.com/mrrobin911/food-delivery-app",
      liveUrl: "https://github.com/mrrobin911/food-delivery-app"
    },
    {
      id: 2,
      title: "DesiKart — Modern E-Commerce Platform",
      category: "Frontend & JavaScript",
      badge: "E-Commerce",
      featured: true,
      subtitle: "Mobile-Friendly Shopping Website with Dynamic Cart",
      description: "A clean and fast online shopping website with product categories, quick-view popups, and a saved shopping cart. Built with pure JavaScript, HTML5, CSS3, and Bootstrap 5 so it works smoothly on both phones and laptops.",
      features: [
        "Product grid with instant category filtering",
        "Quick-view product popup with clear details",
        "Add-to-cart saved in browser LocalStorage",
        "Slide-out cart drawer with easy quantity + / - buttons",
        "Mobile-friendly layout built with HTML5, CSS3, and Bootstrap 5"
      ],
      technologies: ["JavaScript", "HTML5", "CSS3", "Bootstrap 5", "LocalStorage", "Responsive UI"],
      image: "https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=900&auto=format&fit=crop&q=80",
      githubUrl: "https://github.com/mrrobin911/desikart-ecommerce",
      liveUrl: "https://github.com/mrrobin911/desikart-ecommerce"
    }
  ],

  // =========================================================================
  // SERVICES
  // =========================================================================
  services: [
    {
      title: "Full Stack Web Applications",
      icon: "fa-solid fa-layer-group",
      accent: "blue",
      description: "Custom web applications built on PHP & Laravel with MySQL. Clean database structure, authenticated user portals, and intuitive administrative dashboards.",
      tags: ["PHP", "Laravel", "MySQL", "MVC"]
    },
    {
      title: "E-Commerce & Client Portals",
      icon: "fa-solid fa-cart-shopping",
      accent: "amber",
      description: "Custom online shopping platforms with product catalogs, shopping carts, order tracking, payment integration, and instant WhatsApp inquiry flows.",
      tags: ["Cart Systems", "Inventory", "WhatsApp Leads"]
    },
    {
      title: "Frontend UI & Interactive Web",
      icon: "fa-solid fa-laptop-code",
      accent: "blue",
      description: "Pixel-perfect, mobile-first responsive interfaces using modern HTML5, CSS3, JavaScript, and Tailwind CSS. Lightning-fast load times and smooth micro-interactions.",
      tags: ["HTML5", "CSS3", "JavaScript", "Tailwind"]
    },
    {
      title: "Database Modeling & RESTful APIs",
      icon: "fa-solid fa-database",
      accent: "amber",
      description: "Normalized relational database design with MySQL, query tuning, and clean JSON RESTful endpoints for headless web frontends and external client integrations.",
      tags: ["MySQL", "RDBMS", "REST APIs", "PDO"]
    }
  ],

  // =========================================================================
  // PROCESS STEPS (Converted from React)
  // =========================================================================
  process: [
    {
      step: "01",
      title: "Discover & Plan",
      text: "Understanding project goals, target users, and feature requirements to formulate a crisp technical architecture and roadmap."
    },
    {
      step: "02",
      title: "Architecture & Database",
      text: "Designing normalized MySQL relational schemas, entity relationships, security controls, and endpoint contracts."
    },
    {
      step: "03",
      title: "Development & Iteration",
      text: "Writing clean, modular PHP, HTML, CSS & JavaScript code with responsive layouts, interactive UI, and robust business logic."
    },
    {
      step: "04",
      title: "Testing & Deployment",
      text: "Rigorous cross-device testing, input validation, SQL injection prevention, and hosting deployment with documentation."
    }
  ],

  // =========================================================================
  // WHY WORK WITH ME (Converted from React)
  // =========================================================================
  whyHire: [
    {
      icon: "fa-solid fa-code",
      title: "Clean & Maintainable Code",
      text: "I write structured, well-commented, and scalable code following MVC patterns and modern industry standards."
    },
    {
      icon: "fa-solid fa-mobile-screen",
      title: "Mobile-First & Responsive",
      text: "Every interface is built to adapt seamlessly across phones, tablets, laptops, and ultra-wide desktop monitors."
    },
    {
      icon: "fa-solid fa-bolt",
      title: "Fast & Performance-Focused",
      text: "Optimized asset delivery, lightweight scripts, and efficient MySQL queries ensure instant loading and zero lag."
    },
    {
      icon: "fa-solid fa-shield-halved",
      title: "Security & Validation",
      text: "Prepared statements, CSRF protection, input sanitization, and secure session management built into every project."
    },
    {
      icon: "fa-solid fa-comments",
      title: "Clear Communication",
      text: "Timely milestone updates, transparent timelines, and rapid reachout via Email and WhatsApp."
    },
    {
      icon: "fa-solid fa-clock",
      title: "24-Hour Reachout Guarantee",
      text: "I value your time — every inquiry received through the contact module receives a dedicated response within 24 hours."
    }
  ],

  // =========================================================================
  // CERTIFICATES
  // =========================================================================
  certificates: [
    {
      id: "bteup-diploma",
      title: "Diploma in Computer Science & Engineering",
      issuer: "Board of Technical Education Uttar Pradesh (BTEUP)",
      issueDate: "Completed",
      credentialId: "BTEUP-CS-AS",
      credentialUrl: "https://bteup.ac.in",
      image: "https://images.unsplash.com/photo-1589330694653-ded6df03f754?w=800&auto=format&fit=crop&q=80",
      skills: ["Computer Science", "Web Technologies", "RDBMS", "Software Engineering", "C Programming"],
      verified: true
    },
    {
      id: "digicoders-cert",
      title: "PHP Web Development Industrial Internship Certificate",
      issuer: "DigiCoders Technologies Pvt. Ltd., Lucknow",
      issueDate: "Completed",
      credentialId: "DCT-PHP-078",
      credentialUrl: "https://digicoders.in",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=800&auto=format&fit=crop&q=80",
      skills: ["PHP 8", "Laravel", "MySQL", "Authentication", "JavaScript", "XAMPP"],
      verified: true
    }
  ],

  // =========================================================================
  // TESTIMONIALS (Consolidated & Custom for Abhay Singh)
  // =========================================================================
  testimonials: [
    {
      name: "DigiCoders Mentorship Team",
      role: "Senior Developer & Project Lead, DigiCoders Technologies",
      review: "Abhay consistently demonstrates strong grasp over PHP, Laravel and MySQL architecture. He rapidly implements complex user flows, cart mechanisms, and responsive UI components with clean code quality.",
      rating: 5
    },
    {
      name: "Academic Project Reviewer",
      role: "Head of CS Department, Mahamaya Polytechnic",
      review: "Abhay stands out with his practical approach to software engineering. His Food Delivery platform and database modeling displayed exceptional understanding of full-stack web development principles.",
      rating: 5
    },
    {
      name: "Freelance Client Engagement",
      role: "E-Commerce Business Client",
      review: "Delivered our product catalogue and responsive cart ahead of deadline. Communication was polite, proactive, and prompt on WhatsApp. Highly recommended for PHP and frontend web work!",
      rating: 5
    }
  ]
};

