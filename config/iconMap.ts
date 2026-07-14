// iconMap.ts

import {
    FaJava,
    FaReact,
    FaAws,
    FaAngular,
    FaGithub,
    FaGitAlt,
    FaHtml5,
    FaCss3Alt,
    FaDocker,
    FaBrain
} from "react-icons/fa";

import {
    SiSpringboot,
    SiTypescript,
    SiJavascript,
    SiTailwindcss,
    SiMongodb,
    SiPostgresql,
    SiKubernetes,
    SiJenkins,
    SiIntellijidea
} from "react-icons/si";

import {
    TbTopologyStar3,
    TbApi,
    TbWorld,
    TbBrandNextjs,
    TbDatabase,
    TbDatabaseCog,
    TbHierarchy,
    TbPackage,
    TbPackageImport,
    TbVector,
    TbVectorBezier,
    TbBrain,
    TbGitMerge,
    TbBug,
    TbTestPipe,
    TbFlask,
    TbSql
} from "react-icons/tb";

import { VscVscode } from "react-icons/vsc";

export const iconMap = {
    java: FaJava,
    springBoot: SiSpringboot,
    springAI: TbBrain,
    hibernate: TbDatabase,
    jpa: TbDatabaseCog,
    struts: TbHierarchy,
    microservices: TbTopologyStar3,
    restApi: TbApi,
    soap: TbWorld,

    react: FaReact,
    nextjs: TbBrandNextjs,
    angular: FaAngular,
    typescript: SiTypescript,
    javascript: SiJavascript,
    html: FaHtml5,
    css: FaCss3Alt,
    tailwind: SiTailwindcss,

    aws: FaAws,
    docker: FaDocker,
    kubernetes: SiKubernetes,
    jenkins: SiJenkins,
    cicd: TbGitMerge,

    mongodb: SiMongodb,
    postgresql: SiPostgresql,
    oracle: TbDatabase,
    sql: TbSql,
    plsql: TbDatabase,
    pgvector: TbVector,

    openai: TbBrain,
    llm: TbBrain,
    rag: TbVectorBezier,
    vectorDatabase: TbVector,
    machineLearning: TbBrain,
    ai: FaBrain,

    selenium: TbBug,
    junit: TbTestPipe,
    mockito: TbFlask,

    git: FaGitAlt,
    github: FaGithub,
    maven: TbPackage,
    gradle: TbPackageImport,
    intellij: SiIntellijidea,
    vscode: VscVscode
};