const DATA_KEY = "cadt_data";
const USER_KEY = "cadt_user";

const DEMO_USERS = [
  { username: "student", password: "student123", role: "student", home: "index.html" },
  { username: "teacher", password: "teacher123", role: "teacher", home: "teacher-portal.html" },
];

const SPEAKERS = [
  {
    id: "dr-dara-ron",
    name: "Dr. Dara Ron",
    role: "Assistant Research Professor, Dept. of ECE",
    org: "North Carolina State University",
    bio: "Researches AI-native wireless architectures, NextG networks, and intelligent edge communications.",
    telegram: "@cadt_cs",
    linkedin: "https://linkedin.com",
    email: "dara.ron@example.edu",
    avatar: "img/speaker-dara-ron.jpg",
  },
  {
    id: "so-tominaga",
    name: "So Tominaga",
    role: "Japanese IT Instructor",
    org: "Japanese IT Pathway Program · CADT IDT",
    bio: "Mentors Cambodian computer science students preparing for software engineering careers in Japan.",
    telegram: "@cadt_idt_japan",
    linkedin: "https://linkedin.com",
    email: "so.tominaga@example.edu",
    avatar: "img/speaker-so-tominaga.jpg",
  },
  {
    id: "aika-nagata",
    name: "Aika Nagata",
    role: "Japanese Instructor",
    org: "Japanese IT Pathway Program · CADT IDT",
    bio: "Guides CADT cohorts on Japanese workplace communication, technical readiness, and pathway placement.",
    telegram: "@cadt_idt_japan",
    linkedin: "https://linkedin.com",
    email: "aika.nagata@example.edu",
    avatar: "img/speaker-aika-nagata.jpg",
  },
  {
    id: "smart-axiata",
    name: "Smart Youth Program Team",
    role: "Senior Corporate Leaders & Tech Practitioners",
    org: "Smart Axiata (Smart 5G) × CADT IDT",
    bio: "Industry mentors and recruitment specialists sharing insights on digital resilience and youth tech careers.",
    telegram: "@smart_youth_kh",
    linkedin: "https://linkedin.com",
    email: "youth@smart.com.kh",
    avatar: "img/speaker-avatar.svg",
  },
  {
    id: "cadt-idri",
    name: "CADT IDRI Organizing Committee",
    role: "Institute of Digital Research & Innovation",
    org: "Cambodia Academy of Digital Technology",
    bio: "Connects ASEAN researchers, academics, and students to turn digital research into real-world impact.",
    telegram: "@cadt_idri",
    linkedin: "https://linkedin.com",
    email: "acet@cadt.edu.kh",
    avatar: "img/speaker-avatar.svg",
  },
  {
    id: "ms-soria-phorn",
    name: "Ms. Soria Phorn",
    role: "Director",
    org: "Above and Beyond School",
    bio: "Director of Above and Beyond School with 17 years of experience in education, including three years leading an education technology school.",
    telegram: "@cadt_cs",
    linkedin: "https://linkedin.com",
    email: "career@cadt.edu.kh",
    avatar: "img/speaker-avatar.svg",
  },
  {
    id: "noel-lee",
    name: "Mr. Noel Lee",
    role: "Account Executive, Southeast Asia",
    org: "Qualys",
    bio: "Account Executive (Southeast Asia) at Qualys, a leading pioneer in cloud-based security and compliance solutions.",
    telegram: "@cadt_career",
    linkedin: "https://linkedin.com",
    email: "career@cadt.edu.kh",
    avatar: "img/speaker-noel-lee.jpg",
  },
];

