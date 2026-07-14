import {IconType} from "react-icons";

export interface SkillChipProps {
    skill: string;
    color: string;
    icon?: IconType;
    className?: string;
    style?: React.CSSProperties;
}