export interface StackProp {
  id: number;
  name: string;
  icon: string;
  status: boolean;
}

export interface ProjectProp {
  id: number;
  name: string;
  slug: string;
  href: string;
  Img: string;
  body: string;
  live_demo: boolean;
  description: string[];
  case_study: string[];
  challenges: string[];
  other_imgs: string[];
  stack: StackProp[];
}

export const projects: ProjectProp[] = [
  {
    id: 4,
    name: "ApexLog Operation Hub",
    slug: "apexlog-operation-hub",
    href: "https://transaction-logging-app.netlify.app/auth",
    Img: "/assets/Img/TLADC.png",
    live_demo: true,
    body: "A web-based transaction logging application developed to digitize courier and document service records, replacing conventional paper-based record keeping with a centralized database-driven system.",
    description: [
      `ApexLog Operation Hub is a web-based transaction logging application developed as an academic project to digitize courier and document service records. It provides a centralized alternative to traditional paper-based record keeping, allowing staff to record transactions electronically and store them in a MySQL database.`,

      `The application supports basic transaction management, including creating, viewing, searching, and filtering records. It was built with Next.js, TypeScript, and Tailwind CSS on the frontend, with PHP handling backend operations and MySQL providing persistent data storage. It uses a single-tenant dashboard and does not support record deletion or advanced administrative features.`,

      `This project introduced me to full-stack development and gave me practical experience combining frontend technologies with backend logic and relational database management. It also strengthened my understanding of API communication and how to translate everyday business problems into functional software solutions.`,
    ],
    case_study: [
      `Developed ApexLog to replace paper-based courier and document transaction records with a simple digital record-keeping system.`,

      `Focused on essential CRUD operations, allowing staff to create, view, search, and filter transaction records.`,

      `Built as an academic project, it introduced me to combining Next.js, TypeScript, PHP, and MySQL in one application.`,

      `The project strengthened my understanding of frontend-backend communication, database operations, and full-stack development.`,
    ],
    challenges: [
      "Learning Next.js and TypeScript while applying them to a complete application. This required understanding the framework's conventions and adapting to a more structured approach to frontend development.",

      "Integrating a Next.js frontend with a PHP backend. Working across two different technologies introduced me to handling requests, exchanging data, and connecting frontend interactions to backend operations.",

      "Working with MySQL for persistent data storage. This was my introduction to managing application records through a relational database.",

      "Implementing search and filtering functionality. I had to connect the frontend controls to the underlying data retrieval process to make locating existing transaction records easier.",

      "Implementing authentication and understanding application security. The initial implementation lacked centralized Next.js route protection, which later helped me recognize the importance of stronger authentication architecture and server-side access control.",
    ],
    other_imgs: [
      "/assets/Img/apexlog/apexlog_img_1.png",
      "/assets/Img/apexlog/apexlog_img_2.png",
      "/assets/Img/apexlog/apexlog_img_3.png",
      "/assets/Img/apexlog/apexlog_img_4.png",
    ],
    stack: [
      { id: 0, name: "Next.Js", icon: "SiNextdotjs", status: true },
      { id: 1, name: "TypeScript", icon: "SiTypescript", status: true },
      { id: 2, name: "React", icon: "FaReact", status: false },
      { id: 3, name: "Tailwind CSS", icon: "SiTailwindcss", status: true },
      { id: 4, name: "PHP", icon: "FaPhp", status: true },
      { id: 5, name: "MySQL", icon: "SiMysql", status: true },
      { id: 6, name: "JavaScript", icon: "FaJs", status: false },
      { id: 7, name: "CSS3", icon: "FaCss3Alt", status: false },
      { id: 8, name: "HTML5", icon: "FaHtml5", status: false },
    ],
  },
  {
    id: 3,
    name: "Grow In Tech",
    slug: "grow-in-tech",
    href: "https://growintechhq.netlify.app",
    Img: "/assets/Img/GITpic.png",
    live_demo: true,

    body: "The first version of Grow In Tech's community website, built with React and Tailwind CSS to introduce visitors to its training programs, services, and mission.",

    description: [
      `The original Grow In Tech website was developed as a community platform to introduce visitors to the organization, its technology training programs, and the services it offers. The homepage features a hero section, course categories covering Data Analysis, Web Development, Cybersecurity, and UI/UX Design, alongside sections highlighting the organization's story, vision, mission, and services.`,

      `The website consists of three developed pages: Home, About Us, and Contact Us. It also includes interactive components such as an FAQ accordion, responsive navigation with a mobile menu, and a contact form that directs submitted messages to WhatsApp. Additional navigation links were created for sections such as Courses and Services, although their corresponding pages were not developed in this version. The Explore Courses and Join Community buttons were included as visual call-to-action elements but were not connected to functional destinations.`,

      `Built with React and Tailwind CSS, this project marked my transition from vanilla JavaScript to component-based frontend development. It introduced me to JSX, reusable components, props, state management, and React hooks while giving me practical experience building responsive interfaces and interactive user experiences.`,
    ],

    case_study: [
      `Developed the original Grow In Tech website to introduce the organization, its training programs, and technology-related services.`,

      `Built three pages: Home, About Us, and Contact Us, with additional navigation links for other sections of the website.`,

      `Implemented interactive FAQ functionality, responsive navigation, and a contact form integrated with WhatsApp.`,

      `Served as my introduction to React and Tailwind CSS, providing practical experience with component-based development and modern frontend workflows.`,
    ],

    challenges: [
      "Transitioning from vanilla JavaScript to React's component-based approach. Concepts such as JSX, components, props, state, and destructuring initially felt unnecessarily complicated compared to directly manipulating the DOM with vanilla JavaScript.",

      "Understanding React's state management and hooks. Learning how state changes trigger interface updates required a different way of thinking about how interactive applications should work.",

      "Learning to structure applications using reusable components. Breaking the homepage into smaller, independent sections rather than building everything in a single component was an important shift in my development approach.",

      "Implementing interactive features such as the FAQ accordion and responsive navigation using React. These features helped me gain a better understanding of component state, event handling, and reusable UI logic.",

      "Adapting to Tailwind CSS and its utility-first styling approach. Although relatively easier to grasp than React, building responsive layouts with utility classes still required some adjustment.",
    ],

    other_imgs: [
      "/assets/Img/grow_in_tech/grow_in_tech_1.png",
      "/assets/Img/grow_in_tech/grow_in_tech_2.png",
      "/assets/Img/grow_in_tech/grow_in_tech_3.png",
      "/assets/Img/grow_in_tech/grow_in_tech_4.png",
    ],

    stack: [
      { id: 0, name: "Next.Js", icon: "SiNextdotjs", status: false },
      { id: 1, name: "TypeScript", icon: "SiTypescript", status: false },
      { id: 2, name: "React", icon: "FaReact", status: true },
      { id: 3, name: "Tailwind CSS", icon: "SiTailwindcss", status: true },
      { id: 4, name: "PHP", icon: "FaPhp", status: false },
      { id: 5, name: "MySQL", icon: "SiMysql", status: false },
      { id: 7, name: "JavaScript", icon: "FaJs", status: false },
      { id: 8, name: "CSS3", icon: "FaCss3Alt", status: false },
      { id: 9, name: "HTML5", icon: "FaHtml5", status: false },
    ],
  },
  {
    id: 2,
    name: "Campaign Grid",
    slug: "campaign-grid",
    href: "https://campaign-grid.netlify.app/",
    Img: "/assets/Img/CGpic.png",
    live_demo: true,

    body: "A React-based landing page refined from an existing template through custom animations, visual improvements, and interactive UI enhancements.",

    description: [
      `Campaign Grid is a single-page website developed by customizing an existing React template. The initial template had a generic, AI-generated visual appearance, and the objective was to improve its overall presentation by making the interface feel more natural, polished, and intentionally designed.`,

      `My contributions focused primarily on visual refinement and interactive enhancements. These included introducing a JavaScript-powered typewriter animation to the hero section's main heading, converting the navigation header into a floating header, adding slide-in animations across the page, and implementing an infinite horizontal scrolling animation for the testimonials section.`,

      `Built with React and Tailwind CSS, Campaign Grid provided an opportunity to work within an existing React codebase rather than starting an application from scratch. It gave me practical experience understanding and modifying an existing implementation, introducing custom UI behaviour, and improving the overall presentation of a frontend project.`,
    ],

    case_study: [
      `Worked with an existing React template to improve its generic, AI-generated visual appearance.`,

      `Introduced a JavaScript-powered typewriter animation to the hero section's main heading.`,

      `Redesigned the navigation header into a floating header and implemented slide-in animations across the page.`,

      `Added an infinite horizontal scrolling animation to the testimonials section to create a more engaging presentation.`,

      `Gained practical experience modifying an existing React codebase while continuing to develop my understanding of the framework.`,
    ],

    challenges: [
      "Working with an unfamiliar React codebase while still learning the framework. Understanding the existing component structure and knowing where to make changes without disrupting the implementation required additional effort.",

      "Implementing custom animations within an existing interface. Adding the typewriter effect, slide-in animations, and continuous testimonial scrolling required experimenting with JavaScript and understanding how the animations would interact with the existing UI.",

      "Improving the visual presentation without rebuilding the entire template. The challenge was to make meaningful design changes while working within the structure and limitations of an existing implementation.",
    ],

    other_imgs: ["/assets/Img/CGpic.png"],

    stack: [
      { id: 0, name: "Next.Js", icon: "SiNextdotjs", status: false },
      { id: 1, name: "TypeScript", icon: "SiTypescript", status: false },
      { id: 2, name: "React", icon: "FaReact", status: true },
      { id: 3, name: "Tailwind CSS", icon: "SiTailwindcss", status: true },
      { id: 4, name: "PHP", icon: "FaPhp", status: false },
      { id: 5, name: "MySQL", icon: "SiMysql", status: false },
      { id: 7, name: "JavaScript", icon: "FaJs", status: false },
      { id: 8, name: "CSS3", icon: "FaCss3Alt", status: false },
      { id: 9, name: "HTML5", icon: "FaHtml5", status: false },
    ],
  },
  {
    id: 1,
    name: "Hope Horizon",
    slug: "hope-horizon",
    href: "https://hopehorizongit.netlify.app/",
    Img: "/assets/Img/Safestepspic.png",
    live_demo: false,
    body: "An outreach platform delivering community welfare resources and initiative tracking.",
    description: [""],
    case_study: [""],
    challenges: [""],
    other_imgs: [""],
    stack: [
      { id: 0, name: "Next.Js", icon: "SiNextdotjs", status: false },
      { id: 1, name: "TypeScript", icon: "SiTypescript", status: false },
      { id: 2, name: "React", icon: "FaReact", status: false },
      { id: 3, name: "Tailwind CSS", icon: "SiTailwindcss", status: false },
      { id: 4, name: "PHP", icon: "FaPhp", status: false },
      { id: 5, name: "MySQL", icon: "SiMysql", status: false },
      { id: 7, name: "JavaScript", icon: "FaJs", status: true },
      { id: 8, name: "CSS3", icon: "FaCss3Alt", status: true },
      { id: 9, name: "HTML5", icon: "FaHtml5", status: true },
    ],
  },
  {
    id: 0,
    name: "Universe Cosmetic and Beauty Skincare",
    slug: "universe-cosmetic-and-beauty-skincare",
    href: "https://cosmeticskincare.netlify.app/",
    Img: "/assets/Img/Cosmeticpic.png",
    live_demo: false,
    body: "A responsive e-commerce landing page crafted for a luxury beauty brand.",
    description: [""],
    case_study: [""],
    challenges: [""],
    other_imgs: [""],
    stack: [
      { id: 0, name: "Next.Js", icon: "SiNextdotjs", status: false },
      { id: 1, name: "TypeScript", icon: "SiTypescript", status: false },
      { id: 2, name: "React", icon: "FaReact", status: false },
      { id: 3, name: "Tailwind CSS", icon: "SiTailwindcss", status: false },
      { id: 4, name: "PHP", icon: "FaPhp", status: false },
      { id: 5, name: "MySQL", icon: "SiMysql", status: false },
      { id: 7, name: "JavaScript", icon: "FaJs", status: true },
      { id: 8, name: "CSS3", icon: "FaCss3Alt", status: true },
      { id: 9, name: "HTML5", icon: "FaHtml5", status: true },
    ],
  },
];
