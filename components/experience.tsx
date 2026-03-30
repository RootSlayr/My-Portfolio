"use client"

const roles = [
  {
    index: "01",
    company: "ROI GROWTH AGENCY",
    title: "AI Developer",
    period: "Sep 2025 — Present",
    location: "Melbourne, VIC",
    points: [
      "Built and deployed ContextIQ — ROI's proprietary multi-tenant RAG pipeline on AWS (Lambda, ECR, API Gateway, S3) for AEO.",
      "Custom Reverse HyDE chunking, bge-base embeddings, ChromaDB vector store, Gemma for generation. Per-client prompt tuning for brand voice.",
      "CloudWatch monitoring on every invocation. S3-backed prompt versioning with rollback. Queue-based scheduling with built-in failure recovery.",
      "Built GA4 + Search Console API integration to surface keyword gaps and content opportunities across client portfolios.",
      "Schema markup injection workflow deployable across any CMS. Own all infrastructure and deliverability across 100+ production sites.",
    ],
    tags: ["RAG", "AWS Lambda", "ChromaDB", "Gemma", "Python", "GA4 API"],
  },
  {
    index: "02",
    company: "BYTECHRONIX",
    title: "Android Developer",
    period: "Jul 2025 — Sep 2025",
    location: "Melbourne, VIC",
    points: [
      "Built Android applications using Kotlin and Java. Short-term volunteer role.",
    ],
    tags: ["Kotlin", "Java", "Android"],
  },
  {
    index: "03",
    company: "KAWASAKI ROBOTICS INDIA",
    title: "Junior Software Engineer — Semiconductor Division",
    period: "Nov 2022 — Jun 2023",
    location: "Coimbatore",
    points: [
      "Developed embedded firmware validation tools that reduced testing cycles by 50% (4 weeks → 2 weeks).",
      "Rewrote legacy C test tools into Python for maintainability and automation. Built regression testing, pathfinding validation, and overnight test suites.",
      "Socket programming with an AS language bridge for real-time robot tracking.",
      "Automated installation and update validation for worldwide deployment.",
    ],
    tags: ["Python", "C", "Embedded", "Socket Programming", "Automation"],
  },
  {
    index: "04",
    company: "AERA TECHNOLOGY",
    title: "Back-end Developer",
    period: "Apr 2022 — Oct 2022",
    location: "Pune",
    points: [
      "Worked on the Deployment Manager — a tool for migrating client applications between environments on Aera's Decision Cloud platform (supply chain AI).",
      "Senior engineer left mid-project. Got thrown into production issues and learned to code properly by fixing them.",
      "Resolved data duplication bugs, database query issues, and live deployment failures across client environments.",
    ],
    tags: ["Python", "SQL", "AWS", "gunicorn", "Docker"],
  },
  {
    index: "05",
    company: "DELTA ELECTRONICS INDIA",
    title: "Assistant Electrical Engineer",
    period: "Dec 2021 — Apr 2022",
    location: "India",
    points: [
      "Assembly line work for electronic devices, hands-on with product quality control and assurance. First real engineering job out of university.",
    ],
    tags: ["QA", "Electronics", "Hardware"],
  },
  {
    index: "06",
    company: "VELOCITA RACING",
    title: "Electrical Technician — Formula Bharat EV Team",
    period: "Jun 2019 — Feb 2022",
    location: "Coimbatore, Tamil Nadu",
    points: [
      "Designed and developed circuits for the team's electric vehicle for FSEV 2020. BLDC motor, CAN bus controller.",
      "Circuit design and simulation using MATLAB. Ensured electrical systems met safety, performance, and efficiency requirements.",
    ],
    tags: ["Circuit Design", "MATLAB", "BLDC", "CAN Bus", "EV Systems"],
  },
  {
    index: "07",
    company: "TEKHSOL",
    title: "IoT Intern",
    period: "Sep 2020 — Dec 2020",
    location: "Remote",
    points: [
      "Hands-on development with BLE, Arduino, and ESP8266.",
      "Final project: detecting people from low-quality footage using Siamese neural networks.",
    ],
    tags: ["IoT", "BLE", "Arduino", "ESP8266", "Neural Networks"],
  },
]

export function Experience() {
  return (
    <section id="experience" className="border-b border-border">
      <div className="border-b border-border px-6 md:px-12 py-3 flex items-center justify-between">
        <span className="section-label">[ 02 ] — EXPERIENCE</span>
        <span className="section-label">WORK HISTORY</span>
      </div>

      <div className="px-6 md:px-12 py-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 leading-tight">
          WHERE<br />I&apos;VE WORKED
        </h2>

        <div className="divide-y divide-border">
          {roles.map((role) => (
            <div key={role.index} className="py-10 grid grid-cols-12 gap-6">
              {/* Index + period */}
              <div className="col-span-12 md:col-span-3">
                <span className="mono text-[0.65rem] text-muted-foreground block mb-1">{role.index}</span>
                <p className="mono text-[0.65rem] text-muted-foreground leading-relaxed">{role.period}</p>
                <p className="mono text-[0.65rem] text-muted-foreground">{role.location}</p>
              </div>

              {/* Content */}
              <div className="col-span-12 md:col-span-9">
                <h3 className="font-bold text-lg leading-tight mb-1">{role.company}</h3>
                <p className="mono text-xs text-muted-foreground tracking-wider mb-5">{role.title}</p>

                <ul className="space-y-2 mb-6">
                  {role.points.map((point, i) => (
                    <li key={i} className="text-sm text-muted-foreground leading-relaxed flex gap-3">
                      <span className="mono text-[0.65rem] text-muted-foreground mt-0.5 shrink-0">—</span>
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5">
                  {role.tags.map((tag) => (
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
      </div>
    </section>
  )
}
