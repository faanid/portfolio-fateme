import type { Project } from "@/types/portfolio";

export const projects: Project[] = [
  {
    id: "nectar",
    title: "Nectar — Tour Booking API",
    description:
      "A secure REST API for a tour booking platform, with authentication, user management, tours, reviews, bookings, and advanced MongoDB queries.",
    long_description:
      "Built a backend application for a tour and travel platform using Node.js, Express, MongoDB, and Mongoose. Implemented RESTful APIs for users, tours, reviews, and bookings, with JWT authentication, role-based authorization, password reset, filtering, sorting, pagination, aggregation pipelines, and geospatial queries. Added security measures including Helmet, rate limiting, data sanitization, XSS protection, and MongoDB injection prevention.",
    technologies: ["Node.js", "Express.js", "MongoDB", "Mongoose", "REST API", "JWT", "Helmet"],
    image_url: "/images/nectar.jpg",
    live_url: null,
    github_url: "https://github.com/faanid/nectar",
    featured: true,
    created_at: "2026-06-27T00:00:00.000Z",
  },
  {
    id: "hacker-news",
    title: "Hacker News Reader",
    description:
      "A lightweight Hacker News reader with story categories, nested comments, saved favourites, and resilient loading and error states.",
    long_description:
      "Built with vanilla JavaScript and Vite. The app supports Top, New, Ask HN, and Show HN feeds, story details, nested comments, local favourites, responsive navigation, safe DOM rendering, and explicit loading, empty, retry, and API error states.",
    technologies: ["JavaScript", "Vite", "Hacker News API", "CSS", "Accessibility"],
    image_url: null,
    live_url: null,
    github_url: "https://github.com/faanid/Hacker-News-clone",
    featured: true,
    created_at: "2026-12-21T00:00:00.000Z",
  },
  {
    id: "cyberia-tech-challenge",
    title: "Architecture Firm Portfolio",
    description:
      "A responsive architecture portfolio with project listings, detail pages, image galleries, and a validated contact form.",
    long_description:
      "Developed a responsive React-based architecture firm portfolio as a frontend technical challenge. Built reusable UI components and responsive layouts for the homepage, portfolio grid, and project detail pages. Implemented project galleries and client-side form validation.",
    technologies: ["Next.js", "React.js", "TypeScript", "Tailwind CSS", "Responsive Design"],
    image_url: "/images/cyberiaa.jpg",
    live_url: "https://cyberia-tech-challenge.netlify.app/",
    github_url: "https://github.com/faanid/cyberia-tech-challenge",
    featured: true,
    created_at: "2025-08-01T00:00:00.000Z",
  },
  {
    id: "soh-litium-battery-ev",
    title: "EV Battery Intelligence",
    description:
      "Research code for lithium-ion battery SOH estimation using an artificial neural network and SOC estimation using a Kalman filter.",
    long_description:
      "An engineering research project using real and custom datasets with Proteus simulation. It explores state-of-health estimation with an artificial neural network and state-of-charge estimation with a Kalman filter using current, voltage, temperature, and time data.",
    technologies: ["Python", "Artificial Neural Networks", "Kalman Filter", "Proteus", "Battery Systems"],
    image_url: null,
    live_url: null,
    github_url: "https://github.com/faanid/soh-litium-battery-ev",
    featured: false,
    created_at: "2025-08-01T00:00:00.000Z",
  },
  {
    id: "leetcode-solutions",
    title: "Algorithms & Data Structures",
    description:
      "An evolving collection of algorithm and data-structure solutions with problem-solving notes and complexity analysis.",
    long_description:
      "A practice repository focused on problem-solving patterns, algorithms, and data structures. Solutions are organized to support continued interview preparation and include implementation notes and time and space complexity analysis.",
    technologies: ["TypeScript", "JavaScript", "Data Structures", "Algorithms", "Big O"],
    image_url: "/images/leetcode-solutions.jpg",
    live_url: null,
    github_url: "https://github.com/faanid/leetcode-solutions",
    featured: true,
    created_at: "2025-08-10T00:00:00.000Z",
  },
  {
    id: "codestar-mahyamn-solutions",
    title: "CodeStar Challenge — Top 10",
    description:
      "Solutions from the Mahyamn Codestar Bootcamp entry contest, where I achieved 10th place in the final ranking.",
    long_description:
      "This repository contains my solutions to the Mahyamn Codestar Bootcamp entry contest hosted on Quera. The final result was 10th place in the competition.",
    technologies: ["Problem Solving", "Algorithms", "Quera"],
    image_url: null,
    live_url: null,
    github_url: "https://github.com/faanid/codestar-mahyamn-solutions",
    featured: false,
    created_at: "2025-08-01T00:00:00.000Z",
  },
];
