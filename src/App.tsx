import React, { useState, useEffect } from 'react';
import {
  Calendar,
  FileText,
  CheckCircle2,
  Clock,
  Mail,
  Database,
  FolderKanban,
  Globe,
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  ZoomIn,
  X,
} from 'lucide-react';

interface ServiceItem {
  icon: React.ReactNode;
  title: string;
  description: string;
}

interface ToolItem {
  name: string;
  category: string;
}

interface LightboxImage {
  src: string;
  alt: string;
  badge: string;
  badgeColor: string;
}

export default function App() {
  const [activeImage, setActiveImage] = useState<LightboxImage | null>(null);

  const CALENDLY_URL = "https://calendly.com/halfian";
  const RESUME_URL = "/public/halfian-va-resume.pdf";
  const LINKEDIN_URL = "https://www.linkedin.com/in/halfian-376424bb/";
  const EMAIL = "halfihalfian182@gmail.com";

  // Close lightbox on Escape key press
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setActiveImage(null);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  const services: ServiceItem[] = [
    {
      icon: <Mail className="w-6 h-6 text-emerald-600" />,
      title: "Inbox, Calendar & Client Support",
      description: "Daily email triage, polite customer responses, and conflict-free scheduling across AWST and AEST time zones."
    },
    {
      icon: <Database className="w-6 h-6 text-emerald-600" />,
      title: "Data Cleanup & Reporting",
      description: "Transforming messy CRM exports and spreadsheets into clean, accurate, and easy-to-read reports in Google Sheets or Excel."
    },
    {
      icon: <FolderKanban className="w-6 h-6 text-emerald-600" />,
      title: "Operations & SOP Documentation",
      description: "Organizing digital workspaces, tracking team deliverables in Notion or Trello, and writing clear Standard Operating Procedures."
    },
    {
      icon: <Globe className="w-6 h-6 text-emerald-600" />,
      title: "Tech & Web Admin",
      description: "Handling website content updates, basic troubleshooting, form integrations, and digital tool setup without needing a developer."
    }
  ];

  const tools: ToolItem[] = [
    { name: 'Google Workspace', category: 'Docs, Sheets & Gmail' },
    { name: 'Microsoft Excel', category: 'Data & Formulas' },
    { name: 'Notion', category: 'SOPs & Wikis' },
    { name: 'Slack', category: 'Team Comms' },
    { name: 'Zoom', category: 'Client Calls' },
    { name: 'Vercel & GitHub', category: 'Web Deployments' },
    { name: 'Supabase / SQL', category: 'Database Records' },
    { name: 'Web CMS & Forms', category: 'Site Updates' },
  ];

  const beforeSample: LightboxImage = {
    src: '/screenshot/before-sheet.webp',
    alt: 'Messy unformatted client inquiry spreadsheet before cleanup',
    badge: 'BEFORE: Raw Unformatted Export',
    badgeColor: 'bg-rose-100 text-rose-700',
  };

  const afterSample: LightboxImage = {
    src: '/screenshot/after-sheet.webp',
    alt: 'Cleaned and standardized client inquiry spreadsheet after cleanup',
    badge: 'AFTER: Standardized & Ready to Use',
    badgeColor: 'bg-emerald-100 text-emerald-800',
  };

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800 font-sans antialiased selection:bg-emerald-100 selection:text-emerald-900">
      {/* Sticky Glass Header */}
      <header className="sticky top-0 z-40 bg-white/85 backdrop-blur-md border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-6 h-16 flex items-center justify-between">
          <a href="#" className="font-bold text-xl tracking-tight text-slate-900">
            Halfian<span className="text-emerald-600">.va</span>
          </a>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-slate-600">
            <a href="#services" className="hover:text-emerald-600 transition-colors">
              Services
            </a>
            <a href="#showcase" className="hover:text-emerald-600 transition-colors">
              Work Sample
            </a>
            <a href="#tools" className="hover:text-emerald-600 transition-colors">
              Tools
            </a>
          </nav>

          <a
            href={CALENDLY_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="bg-emerald-600 hover:bg-emerald-700 text-white text-sm font-semibold px-4 py-2.5 rounded-xl shadow-sm hover:shadow transition-all"
          >
            Book a Call
          </a>
        </div>
      </header>

      {/* Hero Section */}
      <section className="relative overflow-hidden border-b border-slate-200/80 bg-linear-to-b from-white via-slate-50/70 to-slate-50">
        <div className="max-w-5xl mx-auto px-6 pt-20 pb-24 md:pt-28 md:pb-32">
          <div className="inline-flex items-center gap-2 bg-emerald-50 border border-emerald-200/90 text-emerald-800 text-xs font-semibold px-3.5 py-1.5 rounded-full mb-8 shadow-2xs">
            <Clock className="w-3.5 h-3.5 text-emerald-600" />
            <span>Full Overlap with Australian Business Hours (AWST / AEST)</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-slate-900 tracking-tight leading-[1.12] max-w-3xl">
            Tech-Savvy Virtual Assistant &amp; Operations Support.
          </h1>

          <p className="mt-6 text-lg md:text-xl text-slate-600 max-w-2xl leading-relaxed">
            I help founders and growing teams stay organized by managing inboxes, cleaning up messy data, documenting workflows, and handling day-to-day digital operations—reliably and without micromanagement.
          </p>

          <div className="mt-10 flex flex-col sm:flex-row gap-4">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-7 py-4 rounded-xl shadow-md shadow-emerald-600/15 hover:shadow-lg hover:-translate-y-0.5 transition-all"
            >
              <Calendar className="w-5 h-5" />
              <span>Book a 15-Min Discovery Call</span>
            </a>

            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 bg-white hover:bg-slate-100 text-slate-800 font-semibold px-7 py-4 rounded-xl border border-slate-300 shadow-2xs transition-all"
            >
              <FileText className="w-5 h-5 text-slate-500" />
              <span>Download Resume</span>
            </a>
          </div>

          {/* Quick Trust Highlights */}
          <div className="mt-14 pt-8 border-t border-slate-200/80 grid grid-cols-1 sm:grid-cols-3 gap-6 text-sm text-slate-600">
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Real-time Australian timezone overlap</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Web &amp; tech background for fast onboarding</span>
            </div>
            <div className="flex items-center gap-2.5">
              <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
              <span>Full-time or flexible retainer options</span>
            </div>
          </div>
        </div>
      </section>

      {/* Core Services Section */}
      <section id="services" className="py-24 bg-white border-b border-slate-200/80">
        <div className="max-w-5xl mx-auto px-6">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
              Services
            </span>
            <h2 className="mt-2 text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
              How I Can Support Your Business
            </h2>
            <p className="mt-3 text-base text-slate-600 leading-relaxed">
              Combining structured administrative support with a strong technical background so nothing slips through the cracks.
            </p>
          </div>

          <div className="mt-12 grid md:grid-cols-2 gap-8">
            {services.map((service, index) => (
              <div
                key={index}
                className="group p-8 rounded-2xl border border-slate-200 bg-slate-50/60 hover:bg-white hover:border-emerald-300 hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-xl bg-emerald-100/80 group-hover:bg-emerald-600/10 flex items-center justify-center mb-5 transition-colors">
                  {service.icon}
                </div>
                <h3 className="text-xl font-bold text-slate-900">{service.title}</h3>
                <p className="mt-3 text-sm text-slate-600 leading-relaxed">
                  {service.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

            {/* Before & After Work Sample */}
      <section id="showcase" className="max-w-5xl mx-auto px-6 py-24">
        <div className="max-w-2xl">
          <span className="text-xs font-bold uppercase tracking-widest text-emerald-600">
            Work Sample
          </span>
          <h2 className="mt-2 text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            From Messy Export to Clean CRM Data
          </h2>
          <p className="mt-3 text-base text-slate-600 leading-relaxed">
            Example of a raw client inquiry spreadsheet standardized for accurate reporting and fast team follow-ups.{' '}
            <span className="font-medium text-slate-800">
              Click either screenshot to inspect full-size.
            </span>
          </p>
        </div>

        <div className="mt-12 grid md:grid-cols-2 gap-8">
          {/* Before Card */}
          <div className="bg-white p-6 rounded-2xl border border-slate-200 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${beforeSample.badgeColor}`}>
                  {beforeSample.badge}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveImage(beforeSample)}
                className="group relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 text-left focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-zoom-in"
              >
                <img
                  src={beforeSample.src}
                  alt={beforeSample.alt}
                  className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors flex items-end justify-end p-3">
                  <span className="inline-flex items-center gap-1.5 bg-white/95 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm opacity-90 group-hover:opacity-100">
                    <ZoomIn className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Click to zoom</span>
                  </span>
                </div>
              </button>
            </div>

            <ul className="mt-5 space-y-2 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <span className="text-rose-500 font-bold">×</span>
                <span>Duplicate lead entries and empty rows</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-rose-500 font-bold">×</span>
                <span>Mixed date formats, extra spaces, and messy casing</span>
              </li>
            </ul>
          </div>

          {/* After Card */}
          <div className="bg-white p-6 rounded-2xl border-2 border-emerald-500/40 shadow-sm flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between mb-4">
                <span className={`text-xs font-bold px-3 py-1 rounded-full ${afterSample.badgeColor}`}>
                  {afterSample.badge}
                </span>
              </div>

              <button
                type="button"
                onClick={() => setActiveImage(afterSample)}
                className="group relative w-full overflow-hidden rounded-xl border border-slate-200 bg-slate-100 text-left focus:outline-none focus:ring-2 focus:ring-emerald-500 cursor-zoom-in"
              >
                <img
                  src={afterSample.src}
                  alt={afterSample.alt}
                  className="w-full h-auto object-cover group-hover:scale-[1.02] transition-transform duration-300"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-slate-900/0 group-hover:bg-slate-900/20 transition-colors flex items-end justify-end p-3">
                  <span className="inline-flex items-center gap-1.5 bg-white/95 text-slate-800 text-xs font-semibold px-3 py-1.5 rounded-lg shadow-sm opacity-90 group-hover:opacity-100">
                    <ZoomIn className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Click to zoom</span>
                  </span>
                </div>
              </button>
            </div>

            <ul className="mt-5 space-y-2 text-sm text-slate-600">
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Deduplicated, split names, and clean DD/MM/YYYY dates</span>
              </li>
              <li className="flex items-start gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                <span>Color-coded status dropdowns and frozen headers</span>
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* Tools & Tech Stack */}
      <section id="tools" className="bg-slate-900 text-white py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-widest">
            <Sparkles className="w-4 h-4" />
            <span>Tech Stack</span>
          </div>
          <h2 className="mt-2 text-2xl md:text-3xl font-bold tracking-tight">
            Tools &amp; Platforms I Work With
          </h2>
          <p className="mt-2 text-sm md:text-base text-slate-400 max-w-xl">
            Fast learner—comfortable onboarding into your existing software stack within days.
          </p>

          <div className="mt-8 grid grid-cols-2 sm:grid-cols-4 gap-4">
            {tools.map((tool, index) => (
              <div
                key={index}
                className="bg-slate-800/80 border border-slate-700/80 rounded-xl p-4 hover:border-emerald-500/50 transition-colors"
              >
                <div className="font-semibold text-slate-100 text-sm">{tool.name}</div>
                <div className="text-xs text-slate-400 mt-1">{tool.category}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Final CTA */}
      <section className="max-w-5xl mx-auto px-6 py-24 text-center">
        <div className="bg-white border border-slate-200 rounded-3xl p-10 md:p-16 shadow-sm">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 tracking-tight">
            Looking for reliable remote support?
          </h2>
          <p className="mt-4 text-base md:text-lg text-slate-600 max-w-xl mx-auto leading-relaxed">
            Available for full-time remote roles or ongoing monthly retainers. Let’s chat for 15 minutes to see how I can help take tasks off your plate.
          </p>
          <div className="mt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href={CALENDLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold px-7 py-4 rounded-xl shadow-sm transition-all"
            >
              <span>Schedule on Calendly</span>
              <ArrowRight className="w-4 h-4" />
            </a>
            <a
              href={RESUME_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-slate-100 hover:bg-slate-200 text-slate-800 font-semibold px-7 py-4 rounded-xl transition-all"
            >
              <FileText className="w-4 h-4" />
              <span>View Resume</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white py-10">
        <div className="max-w-5xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm text-slate-500">
          <p>
            © {new Date().getFullYear()} Halfian — Remote Operations &amp; VA Support
          </p>
          <div className="flex items-center gap-6">
            <a href={`mailto:${EMAIL}`} className="hover:text-slate-900 transition-colors">
              {EMAIL}
            </a>
            <a
              href={LINKEDIN_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 hover:text-slate-900 transition-colors"
            >
              <span>LinkedIn</span>
              <ArrowUpRight className="w-4 h-4" />
            </a>
          </div>
        </div>
      </footer>

      {/* Lightbox Modal */}
      {activeImage && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-4 sm:p-6"
          onClick={() => setActiveImage(null)}
          role="dialog"
          aria-modal="true"
          aria-label={activeImage.alt}
        >
          <div
            className="relative max-w-6xl w-full bg-white rounded-2xl shadow-2xl overflow-hidden border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
                        {/* Modal Top Bar */}
            <div className="flex items-center justify-between px-5 py-3.5 border-b border-slate-200 bg-slate-50">
              <span className={`text-xs font-bold px-3 py-1 rounded-full ${activeImage.badgeColor}`}>
                {activeImage.badge}
              </span>
              <button
                type="button"
                onClick={() => setActiveImage(null)}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-slate-900 bg-white hover:bg-slate-100 border border-slate-200 px-3 py-1.5 rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
                <span>Close</span>
              </button>
            </div>

            {/* Full-Size Image Container */}
            <div className="p-4 sm:p-6 bg-slate-100 max-h-[82vh] overflow-auto flex items-center justify-center">
              <img
                src={activeImage.src}
                alt={activeImage.alt}
                className="w-full h-auto rounded-lg shadow-sm border border-slate-200"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
