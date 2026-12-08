export type FlowStep = { name: string; note?: string }

export type Flow = {
  caption: string
  lanes: { label: string; steps: FlowStep[] }[]
}

export type Layer = "hardware" | "firmware" | "backend" | "ai"

export type Project = {
  layer: Layer
  title: string
  kind: string
  period?: string
  description: string
  built?: string
  image?: string
  imageAlt?: string
  href?: string
  status?: string
  flow?: Flow
}

// Source of truth: anirudh_chidambaram_resume.md. PixTag, PETris and Formula
// Bharat EV carry over from the previous site and are not on the resume.
export const projects: Project[] = [
  {
    layer: "ai",
    title: "ContextIQ",
    kind: "Agentic and RAG platform, ROI.COM.AU Growth Agency",
    period: "2025 – now",
    description:
      "ROI's proprietary RAG and agentic platform for answer engine optimisation. I built it and I run it in production. How it works is not public.",
    status: "Proprietary, not public",
  },
  {
    layer: "ai",
    title: "Class: Job Seeker",
    kind: "AI career management app",
    period: "2025 – now",
    description:
      "A job-application tracker styled as an RPG quest log. It parses a résumé from PDF or reactive-resume JSON and uses Gemini to write a tailored cover letter, LinkedIn message and cold email for each role. An ATS resume analyser and an offline-first PWA, with service workers, IndexedDB and WebGPU local LLM inference, are prototyped.",
    built: "Next.js 14, React, MongoDB, Gemini API",
    image: "/images/job_tracker.jpg",
    imageAlt: "Class: Job Seeker application dashboard",
    href: "https://class-job-seeker.vercel.app/",
    flow: {
      caption: "From one résumé to application material for each role.",
      lanes: [
        {
          label: "Role",
          steps: [
            { name: "Résumé", note: "PDF or reactive-resume JSON" },
            { name: "Parse" },
            { name: "Gemini", note: "tailored to the role" },
            { name: "Cover letter, LinkedIn message, cold email" },
          ],
        },
      ],
    },
  },
  {
    layer: "ai",
    title: "PixTag",
    kind: "Computer vision system",
    description:
      "An AWS image system that detects objects with YOLO, stores the evidence, and exposes the resulting tags through an API.",
    built: "YOLO, Lambda, S3",
    image: "/images/pixtag.jpg",
    imageAlt: "PixTag computer vision interface",
    flow: {
      caption: "The path of one image, from upload to tags.",
      lanes: [
        {
          label: "Image",
          steps: [
            { name: "Upload" },
            { name: "S3", note: "evidence stored" },
            { name: "Lambda runs YOLO" },
            { name: "Tags API" },
          ],
        },
      ],
    },
  },
  {
    layer: "ai",
    title: "DunderDebunk",
    kind: "Misinformation platform, UN SDG 17",
    period: "2025",
    description:
      "A digital literacy platform for young Australians. It scores credibility across several media types using NLP and sentiment analysis, and includes a 1v1 tactical card game engine driven by React state.",
    built: "React.js, Flask, Python, NLP",
    image: "/images/dunder.jpg",
    imageAlt: "DunderDebunk platform",
  },
  {
    layer: "backend",
    title: "Video steganography encoder",
    kind: "Binary-to-video storage tool, personal R&D",
    description:
      "A reversible Python pipeline that stores any file inside a video. The file is compressed with Zstandard, its bytes are mapped to RGB pixels across PNG frames, and ffmpeg encodes the frames as lossless video. Decoding runs the same path backwards.",
    built: "Python, Zstandard, ffmpeg",
    status: "No public link yet",
    flow: {
      caption: "Encoding path. Decoding reverses each step.",
      lanes: [
        {
          label: "Encode",
          steps: [
            { name: "Any file" },
            { name: "Zstandard", note: "compress" },
            { name: "Bytes to RGB pixels", note: "PNG frames" },
            { name: "ffmpeg", note: "lossless video" },
          ],
        },
      ],
    },
  },
  {
    layer: "backend",
    title: "PETris",
    kind: "Full-stack platform",
    description:
      "A medical imaging booking platform built with ASP.NET MVC and Microsoft SQL. Most of the difficult work lived below the interface.",
    built: "C#, ASP.NET MVC, SQL Server",
    image: "/images/petris.jpg",
    imageAlt: "PETris medical imaging booking platform",
  },
  {
    layer: "hardware",
    title: "Formula Bharat EV",
    kind: "Electrical systems, Velocita Racing",
    period: "2019 – 2022",
    description:
      "Circuits for the team's electric formula race car, designed and simulated in MATLAB and validated against safety, performance and efficiency requirements.",
    built: "MATLAB circuit simulation",
    image: "/images/formula-ev.jpg",
    imageAlt: "Formula Bharat electric race car",
  },
]

