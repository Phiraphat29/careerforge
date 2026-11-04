import {
  Briefcase,
  Code2,
  Database,
  Layout,
  Cloud,
  Megaphone,
  Headphones,
  Cpu,
} from "lucide-react";

export const ROLE_CATEGORIES = [
  {
    id: "all",
    label: "ทั้งหมด (30 อาชีพ)",
    icon: Briefcase,
  },
  {
    id: "software",
    label: "Software & App",
    icon: Code2,
  },
  {
    id: "data",
    label: "Data & AI",
    icon: Database,
  },
  {
    id: "infra",
    label: "Cloud, Infra & Security",
    icon: Cloud,
  },
  {
    id: "product",
    label: "Product, Design & Analysis",
    icon: Layout,
  },
  {
    id: "marketing",
    label: "Digital Marketing",
    icon: Megaphone,
  },
  {
    id: "support",
    label: "Consulting, Sales & Support",
    icon: Headphones,
  },
  {
    id: "specialized",
    label: "Game, IoT & Web3",
    icon: Cpu,
  },
];

export interface MasterJobItem {
  title: string;
  category: string;
  description: string;
  skills: string[];
}

export const MASTER_JOBS: MasterJobItem[] = [
  // Software & App
  {
    title: "Frontend Developer",
    category: "software",
    description:
      "พัฒนาและดูแลส่วนหน้าบ้าน (UI) ของเว็บแอปพลิเคชันให้สวยงาม ใช้งานง่าย และรองรับทุกหน้าจอ",
    skills: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
  },
  {
    title: "Backend Developer",
    category: "software",
    description:
      "พัฒนาและออกแบบระบบหลังบ้าน API, ฐานข้อมูล และ Business Logic ให้ปลอดภัยและเสถียร",
    skills: ["Node.js", "Express", "PostgreSQL", "RESTful API"],
  },
  {
    title: "Fullstack Developer",
    category: "software",
    description:
      "พัฒนาแอปพลิเคชันครบวงจร ทั้งส่วนติดต่อผู้ใช้ (Frontend) และระบบเบื้องหลัง (Backend)",
    skills: ["Next.js", "Node.js", "PostgreSQL", "TypeScript"],
  },
  {
    title: "Mobile Developer",
    category: "software",
    description:
      "ออกแบบและพัฒนาแอปพลิเคชันบน iOS และ Android ด้วยเทคโนโลยี Native หรือ Cross-platform",
    skills: ["React Native", "Flutter", "Swift", "Kotlin"],
  },
  {
    title: "Quality Assurance (QA) Engineer",
    category: "software",
    description:
      "ทดสอบระบบ ตรวจสอบหาบั๊ก และเขียนสคริปต์ Automated Testing เพื่อควบคุมคุณภาพซอฟต์แวร์",
    skills: ["Automated Testing", "Cypress", "Selenium", "Postman"],
  },

  // Data & AI
  {
    title: "Data Analyst",
    category: "data",
    description:
      "รวบรวมและวิเคราะห์ข้อมูลเพื่อหา Insights เชิงธุรกิจ พร้อมทำ Data Visualization นำเสนอ",
    skills: ["SQL", "Python", "Power BI", "Tableau"],
  },
  {
    title: "Data Engineer",
    category: "data",
    description:
      "ออกแบบและสร้างโครงสร้างพื้นฐานระบบข้อมูล (Data Pipeline) ทำ ETL/ELT สำหรับข้อมูลขนาดใหญ่",
    skills: ["Python", "SQL", "Spark", "Airflow", "ETL"],
  },
  {
    title: "Data Scientist",
    category: "data",
    description:
      "สร้างโมเดลพยากรณ์และวิเคราะห์ข้อมูลขั้นสูงด้วยสถิติและ Machine Learning",
    skills: ["Python", "Machine Learning", "Statistics", "Pandas"],
  },
  {
    title: "AI / Machine Learning Engineer",
    category: "data",
    description:
      "วิจัย ออกแบบ และพัฒนาโมเดลปัญญาประดิษฐ์ (AI) รวมถึงการนำไป Deploy ใช้งานจริง",
    skills: ["PyTorch", "TensorFlow", "Deep Learning", "NLP"],
  },
  {
    title: "Database Administrator (DBA)",
    category: "data",
    description:
      "ดูแลรักษา แบ็กอัปข้อมูล และปรับจูนประสิทธิภาพ (Performance Tuning) ของฐานข้อมูลองค์กร",
    skills: ["SQL", "Oracle", "PostgreSQL", "Performance Tuning"],
  },

  // Cloud, Infra & Security
  {
    title: "DevOps Engineer",
    category: "infra",
    description:
      "จัดการโครงสร้างพื้นฐาน ทำระบบ CI/CD Automation และดูแลการ Deploy ให้เสถียรและราบรื่น",
    skills: ["Docker", "Kubernetes", "CI/CD", "AWS", "Terraform"],
  },
  {
    title: "Cloud Engineer",
    category: "infra",
    description:
      "ออกแบบ ติดตั้ง และดูแลรักษาโครงสร้างพื้นฐานบน AWS, Azure, Google Cloud ให้ปลอดภัย",
    skills: ["AWS", "Azure", "Google Cloud", "Terraform"],
  },
  {
    title: "Cybersecurity Analyst",
    category: "infra",
    description:
      "เฝ้าระวัง วิเคราะห์ ตรวจจับ และป้องกันภัยคุกคามทางไซเบอร์เพื่อรักษาความปลอดภัยระบบไอที",
    skills: ["Network Security", "Penetration Testing", "SIEM", "Firewalls"],
  },
  {
    title: "Network Engineer",
    category: "infra",
    description:
      "ออกแบบ ติดตั้ง และดูแลรักษาระบบเครือข่ายคอมพิวเตอร์ (LAN, WAN, VPN) ขององค์กร",
    skills: ["Cisco", "TCP/IP", "Routing & Switching", "VPN"],
  },
  {
    title: "System Administrator",
    category: "infra",
    description:
      "ดูแลระบบเซิร์ฟเวอร์ ระบบปฏิบัติการ (Linux/Windows) และซอฟต์แวร์พื้นฐานภายในองค์กร",
    skills: ["Linux", "Windows Server", "Active Directory", "Virtualization"],
  },

  // Product, Design & Analysis
  {
    title: "UX/UI Designer",
    category: "product",
    description:
      "ออกแบบประสบการณ์การใช้งาน (UX) และหน้าตาอินเทอร์เฟซ (UI) ให้ตอบโจทย์ผู้ใช้งานสูงสุด",
    skills: ["Figma", "Wireframing", "Prototyping", "User Research"],
  },
  {
    title: "Product Manager",
    category: "product",
    description:
      "วางกลยุทธ์ กำหนดทิศทาง และนำทีมพัฒนาผลิตภัณฑ์ซอฟต์แวร์ตั้งแต่เริ่มต้นจนเปิดตัวสู่ตลาด",
    skills: ["Product Strategy", "Agile", "Scrum", "Roadmapping"],
  },
  {
    title: "Project Manager",
    category: "product",
    description:
      "บริหารจัดการโครงการพัฒนาซอฟต์แวร์ ควบคุมเวลา ทรัพยากร และงบประมาณตามเป้าหมาย",
    skills: ["Project Management", "Agile", "Risk Management", "Jira"],
  },
  {
    title: "Business Analyst",
    category: "product",
    description:
      "วิเคราะห์กระบวนการทางธุรกิจ รวบรวม Requirements และแปลงเป็นข้อกำหนดให้ทีมพัฒนา",
    skills: ["Requirement Gathering", "Process Modeling", "SQL", "UML"],
  },
  {
    title: "System Analyst",
    category: "product",
    description:
      "ออกแบบสถาปัตยกรรมระบบ วิเคราะห์และวางแผนการเชื่อมต่อซอฟต์แวร์และฮาร์ดแวร์",
    skills: ["System Design", "Database Design", "API Design", "UML"],
  },

  // Digital Marketing
  {
    title: "Digital Marketer",
    category: "marketing",
    description:
      "วางแผนและดำเนินกลยุทธ์การตลาดออนไลน์เพื่อเพิ่มยอดขายและสร้างแบรนด์ผ่านช่องทางดิจิทัล",
    skills: ["Google Analytics", "Facebook Ads", "Google Ads", "Content"],
  },
  {
    title: "Content Creator / Copywriter",
    category: "marketing",
    description:
      "คิดค้น สร้างสรรค์ และเขียนคอนเทนต์คุณภาพสูงเพื่อสื่อสารแบรนด์และดึงดูดกลุ่มเป้าหมาย",
    skills: ["Copywriting", "Storytelling", "SEO Writing", "Social Media"],
  },
  {
    title: "SEO Specialist",
    category: "marketing",
    description:
      "วิเคราะห์และปรับแต่งเว็บไซต์ (On-page & Off-page SEO) ให้ติดอันดับค้นหาและเพิ่ม Organic Traffic",
    skills: ["Search Console", "Ahrefs", "Keyword Research", "Technical SEO"],
  },

  // Consulting, Sales & Support
  {
    title: "IT Support / Tech Support",
    category: "support",
    description:
      "ช่วยเหลือและแก้ไขปัญหาด้านไอทีระดับพื้นฐาน (Hardware, Software, Network) ให้พนักงานและลูกค้า",
    skills: ["Troubleshooting", "Windows/macOS", "Networking", "Service"],
  },
  {
    title: "Customer Success Manager",
    category: "support",
    description:
      "ดูแล ประสานงาน และช่วยให้ลูกค้าใช้งานซอฟต์แวร์ได้อย่างคุ้มค่าเพื่อรักษาความสัมพันธ์ระยะยาว",
    skills: ["Customer Relations", "Problem Solving", "CRM Tools", "Training"],
  },
  {
    title: "Technical Sales / Pre-Sales",
    category: "support",
    description:
      "ให้คำปรึกษาเชิงเทคนิค สาธิตระบบไอที และร่วมกับทีมขายนำเสนอโซลูชันที่ตอบโจทย์ลูกค้า",
    skills: ["Tech Consultation", "Solution Design", "Presentation", "Sales"],
  },
  {
    title: "IT Consultant",
    category: "support",
    description:
      "ให้คำปรึกษาเชิงยุทธศาสตร์ในการนำเทคโนโลยีสารสนเทศไปประยุกต์ใช้เพื่อบรรลุเป้าหมายธุรกิจ",
    skills: ["Strategic Planning", "System Integration", "Change Management"],
  },

  // Game, IoT & Web3
  {
    title: "Game Developer",
    category: "specialized",
    description:
      "ออกแบบและเขียนโค้ดเพื่อพัฒนาเกมบนแพลตฟอร์มต่าง ๆ ทั้งด้านลอจิก ฟิสิกส์ และกราฟิก",
    skills: ["Unity", "Unreal Engine", "C#", "C++", "Game Design"],
  },
  {
    title: "Embedded Systems Engineer",
    category: "specialized",
    description:
      "ออกแบบและเขียนโปรแกรมควบคุมอุปกรณ์ฮาร์ดแวร์ขนาดเล็ก ไอโอที (IoT) และระบบสมองกลฝังตัว",
    skills: ["C/C++", "Microcontrollers", "RTOS", "IoT Protocols"],
  },
  {
    title: "Blockchain Developer",
    category: "specialized",
    description:
      "พัฒนา Smart Contract และแอปพลิเคชันแบบกระจายศูนย์ (DApps) บนโครงสร้างบล็อกเชน",
    skills: ["Solidity", "Web3.js", "Ethereum", "Smart Contracts", "Rust"],
  },
];

