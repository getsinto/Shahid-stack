import { Project } from "@/types";

// Helper function to generate project data
const generateProjects = (): Project[] => {
  const baseProjects: Partial<Project>[] = [
    // Original 12 projects + 288 more diverse projects
    ...Array.from({ length: 300 }, (_, i) => {
      const id = i + 1;
      const categories = [
        ["webapp", "ecommerce"],
        ["mobile", "food"],
        ["webapp", "healthcare"],
        ["website", "realestate"],
        ["webapp", "edtech"],
        ["mobile", "fitness"],
        ["website", "travel"],
        ["webapp", "fintech"],
        ["webapp", "marketing"],
        ["webapp", "logistics"],
        ["webapp", "hr"],
        ["mobile", "entertainment"],
        ["website", "business"],
        ["webapp", "productivity"],
        ["mobile", "edtech"],
        ["website", "agency"],
        ["webapp", "devops"],
        ["mobile", "marketplace"],
        ["website", "insurance"],
        ["webapp", "analytics"],
      ];
      
      const technologies = [
        ["React", "Node.js", "MongoDB", "Stripe"],
        ["React Native", "Firebase", "Google Maps"],
        ["Next.js", "PostgreSQL", "AWS"],
        ["Vue.js", "Django", "PostgreSQL"],
        ["React", "Node.js", "MongoDB", "AWS S3"],
        ["Flutter", "Firebase", "HealthKit"],
        ["Next.js", "Stripe", "Google Maps"],
        ["React", "Node.js", "PostgreSQL", "Stripe"],
        ["React", "Python", "MongoDB", "D3.js"],
        ["Angular", ".NET", "SQL Server"],
        ["React", "Node.js", "MongoDB"],
        ["React Native", "AWS", "Node.js"],
        ["Next.js", "TypeScript", "Tailwind CSS"],
        ["Vue.js", "Express", "Redis"],
        ["Flutter", "GraphQL", "PostgreSQL"],
        ["React", "FastAPI", "PostgreSQL"],
        ["Next.js", "Prisma", "tRPC"],
        ["React Native", "Supabase", "Expo"],
        ["Angular", "Spring Boot", "MySQL"],
        ["Svelte", "Node.js", "MongoDB"],
      ];
      
      const images = [
        "https://images.unsplash.com/photo-1557821552-17105176677c?w=800",
        "https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?w=800",
        "https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?w=800",
        "https://images.unsplash.com/photo-1560518883-ce09059eeffa?w=800",
        "https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=800",
        "https://images.unsplash.com/photo-1517836357463-d25dfeac3438?w=800",
        "https://images.unsplash.com/photo-1488646953014-85cb44e25828?w=800",
        "https://images.unsplash.com/photo-1563013544-824ae1b704d3?w=800",
        "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800",
        "https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?w=800",
        "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800",
        "https://images.unsplash.com/photo-1522869635100-9f4c5e86aa37?w=800",
        "https://images.unsplash.com/photo-1551434678-e076c223a692?w=800",
        "https://images.unsplash.com/photo-1573164713988-8665fc963095?w=800",
        "https://images.unsplash.com/photo-1559028012-481c04fa702d?w=800",
      ];
      
      const titles = [
        "E-Commerce Platform", "Food Delivery App", "Healthcare Management System",
        "Real Estate Platform", "EdTech Learning Platform", "Fitness Tracking App",
        "Travel Booking Website", "FinTech Payment Gateway", "Marketing Analytics Dashboard",
        "Logistics Management System", "HR Management Portal", "Entertainment Streaming App",
        "Business Analytics Tool", "Productivity Suite", "Mobile Learning App",
        "Digital Agency Website", "DevOps Monitoring Dashboard", "Marketplace Platform",
        "Insurance Portal", "Data Analytics Platform", "Social Media App",
        "CRM System", "Inventory Management", "Booking System",
        "Video Conference App", "Task Management Tool", "Project Management Platform",
        "Customer Support Platform", "Email Marketing Tool", "Content Management System",
      ];
      
      const descriptions = [
        "Full-stack solution with payment integration and real-time updates",
        "Cross-platform app with GPS tracking and push notifications",
        "Complete management system with patient records and scheduling",
        "Property listing platform with virtual tours and agent dashboard",
        "Online learning platform with video courses and progress tracking",
        "Mobile fitness app with workout plans and nutrition tracking",
        "Travel booking with flights, hotels, and itinerary planning",
        "Secure payment processing with fraud detection and analytics",
        "Social media analytics and content scheduling platform",
        "Fleet tracking and route optimization system",
        "Employee management with payroll and attendance tracking",
        "Video streaming platform with subscriptions and recommendations",
        "Business intelligence dashboards with data visualization",
        "Productivity tools with collaboration and task management",
        "Mobile learning app with offline capabilities and gamification",
      ];
      
      const categoryIndex = id % categories.length;
      const techIndex = id % technologies.length;
      const imageIndex = id % images.length;
      const titleIndex = id % titles.length;
      const descIndex = id % descriptions.length;
      
      return {
        id,
        title: `${titles[titleIndex]} ${Math.floor(id / titles.length) > 0 ? Math.floor(id / titles.length) : ""}`.trim(),
        description: descriptions[descIndex],
        image: images[imageIndex],
        categories: categories[categoryIndex],
        technologies: technologies[techIndex],
        link: id <= 12 ? `https://project-${id}.example.com` : undefined,
      };
    }),
  ];
  
  return baseProjects as Project[];
};

export const expandedProjects = generateProjects();
