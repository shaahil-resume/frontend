import {Experience} from "@/components/utils/data/profile";
import { FiBox } from "react-icons/fi";
import SkillChip from "@/components/layout/hero/heroLeft/SkillChip";
import {skillConfig, SkillName} from "@/config/skill-config";

interface ExperienceSectionProps {
    experience: Experience[];
}

export default function ExperienceSection({experience}: ExperienceSectionProps) {
    return (
        <div className="flex flex-col gap-3">
            {
                experience.map((experience: Experience) => (
                    <div key={experience.company} className="rounded-2xl border border-white/60 bg-white/70 p-6 shadow-[0_8px_30px_rgba(24,20,37,0.08)]
                    backdrop-blur-md backdrop-saturate-150 transition-transform duration-200 hover:-translate-y-0.5">
                        {/* Header */}
                        <div className="flex items-start justify-between">
                            {/* Left */}
                            <div className="flex gap-4">
                                {/* Company Logo */}
                                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#E7E1D8] bg-white">
                                    <img
                                        src={`/images/companies/${experience.image}`}
                                        alt={experience.company}
                                        className="h-8 w-8 object-contain"
                                    />
                                </div>

                                {/* Company Details */}
                                <div>

                                    <h3 className="text-lg font-bold font-spaceGro-tesk text-[#181425]">
                                        {experience.company}
                                    </h3>

                                    <p className="text-sm text-neutral-500">
                                        {experience.role}
                                    </p>

                                </div>

                            </div>

                            {/* Duration */}
                            <div
                                className="rounded-full bg-[#F7F5F0] px-3 py-1 text-xs font-medium text-neutral-500">
                                {experience.from} – {experience.to}
                            </div>
                        </div>
                        <div className=" mt-4 inline-flex items-center gap-2 rounded-2xl border border-[#D9D1C6]  bg-[#F2EEE8] px-4 py-3
                            ">
                            <FiBox
                                className="h-5 w-5 shrink-0 text-[#B57A3D]"
                            />
                            <span className="font-medium text-[#6B6560] text-sm">
                               {experience.project}
                            </span>
                        </div>
                        <div className="p-1 font-medium text-neutral-500">
                            {experience.bullets.map((point, index) => (
                                <div
                                    key={`${experience.company}-bullet-${index}`}
                                    className="mt-2 flex flex-col"
                                >
                                    {"- " + point}
                                </div>
                            ))}
                        </div>
                        <div className="mt-4 flex flex-wrap gap-2">
                            {experience.tech.map((skillName) => {
                                const skill = skillName as SkillName;
                                const config = skillConfig[skill.trim().toUpperCase()];

                                return (
                                    <SkillChip
                                        key={skill}
                                        skill={skillName}
                                        color={config.color}
                                        className="h-7 px-2 text-[12px]"
                                    />
                                );
                            })}
                        </div>




                    </div>
                ))
            }

        </div>

    )
}