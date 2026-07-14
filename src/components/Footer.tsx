import React from "react"
import { Phone, Mail, MapPin, HeartPulse } from "lucide-react"

export default function Footer() {
  const currentYear = new Date().getFullYear()

  const handleFooterLinkClick = (id: string) => {
    if (typeof window !== "undefined") {
      const el = document.getElementById(id)
      if (el) {
        const headerOffset = 80
        const elementPosition = el.getBoundingClientRect().top
        const offsetPosition = elementPosition + window.scrollY - headerOffset
        window.scrollTo({
          top: offsetPosition,
          behavior: "smooth",
        })
      }
    }
  }

  return (
    <footer className="bg-dark text-slate-400 pt-16 border-t-4 border-primary">
      <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 pb-16">
        
        {/* Company Bio */}
        <div className="flex flex-col gap-5">
          <div className="flex items-center gap-2 text-white font-extrabold text-xl font-headings">
            <div className="bg-white/10 text-white p-2 rounded-xl">
              <HeartPulse className="w-5 h-5" />
            </div>
            <span>
              Sri Home <span className="text-secondary font-bold">Care</span>
            </span>
          </div>
          <p className="text-sm leading-relaxed text-slate-400">
            Professional, compassionate, and registered at-home nursing and elderly care services in Bangalore. Caring for your loved ones right in their comfort zone.
          </p>
          <div className="flex items-center gap-3 bg-white/5 border-l-3 border-secondary p-3.5 rounded-r-lg text-white">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-secondary opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-secondary"></span>
            </span>
            <span className="text-xs md:text-sm font-semibold">Need Immediate Care? Call: 8073650186</span>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-white font-bold font-headings text-lg mb-6 relative pb-3 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[2.5px] after:bg-secondary">
            Navigation
          </h4>
          <ul className="flex flex-col gap-3.5 text-sm">
            <li>
              <a href="#hero" className="hover:text-white hover:pl-1 transition-all">
                Home Base
              </a>
            </li>
            <li>
              <a href="#about" className="hover:text-white hover:pl-1 transition-all">
                About Our Mission
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-white hover:pl-1 transition-all">
                Our Core Services
              </a>
            </li>
            <li>
              <a href="#why-choose-us" className="hover:text-white hover:pl-1 transition-all">
                Why Families Choose Us
              </a>
            </li>
            <li>
              <a href="#testimonials" className="hover:text-white hover:pl-1 transition-all">
                Patient Reviews
              </a>
            </li>
            <li>
              <a href="#contact" className="hover:text-white hover:pl-1 transition-all">
                Contact & Location Map
              </a>
            </li>
          </ul>
        </div>

        {/* Services shortcut */}
        <div>
          <h4 className="text-white font-bold font-headings text-lg mb-6 relative pb-3 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[2.5px] after:bg-secondary">
            Primary Services
          </h4>
          <ul className="flex flex-col gap-3.5 text-sm">
            <li>
              <a href="#services" className="hover:text-white hover:pl-1 transition-all">
                Elderly & Geriatric Assistance
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-white hover:pl-1 transition-all">
                ICU Clinical Setup at Home
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-white hover:pl-1 transition-all">
                Intramuscular Injection
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-white hover:pl-1 transition-all">
                Surgical Wound & Ulcer Care
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-white hover:pl-1 transition-all">
                Vitals Monitoring & Logsheets
              </a>
            </li>
            <li>
              <a href="#services" className="hover:text-white hover:pl-1 transition-all">
                Emergency Nurse Dispatch
              </a>
            </li>
          </ul>
        </div>

        {/* Full Contact plain text */}
        <div>
          <h4 className="text-white font-bold font-headings text-lg mb-6 relative pb-3 after:absolute after:bottom-0 after:left-0 after:w-10 after:h-[2.5px] after:bg-secondary">
            Contact Details
          </h4>
          <div className="flex flex-col gap-4 text-sm">
            <p className="text-white font-semibold font-headings">Sri Home Care Service</p>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-secondary flex-shrink-0 mt-0.5" />
              <address className="not-italic leading-relaxed">
                Hulimavu Lake Road, Krishna Layout, Bangalore, Karnataka, 560076
              </address>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-secondary flex-shrink-0" />
              <a href="tel:8073650186" className="text-white hover:text-secondary font-bold">
                8073650186
              </a>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-secondary flex-shrink-0" />
              <a href="mailto:srikutty400@gmail.com" className="hover:text-white">
                srikutty400@gmail.com
              </a>
            </div>
          </div>
        </div>

      </div>

      {/* Copyright */}
      <div className="bg-[#0b0f19] py-6 border-t border-white/5 text-center text-xs">
        <div className="container mx-auto px-6 flex flex-col md:flex-row justify-between items-center gap-4 text-slate-500">
          <p>&copy; {currentYear} Sri Home Care Service. All Rights Reserved. Fully Certified Healthcare Services in Bangalore.</p>
          <p>Local SEO Optimized. Developed for Trust & Compassionate Patient Care.</p>
        </div>
      </div>
    </footer>
  )
}
