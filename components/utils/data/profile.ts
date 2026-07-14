export interface Profile {
    name: string,
    title: string,
    location: string,
    email: string,
    phone: string,
    github: string,
    linkedin: string,
    summary: string
    experience: Array<Experience>,
    education: Array<Education>,
    projects: Array<Projects>,
    skills: Array<Skill>,
    certification: Array<Certification>
}

export interface Experience {
    company: string,
    project: string,
    image : string,
    role: string,
    location: string,
    from: string,
    to: string,
    bullets: Array<string>,
    tech:Array<string>,
    contributions: Array<string>
}

export interface Education {
    university: string,
    degree: string,
    to:string
}

export interface Projects {
    title: string,
    description: Array<string>,
    github: string,
    tech: Array<string>,
    from: string,
    to: string
}

export interface Skill {
    category: string,
    items: Array<string>,
}

export interface Certification {
    name: string,
    issuer : string,
    expiry : string,
    certificateId : string
}

export default Profile;