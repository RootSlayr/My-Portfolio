"use client"

const skills = [
  {
    index: "01",
    category: "AI / ML",
    items: ["RAG Pipelines", "LLM Systems", "ChromaDB", "Vector Databases", "bge-base Embeddings", "HyDE Chunking", "Gemma", "Prompt Engineering"],
  },
  {
    index: "02",
    category: "FRONTEND",
    items: ["HTML/CSS", "JavaScript", "React", "Next.js", "TypeScript", "Tailwind CSS", "Jetpack Compose"],
  },
  {
    index: "03",
    category: "BACKEND",
    items: ["Python", "Django", "Flask", "Node.js", "Express", "REST APIs", "AWS Lambda"],
  },
  {
    index: "04",
    category: "MOBILE",
    items: ["Kotlin", "Java", "Android Studio", "Jetpack Compose", "React Native", "Firebase"],
  },
  {
    index: "05",
    category: "DATA / CLOUD",
    items: ["SQL", "PostgreSQL", "MySQL", "MongoDB", "DynamoDB", "Redis", "Prisma", "AWS S3", "AWS ECR", "API Gateway", "CloudWatch"],
  },
  {
    index: "06",
    category: "DEVOPS",
    items: ["Git", "Docker", "CI/CD", "Kubernetes", "AWS", "Azure", "Vercel", "Oracle Cloud", "gunicorn"],
  },
  {
    index: "07",
    category: "SYSTEMS",
    items: ["C", "C++", "Java", "C#", "Assembly", "Networking", "Embedded Systems", "Socket Programming", "MATLAB"],
  },
]

export function Skills() {
  return (
    <section id="skills" className="border-b border-border">
      <div className="border-b border-border px-6 md:px-12 py-3 flex items-center justify-between">
        <span className="section-label">[ 03 ] — SYSTEMS</span>
        <span className="section-label">TECHNICAL STACK</span>
      </div>

      <div className="px-6 md:px-12 py-16">
        <h2 className="text-4xl md:text-5xl font-bold mb-12 leading-tight">
          SKILLS &<br />EXPERTISE
        </h2>

        <div className="divide-y divide-border">
          {skills.map((skill) => (
            <div key={skill.index} className="py-6 grid grid-cols-12 gap-4 items-start">
              <span className="mono text-[0.65rem] text-muted-foreground col-span-1 pt-0.5">
                {skill.index}
              </span>
              <h3 className="mono text-xs font-bold tracking-widest text-foreground col-span-3 md:col-span-2 pt-0.5">
                {skill.category}
              </h3>
              <div className="col-span-8 md:col-span-9 flex flex-wrap gap-2">
                {skill.items.map((item) => (
                  <span
                    key={item}
                    className="mono text-[0.65rem] px-2 py-1 border border-border text-muted-foreground tracking-wide"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