export const experience = [
  {
    period: "2025 – now",
    layer: "ai" as Layer,
    company: "ROI.COM.AU Growth Agency",
    role: "AI & Full-Stack Engineer",
    text: "Built ContextIQ, plus internal tools, a GA4 and Search Console pipeline for keyword gaps, custom CMS setups and a CMS-agnostic schema markup workflow. Owns security, infrastructure and deliverability across 100+ production sites: WAF, audits, DNS, hosting, hardening and incident recovery.",
  },
  {
    period: "2025",
    layer: "backend" as Layer,
    company: "ByteCroniX",
    role: "Android Developer (volunteer)",
    text: "Built Android apps in Kotlin and Java in a short engagement.",
  },
  {
    period: "2022 – 2023",
    layer: "firmware" as Layer,
    company: "Kawasaki Robotics India",
    role: "Junior Software Engineer, Semiconductor Division",
    text: "Cut firmware validation from 4 weeks to 2. Rewrote legacy C test tools in Python, built regression, pathfinding and overnight test suites, and a socket bridge to the robot's AS language for real-time tracking.",
  },
  {
    period: "2022",
    layer: "backend" as Layer,
    company: "Aera Technology",
    role: "Back-end Developer (intern)",
    text: "Maintained the Deployment Manager that migrates client applications between environments. Took over live production incidents, data duplication bugs and deployment failures after a senior engineer left mid-project.",
  },
  {
    period: "2021 – 2022",
    layer: "hardware" as Layer,
    company: "Delta Electronics India",
    role: "Assistant Electrical Engineer",
    text: "Quality control and hardware assurance on an electronic device assembly line.",
  },
  {
    period: "2020",
    layer: "hardware" as Layer,
    company: "Tekhsol",
    role: "IoT Intern",
    text: "Programmed IoT prototypes with BLE, Arduino and ESP8266. Built a Siamese neural network to detect people in low-quality video.",
  },
  {
    period: "2019 – 2022",
    layer: "hardware" as Layer,
    company: "Velocita Racing",
    role: "Electrical Technician, PSG Formula Bharat EV team",
    text: "Designed, simulated and validated circuits for the team's electric race car.",
  },
]

export const skills = [
  {
    area: "AI, RAG and agents",
    items:
      "Agentic workflows, RAG, Reverse HyDE, prompt versioning and tuning, Gemma, Qwen, Gemini API, bge-base, ChromaDB, NLP, prompt-injection defence (OWASP LLM01)",
  },
  {
    area: "Cloud and security",
    items:
      "AWS (Lambda, ECR, API Gateway, S3, CloudWatch), Docker, CI/CD, WAF, security audits, DNS and server hardening, Gunicorn",
  },
  {
    area: "Full-stack and data",
    items:
      "Python, TypeScript, JavaScript, Next.js, React, Flask, Kotlin, Java, SQL, MongoDB, IndexedDB, PWA, custom CMS, GA4 and Search Console APIs",
  },
  {
    area: "Embedded and hardware",
    items:
      "C, C++, firmware validation, socket programming, MATLAB circuit simulation, Arduino, ESP8266, BLE",
  },
]

export const education = [
  {
    period: "2023 – 2025",
    what: "Master of Information Technology",
    where: "Monash University, Melbourne",
  },
  {
    period: "2018 – 2022",
    what: "B.E., Electrical and Electronics Engineering",
    where:
      "PSG Institute of Technology and Applied Research, Coimbatore. Chairman of the EEE Association 2019–2022; lead of a national-level symposium.",
  },
]

export const certifications = [
  "Docker Foundations Professional Certificate (Docker, 2025)",
  "Cloud Architecture: Design Decisions and Core Concepts (LinkedIn, 2025)",
  "Building a Face Detection and Recognition Model From Scratch",
  "Linear Regression with NumPy and Python",
  "Python Basics",
]

export const community = [
  { period: "2024 – 2025", what: "Translation contributor", where: "IFRC Solferino Academy" },
  { period: "2020 – 2023", what: "Member", where: "IEEE" },
]

export const contact = {
  // Not shown on the site for now: contact goes through LinkedIn until an achida.net forwarder exists.
  email: "anirudh.chida@gmail.com",
  linkedin: "https://www.linkedin.com/in/anirudh-chida/",
  github: "https://github.com/RootSlayr",
}

export const projectSlug = (title: string) =>
  title
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "")

export const layers: { key: Layer; title: string; text: string }[] = [
  {
    key: "ai",
    title: "AI",
    text: "Production RAG and agent systems. Computer vision with YOLO.",
  },  {
    key: "backend",
    title: "Backend and cloud",
    text: "AWS infrastructure and security across 100+ production sites.",
  },
  {
    key: "firmware",
    title: "Firmware",
    text: "Validation tooling in C and Python for semiconductor robots. Firmware validation cut from 4 weeks to 2.",
  },
  {
    key: "hardware",
    title: "Hardware",
    text: "Circuits for an electric race car, simulated in MATLAB. IoT prototypes on BLE, Arduino and ESP8266.",
  },
]