const DEFAULT_SEMINARS = [
  {
    id: "acet-2026",
    title: "ACET 2026: Connecting ASEAN Researchers for Digital Research",
    date: "Nov 12–13, 2026",
    time: "Full Day Conference",
    room: "Innovation Center, CADT",
    hours: 4,
    track: "Research & AI",
    status: "upcoming",
    organizer: "CADT IDRI",
    format: "On-Campus",
    audience: "Open to Researchers, Academics & CADT Students",
    speakerId: "cadt-idri",
    poster: "img/poster-acet-2026.jpg",
    registerUrl: "https://forms.cloud.microsoft/r/JaTSf8Nggy",
    code: "CADT-ACET26",
    activity: "reflection",
    prompt: "Describe one ASEAN digital research theme from ACET 2026 and how it connects to your major or future project.",
    summary: "Flagship ASEAN conference exploring breakthroughs in digital technologies and commercializing research across the region.",
    agenda: [
      "ASEAN digital research keynotes & paper tracks",
      "Bridging campus research with real-world industry commercialization",
      "Networking with regional researchers at CADT Innovation Center",
    ],
  },
  {
    id: "ai-native-se",
    title: "AI-Native Software Engineering Seminar: Human Think, AI Build",
    date: "Dec 9, 2026",
    time: "9:00 AM – 11:00 AM (Reg. 8:30 AM)",
    room: "4th Floor, F404 (Jupiter) · Innovation Center, CADT",
    hours: 2,
    track: "Research & AI",
    status: "upcoming",
    organizer: "CADT IDT · Career Centre",
    format: "On-Campus",
    audience: "Limited Seats (130 only) · Registration Required",
    speakerId: "ms-soria-phorn",
    poster: "img/poster-ai-native-se.jpg",
    registerUrl: "",
    code: "CADT-AINATIVE26",
    activity: "reflection",
    prompt: "How can developers use AI tools to speed up coding while still focusing on system architecture and critical thinking?",
    summary: "Industry sharing session exploring the shift toward AI-native software engineering—how developers use AI tools to accelerate coding while focusing on system architecture, critical thinking, and creative problem-solving.",
    agenda: [
      "The shift toward AI-native software engineering workflows",
      "Leveraging AI tools to accelerate coding and implementation",
      "Focusing on system architecture, critical thinking, and problem-solving",
    ],
  },
  {
    id: "cybersecurity-landscape-2026",
    title: "Cybersecurity Landscape 2026 – From the Attackers",
    date: "Dec 2, 2026",
    time: "9:30 AM – 11:30 AM (Reg. 9:00 AM)",
    room: "4th Floor, Conference Hall · Innovation Center, CADT",
    hours: 2,
    track: "Cybersecurity",
    status: "upcoming",
    organizer: "CADT IDT · Career Centre",
    format: "On-Campus",
    audience: "Cybersecurity & CADT Students · Registration Required",
    speakerId: "noel-lee",
    poster: "img/poster-cybersecurity-2026.jpg",
    registerUrl: "",
    code: "CADT-CYBER26",
    activity: "quiz",
    question: "What key perspective does Mr. Noel Lee's seminar highlight for protecting cloud infrastructures in 2026?",
    options: [
      "Understanding current threat trends and attacker perspectives to strengthen cloud security",
      "Disabling cloud compliance monitoring during peak campus hours",
      "Ignoring security updates until after an incident happens",
    ],
    answer: 0,
    summary: "Industry sharing session with Qualys covering current threat trends, attacker perspectives, and how organizations safeguard cloud infrastructures in 2026.",
    agenda: [
      "Current cybersecurity threat trends in 2026",
      "Understanding modern threats from the attackers' perspective",
      "Safeguarding cloud infrastructures and compliance at scale",
    ],
  },
  {
    id: "smart-youth-program",
    title: "Smart Youth Program: Digital Resilience & Talent Development",
    date: "Oct 28, 2026",
    time: "1:00 PM – 3:30 PM",
    room: "Conference Hall, 4th Floor · CADT Innovation Center",
    hours: 2.5,
    track: "Career & Industry",
    status: "upcoming",
    organizer: "CADT IDT × Smart 5G",
    format: "On-Campus",
    audience: "Limited Seats · Registration Required",
    speakerId: "smart-axiata",
    poster: "img/poster-smart-youth.jpg",
    registerUrl: "https://forms.cloud.microsoft/r/Tu3aC4a6tj",
    code: "CADT-SMART26",
    activity: "quiz",
    question: "Which combination best reflects digital resilience and career readiness from the Smart Youth Program?",
    options: [
      "Responsible digital citizenship, continuous skill growth, and internship readiness",
      "Sharing unverified rumors online without checking sources",
      "Waiting until graduation week to start building a portfolio",
    ],
    answer: 0,
    summary: "Workshop with Smart Axiata leaders and tech recruiters on digital citizenship, resilience, and career readiness.",
    agenda: [
      "Digital resilience & responsible digital citizenship",
      "Senior corporate leader & tech practitioner panel",
      "Recruitment specialist tips for internship applications",
    ],
  },
  {
    id: "japan-it-careers",
    title: "ICT Education & Careers in Cambodia and Japanese IT Fields",
    date: "Oct 28, 2026",
    time: "8:30 AM – 10:00 AM",
    room: "4th Floor, Conference Hall · Innovation Center, CADT",
    hours: 1.5,
    track: "Career & Industry",
    status: "past",
    organizer: "CADT IDT",
    format: "On-Campus",
    audience: "Mandatory · CS (Both Specializations) & Cybersecurity (Gen 12)",
    speakerId: "so-tominaga",
    coSpeakerId: "aika-nagata",
    poster: "img/poster-japan-it.jpg",
    registerUrl: "",
    code: "CADT-JPIT26",
    activity: "reflection",
    prompt: "Explain one key skill or standard from the Japanese IT Pathway talk that helps prepare for an international IT career.",
    summary: "Exclusive seminar on global ICT education standards, Japanese IT market demand, and how Cambodian talent thrives.",
    agenda: [
      "Global Standards: why ICT education is the career foundation",
      "The Japan Connection: high-demand roles in Japanese IT",
      "Local Growth: Cambodian talent & Japanese IT pathway program",
    ],
  },
  {
    id: "nextg-ai-wireless",
    title: "AI-Native NextG Wireless Networks",
    date: "Oct 21, 2026",
    time: "8:00 AM – 10:00 AM",
    room: "Microsoft Teams (Online · CADT)",
    hours: 2,
    track: "Research & AI",
    status: "past",
    organizer: "CADT IDT · Computer Science",
    format: "Online",
    audience: "CS & Networking Students",
    speakerId: "dr-dara-ron",
    poster: "img/poster-nextg-ai.jpg",
    registerUrl: "",
    code: "CADT-NEXTG26",
    activity: "quiz",
    question: "What is a core goal of AI-native NextG wireless networks discussed by Dr. Dara Ron?",
    options: [
      "Optimizing spectrum efficiency, latency, and edge intelligence with AI",
      "Replacing all wireless antennas with manual copper cables",
      "Disabling network automation during peak campus traffic",
    ],
    answer: 0,
    summary: "Research seminar examining how AI-native architectures transform next-generation wireless networks and edge intelligence.",
    agenda: [
      "Evolution from 5G toward AI-native NextG wireless systems",
      "Machine learning for spectrum and latency optimization",
      "Research pathways for CADT undergrads with Dr. Dara Ron",
    ],
  },
];

