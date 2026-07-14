import {SkillChipProps} from "@/types/SkillChipProps";
import clsx from "clsx";

export default function SkillChip({
                                      skill,
                                      color,
                                      icon,
                                      className,
                                      style,
                                  }: SkillChipProps) {
    const Icon = icon;

    return (
        <div
            className={clsx(
                "inline-flex w-fit shrink-0 whitespace-nowrap items-center gap-1 rounded-md bg-white px-2.5 py-1 font-medium transition-all duration-300",
                className
            )}
            style={{
                border: `1px solid ${color}`,
                color,
                boxShadow: `0 0 12px ${color}20, 0 4px 12px rgba(0,0,0,0.04)`,
                ...style,
            }}
        >
            {Icon && <Icon className="text-base shrink-0" />}
            <span>{skill}</span>
        </div>
    );
}