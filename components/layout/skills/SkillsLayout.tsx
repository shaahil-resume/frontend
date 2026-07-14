import SkillChip from "@/components/layout/hero/heroLeft/SkillChip";
import { Skill } from "@/components/utils/data/profile";
import { skillConfig, SkillMetadata } from "@/config/skill-config";

interface SkillsSectionProps {
    skills: Skill[];
}

export default function SkillsLayout({ skills }: SkillsSectionProps) {
    return (
        <div className="flex flex-col gap-3">
            <div
                className="mt-2 rounded-2xl border border-white/60 bg-white/70 p-6
                shadow-[0_8px_30px_rgba(24,20,37,0.08)]
                backdrop-blur-md backdrop-saturate-150
                transition-transform duration-200
                hover:-translate-y-0.5"
            >
                <div className="flex flex-wrap items-center gap-2">
                    <span className="font-jetbrains-mono text-sm font-medium text-gray-500 pb-3">
                        SKILLS
                    </span>

                    {skills.map((skillGroup: Skill) => (
                        <div
                            key={skillGroup.category}
                            className="mb-5"
                        >
                            {/* Category */}
                            <h3 className="mb-3 font-jetbrains-mono text-xs font-semibold uppercase tracking-wider text-neutral-500">
                                {skillGroup.category}
                            </h3>

                            {/* Skills */}
                            <div className="flex flex-wrap gap-2">
                                {skillGroup.items.map((skillName: string) => {
                                    const normalizedSkill = skillName
                                        .trim()
                                        .replace(/,$/, "")
                                        .toUpperCase();

                                    const config: SkillMetadata = skillConfig[normalizedSkill];

                                    return (
                                        <SkillChip
                                            key={`${skillGroup.category}-${normalizedSkill}`}
                                            skill={skillName}
                                            color={config.color}
                                            className="h-7 px-2 text-[12px]"
                                        />
                                    );
                                })}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
}