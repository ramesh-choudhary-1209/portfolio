// Skills Section Logo's
import htmlLogo from "./assets/tech_logo/html.png";
import cssLogo from "./assets/tech_logo/css.png";
import javascriptLogo from "./assets/tech_logo/javascript.png";
import reactjsLogo from "./assets/tech_logo/reactjs.png";
import tailwindcssLogo from "./assets/tech_logo/tailwindcss.png";
import bootstrapLogo from "./assets/tech_logo/bootstrap.png";
import nodejsLogo from "./assets/tech_logo/nodejs.png";
import expressjsLogo from "./assets/tech_logo/express.png";
import mysqlLogo from "./assets/tech_logo/mysql.png";
import mongodbLogo from "./assets/tech_logo/mongodb.png";
import cLogo from "./assets/tech_logo/c.png";
import cppLogo from "./assets/tech_logo/cpp.png";
import javaLogo from "./assets/tech_logo/java.png";
import pythonLogo from "./assets/tech_logo/python.png";
import gitLogo from "./assets/tech_logo/git.png";
import githubLogo from "./assets/tech_logo/github.png";
import vscodeLogo from "./assets/tech_logo/vscode.png";
import postmanLogo from "./assets/tech_logo/postman.png";
// Experience Section Logo's
import Embrizon from "./assets/company_logo/e_t.jpeg";
// Education Section Logo's
import bmsit_logo from "./assets/education_logo/BMSIT.png";
import best_logo from "./assets/education_logo/best_school.png";
// Project Section Logo's

import ml_model_logo from "./assets/work_logo/ml-model.jpg";
import track_expense_logo from "./assets/work_logo/track-expense.png";
import chat_java_logo from "./assets/work_logo/chat-java.png";

import ml from "./assets/tech_logo/ml.png";
import google_colab from "./assets/tech_logo/google-colab.png";
import dsa from "./assets/tech_logo/dsa.png";

export const SkillsInfo = [
  {
    title: "Languages",
    skills: [
      { name: "C", logo: cLogo },
      { name: "C++", logo: cppLogo },
      { name: "Java", logo: javaLogo },
      { name: "Python", logo: pythonLogo },
    ],
  },
  {
    title: "Web Development",
    skills: [
      { name: "HTML", logo: htmlLogo },
      { name: "CSS", logo: cssLogo },
      { name: "JavaScript", logo: javascriptLogo },
      { name: "React JS", logo: reactjsLogo },
      { name: "Tailwind CSS", logo: tailwindcssLogo },
      { name: "Bootstrap", logo: bootstrapLogo },
      { name: "Node JS", logo: nodejsLogo },
      { name: "Express JS", logo: expressjsLogo },
    ],
  },
  {
    title: "Computer Fundamentals",
    skills: [
      { name: "Machine Learning", logo: ml },
      { name: "DSA", logo: dsa },
      { name: "MySQL", logo: mysqlLogo },
    ],
  },

  {
    title: "Tools",
    skills: [
      { name: "Git", logo: gitLogo },
      { name: "GitHub", logo: githubLogo },
      { name: "VS Code", logo: vscodeLogo },
      { name: "Google Colab", logo: google_colab },
      { name: "Postman", logo: postmanLogo },
    ],
  },
];

export const experiences = [
  {
    id: 0,
    img: Embrizon, // Replace with the actual logo variable or path
    role: "Data Science Intern",
    company: "Embrizon Technologies",
    date: "September 2024 - November 2024",
    desc: "Worked remotely on real-world machine learning projects, focusing on optimizing model performance and prediction accuracy. Utilized supervised and unsupervised learning techniques for data cleaning, integration, and analysis. Conducted advanced data manipulation, feature engineering, and hyperparameter tuning. Created compelling data visualizations and evaluated model performance using statistical metrics to drive actionable insights.",
    skills: [
      "Python",
      "Pandas",
      "NumPy",
      "Scikit-learn",
      "Matplotlib",
      "Seaborn",
      "Machine Learning",
      "Data Visualization",
      "Feature Engineering",
    ],
  },
];

