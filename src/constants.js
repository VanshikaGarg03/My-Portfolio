// Skills Section Logo's
import htmlLogo from './assets/tech_logo/html.png';
import cssLogo from './assets/tech_logo/css.png';
import javascriptLogo from './assets/tech_logo/javascript.png';
import reactjsLogo from './assets/tech_logo/reactjs.png';
import tailwindcssLogo from './assets/tech_logo/tailwindcss.png';
import gsapLogo from './assets/tech_logo/gsap.png';
import bootstrapLogo from './assets/tech_logo/bootstrap.png';
import mysqlLogo from './assets/tech_logo/mysql.png';
import cLogo from './assets/tech_logo/c.png';
import cppLogo from './assets/tech_logo/cpp.png';
import javaLogo from './assets/tech_logo/java.png';
import pythonLogo from './assets/tech_logo/python.png';
import typescriptLogo from './assets/tech_logo/typescript.png';
import gitLogo from './assets/tech_logo/git.png';
import githubLogo from './assets/tech_logo/github.png';
import vscodeLogo from './assets/tech_logo/vscode.png';
import vercelLogo from './assets/tech_logo/vercel.png';

// Experience Section Logo's
import ibmLogo from './assets/company_logo/ibm_logo.png';
import corizoLogo from './assets/company_logo/corizo_logo.png'

// Education Section Logo's
import trmLogo from './assets/education_logo/trm_logo.png';
import kietLogo from './assets/education_logo/kiet_logo.png';

// Project Section Logo's
import busBookingLogo from './assets/work_logo/bus_booking_website.png';
import architecturalLogo from './assets/work_logo/architectural_website.png';
import ecommerceLogo from './assets/work_logo/ecommerce.png';
import expenseWiseLogo from './assets/work_logo/expense_wise.png';
import pythonProjectLogo from './assets/work_logo/python_mini_project.png';
import rpsLogo from './assets/work_logo/rps.png';
import spreadsheetLogo from './assets/work_logo/spreadsheet.png';
import ticTacToeLogo from './assets/work_logo/tic_tac_toe.png';
import toDoListLogo from './assets/work_logo/todolist.png';


