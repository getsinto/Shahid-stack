export interface Project {
  id: number;
  title: string;
  description: string;
  image: string;
  technologies: string[];
  categories: string[];
  link?: string;
}

export interface Testimonial {
  id: number;
  name: string;
  company: string;
  position: string;
  rating: number;
  testimonial: string;
  image: string;
  date: string;
}

export interface Service {
  id: number;
  title: string;
  description: string;
  icon: string;
}

export interface Skill {
  category: string;
  icon: string;
  technologies: string[];
}

export interface ContactFormData {
  name: string;
  email: string;
  phone?: string;
  subject?: string;
  message: string;
}
