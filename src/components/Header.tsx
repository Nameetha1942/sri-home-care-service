"use client"

import React, { useState, useEffect } from "react"
import Link from "next/link"
import { Phone, Menu, X, HeartPulse } from "lucide-react"
import { Button } from "@/components/ui/button"
import { cn } from "@/lib/utils"

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState("hero")

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20)

      // Active Section Highlight Logic
      const sections = ["hero", "about", "services", "why-choose-us", "testimonials", "contact"]
      const scrollPosition = window.scrollY + 120

      for (const sectionId of sections) {
        const el = document.getElementById(sectionId)
        if (el) {
          const top = el.offsetTop
          const height = el.offsetHeight
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(sectionId)
            break
          }
        }
      }
    }

    window.addEventListener("scroll", handleScroll)
    handleScroll() // Trigger once on mount
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  const navLinks = [
    { label: "Home", href: "#hero", id: "hero" },
    { label: "About", href: "#about", id: "about" },
    { label: "Services", href: "#services", id: "services" },
    { label: "Why Choose Us", href: "#why-choose-us", id: "why-choose-us" },
    { label: "Reviews", href: "#testimonials", id: "testimonials" },
    { label: "Contact", href: "#contact", id: "contact" },
  ]

  const handleLinkClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault()
    setIsMenuOpen(false)
    const targetId = href.replace("#", "")
    const targetElement = document.getElementById(targetId)
    if (targetElement) {
      const headerOffset = 80
      const elementPosition = targetElement.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.scrollY - headerOffset
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }
  }

  return (
    <header
      className={cn(
        "fixed top-0 left-0 w-full z-50 transition-all duration-300 border-b border-border/20 bg-white/95 backdrop-blur-md",
        isScrolled ? "shadow-md py-2" : "py-4"
      )}
    >
      <div className="container mx-auto px-6 flex items-center justify-between h-16">
        {/* Logo */}
        <Link
          href="#hero"
          onClick={(e) => handleLinkClick(e, "#hero")}
          className="flex items-center gap-2 text-dark font-extrabold text-xl md:text-2xl font-headings hover:opacity-90"
        >
          <div className="bg-primary-light text-primary p-2 rounded-xl transition-transform hover:scale-105 hover:rotate-3">
            <HeartPulse className="w-6 h-6 stroke-[2.5]" />
          </div>
          <span>
            Sri Home <span className="text-primary font-bold">Care</span>
          </span>
        </Link>

        {/* Desktop Nav links */}
        <nav className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={cn(
                "relative font-headings font-semibold text-[0.95rem] transition-colors py-2 cursor-pointer hover:text-primary",
                activeSection === link.id ? "text-primary" : "text-gray"
              )}
            >
              {link.label}
              {activeSection === link.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2.5px] bg-primary rounded-full" />
              )}
            </a>
          ))}
        </nav>

        {/* Action Buttons */}
        <div className="flex items-center gap-3">
          <a href="tel:8073650186" className="inline-block">
            <Button variant="phone" size="sm" className="hidden sm:flex font-semibold">
              <Phone className="w-4 h-4 fill-current mr-2 animate-bounce" />
              8073650186
            </Button>
            <Button variant="phone" size="icon" className="flex sm:hidden" aria-label="Call Now">
              <Phone className="w-4 h-4 fill-current" />
            </Button>
          </a>

          {/* Mobile Nav Toggle */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="p-2 lg:hidden text-dark hover:bg-gray-100 rounded-xl transition-colors cursor-pointer"
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Nav Menu Drawer */}
      <div
        className={cn(
          "lg:hidden fixed left-0 right-0 bg-white border-b border-border shadow-lg overflow-hidden transition-all duration-300 ease-in-out",
          isMenuOpen ? "top-[73px] max-h-screen opacity-100 py-6" : "top-[73px] max-h-0 opacity-0 pointer-events-none"
        )}
      >
        <div className="container mx-auto px-6 flex flex-col gap-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={(e) => handleLinkClick(e, link.href)}
              className={cn(
                "font-headings font-bold text-lg py-3 text-center border-b border-slate-50 last:border-0 rounded-lg hover:bg-slate-50 transition-colors",
                activeSection === link.id ? "text-primary bg-primary-light/30" : "text-gray"
              )}
            >
              {link.label}
            </a>
          ))}
        </div>
      </div>
    </header>
  )
}
