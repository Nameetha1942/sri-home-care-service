"use client"

import React from "react"
import Image from "next/image"
import { motion, Variants } from "framer-motion"
import {
  Users,
  Syringe,
  Activity,
  HeartPulse,
  Monitor,
  Droplet,
  Wind,
  ShieldCheck,
  ShieldAlert,
  Stethoscope,
  Award,
  Clock,
  ClipboardCheck,
  Phone,
  Mail,
  MapPin,
  Star,
  Check,
} from "lucide-react"

import Header from "@/components/Header"
import Footer from "@/components/Footer"
import ContactForm from "@/components/ContactForm"
import { Button } from "@/components/ui/button"
import { Card, CardContent } from "@/components/ui/card"

// Animation Variants
const fadeInUp: Variants = {
  hidden: { opacity: 0, y: 25 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
}

const staggerContainer: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.1,
    },
  },
}

// Services Config
const services = [
  {
    title: "Elderly Care",
    icon: Users,
    description: "Compassionate daily assistance, mobility support, medication management, and warm companionship tailored specifically for senior citizens.",
  },
  {
    title: "Injection (IM/SC)",
    icon: Syringe,
    description: "Safe and sterile administration of Intramuscular (IM) and Subcutaneous (SC) injections at home by certified professional nurses.",
  },
  {
    title: "Catheterization",
    icon: Activity,
    description: "Pain-free insertion, maintenance, and hygienic removal of urinary catheters at home with complete infection control protocols.",
  },
  {
    title: "Vitals Monitoring",
    icon: HeartPulse,
    description: "Consistent recording of vital health statistics: blood pressure, blood glucose, oxygen levels, pulse rate, and temperature tracking.",
  },
  {
    title: "Wound Care",
    icon: Stethoscope,
    description: "Professional surgical dressing, diabetic ulcer care, and bed sore management by nurses specialized in wound healing mechanics.",
  },
  {
    title: "Ryle's Tube Care",
    icon: ClipboardCheck,
    description: "Safe insertion and handling of nasogastric (NG) tubes. Assistance with liquid dietary intake, cleaning, and routine replacements.",
  },
  {
    title: "Emergency Care",
    icon: ShieldAlert,
    description: "Prompt response protocols, stabilization techniques, and coordination with hospitals during sudden patient emergencies.",
  },
  {
    title: "ICU Patient Care",
    icon: Monitor,
    description: "Hospital-grade ICU setup at home with ventilators, monitoring machines, and intensive care nurses monitoring 24/7.",
  },
  {
    title: "IV Cannula Insertion",
    icon: Droplet,
    description: "Pain-free insertion of Intravenous (IV) cannulas for fluid resuscitation and home-based antibiotic or medicine therapies.",
  },
  {
    title: "Tracheostomy Care",
    icon: Wind,
    description: "Suctioning, stoma cleaning, secure ties changes, and tube replacements by specialized respiratory care home nurses.",
  },
  {
    title: "Emergency Nurse Services",
    icon: ShieldCheck,
    description: "On-demand dispatch of highly skilled trauma and critical-care nurses to handle clinical emergencies in home environments.",
  },
]

// Trust Points Config
const trustPoints = [
  {
    title: "Qualified & Background Checked",
    icon: ShieldCheck,
    description: "Every caregiver undergoes rigorous clinical vetting, licensing validation, and criminal history record screening.",
  },
  {
    title: "Customized Care Pathways",
    icon: ClipboardCheck,
    description: "We align closely with your family physician to enforce personalized treatment and medicine schedules.",
  },
  {
    title: "24/7 Supervisor Support",
    icon: Clock,
    description: "Our dedicated care coordinators and nurses remain on standby around-the-clock for urgent changes.",
  },
  {
    title: "Licensed Healthcare Business",
    icon: Award,
    description: "Adhering strictly to national patient safety protocols and clinical quality control guidelines.",
  },
]

// Testimonials Config
const testimonials = [
  {
    name: "Rajesh Kumar",
    relation: "Son of Patient (HSR Layout)",
    stars: 5,
    text: "Sri Home Care Service was a blessing for us. They provided excellent ICU care at home for my father post-discharge. The nurse was extremely skilled in tracheostomy care and managed everything with extreme hygiene and love.",
  },
  {
    name: "Priya Venkat",
    relation: "Granddaughter of Patient (Bannerghatta Road)",
    stars: 5,
    text: "I highly recommend Sri Home Care Service for elderly care. The caregiver assigned to my grandmother is so friendly, punctual, and helpful with her daily medicines, walk assistance, and vitals tracking. Thank you!",
  },
  {
    name: "Anand Naik",
    relation: "Son of Patient (Electronic City)",
    stars: 5,
    text: "We needed regular injection administration and wound care for my mother after her knee surgery. The nurse was very professional, gentle, and always arrived on time. She made the recovery period completely stress-free.",
  },
]

