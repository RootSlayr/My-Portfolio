export type Project = {
  number: string
  title: string
  kind: string
  description: string
  tags: string[]
  image: string
  imageAlt: string
  href?: string
}

export const projects: Project[] = [
  {
    number: "01",
    title: "Class: Job Seeker",
    kind: "Product experiment",
    description:
      "A job-search workspace that turns one résumé into tailored application material for each role. Less copy-paste, more signal.",
    tags: ["Next.js", "MongoDB", "Gemini"],
    image: "/images/job_tracker.jpg",
    imageAlt: "Class: Job Seeker application dashboard",
    href: "https://class-job-seeker.vercel.app/",
  },
  {
    number: "02",
    title: "PixTag",
    kind: "Computer vision system",
    description:
      "An AWS image system that detects objects with YOLO, stores the evidence, and exposes the resulting tags through an API.",
    tags: ["YOLO", "Lambda", "S3"],
    image: "/images/pixtag.jpg",
    imageAlt: "PixTag computer vision interface",
  },
  {
    number: "03",
    title: "PETris",
    kind: "Full-stack platform",
    description:
      "A medical imaging booking platform built with ASP.NET MVC and Microsoft SQL. Most of the difficult work lived below the interface.",
    tags: ["C#", "ASP.NET", "SQL"],
    image: "/images/petris.jpg",
    imageAlt: "PETris medical imaging booking platform",
  },
  {
    number: "04",
    title: "Formula Bharat EV",
    kind: "Embedded and electrical",
    description:
      "Electrical systems for an electric race car, including circuit design, simulation, BLDC motor work, and CAN bus control.",
    tags: ["EV", "CAN bus", "MATLAB"],
    image: "/images/formula-ev.jpg",
    imageAlt: "Formula Bharat electric race car",
  },
]

export const experience = [
  {
    period: "2025 → now",
    company: "ROI Growth Agency",
    role: "AI Developer",
    text: "Building production AI systems and owning infrastructure, deliverability, and integrations across a client portfolio.",
  },
  {
    period: "2022 → 2023",
    company: "Kawasaki Robotics India",
    role: "Junior Software Engineer",
    text: "Built Python and C firmware validation tools, regression suites, and real-time robot tracking utilities.",
  },
  {
    period: "2022",
    company: "Aera Technology",
    role: "Back-end Developer",
    text: "Worked on deployment tooling, production debugging, database issues, and client environment migrations.",
  },
  {
    period: "2019 → 2022",
    company: "Velocita Racing",
    role: "Electrical Technician",
    text: "Designed and validated electrical systems for an electric Formula Bharat vehicle.",
  },
]
