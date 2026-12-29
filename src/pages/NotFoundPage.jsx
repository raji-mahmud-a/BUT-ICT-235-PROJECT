import { Link } from 'react-router-dom';
import { FiArrowRight, FiCompass, FiHome, FiSearch } from 'react-icons/fi';
import { useSEO } from '../hooks/useSEO';

const QUICK_LINKS = [
  { label: 'About BellsTech', to: '/about', text: 'Our history, vision, mission, and leadership.' },
  { label: 'Colleges & Programmes', to: '/colleges', text: 'Browse all seven colleges and degree options.' },
  { label: 'Admissions Guide', to: '/admissions', text: 'Entry requirements, how to apply, and FAQs.' },
  { label: 'News & Events', to: '/news', text: 'The latest stories, rankings, and notices.' },
];

export function NotFoundPage() {
  useSEO({
    title: 'Page Not Found',
    description:
      'The page you were looking for could not be found. Use the links below to continue exploring Bells University of Technology, Ota.',
    path: '/404',
    noindex: true,
  });

  return (
    <div className="relative overflow-hidden bg-[#082A4A] text-white">
      <div className="academic-grid-pattern pointer-events-none absolute inset-0 opacity-30" aria-hidden="true" />
      <div className="relative mx-auto max-w-4xl px-5 sm:px-8 lg:px-10 py-24 sm:py-32 text-center">
        <p className="font-serif text-7xl sm:text-9xl font-bold text-[#D9BA6C] leading-none">404</p>
        <h1 className="mt-6 font-serif text-3xl sm:text-4xl font-bold">
          This page has graduated beyond our site
        </h1>
        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-slate-300">
          The link may be broken, or the page may have been moved. Let’s get you back to exploring
          Bells University of Technology.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-3">
          <Link
            to="/"
            className="inline-flex items-center gap-2 rounded bg-[#C6A13B] px-5 py-3 text-sm font-bold text-[#082A4A] hover:bg-[#D9BA6C] transition-colors"
          >
            <FiHome className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            to="/colleges"
            className="inline-flex items-center gap-2 rounded border border-white/30 bg-white/5 px-5 py-3 text-sm font-semibold text-white hover:border-[#D9BA6C] hover:text-[#D9BA6C] transition-colors"
          >
            <FiCompass className="h-4 w-4" aria-hidden="true" />
            Explore Colleges
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 gap-4 text-left">
          {QUICK_LINKS.map((link) => (
            <Link
              key={link.to}
              to={link.to}
              className="group rounded-md border border-white/10 bg-white/5 p-5 hover:border-[#D9BA6C]/50 hover:bg-white/10 transition-all"
            >
              <span className="flex items-center justify-between gap-3">
                <span className="font-serif text-lg font-bold text-white">{link.label}</span>
                <FiArrowRight className="h-4 w-4 shrink-0 text-[#D9BA6C] transition-transform group-hover:translate-x-1" />
              </span>
              <span className="mt-1 block text-sm text-slate-300">{link.text}</span>
            </Link>
          ))}
        </div>

        <p className="mt-10 inline-flex items-center gap-2 text-xs text-slate-400">
          <FiSearch className="h-3.5 w-3.5" aria-hidden="true" />
          Tip: press Ctrl + K anywhere on the site to search colleges, programmes, and stories.
        </p>
      </div>
      <div className="h-1 w-full bg-[#C6A13B]" />
    </div>
  );
}
