export interface UserProfiles {
  fullName: string;
  headline: string;
  bio: string;
  photo?: string;
}

export interface Experience {
  id: number;
  title: string;
  company: string;
  description: string;
  from: string;
  to?: string;
}

export interface Project {
  id: number;
  title: string;
  description: string;
  url?: string;
  techStack?: string;
}

export interface Skill {
  id: number;
  name: string;
  proficiency: number;
}

export interface Achievement {
  id: number;
  title: string;
  description: string;
  date: string;
}

export interface Portfolio {
  userProfiles: UserProfiles[];
  experiences: Experience[];
  projects: Project[];
  skills: Skill[];
  achievements: Achievement[];
  video?: string;
}
