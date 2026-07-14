import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Sri Home Care Service | Home Nursing & Elderly Care in Bangalore",
  description: "Sri Home Care Service provides compassionate, professional, and personalized home healthcare, nursing, and elderly care in Bangalore. Call 8073650186 for 24/7 certified nursing support.",
  keywords: "home nursing Bangalore, elderly care Bangalore, Sri Home Care Service, medical services at home Bangalore, nurse at home Bangalore, Hulimavu lake road home care",
  alternates: {
    canonical: "https://srihomecareservice.com",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  // Schema.org MedicalBusiness structured data
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "MedicalBusiness",
    "name": "Sri Home Care Service",
    "image": "/caregiver_patient.jpg",
    "telephone": "8073650186",
    "email": "srikutty400@gmail.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Hulimavu Lake Road, Krishna Layout",
      "addressLocality": "Bangalore",
      "addressRegion": "Karnataka",
      "postalCode": "560076",
      "addressCountry": "IN"
    },
    "geo": {
      "@type": "GeoCoordinates",
      "latitude": 12.879744,
      "longitude": 77.604431
    },
    "url": "https://srihomecareservice.com",
    "priceRange": "$$",
    "description": "Sri Home Care Service provides compassionate, professional, and personalized home healthcare services including elderly care, nursing, vitals monitoring, and emergency support at home in Bangalore.",
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "00:00",
      "closes": "23:59"
    },
    "medicalSpecialty": [
      "Nursing",
      "Geriatrics",
      "EmergencyMedicine",
      "HomeHealthcare"
    ],
    "offers": [
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalService",
          "name": "Elderly Care",
          "description": "Professional support and companionship for the elderly, ensuring safety and comfort."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalService",
          "name": "Injection (IM/SC)",
          "description": "At-home intramuscular and subcutaneous injection administration by certified nurses."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalService",
          "name": "Catheterization",
          "description": "Safe urinary catheter insertion, management, and removal services by trained clinical nurses."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalService",
          "name": "Vitals Monitoring",
          "description": "Regular assessment of temperature, blood pressure, heart rate, blood sugar, and oxygen levels."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalService",
          "name": "Wound Care",
          "description": "Clinical cleaning, dressing, and healing management for post-surgical or diabetic wounds."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalService",
          "name": "Ryle's Tube Care",
          "description": "Nasogastric feeding tube insertion, feed management, and hygiene care at home."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalService",
          "name": "Emergency Care",
          "description": "Quick medical response and stabilization support under critical home conditions."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalService",
          "name": "ICU Patient Care",
          "description": "Advanced nursing support with medical equipment monitoring for critical patients."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalService",
          "name": "IV Cannula Insertion",
          "description": "Pain-free intravenous line setup for fluids and medication administration."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalService",
          "name": "Tracheostomy Care",
          "description": "Suctioning, cleaning, and tube change care for tracheostomy patients by ICU-trained staff."
        }
      },
      {
        "@type": "Offer",
        "itemOffered": {
          "@type": "MedicalService",
          "name": "Emergency Nurse Services",
          "description": "Immediate access to fully qualified emergency nurses for critical at-home situations."
        }
      }
    ]
  };

  return (
    <html
      lang="en"
      className={`${inter.variable} ${outfit.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-white">
        {children}
      </body>
    </html>
  );
}