const DEFAULT_RESOURCES = [
  {
    id: "res-nextg",
    seminarTitle: "AI-Native NextG Wireless Networks",
    speaker: "Dr. Dara Ron",
    role: "Assistant Research Professor · NC State University",
    track: "Research & AI",
    type: "Research Reading",
    url: "https://ieeexplore.ieee.org",
    contact: "@cadt_cs",
    note: "Introductory papers and NextG wireless architecture reading list from Dr. Dara Ron's talk.",
  },
  {
    id: "res-japan-it",
    seminarTitle: "ICT Education & Careers in Cambodia and Japanese IT Fields",
    speaker: "So Tominaga & Aika Nagata",
    role: "Japanese IT Pathway Instructors · CADT IDT",
    track: "Career & Industry",
    type: "Pathway Guide",
    url: "https://www.cadt.edu.kh",
    contact: "@cadt_idt_japan",
    note: "Japanese IT Pathway Program overview, JLPT preparation tips, and career roadmap.",
  },
  {
    id: "res-smart-youth",
    seminarTitle: "Smart Youth Program: Digital Resilience & Talent Development",
    speaker: "Smart Youth Program Team",
    role: "Smart Axiata × CADT IDT",
    track: "Career & Industry",
    type: "Registration Form",
    url: "https://forms.cloud.microsoft/r/Tu3aC4a6tj",
    contact: "@smart_youth_kh",
    note: "Official registration portal and internship readiness checklist from Smart Axiata.",
  },
  {
    id: "res-acet",
    seminarTitle: "ACET 2026: Connecting ASEAN Researchers for Digital Research",
    speaker: "CADT IDRI Organizing Committee",
    role: "Institute of Digital Research & Innovation",
    track: "Research & AI",
    type: "Conference Portal",
    url: "https://forms.cloud.microsoft/r/JaTSf8Nggy",
    contact: "@cadt_idri",
    note: "Official ACET 2026 Microsoft Forms registration and call-for-participation notes.",
  },
  {
    id: "res-ai-native-se",
    seminarId: "ai-native-se",
    seminarTitle: "AI-Native Software Engineering Seminar: Human Think, AI Build",
    speaker: "Ms. Soria Phorn",
    role: "Director · Above and Beyond School",
    track: "Research & AI",
    type: "Session Notes",
    url: "https://www.cadt.edu.kh",
    contact: "@cadt_cs",
    note: "Industry sharing notes on AI-native software engineering, architecture thinking, and effective AI coding workflows.",
  },
  {
    id: "res-cybersecurity-2026",
    seminarId: "cybersecurity-landscape-2026",
    seminarTitle: "Cybersecurity Landscape 2026 – From the Attackers",
    speaker: "Mr. Noel Lee",
    role: "Account Executive, Southeast Asia · Qualys",
    track: "Cybersecurity",
    type: "Session Notes",
    url: "https://www.qualys.com",
    contact: "@cadt_career",
    note: "Overview of 2026 threat trends, attacker perspectives, and cloud security & compliance resources from Qualys.",
  },
];

