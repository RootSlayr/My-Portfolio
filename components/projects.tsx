"use client"

import Image from "next/image"
import { useState } from "react"
import { ArrowUpRight } from "lucide-react"

const projects = [
  {
    index: "001",
    title: "Class: Job Seeker",
    description:
      "Next.js application that tracks jobs, reads your resume and generates a cover letter, LinkedIn message, and personalised email.",
    image: "/images/job_tracker.jpg",
    tags: ["Next.js", "MongoDB", "Gemini"],
    liveUrl: "https://class-job-seeker.vercel.app/",
  },
  {
    index: "002",
    title: "Dunder Debunk",
    description:
      "Misinformation detection web app. Features a card game battling misinformation, AI credibility checking, and gamified learning.",
    image: "/images/dunder.jpg",
    tags: ["React", "Flask", "Python", "Gamification"],
    liveUrl: "https://dunderdebunk.pages.dev/",
  },
  {
    index: "003",
    title: "PixTag",
    description:
      "AWS-powered serverless image tagging and storage system with YOLO-based object detection and API-driven tag management.",
    image: "/images/pixtag.jpg",
    tags: ["AWS Lambda", "DynamoDB", "S3", "YOLO"],
    githubUrl: "#",
  },
  {
    index: "004",
    title: "MealMate",
    description:
      "Personalized diet planner app with Firebase login, Edamam API integration, and dynamic meal suggestions.",
    image: "/images/mealmate.jpg",
    tags: ["Kotlin", "Jetpack Compose", "Firebase"],
    githubUrl: "#",
  },
  {
    index: "005",
    title: "PETris",
    description:
      "Fullstack booking platform for medical imaging services built with ASP.NET MVC and MS SQL. Increased clinic revenue and efficiency.",
    image: "/images/petris.jpg",
    tags: ["C#", "ASP.NET MVC", "MS SQL"],
    githubUrl: "#",
  },
  {
    index: "006",
    title: "SRM Motor Controller",
    description:
      "Compact motor controller eliminating torque ripple and improving SRM efficiency beyond 85%. Won Best Final Year Project.",
    image: "/images/srm.jpg",
    tags: ["Embedded Systems", "Motor Control", "Hardware"],
    githubUrl: "#",
  },
  {
    index: "007",
    title: "IoT Fire Prevention",
    description:
      "Infrared sensor-based system detecting human absence near an active gas stove and alerting users to prevent fire hazards.",
    image: "/images/iot-fire.jpg",
    tags: ["IoT", "Infrared Sensors", "Python"],
    githubUrl: "#",
  },
  {
    index: "008",
    title: "Formula Bharat EV",
    description:
      "Electric vehicle for FSEV 2020 using BLDC motor and CAN bus controller. Focused on safety and performance.",
    image: "/images/formula-ev.jpg",
    tags: ["Electric Vehicles", "CAN Bus", "Embedded"],
  },
  {
    index: "009",
    title: "FMD Detection — FPGA",
    description:
      "FPGA-based system to detect Foot and Mouth Disease in cattle with image processing and sensor inputs.",
    image: "/images/fmd.jpg",
    tags: ["FPGA", "VHDL", "Image Processing"],
    githubUrl: "#",
  },
  {
    index: "010",
    title: "Chip-8 Emulator",
    description:
      "Virtual microprocessor emulator in C that runs 8-bit sprite-based games from the 70s/80s. Supports basic commands and memory operations.",
    image: "/images/chip8.jpg",
    tags: ["C", "Emulation", "Low-level Programming"],
    githubUrl: "#",
  },
]

export function Projects() {
  const [showAll, setShowAll] = useState(false)
  const visibleProjects = showAll ? projects : projects.slice(0, 3)

  return (
    <section id="projects" className="border-b border-border">
      <div className="border-b border-border px-6 md:px-12 py-3 flex items-center justify-between">
        <span className="section-label">[ 04 ] — OUTPUT</span>
        <span className="section-label">SELECTED WORK</span>
      </div>

      <div className="px-6 md:px-12 py-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 leading-tight">PROJECTS</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-px bg-border">
          {visibleProjects.map((project) => (
            <div key={project.index} className="bg-background flex flex-col">
              {/* Image */}
              <div className="relative overflow-hidden" style={{ aspectRatio: "16/9" }}>
                <Image
                  src={project.image || "/placeholder.svg"}
                  alt={project.title}
                  fill
                  className="object-cover"
                />
              </div>

              {/* Content */}
              <div className="p-6 flex flex-col flex-1 border-t border-border">
                <div className="flex items-start justify-between mb-4">
                  <span className="mono text-[0.65rem] text-muted-foreground">{project.index}</span>
                  <div className="flex gap-4">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mono text-[0.65rem] tracking-widest flex items-center gap-1 transition-colors"
                        style={{ color: "#C8FF00" }}
                        onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.color = "#F0ECE3" }}
                        onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.color = "#C8FF00" }}
                      >
                        LIVE <ArrowUpRight className="h-3 w-3" />
                      </a>
                    )}
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mono text-[0.65rem] tracking-widest text-muted-foreground hover:text-foreground transition-colors"
                      >
                        GH →
                      </a>
                    )}
                  </div>
                </div>

                <h3 className="font-bold text-base mb-3 leading-tight">{project.title}</h3>
                <p className="text-muted-foreground text-sm leading-relaxed flex-1 mb-5">
                  {project.description}
                </p>

                <div className="flex flex-wrap gap-1.5">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="mono text-[0.6rem] px-2 py-0.5 border border-border text-muted-foreground tracking-wide"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="border-t border-border mt-px pt-8">
          <button
            onClick={() => setShowAll(!showAll)}
            className="mono text-[0.65rem] tracking-widest text-muted-foreground hover:text-[#C8FF00] transition-colors"
          >
            {showAll ? "— SHOW LESS" : "+ LOAD ALL PROJECTS"}
          </button>
        </div>
      </div>
    </section>
  )
}
