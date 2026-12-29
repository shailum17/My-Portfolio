export interface Internship {
  id: number;
  title: string;
  company: string;
  shortName?: string;
  type: string;
  period: string;
  duration?: string;
  location: string;
  description?: string;
  skills?: string[];
  link?: string;
  image?: string;
}

export interface Certification {
  id: number;
  title: string;
  issuer: string;
  date: string;
  link?: string;
  image?: string;
}

// Order by start date, then by end date for roles starting in the same month.
export const internships: Internship[] = [
  {
    id: 3,
    title: "Graphic Designer",
    company: "Amity Coding Club",
    type: "Full-time",
    period: "Apr 2023 – Oct 2024",
    duration: "1 year 7 months",
    location: "Amity University Madhya Pradesh",
    skills: ["Graphic Design", "Social Media Graphic Design"],
    image: "/assets/Internship/amity_coding_club_logo.jpeg",
  },
  {
    id: 6,
    title: "Student Ambassador",
    company: "LetsUpgrade",
    type: "Part-time",
    period: "Oct – Nov 2023",
    duration: "2 months",
    location: "Remote",
    image: "/assets/Internship/letsupgrade.webp",
  },
  {
    id: 4,
    title: "Graphic Design Intern",
    company: "EXPOSE TRENDZE Manufacturer of Leather Footwear",
    shortName: "Expose Trendze",
    type: "Internship",
    period: "Apr – Sep 2024",
    duration: "6 months",
    location: "Gwalior, Madhya Pradesh, India · Remote",
    skills: ["Social Media Graphic Design", "Information Graphics"],
    link: "https://drive.google.com/drive/folders/creative-design-work",
    image: "/assets/Internship/expose-trendze-logo.png",
  },
  {
    id: 5,
    title: "Intern",
    company: "Prodigy InfoTech",
    type: "Internship",
    period: "Jul 2024",
    duration: "1 month",
    location: "Remote",
    skills: ["Python", "Cybersecurity Enthusiast"],
    link: "https://github.com/shailum17/Prodigy-Cyber-Security-Internahip",
    image: "/assets/Internship/prodigy_infotech_logo.jpeg",
  },
  {
    id: 2,
    title: "Web Development Intern",
    company: "Vault of Code",
    type: "Internship",
    period: "Aug 2025",
    duration: "1 month",
    location: "Remote",
    skills: ["Web Development", "Landing Page Development", "HTML", "CSS", "JavaScript", "React", "TypeScript", "Tailwind CSS"],
    image: "/assets/Internship/vaultofcode.png",
  },
  {
    id: 1,
    title: "Front End Web Development",
    company: "Edunet Foundation",
    type: "Internship",
    period: "Aug – Sep 2025",
    location: "Remote",
    skills: ["Web Development", "Landing Page Development", "HTML", "CSS", "JavaScript", "Responsive Design"],
    image: "/assets/Internship/Edunet-Foundation.png",
  },
];

export const certifications: Certification[] = [
    {
    id: 1,
    "title": "Hack IITK",
    "issuer": "IIT Kanpur",
    "date": "February 2025",
    "image": "/assets/certificates/HACK-IITK-Certificate.svg"
  },
    {
      id: 2,
    "title": "Zscaler Cybersecurity Fundamentals Associate",
    "issuer": "Zscaler Academy",
    "date": "February 2024",
    "image": "/assets/certificates/Ascaler CyberSecurity Fundamentals Associates.svg"
  },
  {
    id: 3,
    "title": "Zscaler Zero Trust Associate (ZTCA)",
    "issuer": "Zscaler Academy",
    "date": "February 2024",
    "image": "/assets/certificates/Zero Trust Cyber Associate (ZTCA).svg"
  },
  {
    id: 4,
    "title": "Front End Web Development",
    "issuer": "EdunetFoundation",
    "date": "September 2025",
    "image": "/assets/certificates/AICTE_B3_PD_2001-3491-727.svg"
  }
];
