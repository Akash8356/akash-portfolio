// ===== Site configuration — edit this file only =====
window.SITE = {
  // Web3Forms PUBLIC access key (safe in browser code).
  // Configure your key at https://web3forms.com
  web3formsKey: "USER_WILL_CONFIGURE_THIS",

  email: "akash.p8869@gmail.com",

  roles: [
    "Backend Applied AI Engineer",
    "AI/ML Engineer · Classical ML & scikit-learn",
    "GenAI Engineer · RAG & LangGraph",
    "Python Backend Engineer · Django & FastAPI"
  ],

  // Exact local PDF filenames inside assets/documents/
  resumes: [
    {
      title: "Backend Applied AI Engineer",
      desc: "3.4+ years — Python, Django, DRF, FastAPI, RAG, LangGraph, LLM systems, ChromaDB, Ragas and LangSmith.",
      file: "assets/documents/Akash_Prajapati_Backend_Applied_AI_Engineer.pdf"
    },
    {
      title: "AI/ML Engineer",
      desc: "3.4+ years — Machine Learning, Linear/Logistic Regression, Ridge & Lasso Regularisation, scikit-learn, Train-Test Split, Cross-Validation, Pickle serialisation, RAG and LLM systems.",
      file: "assets/documents/AI_ML_Engineer_Akash_Prajapati.pdf"
    },
    {
      title: "GenAI Engineer",
      desc: "3.4+ years — RAG architecture, LLM applications, LangGraph, tool calling, multi-agent workflows, embeddings, voice AI and LLM evaluation.",
      file: "assets/documents/GenAI_Engineer_Akash_Prajapati.pdf"
    },
    {
      title: "Python Backend Engineer",
      desc: "3.4+ years — Python, Django, DRF, FastAPI, REST APIs, microservices, PostgreSQL, Kafka, Redis, Celery, Keycloak and enterprise integrations.",
      file: "assets/documents/Python_Backend_Engineer_Akash_Prajapati.pdf"
    },
    {
      title: "Full-Stack Developer with AI",
      desc: "Full-stack development combining Python, Django, REST APIs, React Native, React.js, Redux, JavaScript, mobile integrations and applied AI capabilities.",
      file: "assets/documents/Akash_Prajapati_Full_Stack_ai_Resume_14_Nov_2026.pdf"
    }
  ],

  skills: {
    "Machine Learning": [
      "Supervised Learning",
      "Regression",
      "Classification",
      "Linear Regression",
      "Logistic Regression",
      "Ridge & Lasso Regularisation",
      "scikit-learn",
      "Data Preprocessing",
      "Feature Engineering",
      "Train-Test Split",
      "Cross-Validation",
      "Feature Scaling",
      "Model Evaluation",
      "Model Serialisation (Pickle)",
      "Model Deployment"
    ],

    "Generative AI & LLM Systems": [
      "Generative AI",
      "LLMs",
      "RAG",
      "Prompt Engineering",
      "OpenAI APIs",
      "GPT-4",
      "LangGraph",
      "Tool Calling",
      "Multi-Agent Systems",
      "LangSmith",
      "Ragas",
      "LLM Evaluation",
      "Guardrails",
      "PII Redaction",
      "Structured Output Validation",
      "Prompt-Injection Detection"
    ],

    "AI & Semantic Search": [
      "Semantic Retrieval",
      "Text Embeddings",
      "Cosine Similarity",
      "Query Rewriting",
      "Recursive Chunking",
      "Sentence Transformers",
      "ChromaDB",
      "Whisper",
      "ElevenLabs",
      "Code Summarisation"
    ],

    "Programming & Backend": [
      "Python",
      "SQL",
      "Django",
      "Django REST Framework",
      "FastAPI",
      "REST APIs",
      "Microservices",
      "Django ORM"
    ],

    "Databases & Messaging": [
      "PostgreSQL",
      "Redis",
      "Celery",
      "Apache Kafka"
    ],

    "Auth & Integrations": [
      "Keycloak",
      "JWT",
      "OAuth 2.0",
      "OTP Verification",
      "RBAC",
      "API Design",
      "OpenAPI 3.0",
      "Swagger",
      "Payment Gateway Integration",
      "Third-Party API Integration"
    ],

    "Cloud & DevOps": [
      "AWS S3",
      "AWS RDS",
      "AWS EC2",
      "Docker",
      "Git",
      "GitHub"
    ],

    // Kept intact — React Native / JavaScript experience
    "Frontend & Mobile": [
      "React Native",
      "React.js",
      "Redux",
      "Redux Toolkit",
      "JavaScript",
      "HTML5",
      "CSS3",
      "Axios"
    ],

    "Tools & Concepts": [
      "Swagger/OpenAPI",
      "OOP",
      "Database Design",
      "Query Optimisation",
      "System Design",
      "Agile"
    ]
  },

  projects: [
    {
      name: "Veyora Support — AI-Powered Appliance Support (Live Demo)",
      feature: true,
      domain: "Applied AI · Voice AI, RAG & Multi-Agent Support",
      demo: "https://veyora-frontend-0zug.onrender.com/",

      problem: "Help customers get context-grounded answers about orders, warranties and claims through natural voice interactions without manual lookup.",

      mine: "Built backend APIs and an end-to-end RAG pipeline in Python/Django: recursive chunking, Sentence Transformers embeddings, ChromaDB, cosine-similarity retrieval, LangGraph conditional routing with query rephrasing and fallback. Built LangGraph multi-agent workflows for customer verification, order enquiries and claims with LLM tool calling to backend APIs. Integrated Whisper, GPT-4 and ElevenLabs for STT, response generation and TTS; implemented PII redaction, structured output validation and prompt-injection detection; used LangSmith for tracing and Ragas for evaluation.",

      flow: [
        "Knowledge documents",
        "Recursive chunking",
        "Sentence Transformers",
        "ChromaDB",
        "Semantic retrieval",
        "LangGraph",
        "LLM generation",
        "Output validation"
      ],

      flow2: [
        "User audio",
        "Whisper STT",
        "RAG pipeline",
        "LLM generation",
        "ElevenLabs TTS",
        "Audio reply"
      ],

      stack: [
        "Python",
        "Django",
        "LangGraph",
        "ChromaDB",
        "Sentence Transformers",
        "Whisper",
        "GPT-4",
        "ElevenLabs",
        "LangSmith",
        "Ragas"
      ],

      out: "Achieved 2–3 second average response time and reduced manual customer-support effort by approximately 30%; evaluated ~5,000 test cases using Ragas, achieving ~87% average accuracy. Live playground includes 20 customers, 5 products, 21 orders and 19 warranties."
    },

    {
      name: "AI-Powered Semantic Product Search (Text Embeddings)",
      feature: true,
      domain: "Applied AI · Commercial Vehicle Spare-Parts Search",

      problem: "Help users discover the right commercial-vehicle spare part without knowing its exact product name or part number.",

      mine: "Built AI-powered product discovery using text embedding pipelines for part number, product name, category and voice queries, with top-5 similarity retrieval. Containerised the service with Docker and deployed on AWS EC2.",

      flow: [
        "Text / voice input",
        "Text embedding pipeline",
        "Text vector index",
        "Similarity search",
        "Top-5 results"
      ],

      stack: [
        "Python",
        "Django",
        "Text Embeddings",
        "Sentence Transformers",
        "Vector Similarity",
        "Docker",
        "AWS EC2"
      ],

      out: "Returns the top five similarity-based results across part-number, product-name, category and voice queries."
    },

    {
      name: "AI-Assisted Git Change & Security Analysis",
      domain: "Applied AI · Developer Productivity & Code Security",

      problem: "Help developers review code changes efficiently and identify potentially exposed credentials or security-sensitive information.",

      mine: "Independently built the solution using GitHub API integration to retrieve commit diffs and surrounding code context, separate OpenAI workflows for change summaries and security detection, and checks for exposed API keys, tokens, passwords and AWS credentials.",

      stack: [
        "Python",
        "GitHub API",
        "OpenAI API"
      ],

      out: "Generates structured reports containing issue descriptions, issue types and severity levels for developer review."
    },

    {
      name: "Classical Machine Learning Model Development",
      domain: "Machine Learning · Supervised Learning & Model Deployment",

      problem: "Practice end-to-end classical ML lifecycle — from preprocessing and training to serialisation and API serving.",

      mine: "Developed and evaluated classical ML models using scikit-learn with train-test splitting, feature scaling and cross-validation. Compared Linear Regression, Logistic Regression, Ridge and Lasso; serialised trained models with Pickle and served predictions through a FastAPI endpoint.",

      flow: [
        "Dataset & Preprocessing",
        "Feature Scaling",
        "Train-Test Split / CV",
        "Linear / Logistic / Ridge / Lasso",
        "Model Evaluation",
        "Pickle Serialisation",
        "FastAPI Endpoint"
      ],

      stack: [
        "Python",
        "scikit-learn",
        "Linear Regression",
        "Logistic Regression",
        "Ridge & Lasso",
        "Pickle",
        "FastAPI"
      ],

      out: "End-to-end ML workflow covering preprocessing, evaluation, Pickle serialisation and API-based model deployment."
    },

    {
      name: "Enterprise E-Commerce Backend Platform",
      domain: "Backend Engineering · Commercial Vehicle Spare-Parts E-Commerce",

      problem: "Support reliable order processing, notifications and fulfilment workflows for an enterprise spare-parts platform handling 5,000+ daily orders.",

      mine: "Engineered 200+ REST APIs using Python, Django and DRF on AWS RDS PostgreSQL, supporting DSR/MSR, Shiprocket and SAP Grow workflows. Built FastAPI notification services on Apache Kafka handling ~5,000–15,000+ daily notifications; implemented Redis caching, Django ORM optimisation and Celery-based asynchronous reporting/exports with AWS S3 presigned URL downloads; implemented Keycloak authentication with JWT, OAuth 2.0 and OTP verification.",

      stack: [
        "Python",
        "Django",
        "DRF",
        "FastAPI",
        "PostgreSQL",
        "Kafka",
        "Redis",
        "Celery",
        "AWS S3",
        "AWS RDS",
        "Keycloak"
      ],

      out: "Supported 5,000+ daily orders and approximately 5,000–15,000+ daily notifications alongside order, reporting and fulfilment workflows."
    },

    {
      name: "Enterprise Fleet Management & Telematics Platform",
      domain: "Backend Engineering · Fleet Management & Connected Vehicles",

      problem: "Power vehicle tracking, mileage analytics, telemetry processing and subscription workflows across an approximately 18-microservice platform.",

      mine: "Contributed to approximately 18 interconnected Python/Django microservices backed by AWS RDS PostgreSQL, supporting vehicle management, fleet operations, subscriptions and payment workflows. Built vehicle tracking using historical GPS coordinates and the Haversine formula to identify trips and stops and prepare route data for Google Maps visualisation. Implemented role-, site- and subscription-based access control, mileage analytics, incremental telemetry synchronisation and CCAvenue payment gateway integration with encryption/decryption, callbacks and status sync.",

      stack: [
        "Python",
        "Django",
        "PostgreSQL",
        "Redis",
        "GPS",
        "Telemetry",
        "CCAvenue",
        "Keycloak"
      ],

      out: "Improved API performance by 30–40% by resolving N+1 query issues and optimising database access using Django ORM Subquery and query-level optimisation techniques."
    },

    {
      name: "Intelligent Quality Management System (IQMS)",
      domain: "Backend Engineering · Manufacturing & Quality Management",

      problem: "Digitise paper-based vehicle assembly-line inspections, defect reporting and corrective-action workflows.",

      mine: "Designed database structures and developed 100+ REST APIs using Python, Django and PostgreSQL for IQMS, supporting assembly-line inspections, defect reporting and corrective-action workflows. Implemented Quality Maker and Quality Checker workflows and an Apache Kafka consumer to ingest manufacturing vehicle information into PostgreSQL; integrated Swagger/OpenAPI documentation.",

      stack: [
        "Python",
        "Django",
        "PostgreSQL",
        "Apache Kafka",
        "Swagger/OpenAPI"
      ],

      out: "Supported digital inspection, defect reporting, corrective actions and verification workflows."
    }
  ]
};