export default function Home() {
  const handleCTASelect = (serviceName: string) => {
    // Scroll to contact form
    const el = document.getElementById("contact")
    if (el) {
      const headerOffset = 80
      const elementPosition = el.getBoundingClientRect().top
      const offsetPosition = elementPosition + window.scrollY - headerOffset
      window.scrollTo({
        top: offsetPosition,
        behavior: "smooth",
      })
    }

    // Trigger form preselection custom event
    const event = new CustomEvent("preselect-service", { detail: serviceName })
    window.dispatchEvent(event)
  }

  return (
    <>
      <Header />

      <main className="flex-grow pt-24 overflow-x-hidden">
        
        {/* HERO SECTION */}
        <section
          id="hero"
          className="relative min-h-[85vh] flex items-center bg-radial-[at_75%_25%] from-primary-light via-white to-white"
        >
          <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center py-16">
            
            {/* Hero Text */}
            <motion.div
              initial="hidden"
              animate="visible"
              variants={fadeInUp}
              className="flex flex-col text-center lg:text-left"
            >
              <div className="inline-flex items-center gap-2 bg-white border border-border px-4 py-2 rounded-full text-sm font-semibold text-primary shadow-xs w-fit mx-auto lg:mx-0 mb-6">
                <span className="text-base">🛡️</span> Registered & Certified Home Nursing
              </div>
              <h1 className="text-4xl md:text-5xl lg:text-6xl tracking-tight leading-tight mb-4 font-headings">
                Sri Home Care Service
              </h1>
              <p className="text-lg md:text-xl lg:text-2xl text-primary font-medium italic mb-6">
                &ldquo;Caring for you, where you feel most comfortable—at home.&rdquo;
              </p>
              <p className="text-base md:text-lg text-gray mb-8 max-w-lg mx-auto lg:mx-0">
                Providing professional, compassionate, and 24/7 personalized healthcare services across Bangalore directly to your doorstep.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <a href="tel:8073650186" className="inline-block">
                  <Button className="w-full sm:w-auto text-base py-6 px-8 rounded-xl font-bold cursor-pointer">
                    <Phone className="w-5 h-5 fill-current mr-2" />
                    Call Now: 8073650186
                  </Button>
                </a>
                <Button
                  variant="outline"
                  className="text-base py-6 px-8 rounded-xl font-bold cursor-pointer"
                  onClick={() => handleCTASelect("")}
                >
                  Book a Consultation
                </Button>
              </div>

              {/* Trust markers */}
              <div className="grid grid-cols-3 gap-6 border-t border-border/80 mt-12 pt-8 max-w-md mx-auto lg:mx-0">
                <div>
                  <h4 className="text-2xl md:text-3xl font-extrabold text-primary">24/7</h4>
                  <p className="text-xs text-gray font-semibold mt-1">Emergency Support</p>
                </div>
                <div>
                  <h4 className="text-2xl md:text-3xl font-extrabold text-primary">100%</h4>
                  <p className="text-xs text-gray font-semibold mt-1">Vetted Caregivers</p>
                </div>
                <div>
                  <h4 className="text-2xl md:text-3xl font-extrabold text-primary">Bangalore</h4>
                  <p className="text-xs text-gray font-semibold mt-1">Wide Dispatch</p>
                </div>
              </div>
            </motion.div>

            {/* Hero Visuals */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, ease: "easeOut", delay: 0.15 }}
              className="relative w-full max-w-[500px] lg:max-w-none mx-auto"
            >
              {/* Floating Badge 1 */}
              <div className="absolute top-8 -left-6 md:-left-12 bg-white shadow-xl rounded-2xl p-4 flex items-center gap-3 z-10 border border-slate-50 animate-bounce [animation-duration:8s]">
                <div className="bg-primary-light text-primary p-2 rounded-full">
                  <HeartPulse className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray font-medium">Experienced Staff</p>
                  <p className="text-sm font-bold text-dark">Certified Clinicians</p>
                </div>
              </div>

              {/* Floating Badge 2 */}
              <div className="absolute bottom-12 -right-6 bg-white shadow-xl rounded-2xl p-4 flex items-center gap-3 z-10 border border-slate-50 animate-bounce [animation-duration:8s] [animation-delay:-4s]">
                <div className="bg-secondary-light text-secondary p-2 rounded-full">
                  <Users className="w-6 h-6" />
                </div>
                <div>
                  <p className="text-xs text-gray font-medium">Compassionate Care</p>
                  <p className="text-sm font-bold text-dark">Family-First Service</p>
                </div>
              </div>

              {/* Main Image Container */}
              <div className="relative rounded-2xl overflow-hidden shadow-2xl bg-white border border-border/10">
                <Image
                  src="/caregiver_patient.jpg"
                  alt="Compassionate female caregiver nursing elderly patient in a warm Bangalore home environment"
                  width={600}
                  height={400}
                  className="w-full h-auto object-cover aspect-3/2 hover:scale-[1.02] transition-transform duration-500"
                  priority
                />
              </div>
              <div className="absolute -bottom-4 -right-4 w-full h-full border-3 border-secondary rounded-2xl -z-10" />
            </motion.div>

          </div>
        </section>

        {/* STATS BAR */}
        <section className="bg-primary text-white py-12 relative z-10 shadow-lg">
          <div className="container mx-auto px-6 grid grid-cols-2 lg:grid-cols-4 gap-8">
            <div className="flex items-center gap-4">
              <div className="bg-white/10 text-white p-3.5 rounded-2xl text-2xl">🏥</div>
              <div>
                <h4 className="text-2xl md:text-3xl font-extrabold text-white">10+</h4>
                <p className="text-xs md:text-sm text-primary-light">Combined Experience</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-white/10 text-white p-3.5 rounded-2xl text-2xl">❤️</div>
              <div>
                <h4 className="text-2xl md:text-3xl font-extrabold text-white">1500+</h4>
                <p className="text-xs md:text-sm text-primary-light">Happy Patient Families</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-white/10 text-white p-3.5 rounded-2xl text-2xl">👩‍⚕️</div>
              <div>
                <h4 className="text-2xl md:text-3xl font-extrabold text-white">50+</h4>
                <p className="text-xs md:text-sm text-primary-light">Certified Caregivers</p>
              </div>
            </div>
            <div className="flex items-center gap-4">
              <div className="bg-white/10 text-white p-3.5 rounded-2xl text-2xl">⭐</div>
              <div>
                <h4 className="text-2xl md:text-3xl font-extrabold text-white">4.9/5</h4>
                <p className="text-xs md:text-sm text-primary-light">Google Rating Average</p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICES SECTION */}
        <section id="services" className="section-padding bg-slate-50/50">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block text-xs uppercase font-bold tracking-wider text-primary bg-primary-light px-4 py-1.5 rounded-full mb-3">
                Our Professional Services
              </span>
              <h2 className="text-3xl md:text-4xl font-headings font-bold mb-4">
                Specialized Home Healthcare We Provide
              </h2>
              <p className="text-gray text-base md:text-lg">
                From critical post-operative nursing to daily elderly assistance, our certified nursing team delivers hospital-grade clinical care inside your comfortable home.
              </p>
            </div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "0px 0px -100px 0px" }}
              variants={staggerContainer}
              className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
            >
              {services.map((service) => {
                const IconComponent = service.icon
                return (
                  <motion.div key={service.title} variants={fadeInUp}>
                    <Card className="h-full flex flex-col justify-between p-8 group border border-border/60">
                      <div>
                        <div className="bg-primary-light text-primary w-16 h-16 rounded-xl flex items-center justify-center mb-6 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                          <IconComponent className="w-8 h-8" />
                        </div>
                        <h3 className="font-headings font-bold text-xl mb-3 text-dark group-hover:text-primary transition-colors">
                          {service.title}
                        </h3>
                        <p className="text-gray text-sm md:text-base leading-relaxed mb-6">
                          {service.description}
                        </p>
                      </div>
                      <button
                        onClick={() => handleCTASelect(service.title)}
                        className="text-primary hover:text-secondary font-headings font-bold text-sm text-left inline-flex items-center gap-1.5 transition-colors cursor-pointer group-hover:gap-2"
                      >
                        Inquire Service &rarr;
                      </button>
                    </Card>
                  </motion.div>
                )
              })}
            </motion.div>
          </div>
        </section>

        {/* ABOUT US SECTION */}
        <section id="about" className="section-padding bg-white">
          <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            
            {/* About Visual */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="relative"
            >
              <div className="relative rounded-2xl overflow-hidden shadow-2xl border border-border/10 bg-slate-50">
                <Image
                  src="/caregiver_patient.jpg"
                  alt="Friendly healthcare assistant comforting a happy elderly person at their home in Bangalore"
                  width={600}
                  height={550}
                  className="w-full h-auto object-cover aspect-1.1/1"
                  loading="lazy"
                />
                
                {/* Years badge */}
                <div className="absolute bottom-6 left-6 bg-secondary text-white p-5 rounded-2xl shadow-xl flex flex-col items-center justify-center min-w-[130px] border border-white/10">
                  <span className="text-3xl font-extrabold font-headings leading-none mb-1">10+</span>
                  <span className="text-[0.65rem] font-bold uppercase tracking-wider text-center">
                    Years Quality Care
                  </span>
                </div>
              </div>
            </motion.div>

            {/* About Text */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.7 }}
              className="flex flex-col"
            >
              <span className="inline-block text-xs uppercase font-bold tracking-wider text-primary bg-primary-light px-4 py-1.5 rounded-full mb-3 w-fit">
                Dedicated & Compassionate
              </span>
              <h2 className="text-3xl md:text-4xl font-headings font-bold mb-6">
                About Sri Home Care Service
              </h2>
              <p className="text-gray text-base md:text-lg leading-relaxed mb-8">
                &ldquo;We are dedicated to providing compassionate, professional, and personalized home healthcare services that help individuals receive quality care in the comfort of their own homes. Our team of qualified nurses, caregivers, and healthcare professionals is committed to improving the health, independence, and well-being of every patient.&rdquo;
              </p>

              {/* Point lists */}
              <div className="space-y-4 mb-8">
                <div className="flex gap-4">
                  <div className="bg-secondary-light text-secondary w-6 h-6 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="font-headings font-bold text-base text-dark">Certified Professionals Only</h4>
                    <p className="text-sm text-gray mt-0.5">We conduct rigorous medical credentials checking and criminal record audits.</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <div className="bg-secondary-light text-secondary w-6 h-6 rounded-full flex items-center justify-center mt-1 flex-shrink-0">
                    <Check className="w-4 h-4 stroke-[3]" />
                  </div>
                  <div>
                    <h4 className="font-headings font-bold text-base text-dark">Personalized Care Planning</h4>
                    <p className="text-sm text-gray mt-0.5">Custom therapeutic and clinical timetables built in sync with your family doctor.</p>
                  </div>
                </div>
              </div>

              {/* staff badge */}
              <div className="flex items-center gap-4 bg-slate-50 border border-border p-5 rounded-2xl">
                <div className="text-3xl">🛡️</div>
                <div>
                  <h5 className="font-headings font-bold text-dark text-sm">Fully Licensed & Certified Care</h5>
                  <p className="text-xs text-gray mt-0.5">Adhering strictly to standard patient protection and medical control protocols.</p>
                </div>
              </div>
            </motion.div>

          </div>
        </section>

        {/* WHY CHOOSE US */}
        <section id="why-choose-us" className="section-padding bg-slate-50/50">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block text-xs uppercase font-bold tracking-wider text-primary bg-primary-light px-4 py-1.5 rounded-full mb-3">
                Our Core Strengths
              </span>
              <h2 className="text-3xl md:text-4xl font-headings font-bold mb-4">
                Why Bangalore Families Choose Us
              </h2>
              <p className="text-gray text-base">
                We prioritize trust, technical healthcare precision, and emotional companionship to give you complete peace of mind.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              {trustPoints.map((point) => {
                const IconComponent = point.icon
                return (
                  <Card key={point.title} className="p-8 border border-border/60">
                    <div className="text-secondary mb-6 inline-block">
                      <IconComponent className="w-10 h-10" />
                    </div>
                    <h3 className="font-headings font-bold text-lg mb-3 text-dark">
                      {point.title}
                    </h3>
                    <p className="text-sm text-gray leading-relaxed">
                      {point.description}
                    </p>
                  </Card>
                )
              })}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section id="testimonials" className="section-padding bg-white">
          <div className="container mx-auto px-6">
            <div className="text-center max-w-2xl mx-auto mb-16">
              <span className="inline-block text-xs uppercase font-bold tracking-wider text-primary bg-primary-light px-4 py-1.5 rounded-full mb-3">
                Heartwarming Client Stories
              </span>
              <h2 className="text-3xl md:text-4xl font-headings font-bold mb-4">
                What Our Patient Families Say
              </h2>
              <p className="text-gray text-base">
                Read verified reviews from families in Bangalore who trust our team with their loved ones&apos; health and recovery.
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {testimonials.map((testi, i) => (
                <Card key={i} className="flex flex-col justify-between p-8 border border-border/60">
                  <div>
                    {/* Stars */}
                    <div className="flex gap-1 mb-6 text-amber-500">
                      {[...Array(testi.stars)].map((_, idx) => (
                        <Star key={idx} className="w-4 h-4 fill-current" />
                      ))}
                    </div>
                    <p className="text-gray text-sm md:text-base leading-relaxed italic mb-8">
                      &ldquo;{testi.text}&rdquo;
                    </p>
                  </div>
                  
                  <div className="flex items-center gap-4 pt-6 border-t border-border/60">
                    <div className="bg-primary-light text-primary font-headings font-bold text-base w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                      {testi.name.split(" ").map(w => w[0]).join("")}
                    </div>
                    <div>
                      <h4 className="font-headings font-bold text-dark text-sm">{testi.name}</h4>
                      <p className="text-xs text-gray-light mt-0.5">{testi.relation}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
        <section id="contact" className="section-padding bg-slate-50/50">
          <div className="container mx-auto px-6 grid grid-cols-1 lg:grid-cols-2 gap-16">
            
            {/* Info & Map Column */}
            <div className="flex flex-col">
              <span className="inline-block text-xs uppercase font-bold tracking-wider text-primary bg-primary-light px-4 py-1.5 rounded-full mb-3 w-fit">
                Reach Us Instantly
              </span>
              <h2 className="text-3xl md:text-4xl font-headings font-bold mb-4">
                Get In Touch With Our Care Team
              </h2>
              <p className="text-gray text-base mb-8">
                Have questions or need immediate home care booking? Contact us today. Our supervisor will coordinate with you to assign the best caregiver.
              </p>

              {/* Direct links */}
              <div className="space-y-4 mb-8">
                
                <a
                  href="tel:8073650186"
                  className="flex items-center gap-5 bg-white border border-border p-5 rounded-2xl hover:border-primary hover:bg-primary-light/10 transition-colors"
                >
                  <div className="bg-primary-light text-primary w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Phone className="w-5 h-5 fill-current" />
                  </div>
                  <div>
                    <p className="text-xs text-gray uppercase font-semibold tracking-wider">Call Our Care Coordinator</p>
                    <p className="font-headings font-bold text-dark text-lg md:text-xl mt-0.5">8073650186</p>
                  </div>
                </a>

                <a
                  href="mailto:srikutty400@gmail.com"
                  className="flex items-center gap-5 bg-white border border-border p-5 rounded-2xl hover:border-primary hover:bg-primary-light/10 transition-colors"
                >
                  <div className="bg-primary-light text-primary w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray uppercase font-semibold tracking-wider">Email Us Directly</p>
                    <p className="font-headings font-bold text-dark text-base md:text-lg mt-0.5">srikutty400@gmail.com</p>
                  </div>
                </a>

                <div className="flex items-center gap-5 bg-white border border-border p-5 rounded-2xl">
                  <div className="bg-primary-light text-primary w-12 h-12 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <p className="text-xs text-gray uppercase font-semibold tracking-wider">Office Location</p>
                    <address className="not-italic font-semibold text-dark text-sm md:text-base mt-0.5">
                      Hulimavu Lake Road, Krishna Layout, Bangalore, Karnataka, 560076
                    </address>
                  </div>
                </div>

              </div>

              {/* Responsive Iframe Map */}
              <div className="rounded-2xl overflow-hidden shadow-md border border-border h-[250px] relative">
                <iframe
                  src="https://maps.google.com/maps?q=Hulimavu%20Lake%20Road,%20Krishna%20Layout,%20Bangalore,%20Karnataka,%20560076&t=&z=14&ie=UTF8&iwloc=&output=embed"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  title="Sri Home Care Service Bangalore Location Map"
                />
              </div>
            </div>

            {/* Validation Form Column */}
            <div>
              <ContactForm />
            </div>

          </div>
        </section>

      </main>

      <Footer />
    </>
  )
}
