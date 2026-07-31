// ============================================================
//  Tech Mahindra Limited — single source of truth (knowledge base)
//  Everything the voice assistant is allowed to know and say lives
//  in THIS file. The assistant must not use any information that is
//  not contained below.
//  Sources: https://www.techmahindra.com/
// ============================================================

export type SitePage = {
  slug: string;
  title: string;
  summary: string;
  keywords: string[];
  content: string;
};

export type FAQ = { q: string; a: string };

// ------------------------------------------------------------
//  The assistant persona (name + how she opens the conversation)
// ------------------------------------------------------------
export const assistant = {
  name: "Tara",
  openingStatement:
    "Hello, and welcome to Tech Mahindra. I'm Tara, your guide. I can tell you about our digital consulting, cloud and infrastructure solutions, engineering services, enterprise applications, or careers at Tech Mahindra. What would you like to discuss today?",
};

// ------------------------------------------------------------
//  Company / project
// ------------------------------------------------------------
export const company = {
  name: "Tech Mahindra",
  tagline: "Scale at Speed",
  location: "Pune, India (Corporate Office: Plot No. 1, Phase III, Rajiv Gandhi Infotech Park, Hinjewadi, Pune, Maharashtra, India)",
  developer: "Tech Mahindra Limited",
  contact: {
    website: "https://www.techmahindra.com",
    enquiry:
      "Please contact us at our corporate headquarters in Hinjewadi, Pune, call us at +91-20-66018100, or visit the contact options on our website.",
    social: {
      instagram: "@techmahindra_official",
      facebook: "TechMahindra",
      x: "@tech_mahindra",
    },
  },
};

