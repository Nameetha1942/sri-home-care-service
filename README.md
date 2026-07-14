# Sri Home Care Service

A professional, trustworthy, and responsive home healthcare service website built with **Next.js (App Router)**, **Tailwind CSS v4**, **shadcn/ui-styled components**, and **Framer Motion**.

The website is optimized for lightning-fast page loading, mobile responsiveness, high user conversion, and top local SEO search visibility in Bangalore.

## 🚀 Live Demo & Development

*   **Local Preview**: [http://localhost:3000](http://localhost:3000)
*   **Production Build**: Ready for 1-click deployment on **Vercel**

---

## 🎨 Technology Stack

*   **Next.js 16 (App Router)**: Supports server-side pre-rendering, automatic static generation, and optimal routing.
*   **Tailwind CSS v4**: Utility-first CSS using CSS custom properties for modern variable overrides.
*   **Framer Motion**: Smooth, high-performance, non-intrusive scroll animations and card transitions.
*   **Lucide Icons**: Fast-loading SVG-based clinical icons.
*   **React Hook Form + Zod**: Validated contact form that checks name lengths, Indian telephone formats, and terms consent.
*   **shadcn/ui-styled Components**: Custom accessible UI primitives (`Button`, `Card`, `Input`, `Label`, `Select`, `Textarea`) located under `src/components/ui/`.

---

## 🛠️ Main Features

1.  **Sticky Header**: High-visibility top header with logo, section links, and call-to-action phone button.
2.  **Hero Section**: Business name, tagline, description, call buttons, and optimized visual background.
3.  **11 Home Services**: Comprehensive list of services including Elderly Care, Injections, Catheterization, Vitals Monitoring, Wound Care, Ryle's Tube, Emergency Support, and ICU Patient care.
4.  **Auto-Select Service CTA**: Clicking "Inquire Service" on any card automatically scrolls the page to the contact form and pre-selects that specific service in the dropdown selection!
5.  **About Us Section**: Vetted qualifications, certificate badges, and trust indicators paired with next-optimized caregiver imagery.
6.  **Validated Consultation Form**: Complete feedback logs, validation, and success status indicators.
7.  **Interactive Local Maps**: Responsive embedded Google Maps indicating Hulimavu Lake Road office location.

---

## 📈 Local SEO & Search Engine Optimization

To maximize local ranking search engine visibility in Bangalore:
*   **Semantic HTML**: Structure uses one `<h1>` containing the primary keyword phrase and proper `<h2>` sections.
*   **Schema.org structured data**: Native JSON-LD script for `MedicalBusiness` with correct coordinates, address, and offered services details.
*   **Plain Text Formatting**: Address and phone are written in crawlable text format (not locked inside image files) to allow Google Maps linking.
*   **Image Alt Text**: Next.js `<Image>` tags include detailed alt text for accessibility and search ranking.

---

## 💻 Getting Started Locally

### Prerequisites
Make sure you have [Node.js](https://nodejs.org) (v18+ recommended) and npm installed.

### 1. Clone the project and navigate inside:
```bash
cd D:\Healthcare
```

### 2. Install dependencies:
```bash
npm install
```

### 3. Start the Turbopack development server:
```bash
npm run dev
```

### 4. View in browser:
Open [http://localhost:3000](http://localhost:3000) to see the live site.

### 5. Production build check:
Check for compilation or build-time issues:
```bash
npm run build
```

---

## 🌐 Deployment to Vercel

This repository is fully optimized for Vercel deployment:
1. Push this project to GitHub.
2. Sign in to [Vercel](https://vercel.com) and click **Add New Project**.
3. Import this repository.
4. Click **Deploy**. Vercel will automatically detect the Next.js configurations, build the site, and host it.
