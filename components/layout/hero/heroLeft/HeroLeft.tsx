import {HeroProps} from "@/types/Hero";
import SkillChip from "@/components/layout/hero/heroLeft/SkillChip";
import Button from "@/components/utils/Button";
import {FiGithub, FiMessageCircle} from "react-icons/fi";
import ResumeButton from "@/components/layout/ResumeButton";

export function HeroLeft({
                             name,
                             title,
                             summary,
                             region,
                             total_experience,
                             status,
                             important_skills,
                         }: HeroProps) {
    const workRightStatus = status.split("|").slice(0, 1).toString();
    const sponsorshipStatus = status.split("|").slice(1).toString();
    const styles = {
        iconPlacement: "right",
    }
    return (
        <div className="lg:col-span-4 p-0">
            <div className="text-3xl md:text-4xl lg:text-4xl font-spaceGro-tesk font-bold text-black">
                {name}
            </div>
            <div className="text-base md:text-lg py-2 text-[#6D5BD0] font-semibold  font-spaceGro-tesk">
                {title}
            </div>
            <div className="py-2">
                <p className="text-[#6B6560] max-w-2xl leading-7 md:leading-8">
                    {summary}
                </p>
            </div>
            <div className="flex flex-col gap-4 lg:flex-row lg:gap-8 font-jetbrains-mono text-sm py-2">
                <div className="flex gap-2 whitespace-nowrap">
                    <p className="font-semibold">region </p>
                    <p className="text-gray-500">
                        {region}
                    </p>
                </div>
                <div className="flex gap-2 whitespace-nowrap">
                    <p className="font-semibold">status </p>
                    <div className=" text-[#2E8B57]">
                        <p>
                            {workRightStatus}|
                        </p>
                        <p>
                            {sponsorshipStatus}
                        </p>
                    </div>
                </div>
            </div>
            <div className="font-jetbrains-mono text-sm flex gap-2">
                <p className="font-semibold">uptime </p>
                <p className="text-gray-500">
                    {total_experience}
                </p>
            </div>
            <div className="flex flex-wrap gap-2 py-5">
                {important_skills.map((skill) => (

                    <SkillChip
                        key={skill.skill}
                        skill={skill.skill} color={skill.color} icon={skill.icon}
                        className="text-[15px] p-5"
                    />
                ))}
            </div>
            <div className="flex flex-wrap gap-2 ">
                <Button
                    text="chat --with = resume →"
                    variant="primary"
                    icon={FiMessageCircle}
                    href=""
                />
                <ResumeButton variant="secondary" iconPlacement="right" />
                <Button
                    text="GitHub"
                    variant="secondary"
                    icon={FiGithub}
                    href="https://github.com/ShaahilAbraham"
                    customStyle={styles}
                />

            </div>

        </div>


    )
}