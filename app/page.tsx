import {Experience, Profile} from '@/components/utils/data/profile';
import NavBar from "@/components/layout/Navbar";
import Hero from "@/components/layout/hero/Hero";
import Background from "@/components/layout/Background";
import ExperienceSection from "@/components/layout/experience/ ExperienceSection";
import {getHeroProps} from "@/components/utils/data/HeroData";
import SkillsLayout from "@/components/layout/skills/SkillsLayout";

export default async function Home() {
    try {
        const response = await fetch('http://localhost:3002/api/profile');
        const data: Profile = await response.json();
        let fullName = data.name.split(' ');
        const name = fullName.slice(0,2).join().replace(","," ");
        const heroProps = getHeroProps(data,name);
        return (
            <main className="min-h-screen bg-background">
                <Background />
                {/* Floating Nav */}
                <div className="fixed top-4 left-0 right-0 z-50">
                    <div className="mx-auto max-w-5xl">
                        <header className="rounded-2xl bg-white/72 border border-white/60 shadow-[0_8px_30px_rgba(24,20,37,0.08)] backdrop-blur-md">
                            <NavBar name={name} />
                        </header>
                    </div>
                </div>

                {/* Page Content */}
                <div className="mx-auto max-w-5xl px-1 pt-32">
                    <Hero {...heroProps} />
                </div>
                {/* Experience Section */}
                <div className="mx-auto max-w-5xl pt-2">
                    <section className="grid grid-cols-1 gap-8 lg:grid-cols-8">
                        <div className="lg:col-span-5">
                            <div className="pt-10 pb-5 flex gap-2 font-jetbrains-mono text-gray-500 font-medium text-sm items-center">
                                EXPERIENCE
                                <div className="text-[#6D5BD0] w-6 h-5 bg-[#D3CDFA] font-bold rounded-full flex justify-center">
                                    {data.experience.length}
                                </div>
                            </div>
                            <ExperienceSection experience={data.experience} />
                        </div>
                        <div className="lg:col-span-3">
                            <SkillsLayout skills={data.skills}></SkillsLayout>
                        </div>
                    </section>
                </div>

            </main>
        );
        {/*<header>
                    {data.experience.map((expData) =>(
                        <div key={expData.company}>
                            <p>{expData.company}</p>
                            <p>{expData.role}</p>
                            <p>{expData.location}</p>
                            <p>{expData.from}</p>
                            <p>{expData.to}</p>
                            {expData.bullets.map((experienceData) =>
                                <div key={experienceData}>
                                    <p>{experienceData}</p>
                                </div>
                            )}
                            {expData.tech.map((techData) =>
                                <div key={techData}>
                                    <p>{techData}</p>
                                </div>
                            )}
                        </div>
                    ))}
                    {data.education.map((eduData) => (
                        <div key={eduData.degree}>
                            <p>{eduData.university}</p>
                            <p>{eduData.degree}</p>
                            <p>{eduData.to}</p>
                        </div>
                    ))}
                    {data.projects.map((projectsData) => (
                        <div key={projectsData.title}>
                            <p>{projectsData.title}</p>
                            {projectsData.description.map((descriptionData) =>
                                <div key={descriptionData}>
                                    <p>{descriptionData}</p>
                                </div>
                            )}
                            <p>{projectsData.github}</p>
                            {projectsData.tech.map((techData) =>
                                <div key={techData}>
                                    <p>{techData}</p>
                                </div>
                            )}
                            <p>{projectsData.from}</p>
                            <p>{projectsData.to}</p>
                        </div>
                    ))}
                    {data.skills.map((skillData) => (
                        <div key={skillData.category}>
                            <p>{skillData.category}</p>
                            {skillData.items.map((skillLists) =>
                                <div key={skillLists}>
                                    <p>{skillLists}</p>
                                </div>
                            )}
                        </div>
                    ))}
                    {data.certification.map((certificationData) => (
                        <div key={certificationData.name}>
                            <p>{certificationData.name}</p>
                            <p>{certificationData.issuer}</p>
                            <p>{certificationData.expiry}</p>
                            <p>{certificationData.certificateId}</p>
                        </div>
                    ))}
                </header>*/}
    } catch (error) {
        console.error('Fetch error:', error);
        return <div>Error fetching data</div>;
    }
}
