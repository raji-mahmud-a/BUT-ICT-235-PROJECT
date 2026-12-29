import { Link } from 'react-router-dom';
import {
  FiArrowUp,
  FiArrowUpRight,
  FiClock,
  FiMail,
  FiMapPin,
  FiPhone,
} from 'react-icons/fi';
import { COLLEGES, UNIVERSITY_INFO } from '../data/universityData';

const STUDY_LINKS = [
  { label: 'Colleges & programmes', to: '/colleges' },
  { label: 'Admissions guide', to: '/admissions' },
  { label: 'Research & innovation', to: '/research' },
  { label: 'News & events', to: '/news' },
  { label: 'Campus life', to: '/campus-life' },
];

const ABOUT_LINKS = [
  { label: 'About BellsTech', to: '/about' },
  { label: 'Contact & visit', to: '/contact' },
];

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-[#082A4A] text-slate-200">
      <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pt-14 pb-8">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-12">
          {/* Identity */}
          <div className="lg:col-span-4">
            <Link to="/" className="inline-flex items-center gap-3" aria-label="Bells University of Technology — home">
              <span className="flex h-14 w-14 shrink-0 items-center justify-center rounded-full bg-white p-1 overflow-hidden">
                <img
                  src={UNIVERSITY_INFO.logo}
                  alt=""
                  className="h-full w-full object-contain"
                />
              </span>
              <span className="leading-tight">
                <span className="block font-serif text-xl font-bold text-white">Bells University</span>
                <span className="block text-sm font-medium text-[#D9BA6C]">of Technology</span>
              </span>
            </Link>
            <p className="mt-4 font-serif italic text-[#E2CA86]">“{UNIVERSITY_INFO.motto}”</p>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-300">
              {UNIVERSITY_INFO.tagline}. Established in {UNIVERSITY_INFO.founded} in Ota, Ogun State.
            </p>
            <a
              href={UNIVERSITY_INFO.officialPortal}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-white underline underline-offset-4 decoration-[#C6A13B] hover:text-[#D9BA6C] transition-colors"
            >
              Official university portal
              <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </a>
          </div>

          {/* Study */}
          <nav aria-label="Study links" className="lg:col-span-2">
            <h2 className="font-serif text-base font-bold text-white">Study</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {STUDY_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
            <h2 className="mt-7 font-serif text-base font-bold text-white">University</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {ABOUT_LINKS.map((link) => (
                <li key={link.to}>
                  <Link to={link.to} className="text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Colleges */}
          <nav aria-label="Colleges" className="lg:col-span-3">
            <h2 className="font-serif text-base font-bold text-white">Colleges</h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {COLLEGES.map((college) => (
                <li key={college.slug}>
                  <Link
                    to={`/colleges/${college.slug}`}
                    className="text-slate-300 hover:text-white hover:underline underline-offset-4 transition-colors"
                  >
                    {college.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Contact */}
          <div className="lg:col-span-3">
            <h2 className="font-serif text-base font-bold text-white">Contact</h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <FiMapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#D9BA6C]" aria-hidden="true" />
                <span>{UNIVERSITY_INFO.address}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <FiPhone className="mt-0.5 h-4 w-4 shrink-0 text-[#D9BA6C]" aria-hidden="true" />
                <a
                  href={`tel:${UNIVERSITY_INFO.phone.replace(/\s+/g, '')}`}
                  className="hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  {UNIVERSITY_INFO.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <FiMail className="mt-0.5 h-4 w-4 shrink-0 text-[#D9BA6C]" aria-hidden="true" />
                <a
                  href={`mailto:${UNIVERSITY_INFO.email}`}
                  className="break-all hover:text-white hover:underline underline-offset-4 transition-colors"
                >
                  {UNIVERSITY_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <FiClock className="mt-0.5 h-4 w-4 shrink-0 text-[#D9BA6C]" aria-hidden="true" />
                <span>{UNIVERSITY_INFO.officeHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-white/15 pt-6 text-xs text-slate-300 sm:flex-row sm:items-center">
          <p>
            © {new Date().getFullYear()} {UNIVERSITY_INFO.name}, Ota, Ogun State. All rights reserved.
          </p>
          <p className="text-slate-400">
            An informational showcase. Applications, fees and student services are handled on the
            official university portal.
          </p>
          <button
            type="button"
            onClick={scrollToTop}
            className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-white/25 px-3 py-2 text-xs font-semibold text-slate-100 hover:border-[#D9BA6C] hover:text-[#D9BA6C] transition-colors cursor-pointer"
          >
            <FiArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            Back to top
          </button>
        </div>
      </div>
    </footer>
  );
}
