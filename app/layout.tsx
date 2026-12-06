import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import type React from "react"
import "./globals.css"

const display = localFont({
  src: "./fonts/archivo-narrow-latin.woff2",
  weight: "400 700",
  variable: "--font-display",
  display: "swap",
})

const sans = localFont({
  src: "./fonts/archivo-latin.woff2",
  weight: "100 900",
  variable: "--font-sans",
  display: "swap",
})

const mono = localFont({
  src: "./fonts/jetbrains-mono-latin.woff2",
  weight: "100 800",
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://achida.net"),
  title: {
    default: "Anirudh Chidambaram | AI & Full-Stack Engineer | ACHIDA",
    template: "%s | ACHIDA",
  },
  description:
    "Anirudh Chidambaram, an AI and full-stack engineer building agentic systems and production RAG on AWS, with a background in backend, embedded and electrical engineering.",
  alternates: { canonical: "/" },
  authors: [{ name: "Anirudh Chidambaram", url: "https://achida.net" }],
  creator: "Anirudh Chidambaram",
  openGraph: {
    title: "Anirudh Chidambaram | AI & Full-Stack Engineer | ACHIDA",
    description:
      "Agentic systems, production RAG, AWS cloud and security, from an engineer who started in electrical hardware.",
    url: "/",
    siteName: "ACHIDA",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anirudh Chidambaram | AI & Full-Stack Engineer | ACHIDA",
    description:
      "Agentic systems, production RAG, AWS cloud and security, from an engineer who started in electrical hardware.",
  },
}

export const viewport: Viewport = {
  colorScheme: "light",
  themeColor: "#0F4A3C",
}

const structuredData = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Person",
      "@id": "https://achida.net/#anirudh",
      name: "Anirudh Chidambaram",
      alternateName: "ACHIDA",
      url: "https://achida.net",
      image: "https://achida.net/images/me.jpg",
      jobTitle: "AI & Full-Stack Engineer",
      homeLocation: { "@type": "Place", name: "Melbourne, Australia" },
      alumniOf: {
        "@type": "CollegeOrUniversity",
        name: "Monash University",
        url: "https://www.monash.edu/",
      },
      sameAs: [
        "https://github.com/RootSlayr",
        "https://www.linkedin.com/in/anirudh-chida/",
      ],
      knowsAbout: [
        "Artificial intelligence",
        "Retrieval-augmented generation",
        "Backend systems",
        "Embedded systems",
        "Robotics",
        "Computer vision",
        "Electrical engineering",
      ],
    },
    {
      "@type": "ProfilePage",
      "@id": "https://achida.net/#profile",
      url: "https://achida.net",
      name: "Anirudh Chidambaram | ACHIDA",
      mainEntity: { "@id": "https://achida.net/#anirudh" },
    },
  ],
}

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${display.variable} ${sans.variable} ${mono.variable}`}>
      <body>
        <a className="skip-link" href="#main-content">
          Skip to content
        </a>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(structuredData).replace(/</g, "\\u003c"),
          }}
        />
        {children}
      </body>
    </html>
  )
}
