// Course data for AI & Data Science curriculum
const courses = [
    // Semester III
    {
        id: "discrete-math",
        code: "241MAB301T",
        name: "Discrete Mathematics",
        shortName: "Discrete Math",
        semester: 3,
        category: "math",
        color: "#6366f1",
        outcomes: "Apply discrete math concepts in computer science, algorithms, and data structures. Master logic, set theory, graph theory, and combinatorics essential for computational thinking.",
        skills: ["Logic & Proofs", "Set Theory", "Graph Theory", "Combinatorics", "Mathematical Reasoning", "Algorithm Analysis"],
        projects: [
            "Graph-based Social Network Analyzer",
            "Cryptography Tool using Number Theory",
            "Route Optimization Algorithm",
            "Logic Puzzle Solver"
        ],
        futureProjects: [
            "AI Knowledge Graph Builder",
            "Blockchain Verification System",
            "Network Topology Optimizer"
        ],
        industries: ["Software Development", "Cryptography", "Network Security", "Research & Academia", "Fintech"]
    },
    {
        id: "ai-intro",
        code: "241ALC301T",
        name: "Artificial Intelligence",
        shortName: "AI",
        semester: 3,
        category: "ai",
        color: "#ec4899",
        outcomes: "Apply techniques to real-world problems (NLP, perception, decision-making), developing models, using AI tools, and considering ethical implications to create intelligent, effective systems and foster innovation.",
        skills: ["Search Algorithms", "Knowledge Representation", "NLP Basics", "Decision Making", "AI Ethics", "Problem Solving"],
        projects: [
            "Tic-Tac-Toe AI with Minimax",
            "8-Puzzle Solver using A* Search",
            "Simple Chatbot with Rule-based NLP",
            "Expert System for Disease Diagnosis"
        ],
        futureProjects: [
            "Autonomous Game Playing Agent",
            "AI-powered Personal Assistant",
            "Intelligent Recommendation System"
        ],
        industries: ["AI Research", "Gaming", "Healthcare AI", "Robotics", "Virtual Assistants"]
    },
    {
        id: "foundation-ds",
        code: "241ADC301T",
        name: "Foundation of Data Science",
        shortName: "Data Science",
        semester: 3,
        category: "datascience",
        color: "#10b981",
        outcomes: "Understand the data lifecycle, mastering programming (Python) for data handling, applying statistical/mathematical principles (probability, regression), performing data cleaning/wrangling/visualization, building basic models, and analyzing ethical implications.",
        skills: ["Python Programming", "Data Cleaning", "Data Visualization", "Statistical Analysis", "Data Wrangling", "Exploratory Analysis"],
        projects: [
            "COVID-19 Data Dashboard",
            "Stock Price Trend Analyzer",
            "Customer Segmentation Analysis",
            "Weather Data Visualization Tool"
        ],
        futureProjects: [
            "Real-time Analytics Dashboard",
            "Predictive Sales Forecasting System",
            "Social Media Sentiment Tracker"
        ],
        industries: ["Data Analytics", "Business Intelligence", "Market Research", "Consulting", "E-commerce"]
    },
    {
        id: "data-structures",
        code: "241CSC301T",
        name: "Data Structures",
        shortName: "Data Structures",
        semester: 3,
        category: "programming",
        color: "#f59e0b",
        outcomes: "Select, implement, and analyze appropriate data structures to write efficient programs and solve complex, real-world problems.",
        skills: ["Arrays & Lists", "Trees & Graphs", "Hash Tables", "Stacks & Queues", "Algorithm Complexity", "Problem Solving"],
        projects: [
            "File System Simulator",
            "Expression Evaluator using Stacks",
            "Autocomplete System using Tries",
            "Graph-based Map Navigator"
        ],
        futureProjects: [
            "Database Indexing Engine",
            "Compiler Symbol Table",
            "Memory-efficient Cache System"
        ],
        industries: ["Software Engineering", "Database Systems", "Game Development", "System Programming", "Tech Companies"]
    },
    {
        id: "oop",
        code: "241GES302T",
        name: "Object Oriented Programming",
        shortName: "OOP",
        semester: 3,
        category: "programming",
        color: "#f59e0b",
        outcomes: "Master object-oriented programming concepts including classes, inheritance, polymorphism, and encapsulation to build modular and maintainable software systems.",
        skills: ["Classes & Objects", "Inheritance", "Polymorphism", "Encapsulation", "Design Patterns", "Code Reusability"],
        projects: [
            "Library Management System",
            "Banking Application",
            "Student Information System",
            "E-commerce Shopping Cart"
        ],
        futureProjects: [
            "Enterprise Resource Planning (ERP) Module",
            "Multi-player Game Engine",
            "Plugin-based Application Framework"
        ],
        industries: ["Software Development", "Enterprise Solutions", "Web Development", "Mobile Apps", "Fintech"]
    },
    {
        id: "digital-computer",
        code: "241GES301T",
        name: "Digital Principles and Computer Organization",
        shortName: "Digital & Computer Org",
        semester: 3,
        category: "systems",
        color: "#3b82f6",
        outcomes: "Design and analyze digital circuits (combinational & sequential), understand fundamental computer architecture (CPU, memory, I/O), apply Boolean algebra & minimization, and grasp concepts like pipelining and memory hierarchy.",
        skills: ["Boolean Algebra", "Digital Circuits", "CPU Architecture", "Memory Systems", "Pipelining", "I/O Systems"],
        projects: [
            "ALU Design using Verilog/VHDL",
            "Simple CPU Simulator",
            "Digital Clock Circuit",
            "Traffic Light Controller"
        ],
        futureProjects: [
            "RISC-V Processor Implementation",
            "FPGA-based Accelerator",
            "Custom Hardware Co-processor"
        ],
        industries: ["Semiconductor", "Hardware Design", "Embedded Systems", "VLSI", "Computer Architecture"]
    },

    // Semester IV
    {
        id: "prob-stats",
        code: "241MAB401T",
        name: "Probability and Statistics",
        shortName: "Prob & Stats",
        semester: 4,
        category: "math",
        color: "#6366f1",
        outcomes: "Understand and apply statistical concepts, perform calculations for discrete and continuous random variables, conduct hypothesis testing, and use software for data analysis and simulation.",
        skills: ["Probability Theory", "Statistical Inference", "Hypothesis Testing", "Random Variables", "Distributions", "Data Simulation"],
        projects: [
            "A/B Testing Framework",
            "Monte Carlo Simulation Tool",
            "Statistical Quality Control System",
            "Survey Analysis Dashboard"
        ],
        futureProjects: [
            "Risk Assessment Model",
            "Bayesian Inference Engine",
            "Probabilistic Forecasting System"
        ],
        industries: ["Insurance", "Finance", "Quality Assurance", "Pharmaceutical", "Market Research"]
    },
    {
        id: "machine-learning",
        code: "241ALC401T",
        name: "Machine Learning",
        shortName: "Machine Learning",
        semester: 4,
        category: "ai",
        color: "#ec4899",
        outcomes: "Apply key algorithms (Neural Networks, Bayes, KNN), evaluate model performance, and develop practical skills to build and optimize ML systems for real-world problems, encompassing data preparation and feature engineering.",
        skills: ["Supervised Learning", "Unsupervised Learning", "Model Evaluation", "Feature Engineering", "Neural Networks", "ML Pipelines"],
        projects: [
            "Spam Email Classifier",
            "House Price Predictor",
            "Customer Churn Prediction",
            "Handwritten Digit Recognition"
        ],
        futureProjects: [
            "Fraud Detection System",
            "Personalized Recommendation Engine",
            "Autonomous Trading Bot"
        ],
        industries: ["Tech Giants", "Fintech", "E-commerce", "Healthcare", "Advertising"]
    },
    {
        id: "database",
        code: "241ADC401T",
        name: "Database Design and Management",
        shortName: "Database",
        semester: 4,
        category: "datascience",
        color: "#10b981",
        outcomes: "Design, build, and query databases, mastering SQL, data modeling (ER diagrams), normalization, transaction management, and understanding DBMS concepts like integrity, security, and concurrency.",
        skills: ["SQL", "ER Modeling", "Normalization", "Transaction Management", "Query Optimization", "Database Security"],
        projects: [
            "Online Bookstore Database",
            "Hospital Management System",
            "Inventory Tracking System",
            "Social Media Database Schema"
        ],
        futureProjects: [
            "Distributed Database System",
            "Real-time Data Warehouse",
            "Multi-tenant SaaS Database"
        ],
        industries: ["Database Administration", "Backend Development", "Data Engineering", "Enterprise IT", "Cloud Services"]
    },
    {
        id: "algorithms",
        code: "241CSC403T",
        name: "Design and Analysis of Algorithm",
        shortName: "Algorithms",
        semester: 4,
        category: "programming",
        color: "#f59e0b",
        outcomes: "Demonstrate a working knowledge of major algorithms and fundamental data structures, and understand how the choice of data structure impacts performance.",
        skills: ["Algorithm Design", "Complexity Analysis", "Divide & Conquer", "Dynamic Programming", "Greedy Algorithms", "Graph Algorithms"],
        projects: [
            "Shortest Path Finder (Dijkstra/A*)",
            "Task Scheduler with Priority",
            "Text Compression Tool (Huffman)",
            "Sudoku Solver using Backtracking"
        ],
        futureProjects: [
            "Route Optimization for Logistics",
            "Resource Allocation System",
            "Competitive Programming Solutions"
        ],
        industries: ["Tech Companies", "Logistics", "Gaming", "Competitive Programming", "Research"]
    },
    {
        id: "operating-systems",
        code: "241CSC404J",
        name: "Operating Systems",
        shortName: "OS",
        semester: 4,
        category: "systems",
        color: "#3b82f6",
        outcomes: "Understand OS as a bridge between hardware and users, implement core functions like process/thread management, memory management, file systems, and I/O handling while using system calls in Linux/Unix.",
        skills: ["Process Management", "Memory Management", "File Systems", "Scheduling", "Concurrency", "System Calls"],
        projects: [
            "Custom Shell Implementation",
            "Process Scheduler Simulator",
            "Memory Allocator",
            "Simple File System"
        ],
        futureProjects: [
            "Container Runtime Engine",
            "Virtual Machine Monitor",
            "Real-time OS Module"
        ],
        industries: ["System Programming", "Cloud Infrastructure", "Embedded Systems", "DevOps", "Kernel Development"]
    },

    // Semester V
    {
        id: "deep-learning",
        code: "AD23501",
        name: "Deep Learning",
        shortName: "Deep Learning",
        semester: 5,
        category: "ai",
        color: "#ec4899",
        outcomes: "Build models with Python/TensorFlow/PyTorch, developing critical thinking for AI solutions, enabling high-accuracy pattern recognition, data analysis, and automated feature extraction.",
        skills: ["CNNs", "RNNs", "TensorFlow", "PyTorch", "Transfer Learning", "Model Optimization"],
        projects: [
            "Image Classification System",
            "Sentiment Analysis with LSTMs",
            "Neural Style Transfer App",
            "Face Recognition System"
        ],
        futureProjects: [
            "Autonomous Vehicle Perception",
            "Medical Image Diagnosis AI",
            "Generative AI Art Platform"
        ],
        industries: ["AI/ML Companies", "Autonomous Vehicles", "Healthcare AI", "Creative Tech", "Research Labs"]
    },
    {
        id: "computer-networks",
        code: "AD23502",
        name: "Computer Networks",
        shortName: "Networks",
        semester: 5,
        category: "systems",
        color: "#3b82f6",
        outcomes: "Design, analyze, and implement network architectures, routing, security, and socket programming for effective communication and problem-solving in data transmission.",
        skills: ["TCP/IP", "Network Protocols", "Routing", "Network Security", "Socket Programming", "Network Architecture"],
        projects: [
            "Chat Application with Sockets",
            "Network Packet Analyzer",
            "Simple HTTP Server",
            "File Transfer Protocol Implementation"
        ],
        futureProjects: [
            "SDN Controller",
            "Network Intrusion Detection System",
            "Distributed Messaging Platform"
        ],
        industries: ["Telecommunications", "Cybersecurity", "Cloud Providers", "ISPs", "Network Equipment"]
    },
    {
        id: "big-data",
        code: "AD23503",
        name: "Big Data Analytics",
        shortName: "Big Data",
        semester: 5,
        category: "datascience",
        color: "#10b981",
        outcomes: "Develop skills to collect, clean, analyze, visualize, and interpret data using big data tools (Hadoop, Hive, HBase, PIG), programming (Python) and ethical considerations.",
        skills: ["Hadoop", "Hive", "HBase", "MapReduce", "Spark", "Data Pipelines"],
        projects: [
            "Log Analysis Pipeline with Spark",
            "Twitter Trend Analyzer",
            "E-commerce Clickstream Analysis",
            "Real-time Data Dashboard"
        ],
        futureProjects: [
            "Enterprise Data Lake",
            "Real-time Fraud Detection Pipeline",
            "IoT Data Processing Platform"
        ],
        industries: ["Big Tech", "Data Engineering", "Financial Services", "Retail Analytics", "Telecom"]
    },
    {
        id: "business-analytics",
        code: "PAD2301",
        name: "Business Analytics",
        shortName: "Business Analytics",
        semester: 5,
        category: "analytics",
        color: "#8b5cf6",
        outcomes: "Use data for strategic decisions, covering technical skills (ML, AI, stats), analytical thinking (descriptive, predictive, prescriptive), and soft skills to solve complex business problems.",
        skills: ["Descriptive Analytics", "Predictive Analytics", "Prescriptive Analytics", "Business Intelligence", "KPI Analysis", "Decision Making"],
        projects: [
            "Sales Performance Dashboard",
            "Customer Lifetime Value Predictor",
            "Market Basket Analysis",
            "Supply Chain Optimizer"
        ],
        futureProjects: [
            "Revenue Forecasting System",
            "Dynamic Pricing Engine",
            "Business Intelligence Platform"
        ],
        industries: ["Management Consulting", "Retail", "FMCG", "Banking", "Supply Chain"]
    },
    {
        id: "cloud-computing",
        code: "PAD2302",
        name: "Cloud Computing",
        shortName: "Cloud",
        semester: 5,
        category: "systems",
        color: "#3b82f6",
        outcomes: "Apply DevOps principles, enabling students to build & manage applications on platforms like AWS/Azure, handle data, and address security/economics for real-world cloud scenarios.",
        skills: ["AWS", "Azure", "DevOps", "Cloud Architecture", "Containerization", "Cloud Security"],
        projects: [
            "Serverless Web Application",
            "CI/CD Pipeline with GitHub Actions",
            "Containerized Microservices",
            "Cloud Storage Solution"
        ],
        futureProjects: [
            "Multi-cloud Deployment Platform",
            "Kubernetes Cluster Manager",
            "Cloud Cost Optimization Tool"
        ],
        industries: ["Cloud Providers (AWS/Azure/GCP)", "DevOps", "SaaS Companies", "Startups", "Enterprise IT"]
    },
    {
        id: "3d-printing",
        code: "OME2301",
        name: "Applications of 3D Printing",
        shortName: "3D Printing",
        semester: 5,
        category: "elective",
        color: "#14b8a6",
        outcomes: "Develop STEM skills, problem-solving, creativity, and design thinking through hands-on creation, rapid prototyping, and iterative design.",
        skills: ["CAD Design", "Prototyping", "Design Thinking", "Material Science", "Additive Manufacturing", "Innovation"],
        projects: [
            "Custom Phone Stand/Holder",
            "Mechanical Gear System",
            "Architectural Model",
            "Prosthetic Hand Prototype"
        ],
        futureProjects: [
            "Medical Implant Design",
            "Aerospace Component Prototyping",
            "Custom Manufacturing Solutions"
        ],
        industries: ["Manufacturing", "Healthcare/Medical Devices", "Aerospace", "Automotive", "Product Design"]
    },
    {
        id: "renewable-energy",
        code: "OEE2303",
        name: "Renewable Energy",
        shortName: "Renewable Energy",
        semester: 5,
        category: "elective",
        color: "#14b8a6",
        outcomes: "Understand sustainable energy sources, their applications, and environmental impact for building eco-friendly solutions.",
        skills: ["Solar Energy", "Wind Energy", "Sustainability", "Energy Systems", "Environmental Impact", "Green Technology"],
        projects: [
            "Solar Panel Efficiency Monitor",
            "Home Energy Consumption Tracker",
            "Wind Turbine Simulation",
            "Carbon Footprint Calculator"
        ],
        futureProjects: [
            "Smart Grid Management System",
            "Renewable Energy Forecasting",
            "Green Building Analytics"
        ],
        industries: ["Renewable Energy", "Utilities", "Environmental Consulting", "Smart Cities", "Sustainability"]
    },

    // Semester VI
    {
        id: "text-speech",
        code: "AD23601",
        name: "Text and Speech Analysis",
        shortName: "Text & Speech",
        semester: 6,
        category: "ai",
        color: "#ec4899",
        outcomes: "Build systems (Q&A, chatbots), perform sentiment analysis, create language models, recognize speech, and analyze linguistic patterns for improved communication and business intelligence.",
        skills: ["NLP", "Speech Recognition", "Sentiment Analysis", "Chatbots", "Language Models", "Text Mining"],
        projects: [
            "Customer Support Chatbot",
            "Voice-controlled Assistant",
            "Social Media Sentiment Analyzer",
            "Document Summarization Tool"
        ],
        futureProjects: [
            "Multi-lingual Translation System",
            "AI Content Moderation Platform",
            "Conversational AI for Healthcare"
        ],
        industries: ["Virtual Assistants", "Customer Service", "Social Media", "Content Platforms", "Call Centers"]
    },
    {
        id: "embedded-iot",
        code: "CS23602",
        name: "Embedded Systems and IoT",
        shortName: "Embedded & IoT",
        semester: 6,
        category: "systems",
        color: "#3b82f6",
        outcomes: "Understand system architecture, program microcontrollers (Arduino, Raspberry Pi), interface sensors/actuators, implement communication protocols, and develop smart home/city solutions.",
        skills: ["Arduino", "Raspberry Pi", "Sensors", "IoT Protocols", "RTOS", "Smart Systems"],
        projects: [
            "Smart Home Automation System",
            "Weather Monitoring Station",
            "GPS Tracking Device",
            "Automated Plant Watering System"
        ],
        futureProjects: [
            "Industrial IoT Platform",
            "Smart City Traffic Management",
            "Wearable Health Monitor"
        ],
        industries: ["IoT Companies", "Smart Home", "Industrial Automation", "Wearables", "Agriculture Tech"]
    },
    {
        id: "software-engineering",
        code: "AD23602",
        name: "Software Engineering",
        shortName: "Software Eng",
        semester: 6,
        category: "programming",
        color: "#f59e0b",
        outcomes: "Implement coding standards, testing thoroughly (manual/automated), managing projects (planning, risk), and understanding ethical responsibilities to create robust software solutions.",
        skills: ["SDLC", "Agile", "Testing", "Project Management", "Version Control", "Code Quality"],
        projects: [
            "Full-stack Web Application",
            "Automated Testing Suite",
            "Project Management Tool",
            "Code Review Platform"
        ],
        futureProjects: [
            "Enterprise Software System",
            "DevOps Automation Platform",
            "Quality Assurance Framework"
        ],
        industries: ["Software Companies", "IT Services", "Product Companies", "Consulting", "Startups"]
    },
    {
        id: "image-video",
        code: "PAD2306",
        name: "Image and Video Analytics",
        shortName: "Image & Video",
        semester: 6,
        category: "analytics",
        color: "#8b5cf6",
        outcomes: "Develop deep learning models (CNNs) for complex analysis, implementing solutions for real-world tasks like security, retail, or e-learning.",
        skills: ["Computer Vision", "Image Processing", "Video Analysis", "Object Detection", "Image Segmentation", "Visual AI"],
        projects: [
            "Real-time Object Detection System",
            "License Plate Recognition",
            "Facial Emotion Detector",
            "Video Surveillance Analytics"
        ],
        futureProjects: [
            "Autonomous Drone Navigation",
            "Retail Customer Analytics",
            "AR/VR Visual Processing"
        ],
        industries: ["Security & Surveillance", "Retail Tech", "Autonomous Vehicles", "AR/VR", "Media & Entertainment"]
    },
    {
        id: "healthcare-analytics",
        code: "PAD2335",
        name: "Healthcare Analytics",
        shortName: "Healthcare",
        semester: 6,
        category: "analytics",
        color: "#8b5cf6",
        outcomes: "Develop skills in statistical analysis, predictive modeling, data visualization, and understanding healthcare data sources and ethics for better outcomes and resource management.",
        skills: ["Medical Data Analysis", "Predictive Modeling", "Clinical Analytics", "Health Informatics", "Patient Outcomes", "Healthcare Ethics"],
        projects: [
            "Disease Outbreak Predictor",
            "Patient Readmission Risk Model",
            "Drug Interaction Analyzer",
            "Hospital Resource Optimizer"
        ],
        futureProjects: [
            "AI-powered Diagnostic System",
            "Personalized Treatment Recommender",
            "Population Health Management Platform"
        ],
        industries: ["Healthcare IT", "Hospitals", "Pharmaceutical", "Health Insurance", "Medical Research"]
    },
    {
        id: "soft-skills",
        code: "OLE2304",
        name: "Soft Skills for Leadership",
        shortName: "Soft Skills",
        semester: 6,
        category: "elective",
        color: "#14b8a6",
        outcomes: "Train to have effective interaction, adaptability, and problem-solving, which are crucial for career advancement and overall job success.",
        skills: ["Communication", "Leadership", "Teamwork", "Problem Solving", "Adaptability", "Professional Ethics"],
        projects: [
            "Team Collaboration Case Study",
            "Leadership Workshop Presentation",
            "Conflict Resolution Simulation",
            "Professional Portfolio Development"
        ],
        futureProjects: [
            "Cross-functional Team Leadership",
            "Stakeholder Management",
            "Executive Communication"
        ],
        industries: ["All Industries", "Management", "HR", "Consulting", "Entrepreneurship"]
    }
];

