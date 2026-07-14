import { FaAws, FaBrain, FaJava, FaReact } from "react-icons/fa";
import { SiSpringboot } from "react-icons/si";
import { TbTopologyStar3 } from "react-icons/tb";
import Profile from "@/components/utils/data/profile";

export function getHeroProps(data: Profile, name: string) {
    return {
        name,
        title: data.title,
        summary: data.summary,
        region: data.location,
        total_experience: "7 years 8 months",
        status: "Full work rights | No sponsorship required",
        important_skills: [
            {
                skill: "Java",
                color: "#B5552E",
                icon: FaJava,
            },
            {
                skill: "Spring Boot",
                color: "#B5552E",
                icon: SiSpringboot,
            },
            {
                skill: "AI / ML",
                color: "#8A6A2F",
                icon: FaBrain,
            },
            {
                skill: "React",
                color: "#3D4FB5",
                icon: FaReact,
            },
            {
                skill: "AWS",
                color: "#1F7A55",
                icon: FaAws,
            },
            {
                skill: "Microservices",
                color: "#B5552E",
                icon: TbTopologyStar3,
            },
        ],
    };
}