function getDefaultData() {
  return {
    requiredHours: 15,
    attended: {
      "japan-it-careers": {
        status: "Present",
        attendancePts: 50,
        activityPts: 50,
        total: 100,
        reflection: "I will build strong software engineering fundamentals and Japanese communication habits for international IT roles.",
      },
      "nextg-ai-wireless": {
        status: "Present",
        attendancePts: 50,
        activityPts: 50,
        total: 100,
        reflection: "",
      },
    },
    savedIds: ["acet-2026"],
    newSeminars: [],
    newResources: [],
  };
}

function loadData() {
  try {
    const saved = localStorage.getItem(DATA_KEY);
    if (!saved) {
      return getDefaultData();
    }
    const data = JSON.parse(saved);
    if (!data || !data.newSeminars || !data.attended || !data.savedIds || !data.newResources) {
      return getDefaultData();
    }
    return data;
  } catch (err) {
    return getDefaultData();
  }
}

function saveData(data) {
  localStorage.setItem(DATA_KEY, JSON.stringify(data));
}

function getAllSeminars(data) {
  return data.newSeminars.concat(DEFAULT_SEMINARS);
}

function getSpeaker(speakerId) {
  for (let i = 0; i < SPEAKERS.length; i++) {
    if (SPEAKERS[i].id === speakerId) {
      return SPEAKERS[i];
    }
  }
  return SPEAKERS[0];
}

function getSeminarResources(seminar, data) {
  const all = data.newResources.concat(DEFAULT_RESOURCES);
  const titleLower = seminar.title.trim().toLowerCase();
  const list = [];

  for (let i = 0; i < all.length; i++) {
    const res = all[i];
    if (res.seminarId === seminar.id || res.seminarTitle.trim().toLowerCase() === titleLower) {
      list.push(res);
    }
  }
  return list;
}

function getProgress(data) {
  const seminars = getAllSeminars(data);
  const goal = Number(data.requiredHours) || 15;
  let earned = 0;
  let count = 0;
  let scoreTotal = 0;

  for (let i = 0; i < seminars.length; i++) {
    const sem = seminars[i];
    const record = data.attended[sem.id];
    if (record) {
      earned += Number(sem.hours);
      count += 1;
      scoreTotal += Number(record.total);
    }
  }

  earned = Math.round(earned * 10) / 10;
  const remaining = Math.max(0, Math.round((goal - earned) * 10) / 10);
  const percent = Math.min(100, Math.round((earned / goal) * 100));
  const average = count > 0 ? Math.round(scoreTotal / count) : 0;

  return {
    earned: earned,
    goal: goal,
    remaining: remaining,
    percent: percent,
    done: earned >= goal,
    count: count,
    average: average,
  };
}