// Dependencies between courses (source -> target means source is prerequisite for target)
const dependencies = [
    // Discrete Math dependencies
    { source: "discrete-math", target: "algorithms", skillTransfer: ["Graph Theory", "Combinatorics", "Mathematical Reasoning"] },
    { source: "discrete-math", target: "data-structures", skillTransfer: ["Logic", "Set Theory", "Algorithm Analysis"] },
    { source: "discrete-math", target: "ai-intro", skillTransfer: ["Logic & Proofs", "Graph Theory"] },
    
    // Data Structures dependencies
    { source: "data-structures", target: "algorithms", skillTransfer: ["Trees & Graphs", "Algorithm Complexity", "Data Organization"] },
    { source: "data-structures", target: "machine-learning", skillTransfer: ["Data Organization", "Efficient Storage"] },
    { source: "data-structures", target: "database", skillTransfer: ["Data Organization", "Indexing Concepts"] },
    
    // OOP dependencies
    { source: "oop", target: "software-engineering", skillTransfer: ["Design Patterns", "Code Reusability", "Modular Design"] },
    { source: "oop", target: "machine-learning", skillTransfer: ["Object-Oriented Design", "Code Structure"] },
    
    // Foundation of Data Science dependencies
    { source: "foundation-ds", target: "machine-learning", skillTransfer: ["Python", "Data Cleaning", "Statistical Analysis"] },
    { source: "foundation-ds", target: "big-data", skillTransfer: ["Data Wrangling", "Python", "Data Visualization"] },
    { source: "foundation-ds", target: "business-analytics", skillTransfer: ["Data Analysis", "Visualization", "Statistical Methods"] },
    
    // AI dependencies
    { source: "ai-intro", target: "machine-learning", skillTransfer: ["Search Algorithms", "Knowledge Representation", "AI Concepts"] },
    { source: "ai-intro", target: "deep-learning", skillTransfer: ["Neural Network Basics", "AI Problem Solving"] },
    
    // Probability & Statistics dependencies
    { source: "prob-stats", target: "machine-learning", skillTransfer: ["Probability Theory", "Statistical Inference", "Distributions"] },
    { source: "prob-stats", target: "deep-learning", skillTransfer: ["Probability", "Statistical Analysis"] },
    { source: "prob-stats", target: "big-data", skillTransfer: ["Statistical Methods", "Data Analysis"] },
    { source: "prob-stats", target: "healthcare-analytics", skillTransfer: ["Statistical Analysis", "Hypothesis Testing"] },
    
    // Machine Learning dependencies
    { source: "machine-learning", target: "deep-learning", skillTransfer: ["Model Evaluation", "Feature Engineering", "Neural Networks"] },
    { source: "machine-learning", target: "text-speech", skillTransfer: ["NLP Models", "Classification", "ML Pipelines"] },
    { source: "machine-learning", target: "image-video", skillTransfer: ["Model Training", "Feature Extraction"] },
    { source: "machine-learning", target: "healthcare-analytics", skillTransfer: ["Predictive Modeling", "Classification"] },
    { source: "machine-learning", target: "business-analytics", skillTransfer: ["Predictive Models", "Pattern Recognition"] },
    
    // Database dependencies
    { source: "database", target: "big-data", skillTransfer: ["SQL", "Data Modeling", "Query Optimization"] },
    { source: "database", target: "healthcare-analytics", skillTransfer: ["Data Management", "Query Skills"] },
    
    // Algorithms dependencies
    { source: "algorithms", target: "machine-learning", skillTransfer: ["Algorithm Design", "Complexity Analysis", "Optimization"] },
    { source: "algorithms", target: "big-data", skillTransfer: ["Algorithm Efficiency", "Graph Algorithms"] },
    
    // Operating Systems dependencies
    { source: "operating-systems", target: "cloud-computing", skillTransfer: ["Process Management", "System Architecture", "Resource Management"] },
    { source: "operating-systems", target: "embedded-iot", skillTransfer: ["RTOS Concepts", "Memory Management", "System Calls"] },
    
    // Digital & Computer Org dependencies
    { source: "digital-computer", target: "operating-systems", skillTransfer: ["CPU Architecture", "Memory Systems", "I/O Systems"] },
    { source: "digital-computer", target: "embedded-iot", skillTransfer: ["Digital Circuits", "Hardware Interfaces"] },
    { source: "digital-computer", target: "computer-networks", skillTransfer: ["Digital Communication", "Hardware Concepts"] },
    
    // Deep Learning dependencies
    { source: "deep-learning", target: "text-speech", skillTransfer: ["RNNs", "Sequence Models", "TensorFlow/PyTorch"] },
    { source: "deep-learning", target: "image-video", skillTransfer: ["CNNs", "Transfer Learning", "Model Architecture"] },
    
    // Computer Networks dependencies
    { source: "computer-networks", target: "cloud-computing", skillTransfer: ["Network Protocols", "Security", "Distributed Systems"] },
    { source: "computer-networks", target: "embedded-iot", skillTransfer: ["IoT Protocols", "Network Communication"] },
    
    // Big Data dependencies
    { source: "big-data", target: "healthcare-analytics", skillTransfer: ["Data Pipelines", "Large-scale Processing"] },
    
    // Business Analytics connections
    { source: "business-analytics", target: "healthcare-analytics", skillTransfer: ["Analytics Methods", "Decision Making"] },
    
    // Cloud Computing dependencies
    { source: "cloud-computing", target: "embedded-iot", skillTransfer: ["Cloud Integration", "Scalable Architecture"] }
];

// Category information for legend
const categories = {
    math: { name: "Mathematics", color: "#6366f1" },
    ai: { name: "AI & ML", color: "#ec4899" },
    datascience: { name: "Data Science", color: "#10b981" },
    programming: { name: "Programming", color: "#f59e0b" },
    systems: { name: "Systems", color: "#3b82f6" },
    analytics: { name: "Analytics", color: "#8b5cf6" },
    elective: { name: "Electives", color: "#14b8a6" }
};

// Export for use in graph.js
window.courseData = {
    courses,
    dependencies,
    categories
};
