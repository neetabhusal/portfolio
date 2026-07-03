export interface Project {
  id: string;
  title: string;
  description: string;
  tags: string[];
  image: string;
  link?: string;
}

export interface SocialLink {
  label: string;
  url: string;
  icon: string;
}