export const SkillsInfo = [
  {
    title: 'Frontend',
    skills: [
      { name: 'HTML', logo: htmlLogo },
      { name: 'CSS', logo: cssLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'React JS', logo: reactjsLogo },
      { name: 'Tailwind CSS', logo: tailwindcssLogo },
      { name: 'GSAP', logo: gsapLogo },
      { name: 'Bootstrap', logo: bootstrapLogo },
    ],
  },
  {
    title: 'Backend',
    skills: [
      { name: 'MySQL', logo: mysqlLogo },
    ],
  },
  {
    title: 'Languages',
    skills: [
      { name: 'C', logo: cLogo },
      { name: 'C++', logo: cppLogo },
      { name: 'Java', logo: javaLogo },
      { name: 'Python', logo: pythonLogo },
      { name: 'JavaScript', logo: javascriptLogo },
      { name: 'TypeScript', logo: typescriptLogo },
    ],
  },
  {
    title: 'Tools',
    skills: [
      { name: 'Git', logo: gitLogo },
      { name: 'GitHub', logo: githubLogo },
      { name: 'VS Code', logo: vscodeLogo },
      { name: 'Vercel', logo: vercelLogo },
    ],
  },
];

  export const experiences = [
    {
      id: 1,
      img: ibmLogo,
      role: "FullStack Developer",
      company: "International Business Machines",
      date: "July 2025 - August 2025",
      desc: "Contributed to innovative projects as a Fullstack Developer, leading both frontend and backend development using technologies such as HTML, CSS, JavaScript, PHP, SQL, Bootstrap, and ReactJS. Worked closely with the team to deliver responsive, high-performance web applications and improve user experience through seamless integration of various technologies.",
      skills: [
        "ReactJS",
        "JavaScript",
        "Tailwind CSS",
        "HTML",
        "CSS",
        "SQL",
      ],
    },
    {
      id: 0,
      img: corizoLogo,
      role: "Web Developer",
      company: "Corizo Edutech",
      date: "July 2024 - August 2024",
      desc: "Applied concepts of front-end design and logic implementation to build responsive and functional applications. Strengthened problem-solving, coding practices, and project documentation through hands-on learning. Designed and developed mini-projects.",
      skills: [
        "HTML",
        "CSS",
        "JavaScript",
        "React JS",
        "TypeScript",
        "Tailwind CSS",
      ],
    },
  ];
  
  export const education = [
    {
      id: 0,
      img: kietLogo,
      school: "KIET Group Of Institutions, Ghaziabad",
      date: "Sept 2022 - June 2026",
      grade: "9.09 SGPA",
      desc: "I am pursuing a Bachelor of Technology in Information Technology from KIET Group of Institutions, AKTU, where my academic journey has equipped me with strong foundations in computer programming, data structures and algorithms, database management, operating systems, computer networks, and software engineering. Alongside the core curriculum, I have explored modern domains such as blockchain architecture design and data analytics, while also gaining hands-on experience in web technologies including HTML, CSS, JavaScript, React, and WordPress. Through internships, projects, and workshops, I have enhanced my problem-solving, technical, and teamwork skills, preparing myself to apply technology effectively in real-world scenarios.",
      degree: "Bachelors of Technology - Information Technology (IT)",
    },
    {
      id: 1,
      img: trmLogo,
      school: "T.R.M. Public School, Modinagar",
      date: "Apr 2021 - June 2022",
      grade: "94.8%",
      desc: "I completed my class 12 education from Vatsalya Public School, Govardhan, under the CBSE board, where I studied Physics, Chemistry, and Mathematics (PCM).",
      degree: "CBSE(XII) - PCM",
    },
    {
      id: 2,
      img: trmLogo,
      school: "T.R.M. Public School, Modinagar",
      date: "Apr 2019 - Mar 2020",
      grade: "88.4%",
      desc: "I completed my class 10 education from T.R.M Public School, Modinagar, under the CBSE board, where I studied Science with Physical Education.",
      degree: "CBSE(X), Science",
    },
  ];
  
  export const projects = [
    {
      id: 0,
      title: "Bus Booking Website",
      description:
        "Developed a fully functional Bus Booking Website using WordPress and PHP that allows users to search, book, and manage bus tickets online. The platform includes features such as route selection, seat availability, booking confirmation, and user-friendly navigation. PHP was used for customizing backend functionalities and handling booking logic, while WordPress ensured fast deployment, responsiveness, and easy content management.",
      image: busBookingLogo,
      tags: ["Wordpress", "PHP"],
      github: "https://github.com/VanshikaGarg03/Bus_Booking_Website",
      webapp: "https://github.com/VanshikaGarg03/Bus_Booking_Website",
    },
    {
      id: 1,
      title: "Architectural and Interior Design Website",
      description:
        "Developed a responsive website for showcasing architectural and interior design services using WordPress and PHP. Implemented a modern portfolio section, service pages, and a PHP-based contact form, ensuring smooth navigation, dynamic content management, and SEO-friendly design.",
      image: architecturalLogo,
      tags: ["Wordpress", "PHP"],
      github: "https://github.com/VanshikaGarg03/Architectural_and_interior_design",
      webapp: "https://architectureandinteriordesign.great-site.net/",
    },
    {
      id: 2,
      title: "ExpenseWise - Expense Tracker App",
      description:
        "Built a full-stack expense tracking application with React (frontend), Flask (backend), and Tailwind CSS for styling. Enabled users to log expenses with date, description, and category, view spending analytics with charts, and manage budgets seamlessly.",
      image: expenseWiseLogo,
      tags: ["React JS", "Flask", "Tailwind CSS", "SQLite"],
      github: "https://github.com/VanshikaGarg03/Expensewise-Expense-Tracker-App",
      webapp: "https://github.com/VanshikaGarg03/Expensewise-Expense-Tracker-App",
    },
    {
      id: 3,
      title: "Static Spreadsheet UI",
      description:
        "Developed a front-end prototype of a spreadsheet interface using React and Tailwind CSS, integrated with react-table for structured data representation, sorting, and filtering—designed to replicate spreadsheet-like interactions based on a Figma design.",
      image: spreadsheetLogo,
      tags: ["React JS", "Tailwind CSS", "React Table"],
      github: "https://github.com/VanshikaGarg03/react-spreadsheet",
      webapp: "https://github.com/VanshikaGarg03/react-spreadsheet",
    },
    {
      id: 4,
      title: "E-Commerce Responsive Website",
      description:
        "Built a fully responsive e-commerce website using HTML, CSS, and JavaScript, featuring product listings, shopping cart functionality, and dynamic UI components to enhance user experience across devices.",
      image: ecommerceLogo,
      tags: ["JavaScript", "HTML", "CSS"],
      github: "https://github.com/VanshikaGarg03/eCommerce_Responsive_Website-123",
      webapp: "https://github.com/VanshikaGarg03/eCommerce_Responsive_Website-123",
    },
    {
      id: 5,
      title: "Python Mini Projects - BMI Calculator, Password Generator",
      description:
        "Developed multiple utility-based applications using Python, including a BMI Calculator for health tracking, a Random Password Generator for secure password creation.",
      image: pythonProjectLogo,
      tags: ["Python", "Tkinter", "GUI"],
      github: "https://github.com/VanshikaGarg03/Python_Project",
      webapp: "https://github.com/VanshikaGarg03/Python_Project",
    },
    {
      id: 6,
      title: "To Do List",
      description: 
        "Built a responsive and interactive To-Do List using React, enabling users to add, edit, mark as complete, and delete tasks with a clean and user-friendly interface.",
      image: toDoListLogo,
      tags: ["React JS", "Tailwind CSS"],
      github: "https://github.com/VanshikaGarg03/To-Do-List-Using-React-",
      webapp: "https://github.com/VanshikaGarg03/To-Do-List-Using-React-",
    },
    {
      id: 7,
      title: "Tic Tac Toe Game",
      description:
        "Developed a classic Tic Tac Toe game using HTML, CSS, and JavaScript, featuring an interactive UI with real-time win/draw detection and reset functionality.",
      image: ticTacToeLogo,
      tags: ["HTML", "CSS", "Javascript"],
      github: "https://github.com/VanshikaGarg03/Tic-Tac-Toe-Game",
      webapp: "https://github.com/VanshikaGarg03/Tic-Tac-Toe-Game",
    },
    {
      id: 8,
      title: "Rock Paper Scissor Game",
      description:
        "Built an interactive Rock Paper Scissors game using HTML, CSS, and JavaScript, allowing users to play against the computer with instant result display and smooth UI interactions.",
      image: rpsLogo,
      tags: ["HTML", "CSS", "Javascript"],
      github: "https://github.com/VanshikaGarg03/RPS_Game",
      webapp: "https://github.com/VanshikaGarg03/RPS_Game",
    },
  ];  