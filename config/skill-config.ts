export interface SkillMetadata {
    color: string;
    category: string;
    icon: string;
    priority: number;
    officialName: string;
}

export const skillConfig: Record<string, SkillMetadata> = {
    "JAVA": {
        color: "#B5552E",
        category: "Backend",
        icon: "java",
        priority: 1,
        officialName: "Java SE"
    },

    "SPRING BOOT": {
        color: "#B5552E",
        category: "Backend",
        icon: "springBoot",
        priority: 2,
        officialName: "Spring Boot"
    },

    "SPRING AI": {
        color: "#B5552E",
        category: "Backend",
        icon: "springAI",
        priority: 3,
        officialName: "Spring AI"
    },

    "HIBERNATE": {
        color: "#B5552E",
        category: "Backend",
        icon: "hibernate",
        priority: 4,
        officialName: "Hibernate ORM"
    },

    "JPA": {
        color: "#B5552E",
        category: "Backend",
        icon: "jpa",
        priority: 5,
        officialName: "Java Persistence API"
    },

    "STRUTS": {
        color: "#B5552E",
        category: "Backend",
        icon: "struts",
        priority: 6,
        officialName: "Apache Struts"
    },

    "MICROSERVICES": {
        color: "#B5552E",
        category: "Backend",
        icon: "microservices",
        priority: 7,
        officialName: "Microservices"
    },

    "REST APIS": {
        color: "#B5552E",
        category: "Backend",
        icon: "restApi",
        priority: 8,
        officialName: "RESTful APIs"
    },

    "SOAP": {
        color: "#B5552E",
        category: "Backend",
        icon: "soap",
        priority: 9,
        officialName: "SOAP Web Services"
    },

    "REACT": {
        color: "#3D4FB5",
        category: "Frontend",
        icon: "react",
        priority: 1,
        officialName: "React"
    },

    "NEXT.JS": {
        color: "#3D4FB5",
        category: "Frontend",
        icon: "nextjs",
        priority: 2,
        officialName: "Next.js"
    },

    "ANGULAR": {
        color: "#3D4FB5",
        category: "Frontend",
        icon: "angular",
        priority: 3,
        officialName: "Angular"
    },

    "TYPESCRIPT": {
        color: "#3D4FB5",
        category: "Frontend",
        icon: "typescript",
        priority: 4,
        officialName: "TypeScript"
    },

    "JAVASCRIPT": {
        color: "#3D4FB5",
        category: "Frontend",
        icon: "javascript",
        priority: 5,
        officialName: "JavaScript"
    },

    "HTML": {
        color: "#3D4FB5",
        category: "Frontend",
        icon: "html",
        priority: 6,
        officialName: "HTML5"
    },

    "CSS": {
        color: "#3D4FB5",
        category: "Frontend",
        icon: "css",
        priority: 7,
        officialName: "CSS3"
    },

    "TAILWIND CSS": {
        color: "#3D4FB5",
        category: "Frontend",
        icon: "tailwind",
        priority: 8,
        officialName: "Tailwind CSS"
    },

    "AWS": {
        color: "#1F7A55",
        category: "Cloud",
        icon: "aws",
        priority: 1,
        officialName: "Amazon Web Services"
    },

    "DOCKER": {
        color: "#1F7A55",
        category: "Cloud",
        icon: "docker",
        priority: 2,
        officialName: "Docker"
    },

    "KUBERNETES": {
        color: "#1F7A55",
        category: "Cloud",
        icon: "kubernetes",
        priority: 3,
        officialName: "Kubernetes"
    },

    "JENKINS": {
        color: "#1F7A55",
        category: "Cloud",
        icon: "jenkins",
        priority: 4,
        officialName: "Jenkins"
    },

    "CI/CD": {
        color: "#1F7A55",
        category: "Cloud",
        icon: "cicd",
        priority: 5,
        officialName: "CI/CD Pipeline"
    },

    "MONGODB": {
        color: "#2D7A4B",
        category: "Database",
        icon: "mongodb",
        priority: 1,
        officialName: "MongoDB"
    },

    "POSTGRESQL": {
        color: "#B5552E",
        category: "Database",
        icon: "postgresql",
        priority: 2,
        officialName: "PostgreSQL"
    },

    "ORACLE SQL": {
        color: "#B5552E",
        category: "Database",
        icon: "oracle",
        priority: 3,
        officialName: "Oracle Database"
    },

    "SQL": {
        color: "#2D7A4B",
        category: "Database",
        icon: "sql",
        priority: 4,
        officialName: "Structured Query Language"
    },

    "PL/SQL": {
        color: "#2D7A4B",
        category: "Database",
        icon: "plsql",
        priority: 5,
        officialName: "PL/SQL"
    },

    "PGVECTOR": {
        color: "#2D7A4B",
        category: "Database",
        icon: "pgvector",
        priority: 6,
        officialName: "pgvector"
    },

    "OPENAI": {
        color: "#8A6A2F",
        category: "AI / ML",
        icon: "openai",
        priority: 1,
        officialName: "OpenAI"
    },

    "LLM": {
        color: "#8A6A2F",
        category: "AI / ML",
        icon: "llm",
        priority: 2,
        officialName: "Large Language Models"
    },

    "RAG": {
        color: "#8A6A2F",
        category: "AI / ML",
        icon: "rag",
        priority: 3,
        officialName: "Retrieval-Augmented Generation"
    },

    "VECTOR DATABASE": {
        color: "#8A6A2F",
        category: "AI / ML",
        icon: "vectorDatabase",
        priority: 4,
        officialName: "Vector Database"
    },

    "MACHINE LEARNING": {
        color: "#8A6A2F",
        category: "AI / ML",
        icon: "machineLearning",
        priority: 5,
        officialName: "Machine Learning"
    },

    "AI": {
        color: "#8A6A2F",
        category: "AI / ML",
        icon: "ai",
        priority: 6,
        officialName: "Artificial Intelligence"
    },

    "SELENIUM": {
        color: "#B86A3A",
        category: "Testing",
        icon: "selenium",
        priority: 1,
        officialName: "Selenium"
    },

    "JUNIT": {
        color: "#B86A3A",
        category: "Testing",
        icon: "junit",
        priority: 2,
        officialName: "JUnit"
    },

    "MOCKITO": {
        color: "#B86A3A",
        category: "Testing",
        icon: "mockito",
        priority: 3,
        officialName: "Mockito"
    },

    "GIT": {
        color: "#5F5A55",
        category: "Tools",
        icon: "git",
        priority: 1,
        officialName: "Git"
    },

    "GITHUB": {
        color: "#5F5A55",
        category: "Tools",
        icon: "github",
        priority: 2,
        officialName: "GitHub"
    },

    "MAVEN": {
        color: "#5F5A55",
        category: "Tools",
        icon: "maven",
        priority: 3,
        officialName: "Apache Maven"
    },

    "GRADLE": {
        color: "#5F5A55",
        category: "Tools",
        icon: "gradle",
        priority: 4,
        officialName: "Gradle"
    },

    "INTELLIJ IDEA": {
        color: "#5F5A55",
        category: "Tools",
        icon: "intellij",
        priority: 5,
        officialName: "IntelliJ IDEA"
    },

    "VS CODE": {
        color: "#5F5A55",
        category: "Tools",
        icon: "vscode",
        priority: 6,
        officialName: "Visual Studio Code"
    },
    "JAVA / J2EE": {
        color: "#B5552E",
        category: "Backend",
        icon: "java",
        priority: 1,
        officialName: "Java / J2EE"
    },

    "HIBERNATE/JPA": {
        color: "#B5552E",
        category: "Backend",
        icon: "hibernate",
        priority: 4,
        officialName: "Hibernate / JPA"
    },

    "SPRING MVC": {
        color: "#B5552E",
        category: "Backend",
        icon: "springBoot",
        priority: 2,
        officialName: "Spring MVC"
    },

    "SPRING SECURITY": {
        color: "#B5552E",
        category: "Backend",
        icon: "springBoot",
        priority: 2,
        officialName: "Spring Security"
    },

    "SPRING CLOUD": {
        color: "#B5552E",
        category: "Backend",
        icon: "springBoot",
        priority: 2,
        officialName: "Spring Cloud"
    },
    "JAVASCRIPT (ES6+)": {
        color: "#3D4FB5",
        category: "Frontend",
        icon: "javascript",
        priority: 6,
        officialName: "JavaScript (ES6+)"
    },

    "REACT HOOKS": {
        color: "#3D4FB5",
        category: "Frontend",
        icon: "react",
        priority: 7,
        officialName: "React Hooks"
    },

    "REDUX": {
        color: "#3D4FB5",
        category: "Frontend",
        icon: "redux",
        priority: 8,
        officialName: "Redux"
    },

    "RAG PIPELINES": {
        color: "#8A6A2F",
        category: "AI / ML",
        icon: "rag",
        priority: 7,
        officialName: "RAG Pipelines"
    },

    "LLMINTEGRATION": {
        color: "#8A6A2F",
        category: "AI / ML",
        icon: "llm",
        priority: 8,
        officialName: "LLM Integration"
    },

    "OPENAI API (GPT-4O-MINI)": {
        color: "#8A6A2F",
        category: "AI / ML",
        icon: "openai",
        priority: 9,
        officialName: "OpenAI API (GPT-4o-mini)"
    },

    "VECTOREMBEDDINGS": {
        color: "#8A6A2F",
        category: "AI / ML",
        icon: "vectorDatabase",
        priority: 10,
        officialName: "Vector Embeddings"
    },

    "QDRANT": {
        color: "#8A6A2F",
        category: "AI / ML",
        icon: "vectorDatabase",
        priority: 11,
        officialName: "Qdrant"
    },

    "MCP CLIENT & SERVER": {
        color: "#8A6A2F",
        category: "AI / ML",
        icon: "ai",
        priority: 12,
        officialName: "MCP Client & Server"
    },

    "PROMPTENGINEERING": {
        color: "#8A6A2F",
        category: "AI / ML",
        icon: "ai",
        priority: 13,
        officialName: "Prompt Engineering"
    },

    "AWS (CLOUD PRACTITIONER)": {
        color: "#1F7A55",
        category: "Cloud",
        icon: "aws",
        priority: 6,
        officialName: "AWS Cloud Practitioner"
    },

    "DOCKER COMPOSE": {
        color: "#1F7A55",
        category: "Cloud",
        icon: "docker",
        priority: 7,
        officialName: "Docker Compose"
    },

    "KUBERNETES (K8S)": {
        color: "#1F7A55",
        category: "Cloud",
        icon: "kubernetes",
        priority: 8,
        officialName: "Kubernetes (K8s)"
    },

    "GITHUB ACTIONS": {
        color: "#1F7A55",
        category: "Cloud",
        icon: "github",
        priority: 9,
        officialName: "GitHub Actions"
    },

    "CLOUD-NATIVE": {
        color: "#1F7A55",
        category: "Cloud",
        icon: "docker",
        priority: 10,
        officialName: "Cloud Native"
    },

    "DEPLOYMENT AUTOMATION": {
        color: "#1F7A55",
        category: "Cloud",
        icon: "cicd",
        priority: 11,
        officialName: "Deployment Automation"
    },

    "MICROSOFT SQL SERVER": {
        color: "#B5552E",
        category: "Database",
        icon: "sql",
        priority: 7,
        officialName: "Microsoft SQL Server"
    },

    "PROMETHEUS": {
        color: "#5F5A55",
        category: "Tools",
        icon: "prometheus",
        priority: 7,
        officialName: "Prometheus"
    },

    "GRAFANA": {
        color: "#5F5A55",
        category: "Tools",
        icon: "grafana",
        priority: 8,
        officialName: "Grafana"
    },

    "JAEGER": {
        color: "#5F5A55",
        category: "Tools",
        icon: "jaeger",
        priority: 9,
        officialName: "Jaeger"
    },

    "SPRING BOOT ACTUATOR": {
        color: "#B5552E",
        category: "Backend",
        icon: "springBoot",
        priority: 10,
        officialName: "Spring Boot Actuator"
    },

    "SPRING AI EVALUATORS": {
        color: "#8A6A2F",
        category: "AI / ML",
        icon: "springAI",
        priority: 14,
        officialName: "Spring AI Evaluators"
    },
    "GRPC": {
        color: "#B5552E",
        category: "Backend",
        icon: "grpc",
        priority: 11,
        officialName: "gRPC"
    }
};

export type SkillName = keyof typeof skillConfig;