// ------------------------------------------------------------
//  Page index — the structured knowledge the model may quote
// ------------------------------------------------------------
export const pageIndex: SitePage[] = [
  {
    slug: "/",
    title: "Overview",
    summary:
      "Tech Mahindra is a leading global provider of digital transformation, consulting, and business re-engineering services, operating as a key part of the Mahindra Group.",
    keywords: [
      "tech mahindra",
      "overview",
      "digital transformation",
      "mahindra group",
      "consulting",
      "global presence",
    ],
    content: `Tech Mahindra was founded on October 24, 1986, originally as a joint venture with British Telecom named Mahindra British Telecom (MBT). Today, the company is a multi-billion dollar enterprise operating in over 90 countries with more than 160 offices and 58 development centers, serving over 1,250 global clients. It is headquartered in Hinjewadi, Pune, India, and is led by Managing Director and CEO Mohit Joshi. As part of the Mahindra Group, the company focuses on delivering cutting-edge technologies like Artificial Intelligence (AI), Cloud, and 5G solutions to global enterprises.`,
  },
  {
    slug: "/services",
    title: "Services & Solutions",
    summary:
      "A comprehensive range of services including Cloud, Infrastructure, Network Services, Cybersecurity, Engineering, and Enterprise Applications.",
    keywords: [
      "services",
      "cloud",
      "infrastructure",
      "cybersecurity",
      "engineering",
      "enterprise applications",
      "sap",
      "salesforce",
      "ai",
      "testing",
    ],
    content: `Tech Mahindra provides robust, industry-strong digital offerings to enable transformative scale:
- TechM Consulting & Advisory Services: Designing custom digital roadmaps for enterprises.
- Cloud & Infrastructure Services: Specialized cloud consulting, migration, management, and optimization.
- Network Services & Cyber Security: Securing modern digital assets and managing advanced telecom networks.
- Engineering & Data Analytics: Product design, smart manufacturing solutions, and data-driven insights.
- Enterprise Applications: Complete implementation and management services for SAP, Microsoft Business Applications, ServiceNow, Oracle, Salesforce, and Pega.
- AI & Intelligent Automation: Innovation platforms and R&D conducted through Tech Mahindra's dedicated research arm, "Makers Lab."
- Business Process Services (BPS): Enhancing customer experience and optimizing back-office processes.`,
  },
  {
    slug: "/industries",
    title: "Industries Served",
    summary:
      "Tailored industry solutions across Communications, BFSI, Healthcare, Manufacturing, Retail, and more.",
    keywords: [
      "industries",
      "telecom",
      "communications",
      "bfsi",
      "healthcare",
      "manufacturing",
      "retail",
      "hi-tech",
    ],
    content: `Tech Mahindra serves a broad spectrum of global industries:
- Communications: Tech Mahindra has a deep historical stronghold in telecom, supporting leading network operators worldwide.
- Banking, Financial Services & Insurance (BFSI): Secure and scalable digital banking, payments, and risk management solutions.
- Manufacturing: Solutions for automotive, aerospace, and industrial machinery, driving the adoption of Industry 4.0.
- Healthcare & Life Sciences: Digital health systems, clinical data management, and patient care portals.
- Retail & Consumer Goods: Smart supply chains, e-commerce enablement, and personalized consumer experiences.
- Hi-Tech, Energy & Utilities, and Media & Entertainment: Specialized engineering and technology consulting.`,
  },
  {
    slug: "/financials",
    title: "Financial Performance (FY 2023-24 to FY 2024-25)",
    summary:
      "Key consolidated financial indicators showing revenue growth, EBIT margin expansion, and net profit performance.",
    keywords: [
      "financials",
      "revenue",
      "ebit",
      "pat",
      "fy24",
      "fy25",
      "margins",
      "profit",
    ],
    content: `Consolidated Financial Performance Indicators:
- FY 2023-24 (FY24): Consolidated Revenue from Operations stood at ₹51,996 Crore, with Consolidated Profit After Tax (PAT) at ₹2,358 Crore. The year was impacted by macroeconomic challenges and IT sector slowdowns.
- FY 2024-25 (FY25): Rebounded strongly with a "profitability-led reset." Consolidated Revenue from Operations grew 1.9% to ₹52,988 Crore. EBIT increased to ₹5,138 Crore, resulting in an EBIT margin expansion of 360 basis points YoY to reach 9.7%. Consolidated PAT surged by approximately 80.3% to ₹4,252 Crore.
- Growth Strategy: The company is executing a three-phase strategic roadmap, dedicating FY25 to stabilization and restructuring, which paves the way for sustained, accelerated growth and margin improvement in subsequent years.`,
  },
  {
    slug: "/careers",
    title: "Careers & Culture",
    summary:
      "A human-centered work environment prioritizing wellness, continuous learning, intrapreneurship, and inclusivity for over 148,000 employees.",
    keywords: [
      "careers",
      "jobs",
      "culture",
      "wellness",
      "wow",
      "learning",
      "intrapreneurship",
      "employees",
    ],
    content: `Tech Mahindra employs approximately 148,731 professionals (as of March 2025) and fosters a workplace culture built around:
- Wealth of Wellness (WoW): A holistic program supporting the physical, mental, emotional, and spiritual health of employees.
- Learning & Professional Development: Continuous upskilling and training programs to prepare employees for next-generation tech.
- Intrapreneurship: Encouraging employees to innovate, build, and commercialize their ideas with company support.
- Inclusivity & Diversity: Embracing diverse perspectives and offering flexible work schedules, parental leaves, and supportive remote work options.`,
  },
  {
    slug: "/csr",
    title: "Corporate Social Responsibility (CSR)",
    summary:
      "Social impact initiatives by the Tech Mahindra Foundation (TMF) focusing on Education, Employability, and Inclusion.",
    keywords: [
      "csr",
      "foundation",
      "education",
      "employability",
      "smart",
      "shikshaantar",
      "inclusion",
      "disabled",
    ],
    content: `Tech Mahindra's dedicated social arm, the Tech Mahindra Foundation (TMF), was established in 2006 with the core vision of "Empowerment through Education." Key areas of focus include:
- SMART (Skills-for-Market Training): TMF's flagship employability program training youth across 15+ domains (such as healthcare, IT, logistics) to secure sustainable livelihoods.
- Shikshaantar: A specialized capacity-building program focusing on teacher empowerment, school governance, and improving primary education quality.
- Inclusion: Strong focus on empowering girls, women, and persons with disabilities, enabling them to lead independent and self-reliant lives.
- Collaboration: TMF partners with over 90 non-governmental organizations (NGOs) and educational institutions across India.`,
  },
];

// ------------------------------------------------------------
//  FAQs (verbatim questions and key facts from the website)
// ------------------------------------------------------------
export const faqs: FAQ[] = [
  {
    q: "Who is the CEO of Tech Mahindra?",
    a: "Mohit Joshi is the Managing Director and Chief Executive Officer (CEO) of Tech Mahindra.",
  },
  {
    q: "When was Tech Mahindra founded?",
    a: "Tech Mahindra was founded on October 24, 1986, originally as a joint venture with British Telecom named Mahindra British Telecom (MBT).",
  },
  {
    q: "Where is the headquarters of Tech Mahindra located?",
    a: "Tech Mahindra's corporate headquarters is located at Plot No. 1, Phase III, Rajiv Gandhi Infotech Park, Hinjewadi, Pune, Maharashtra, India.",
  },
  {
    q: "What is Tech Mahindra's tagline?",
    a: "Tech Mahindra's tagline and core philosophy is 'Scale at Speed'.",
  },
  {
    q: "What is the SMART program under Tech Mahindra's CSR?",
    a: "The SMART (Skills-for-Market Training) program is the flagship employability program of the Tech Mahindra Foundation, providing vocational and skill-based training to youth across 15+ domains.",
  },
  {
    q: "How many countries does Tech Mahindra operate in?",
    a: "Tech Mahindra operates globally in over 90 countries with more than 160 offices and 58 development centers.",
  },
];
