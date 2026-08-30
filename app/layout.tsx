import type { Metadata, Viewport } from "next"
import localFont from "next/font/local"
import type React from "react"
import "./globals.css"

const sans = localFont({
  src: "./fonts/ibm-plex-sans-latin.woff2",
  weight: "100 700",
  variable: "--font-sans",
  display: "swap",
})

const mono = localFont({
  src: [
    { path: "./fonts/ibm-plex-mono-regular-latin.woff2", weight: "400" },
    { path: "./fonts/ibm-plex-mono-medium-latin.woff2", weight: "500" },
    { path: "./fonts/ibm-plex-mono-semibold-latin.woff2", weight: "600" },
  ],
  variable: "--font-mono",
  display: "swap",
})

export const metadata: Metadata = {
  metadataBase: new URL("https://achida.net"),
  title: {
    default: "Anirudh Chidambaram | Engineer, Builder, Researcher | ACHIDA",
    template: "%s | ACHIDA",
  },
  description:
    "The portfolio of Anirudh Chidambaram, an engineer building across AI, backend systems, embedded devices, and electrical engineering.",
  alternates: { canonical: "/" },
  authors: [{ name: "Anirudh Chidambaram", url: "https://achida.net" }],
  creator: "Anirudh Chidambaram",
  openGraph: {
    title: "Anirudh Chidambaram | Engineer, Builder, Researcher | ACHIDA",
    description:
      "AI, software systems, embedded devices, and the engineering required to make them work.",
    url: "/",
    siteName: "ACHIDA",
    type: "profile",
  },
  twitter: {
    card: "summary_large_image",
    title: "Anirudh Chidambaram | Engineer, Builder, Researcher | ACHIDA",
    description:
      "AI, software systems, embedded devices, and the engineering required to make them work.",
  },
}

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#050806",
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
      jobTitle: "AI Developer",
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
    <html lang="en" className={`${sans.variable} ${mono.variable}`}>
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
