import {IconType} from "react-icons";

export interface ButtonProps {
    text: string;
    variant: string;
    icon?: IconType;
    href?: string;
    customStyle?: { iconPlacement: string, style?: string };
    onClick?: () => void;
}