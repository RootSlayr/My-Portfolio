"use client"

import type React from "react"
import { useState } from "react"
import { ArrowUpRight } from "lucide-react"
import emailjs from "emailjs-com"

emailjs.init("bhi0ydvKNR5nz3gAj")

const inputClass =
  "w-full bg-transparent border border-border px-4 py-3 text-sm text-foreground placeholder:text-muted-foreground focus:outline-none focus:border-[#C8FF00] transition-colors mono"

export function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  })

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    emailjs
      .send(
        process.env.SERVICE_ID!,
        process.env.TEMPLATE_ID!,
        formData,
        process.env.PUBLIC_KEY!
      )
      .then(
        () => {
          alert("Message sent.")
          setFormData({ name: "", email: "", subject: "", message: "" })
        },
        (error) => {
          console.error("FAILED...", error)
          alert("Failed to send. Please email directly.")
        }
      )
  }

  return (
    <section id="contact" className="border-b border-border">
      <div className="border-b border-border px-6 md:px-12 py-3 flex items-center justify-between">
        <span className="section-label">[ 06 ] — CONNECT</span>
        <span className="section-label">INITIATE CONTACT</span>
      </div>

      <div className="px-6 md:px-12 py-16 grid md:grid-cols-3 gap-16">
        {/* Contact info */}
        <div>
          <h2 className="text-4xl font-bold mb-12 leading-tight">
            GET IN<br />TOUCH
          </h2>

          <div className="space-y-8">
            <div>
              <span className="section-label block mb-2">MAIL</span>
              <a
                href="mailto:anirudh.chida@gmail.com"
                className="text-sm text-foreground hover:text-[#C8FF00] transition-colors flex items-center gap-1"
              >
                anirudh.chida@gmail.com <ArrowUpRight className="h-3 w-3" />
              </a>
            </div>
            <div>
              <span className="section-label block mb-2">PHONE</span>
              <a
                href="tel:+61478478494"
                className="text-sm text-foreground hover:text-[#C8FF00] transition-colors"
              >
                +61 478 478 494
              </a>
            </div>
            <div>
              <span className="section-label block mb-2">LOCATION</span>
              <p className="text-sm text-foreground">Melbourne, VIC, AU</p>
            </div>
          </div>
        </div>

        {/* Form */}
        <div className="md:col-span-2">
          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <label htmlFor="name" className="section-label block mb-2">NAME</label>
                <input
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="John Doe"
                  required
                  className={inputClass}
                />
              </div>
              <div>
                <label htmlFor="email" className="section-label block mb-2">EMAIL</label>
                <input
                  id="email"
                  name="email"
                  type="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="john@example.com"
                  required
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="subject" className="section-label block mb-2">SUBJECT</label>
              <input
                id="subject"
                name="subject"
                value={formData.subject}
                onChange={handleChange}
                placeholder="Project Inquiry"
                required
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="message" className="section-label block mb-2">MESSAGE</label>
              <textarea
                id="message"
                name="message"
                value={formData.message}
                onChange={handleChange}
                placeholder="Tell me about your project..."
                rows={7}
                required
                className={`${inputClass} resize-none`}
              />
            </div>

            <button
              type="submit"
              className="mono px-8 py-3 text-xs font-bold tracking-widest transition-colors"
              style={{ backgroundColor: "#C8FF00", color: "#060606" }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "#F0ECE3" }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLElement).style.backgroundColor = "#C8FF00" }}
            >
              SEND MESSAGE →
            </button>
          </form>
        </div>
      </div>
    </section>
  )
}
