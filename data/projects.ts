export interface StackProp {
  id: number;
  name: string;
  icon: string;
  status: boolean;
}

export interface technicalProp {
  id: number;
  title: string;
  description: string;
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
  technical_opp: boolean;
  technical: technicalProp[];
  challenges: string[];
  other_imgs: string[];
  stack: StackProp[];
}

export const projects: ProjectProp[] = [
  // {
  //   id: 6,
  //   name: "GIT Learning Management System",
  //   slug: "grow-in-tech-lms",
  //   href: "",
  //   Img: "/assets/Img/git_lms/git_lms_00.png",
  //   live_demo: false,
  //   body: "A web-based transaction logging application developed to digitize courier and document service records, replacing conventional paper-based record keeping with a centralized database-driven system.",
  //   description: [
  //     `ApexLog Operation Hub is a web-based transaction logging application developed as an academic project to digitize courier and document service records. It provides a centralized alternative to traditional paper-based record keeping, allowing staff to record transactions electronically and store them in a MySQL database.`,

  //     `The application supports basic transaction management, including creating, viewing, searching, and filtering records. It was built with Next.js, TypeScript, and Tailwind CSS on the frontend, with PHP handling backend operations and MySQL providing persistent data storage. It uses a single-tenant dashboard and does not support record deletion or advanced administrative features.`,

  //     `This project introduced me to full-stack development and gave me practical experience combining frontend technologies with backend logic and relational database management. It also strengthened my understanding of API communication and how to translate everyday business problems into functional software solutions.`,
  //   ],
  //   case_study: [
  //     `Developed ApexLog to replace paper-based courier and document transaction records with a simple digital record-keeping system.`,

  //     `Focused on essential CRUD operations, allowing staff to create, view, search, and filter transaction records.`,

  //     `Built as an academic project, it introduced me to combining Next.js, TypeScript, PHP, and MySQL in one application.`,

  //     `The project strengthened my understanding of frontend-backend communication, database operations, and full-stack development.`,
  //   ],
  //   technical_opp: true,
  //   technical: [
  //     {
  //       id: 0,
  //       title: "Access and Refresh Token Management",
  //       description:
  //         "Implementing access and refresh token authentication was one of the most difficult parts of the project, taking approximately three weeks. The biggest challenge was deciding how to securely store and access the tokens, particularly the access token. Conflicting recommendations around storing tokens in cookies and local storage made the implementation difficult. I eventually established a token management approach that allowed the access token to be accessed across components through React's createContext and useContext hooks, while managing the refresh token separately.",
  //     },
  //     {
  //       id: 1,
  //       title: "Server-Side Route Protection with Next.js Proxy",
  //       description:
  //         "Preventing unauthenticated users from accessing protected dashboards was initially challenging. My first approach relied on useEffect to check for a token in local storage after the dashboard mounted, displaying a full-screen loading indicator while authentication was being checked. However, this only blocked the interface visually and sometimes allowed the dashboard to briefly appear before the check completed. Moving authentication storage to cookies introduced another challenge because client components could not directly access HTTP-only cookies. I eventually moved route protection into Next.js proxy.ts, allowing authentication and role checks to happen before protected dashboard pages were rendered. This also ensured authenticated users could only access dashboards permitted by their roles.",
  //     },
  //     {
  //       id: 2,
  //       title: "Frontend API Communication and Route Security",
  //       description:
  //         "I initially had frontend components communicate directly with the Laravel backend. As the application grew, I moved towards using Next.js API route handlers (/api/.../route.ts) as an intermediary. This allowed backend communication to happen through the Next.js server rather than exposing direct backend requests within client components. During this transition, I also moved from the native fetch() API to Axios for handling HTTP requests and API communication.",
  //     },
  //     {
  //       id: 3,
  //       title: "Laravel Backend Architecture and Security",
  //       description:
  //         "Working with Laravel's Eloquent relationships required understanding how to model and retrieve related data across users, courses, modules, and assignments. Enforcing role-based access control at the backend level was another challenge, as frontend restrictions alone were insufficient to protect sensitive operations and resources. I also implemented rate limiting to restrict excessive requests to sensitive endpoints, strengthening the backend's security.",
  //     },
  //   ],
  //   challenges: [],
  //   other_imgs: [
  //     "/assets/Img/git_lms/git_lms_00.png",
  //     "/assets/Img/git_lms/git_lms_01.png",
  //     "/assets/Img/git_lms/git_lms_02.png",
  //     "/assets/Img/git_lms/git_lms_03.png",
  //     "/assets/Img/git_lms/git_lms_04.png",
  //     "/assets/Img/git_lms/git_lms_05.png",
  //     "/assets/Img/git_lms/git_lms_06.png",
  //     "/assets/Img/git_lms/git_lms_07.png",
  //   ],
  //   stack: [
  //     { id: 0, name: "Next.Js", icon: "SiNextdotjs", status: true },
  //     { id: 1, name: "TypeScript", icon: "SiTypescript", status: true },
  //     { id: 2, name: "React", icon: "FaReact", status: false },
  //     { id: 3, name: "Tailwind CSS", icon: "SiTailwindcss", status: true },
  //     { id: 4, name: "PHP", icon: "FaPhp", status: false },
  //     { id: 5, name: "MySQL", icon: "SiMysql", status: true },
  //     { id: 6, name: "JavaScript", icon: "FaJs", status: false },
  //     { id: 7, name: "CSS3", icon: "FaCss3Alt", status: false },
  //     { id: 8, name: "HTML5", icon: "FaHtml5", status: false },
  //     { id: 9, name: "Laravel", icon: "SiLaravel", status: true },
  //   ],
  // },
  {
    id: 5,
    name: "GIT Learning Management System",
    slug: "grow-in-tech-lms",
    href: "",
    Img: "/assets/Img/git_lms/git_lms_00.png",
    live_demo: false,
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
    technical_opp: true,
    technical: [
      {
        id: 0,
        title: "Access and Refresh Token Management",
        description:
          "Implementing access and refresh token authentication was one of the most difficult parts of the project, taking approximately three weeks. The biggest challenge was deciding how to securely store and access the tokens, particularly the access token. Conflicting recommendations around storing tokens in cookies and local storage made the implementation difficult. I eventually established a token management approach that allowed the access token to be accessed across components through React's createContext and useContext hooks, while managing the refresh token separately.",
      },
      {
        id: 1,
        title: "Server-Side Route Protection with Next.js Proxy",
        description:
          "Preventing unauthenticated users from accessing protected dashboards was initially challenging. My first approach relied on useEffect to check for a token in local storage after the dashboard mounted, displaying a full-screen loading indicator while authentication was being checked. However, this only blocked the interface visually and sometimes allowed the dashboard to briefly appear before the check completed. Moving authentication storage to cookies introduced another challenge because client components could not directly access HTTP-only cookies. I eventually moved route protection into Next.js proxy.ts, allowing authentication and role checks to happen before protected dashboard pages were rendered. This also ensured authenticated users could only access dashboards permitted by their roles.",
      },
      {
        id: 2,
        title: "Frontend API Communication and Route Security",
        description:
          "I initially had frontend components communicate directly with the Laravel backend. As the application grew, I moved towards using Next.js API route handlers (/api/.../route.ts) as an intermediary. This allowed backend communication to happen through the Next.js server rather than exposing direct backend requests within client components. During this transition, I also moved from the native fetch() API to Axios for handling HTTP requests and API communication.",
      },
      {
        id: 3,
        title: "Laravel Backend Architecture and Security",
        description:
          "Working with Laravel's Eloquent relationships required understanding how to model and retrieve related data across users, courses, modules, and assignments. Enforcing role-based access control at the backend level was another challenge, as frontend restrictions alone were insufficient to protect sensitive operations and resources. I also implemented rate limiting to restrict excessive requests to sensitive endpoints, strengthening the backend's security.",
      },
    ],
    challenges: [],
    other_imgs: [
      "/assets/Img/git_lms/git_lms_00.png",
      "/assets/Img/git_lms/git_lms_01.png",
      "/assets/Img/git_lms/git_lms_02.png",
      "/assets/Img/git_lms/git_lms_03.png",
      "/assets/Img/git_lms/git_lms_04.png",
      "/assets/Img/git_lms/git_lms_05.png",
      "/assets/Img/git_lms/git_lms_06.png",
      "/assets/Img/git_lms/git_lms_07.png",
    ],
    stack: [
      { id: 0, name: "Next.Js", icon: "SiNextdotjs", status: true },
      { id: 1, name: "TypeScript", icon: "SiTypescript", status: true },
      { id: 2, name: "React", icon: "FaReact", status: false },
      { id: 3, name: "Tailwind CSS", icon: "SiTailwindcss", status: true },
      { id: 4, name: "PHP", icon: "FaPhp", status: false },
      { id: 5, name: "MySQL", icon: "SiMysql", status: true },
      { id: 6, name: "JavaScript", icon: "FaJs", status: false },
      { id: 7, name: "CSS3", icon: "FaCss3Alt", status: false },
      { id: 8, name: "HTML5", icon: "FaHtml5", status: false },
      { id: 9, name: "Laravel", icon: "SiLaravel", status: true },
    ],
  },
  {
    id: 4,
    name: "ApexLog Operation Hub",
    slug: "apexlog-operation-hub",
    href: "https://transaction-logging-app.netlify.app/auth",
    Img: "/assets/Img/TLADC.png",
    live_demo: true,
    body: "A role-based Learning Management System built with Next.js, TypeScript, and Laravel to manage students, tutors, courses, modules, assignments, and educational activities within Grow In Tech.",
    description: [
      `The Grow In Tech LMS is a full-stack educational platform developed to centralise the management of learning activities within the organisation. It provides separate dashboards for administrators, tutors, and students, with role-based access control governing the features and resources available to each user.`,

      `Tutors can manage modules within their assigned courses, create assignments, and associate them with specific modules. Students are assigned one active module at a time by their tutors and can access assignments associated with that module. Students can also submit their work through external links, preferably GitHub repositories. The platform includes student permission slip requests and an administrative audit log that records activities across all three user roles, including authentication, assignment activities, module management, and profile updates.`,

      `The application uses a Next.js and TypeScript frontend connected to a Laravel REST API, with MySQL for data persistence and Laravel Sanctum for authentication. Development is ongoing, with assignment review and grading, permission slip approval, and actual student progress tracking still being worked on. The platform is currently undergoing internal development and testing.`,
    ],
    case_study: [
      `- Developed a full-stack Learning Management System for Grow In Tech, bringing student, tutor, and administrative activities into one platform.`,
      `Designed separate dashboards and role-based permissions for administrators, tutors, and students.`,
      `Implemented tutor-managed course modules, module-based assignment creation, and manually controlled student module progression.`,
      `Built assignment submission functionality that allows students to submit external project links, particularly GitHub repositories.`,
      `Implemented an administrative audit logging system that tracks activities across all three user roles while excluding GET requests.`,
      `Developed a headless architecture using Next.js and TypeScript for the frontend and Laravel REST APIs for backend services, with MySQL and Laravel Sanctum.`,
    ],
    technical_opp: false,
    technical: [],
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
      { id: 9, name: "Laravel", icon: "SiLaravel", status: false },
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
    technical_opp: false,
    technical: [],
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
      { id: 6, name: "JavaScript", icon: "FaJs", status: false },
      { id: 7, name: "CSS3", icon: "FaCss3Alt", status: false },
      { id: 8, name: "HTML5", icon: "FaHtml5", status: false },
      { id: 9, name: "Laravel", icon: "SiLaravel", status: false },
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
    technical_opp: false,
    technical: [],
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
      { id: 6, name: "JavaScript", icon: "FaJs", status: false },
      { id: 7, name: "CSS3", icon: "FaCss3Alt", status: false },
      { id: 8, name: "HTML5", icon: "FaHtml5", status: false },
      { id: 9, name: "Laravel", icon: "SiLaravel", status: false },
    ],
  },
  {
    id: 1,
    name: "Hope Horizon",
    slug: "hope-horizon",
    href: "https://hopehorizongit.netlify.app/",
    Img: "/assets/Img/Safestepspic.png",
    live_demo: false,
    body: "A two-page website built with HTML, CSS, and vanilla JavaScript for Hope Horizon, an initiative focused on helping children overcome challenges, access support, and discover opportunities to develop practical skills.",
    description: [
      "Hope Horizon is a concept website for a child-focused outreach initiative. Its content introduces the initiative's goal of providing children with a safe space to speak up about challenges, seek guidance, and access opportunities for personal and skill development.",
      "The project consists of a homepage and a transparency report page. The homepage presents the initiative, donation information, and links to opportunities and project transparency. The report page was a static page without functional reporting features.",
      "Built with HTML, CSS, and vanilla JavaScript, the project was an opportunity to practise frontend development without relying on a framework, strengthening my understanding of core web technologies.",
    ],
    case_study: [
      "Built a two-page concept website for Hope Horizon, an initiative focused on children's welfare, guidance, and skill development.",
      "Created a homepage to introduce the initiative and communicate its goals, opportunities, and donation information.",
      "Developed a separate transparency report page to present the initiative's financial and project information.",
      "Used mock data for donation figures, project progress, and other displayed statistics since the project had no backend integration.",
      "Used the project to further practise building multi-page interfaces with HTML, CSS, and vanilla JavaScript.",
    ],
    technical_opp: true,
    technical: [],
    challenges: [
      "The project involved relatively few technical challenges because I was already comfortable working with HTML, CSS, and vanilla JavaScript.",
      "Most of the work focused on structuring the content and presenting the initiative's information clearly across two pages.",
      "The project was primarily frontend-focused, so features such as donations, reporting, and data management were not connected to functional backend services.",
    ],
    other_imgs: [
      "/assets/Img/Safestepspic.png",
      "/assets/Img/hope_horizon/hope_horizon_1.png",
    ],
    stack: [
      { id: 0, name: "Next.Js", icon: "SiNextdotjs", status: false },
      { id: 1, name: "TypeScript", icon: "SiTypescript", status: false },
      { id: 2, name: "React", icon: "FaReact", status: false },
      { id: 3, name: "Tailwind CSS", icon: "SiTailwindcss", status: false },
      { id: 4, name: "PHP", icon: "FaPhp", status: false },
      { id: 5, name: "MySQL", icon: "SiMysql", status: false },
      { id: 6, name: "JavaScript", icon: "FaJs", status: true },
      { id: 7, name: "CSS3", icon: "FaCss3Alt", status: true },
      { id: 8, name: "HTML5", icon: "FaHtml5", status: true },
      { id: 9, name: "Laravel", icon: "SiLaravel", status: false },
    ],
  },
  {
    id: 0,
    name: "Universe Cosmetic and Beauty Skincare",
    slug: "universe-cosmetic-and-beauty-skincare",
    href: "https://cosmeticskincare.netlify.app/",
    Img: "/assets/Img/Cosmeticpic.png",
    live_demo: false,
    body: "A simple product showcase website built for a beauty and skincare business, featuring four cream products and a custom English-to-Korean language toggle.",
    description: [
      "Universe Cosmetic and Beauty Skincare is a product showcase website developed as my first website for a client. It was designed to introduce the business and display four skincare cream products.",
      `The website features a simple product listing interface and a language toggle that switches the displayed content between English and Korean. The Korean translations were manually provided and integrated using JavaScript, without relying on an external translation service.`,
      "Built with HTML, CSS, and vanilla JavaScript, the project gave me my first experience developing a website for someone else and translating a client's needs into a working frontend interface.",
    ],
    case_study: [
      "Developed my first client website for Universe Cosmetic and Beauty Skincare.",
      "Created a product showcase featuring four skincare cream products.",
      "Implemented an English-to-Korean language toggle using JavaScript and manually supplied translations.",
      "Focused on presenting the client's products through a simple, accessible interface.",
      "Gained my first practical experience translating a client's requirements into a website.",
    ],
    technical_opp: false,
    technical: [],
    challenges: [
      "Implementing the language toggle was the main technical challenge, particularly ensuring that the displayed English content switched correctly to its corresponding Korean translations.",
      "Managing manually supplied translations and connecting them to the appropriate interface elements using JavaScript.",
      "Ensuring the language-switching interaction worked consistently across the website's displayed content.",
    ],
    other_imgs: [],
    stack: [
      { id: 0, name: "Next.Js", icon: "SiNextdotjs", status: false },
      { id: 1, name: "TypeScript", icon: "SiTypescript", status: false },
      { id: 2, name: "React", icon: "FaReact", status: false },
      { id: 3, name: "Tailwind CSS", icon: "SiTailwindcss", status: false },
      { id: 4, name: "PHP", icon: "FaPhp", status: false },
      { id: 5, name: "MySQL", icon: "SiMysql", status: false },
      { id: 6, name: "JavaScript", icon: "FaJs", status: true },
      { id: 7, name: "CSS3", icon: "FaCss3Alt", status: true },
      { id: 8, name: "HTML5", icon: "FaHtml5", status: true },
      { id: 9, name: "Laravel", icon: "SiLaravel", status: false },
    ],
  },
];
