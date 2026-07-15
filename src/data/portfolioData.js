import {
  Zap, Settings, Database, Wrench, Puzzle,
  ShoppingCart, ListTodo, Globe, CloudSun,
  Truck, ClipboardList, Shield, Compass,
  Trophy, Bot, Users,
} from "lucide-react";

export const NAV = ["home", "about", "skills", "projects", "education", "contact"];
export const ROLES = ["MERN Stack Developer", "Full Stack Engineer", "React.js Specialist", "Node.js Developer"];

export const SKILLS = [
  { cat: "Frontend",  Icon: Zap,          color: "#00d4ff", items: ["React.js","JavaScript ES6+","HTML5","CSS3","Tailwind CSS","Bootstrap","Responsive Design"] },
  { cat: "Backend",   Icon: Settings,     color: "#a855f7", items: ["Node.js","Express.js","REST API","Middleware","JWT Auth","bcrypt"] },
  { cat: "Database",  Icon: Database,     color: "#10b981", items: ["MongoDB","Mongoose ODM","MySQL","Database Design","CRUD Operations"] },
  { cat: "Tools",     Icon: Wrench,       color: "#f59e0b", items: ["Git","GitHub","VS Code","Postman","npm","Vercel","Render"] },
  { cat: "Other",     Icon: Puzzle,       color: "#ff6b35", items: ["C++","Python (basic)","Linux CLI","Problem Solving","Data Structures"] },
];

export const PROJECTS = [
  { title:"E-Commerce Platform", Icon: ShoppingCart, color:"#00d4ff",
    stack:["React.js","Node.js","Express.js","MongoDB","JWT"],
    desc:"Full-stack e-commerce with user authentication, product listings, cart, order management, and role-based access control with bcrypt password hashing." },
  { title:"Task Management App", Icon: ListTodo, color:"#a855f7",
    stack:["React.js","Node.js","Express.js","MongoDB"],
    desc:"Full-stack task system with CRUD ops, user auth, deadline tracking, priority filtering, and component-based React frontend with state management." },
  { title:"Food Delivery Website", Icon: Truck, color:"#ef4444",
    stack:["React.js","Node.js","Express.js","MongoDB"],
    desc:"Full-stack food ordering platform with restaurant listings, real-time cart management, order tracking, and secure checkout built on the MERN stack." },
  { title:"Online Survey Builder", Icon: ClipboardList, color:"#06b6d4",
    stack:["React.js","Node.js","Express.js","MongoDB"],
    desc:"Drag-and-drop survey creation tool supporting multiple question types, response analytics, and shareable survey links with a Node.js/Express backend." },
  { title:"ShieldNet", Icon: Shield, color:"#6366f1",
    stack:["React.js","Node.js","Express.js","MongoDB"],
    desc:"Network security monitoring dashboard visualizing threat alerts, traffic patterns, and access logs with role-based authentication and real-time updates." },
  { title:"Meridian Impact", Icon: Compass, color:"#22c55e",
    stack:["React.js","Node.js","Express.js","MongoDB"],
    desc:"Nonprofit impact-tracking platform for managing donor campaigns, volunteer coordination, and project reporting with a clean, data-driven dashboard." },
  { title:"Portfolio Website",   Icon: Globe, color:"#f59e0b",
    stack:["React.js","HTML5","CSS3","JavaScript"],
    desc:"Personal portfolio with smooth animations, component-based structure, and fully responsive design across mobile, tablet, and desktop." },
  { title:"Weather Application", Icon: CloudSun, color:"#ff6b35",
    stack:["React.js","REST API","JavaScript","CSS3"],
    desc:"Weather forecast app consuming a public REST API — displays real-time weather, temperature, humidity, and 5-day forecasts by city." },
];

export const CERTS = [
  { Icon: Trophy, color:"var(--am)", cg:"rgba(245,158,11,.3)", title:"NAVTTC Full Stack Development", sub:"National Vocational & Technical Training Commission", desc:"Comprehensive training covering frontend, backend, and database technologies" },
  { Icon: Bot,    color:"var(--pu)", cg:"rgba(168,85,247,.3)", title:"AI Society Member", sub:"Thal University Bhakkar", desc:"Tech workshops, collaborative coding sessions, AI/web discussions" },
  { Icon: Users,  color:"var(--gr)", cg:"rgba(16,185,129,.3)", title:"Collaborative Developer", sub:"University Team Projects", desc:"Teamwork, code sharing, and collaborative problem-solving with peers" },
];
