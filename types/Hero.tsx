import {SkillChipProps} from "@/types/SkillChipProps";

export interface HeroProps {
    name: string
    title: string
    summary: string
    region: string
    total_experience: string
    status: string
    important_skills: SkillChipProps[]
}