export const education = [
  {
    id: 0,
    img: bmsit_logo,
    school: "BMS Institute Of Technology and Management, Bengaluru",
    date: "Nov 2022 - Present",
    grade: "8.91 CGPA",
    desc: "I am currently pursuing my Bachelor of Engineering (B.E) in Computer Science and Engineering at BMS Institute of Technology and Management, Bengaluru. Throughout the course, I have studied subjects like Data Structures, Algorithms, Operating Systems, Computer Networks, and Web Development. I have also worked on projects and actively participated in hackathons, coding competitions, and technical events.",
    degree: "B.E In Computer Science and Engineering",
  },
  {
    id: 1,
    img: best_logo,
    school: "Bellary Independent P.U College, Ballari",
    date: "Sept 2020-May 2022",
    grade: "91.6%",
    desc: "I pursued my Pre-University education in the Science stream with a focus on Computer Science at Bellary Independent P.U College, Ballari. During this time, I built a strong foundation in subjects like Mathematics, Physics, and Computer Science, which sparked my interest in technology and programming. This phase laid the groundwork for my future studies",
    degree: "Pre-University (PU)",
  },
  {
    id: 2,
    img: best_logo,
    school: "Sri Vishweshwaraiah School (ICSE),Ballari",
    date: "June 2013- May 2020",
    grade: "92.16% in 10th Standard",
    desc: "I completed my primary and secondary education at Sri Vishweshwaraiah School, Ballari, where I developed a solid academic foundation and a keen interest in computer science and technology. My academic performance was consistent, culminating in a score of 92.16% in the ICSE 10th standard board exams.",
    degree: "Primary and Secondary Education",
  },
];

export const projects = [
  {
    id: 0,
    title: "Java-Based Client Server Chat Application",
    description:
      "Developed a real-time client-server chat application using Java with a graphical interface built on Swing.The project enables seamless two-way messaging over a local network with help of socket programming,designed with simplicity and responsiveness in mind.",
    image: chat_java_logo,
    tags: [
      "Java",
      "Socket Programming",
      "Client-Server Architecture",
      "TCP Protocol",
    ],
  },
  {
    id: 1,
    title: "Track-Expense",
    description:
      "Built a full-stack web application using the MERN stack to help users manage their personal expenses efficiently.Implemented secure user authentication, CRUD operations for tracking daily expenses, and dynamic visualizations using Chart.js for monthly reports. Deployed the application using Render (backend) and Netlify (frontend), with MongoDB Atlas as the cloud database.",
    image: track_expense_logo,
    tags: [
      "MongoDB Atlas",
      "React Router",
      "Express Js",
      "React-Hooks",
      "Authentication",
      "Chart.js",
    ],
  },
  {
    id: 2,
    title: "ML Model for Smart Healthcare Assistant for Disease Prediction",
    description:
      "Developed a healthcare assistant that uses patient data and medical history to predict disease risk and recommend preventive measures. Leveraging deep learning and predictive analytics, this assistant could analyze various health metrics to anticipate potential illness ann managed to achieve 86% accuracy on test DataSet.",
    image: ml_model_logo,
    tags: [
      "Pandas",
      "Scikit-learn",
      "Machine Learning",
      "Model Training",
      "Data Preprocessing",
      "CSV Data",
    ],
  },
  // {
  //   id: 2,
  //   title: "Movie Recommendation App",
  //   description:
  //     "A React-based web application that provides movie recommendations based on different criteria, such as genres, user preferences, and popular trends. The intuitive design and smooth experience make it a go-to app for movie enthusiasts.",
  //   image: movierecLogo,
  //   tags: ["React JS", "API", "HTML", "CSS", "JavaScript"],
  //   github: "https://github.com/codingmastr/Movie-Recommendation-App",
  //   webapp: "https://movie-recommendation-app-jet.vercel.app/",
  // },
];
