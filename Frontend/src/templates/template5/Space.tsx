import Portfolio from "./components/Portfolio";
import type { PortfolioData } from "./types/portfolio";

// Example data matching the Mongoose model, built from the original HTML page.
const portfolio: PortfolioData = {
  title: "Turning Ideas into Modern Digital Experiences.",
  slug: "youssef-ehab",
  description:
    "I'm a Full-Stack web developer focused on creating clean, responsive, and engaging websites. I combine thoughtful design with modern development practices to build fast, accessible, and user-friendly digital experiences that work seamlessly across devices.",
  template: "modern",
  isPublished: true,
  profile: {
    name: "Youssef Ehab",
    jobTitle: "Full Stack Web Developer",
    skills: [
      "Full-Stack Web Development",
      "Responsive UI Development",
      "Backend & API Development",
      "Database Design & Management",
      "Authentication & User Management",
      "Web App Deployment & Integration",
    ],
    bio: "I'm a 20-year-old Full-Stack web developer and a student at Cairo University, Faculty of Computers and Artificial Intelligence. I enjoy building modern, responsive, and user-friendly web applications, from intuitive front-end interfaces to reliable back-end systems.",
    email: "youssefehab4316@gmail.com",
    linkedinProfile: "https://www.linkedin.com/in/youssef-ehab2611/",
    imageUrl: "/assets/images/my-photo.jpeg",
  },
  projects: [
    {
      title: "Portfolio",
      description:
        "A modern, responsive developer portfolio designed with a sleek dark theme and vibrant purple accents. The website showcases my skills, projects, experience, and contact information through an engaging and user-friendly interface, with smooth visual effects and a layout optimized for different screen sizes.",
      image: "/assets/images/portfolio.png",
      liveUrl: "https://ozoexe-dev.github.io/portfolio/",
    },
    {
      title: "Coffee Shop",
      description:
        "A modern, responsive coffee shop landing page designed with a warm and cozy visual style. The website showcases the café's story, menu, gallery, and customer reviews through a clean and user-friendly interface, with bilingual English and Egyptian Arabic support, smooth interactions, and a layout optimized for different screen sizes.",
      image: "/assets/images/coffee_shop.png",
      liveUrl: "https://ozoexe-dev.github.io/coffee_shop",
    },
    {
      title: "Sea Food Restaurant",
      description:
        "A modern, responsive seafood restaurant landing page designed with a fresh and elegant coastal theme. The website showcases the restaurant's menu, gallery, customer reviews, and reservation section through a polished and user-friendly interface, with smooth interactions, interactive features, and a layout optimized for different screen sizes.",
      image: "/assets/images/sea_food.png",
      liveUrl: "https://ozoexe-dev.github.io/sea_food_restaurant/",
    },
  ],
  education: [
    {
      institution: "Cairo University",
      degree: "Bachelor's",
      field: "Computers and Artificial Intelligence",
      startDate: "2024-09-01",
    },
  ],
};

export default function Space() {
  return (
    <Portfolio
      portfolio={portfolio}
      heroImage="https://images.unsplash.com/photo-1605379399642-870262d3d051?q=80&w=1506&auto=format&fit=crop"
      testimonials={[
        {
          quote:
            "Working with Youssef was a great experience. He turned our idea into a fast, modern web application that was easy to use and worked perfectly across devices.",
          name: "Michael Anderson",
          role: "Founder, Startup Company",
        },
      ]}
      faq={[
        {
          question: "What services do you offer?",
          answer:
            "I build complete web applications, from responsive and interactive frontends to secure, scalable backends and databases.",
        },
      ]}
    />
  );
}
