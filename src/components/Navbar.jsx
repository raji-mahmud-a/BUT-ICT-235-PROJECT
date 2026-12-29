import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import {
  FiArrowUpRight,
  FiChevronDown,
  FiMenu,
  FiMoon,
  FiSearch,
  FiSun,
  FiX,
} from 'react-icons/fi';
import { COLLEGES, UNIVERSITY_INFO } from '../data/universityData';
import { useThemeContext } from './ThemeContext';

const PRIMARY_LINKS = [
  { label: 'About', to: '/about' },
  { label: 'Admissions', to: '/admissions' },
  { label: 'Colleges', to: '/colleges', hasDropdown: true },
  { label: 'Research', to: '/research' },
  { label: 'News', to: '/news' },
  { label: 'Campus Life', to: '/campus-life' },
  { label: 'Contact', to: '/contact' },
];

const linkBase =
  'inline-flex items-center px-2.5 xl:px-3 py-2 text-[15px] font-medium transition-colors border-b-2';

export function Navbar({ onOpenSearch }) {
  const { isDark, toggleTheme } = useThemeContext();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);
  const menuButtonRef = useRef(null);
  const closeButtonRef = useRef(null);
  const location = useLocation();

  // Close menus whenever the route changes
  useEffect(() => {
    setMobileOpen(false);
    setDropdownOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 8);
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close the colleges dropdown on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
    };
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setDropdownOpen(false);
    };
    document.addEventListener('mousedown', handleClickOutside);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  // Mobile drawer: lock page scroll, move focus in, close on Escape, restore focus
  useEffect(() => {
    if (!mobileOpen) return undefined;

    const previouslyFocused = document.activeElement;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', handleKeyDown);
      if (previouslyFocused instanceof HTMLElement) previouslyFocused.focus();
    };
  }, [mobileOpen]);

  const navLinkClass = ({ isActive }) =>
    `${linkBase} ${
      isActive
        ? 'border-[#C6A13B] text-[#082A4A] dark:text-white font-semibold'
        : 'border-transparent text-[#263747] dark:text-slate-200 hover:text-[#082A4A] dark:hover:text-white hover:border-[#C6A13B]/60'
    }`;

  return (
    <header className="sticky top-0 z-50 w-full">
      {/* Utility strip (desktop only) */}
      <div className="hidden md:block bg-[#082A4A] text-slate-100">
        <div className="mx-auto flex h-9 max-w-7xl items-center justify-between px-5 sm:px-8 lg:px-10 text-xs">
          <p className="flex items-center gap-2">
            <span className="font-serif italic text-[#E2CA86]">{UNIVERSITY_INFO.motto}</span>
            <span className="text-white/30" aria-hidden="true">
              |
            </span>
            <span className="text-slate-200">Ota, Ogun State, Nigeria</span>
          </p>
          <div className="flex items-center gap-3">
            <Link to="/admissions" className="text-slate-200 hover:text-white transition-colors">
              Admissions
            </Link>
          </div>
        </div>
      </div>

      {/* Main navigation */}
      <div
        className={`border-b border-[#DAD6CB] dark:border-[#234563] bg-white/95 dark:bg-[#061D33]/95 backdrop-blur-sm transition-shadow ${
          scrolled ? 'shadow-sm' : ''
        }`}
      >
        <div className="mx-auto flex h-16 lg:h-[72px] max-w-7xl items-center justify-between gap-3 px-5 sm:px-8 lg:px-10">
          {/* Crest and wordmark */}
          <Link
            to="/"
            className="flex items-center gap-3 min-w-0 shrink-0 rounded-sm"
            aria-label="Bells University of Technology — home"
          >
            <span className="flex h-11 w-11 lg:h-12 lg:w-12 shrink-0 items-center justify-center rounded-full bg-white p-0.5 ring-1 ring-[#DAD6CB] dark:ring-[#234563] overflow-hidden">
              <img
                src={UNIVERSITY_INFO.logo}
                alt=""
                width="48"
                height="48"
                className="h-full w-full object-contain"
              />
            </span>
            <span className="leading-tight min-w-0">
              <span className="block font-serif text-[15px] sm:text-base lg:text-[17px] font-bold text-[#082A4A] dark:text-white truncate">
                Bells University
              </span>
              <span className="block text-[11px] lg:text-xs font-semibold tracking-wide text-[#28734F] dark:text-[#D9BA6C]">
                of Technology
              </span>
            </span>
          </Link>

          {/* Desktop links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center">
            {PRIMARY_LINKS.map((item) =>
              item.hasDropdown ? (
                <div
                  key={item.label}
                  ref={dropdownRef}
                  className="relative flex items-center"
                  onMouseEnter={() => setDropdownOpen(true)}
                  onMouseLeave={() => setDropdownOpen(false)}
                  onBlur={(event) => {
                    if (!event.currentTarget.contains(event.relatedTarget)) {
                      setDropdownOpen(false);
                    }
                  }}
                >
                  <NavLink to={item.to} className={navLinkClass} end={false}>
                    {item.label}
                  </NavLink>
                  <button
                    type="button"
                    onClick={() => setDropdownOpen((prev) => !prev)}
                    className="-ml-1.5 inline-flex h-8 w-7 items-center justify-center rounded-sm text-[#263747] dark:text-slate-200 hover:text-[#082A4A] dark:hover:text-white cursor-pointer"
                    aria-label={dropdownOpen ? 'Close colleges menu' : 'Open colleges menu'}
                    aria-expanded={dropdownOpen}
                    aria-controls="colleges-menu"
                  >
                    <FiChevronDown
                      className={`h-4 w-4 transition-transform duration-150 ${
                        dropdownOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {dropdownOpen && (
                    <div
                      id="colleges-menu"
                      className="animate-dropdown-in absolute left-1/2 top-full z-50 -translate-x-1/2 pt-3 w-[560px] max-w-[calc(100vw-2rem)]"
                    >
                      <div className="rounded-md border border-[#DAD6CB] dark:border-[#234563] bg-white dark:bg-[#0B2B49] p-5 shadow-md">
                        <div className="flex items-baseline justify-between gap-4 border-b border-[#E7E3D8] dark:border-[#234563] pb-3">
                          <p className="font-serif text-lg font-bold text-[#082A4A] dark:text-white">
                            Our colleges
                          </p>
                          <Link
                            to="/colleges"
                            className="text-sm font-semibold text-[#17669A] dark:text-[#D9BA6C] underline underline-offset-4"
                            onClick={() => setDropdownOpen(false)}
                          >
                            View all programmes
                          </Link>
                        </div>
                        <div className="mt-3 grid grid-cols-2 gap-x-4 gap-y-1">
                          {COLLEGES.map((college) => (
                            <Link
                              key={college.slug}
                              to={`/colleges/${college.slug}`}
                              className="group rounded-sm px-2 py-2 hover:bg-[#F7F5EF] dark:hover:bg-white/5 transition-colors"
                              onClick={() => setDropdownOpen(false)}
                            >
                              <span className="flex items-baseline justify-between gap-2">
                                <span className="text-sm font-semibold text-[#082A4A] dark:text-slate-100 group-hover:text-[#17669A] dark:group-hover:text-[#D9BA6C] transition-colors">
                                  {college.shortName}
                                </span>
                                <span className="text-[11px] font-medium text-[#4A5C6E] dark:text-slate-400">
                                  {college.code}
                                </span>
                              </span>
                              <span className="mt-0.5 block text-xs leading-snug text-[#4A5C6E] dark:text-slate-400 line-clamp-1">
                                {college.tagline}
                              </span>
                            </Link>
                          ))}
                        </div>
                      </div>
                    </div>
                  )}
                </div>
              ) : (
                <NavLink key={item.label} to={item.to} className={navLinkClass}>
                  {item.label}
                </NavLink>
              )
            )}
          </nav>

          {/* Utility controls */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              className="inline-flex h-10 items-center gap-2 rounded-sm border border-[#DAD6CB] dark:border-[#234563] bg-white dark:bg-transparent px-2.5 sm:px-3 text-sm font-medium text-[#263747] dark:text-slate-200 hover:border-[#082A4A] dark:hover:border-[#D9BA6C] transition-colors cursor-pointer"
              aria-label="Search the Bells University website"
            >
              <FiSearch className="h-4 w-4" aria-hidden="true" />
              <span className="hidden sm:inline">Search</span>
              <kbd className="hidden xl:inline rounded-sm border border-[#E7E3D8] dark:border-[#234563] bg-[#F7F5EF] dark:bg-[#0B2B49] px-1.5 py-0.5 font-sans text-[10px] text-[#4A5C6E] dark:text-slate-400">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={toggleTheme}
              className="inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DAD6CB] dark:border-[#234563] bg-white dark:bg-transparent text-[#263747] dark:text-[#D9BA6C] hover:border-[#082A4A] dark:hover:border-[#D9BA6C] transition-colors cursor-pointer"
              aria-label={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              title={isDark ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {isDark ? (
                <FiSun className="h-[18px] w-[18px]" aria-hidden="true" />
              ) : (
                <FiMoon className="h-[18px] w-[18px]" aria-hidden="true" />
              )}
            </button>

            <button
              ref={menuButtonRef}
              type="button"
              onClick={() => setMobileOpen(true)}
              className="lg:hidden inline-flex h-10 w-10 items-center justify-center rounded-sm border border-[#DAD6CB] dark:border-[#234563] bg-white dark:bg-transparent text-[#082A4A] dark:text-slate-100 cursor-pointer"
              aria-label="Open navigation menu"
              aria-expanded={mobileOpen}
              aria-controls="mobile-navigation"
            >
              <FiMenu className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Mobile navigation drawer */}
      {mobileOpen && (
        <div id="mobile-navigation" className="lg:hidden fixed inset-0 z-[90]">
          <div
            className="absolute inset-0 bg-[#061D33]/65"
            onClick={() => setMobileOpen(false)}
            aria-hidden="true"
          />
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Site navigation"
            className="absolute right-0 top-0 flex h-full w-full max-w-sm flex-col bg-white dark:bg-[#061D33] shadow-lg"
          >
            <div className="flex h-16 shrink-0 items-center justify-between gap-3 border-b border-[#DAD6CB] dark:border-[#234563] px-5">
              <Link
                to="/"
                className="flex items-center gap-2.5 min-w-0"
                onClick={() => setMobileOpen(false)}
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white p-0.5 ring-1 ring-[#DAD6CB] overflow-hidden">
                  <img src={UNIVERSITY_INFO.logo} alt="" className="h-full w-full object-contain" />
                </span>
                <span className="leading-tight min-w-0">
                  <span className="block font-serif text-[15px] font-bold text-[#082A4A] dark:text-white truncate">
                    Bells University
                  </span>
                  <span className="block text-[11px] font-semibold text-[#28734F] dark:text-[#D9BA6C]">
                    of Technology
                  </span>
                </span>
              </Link>
              <button
                ref={closeButtonRef}
                type="button"
                onClick={() => setMobileOpen(false)}
                className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-sm border border-[#DAD6CB] dark:border-[#234563] text-[#082A4A] dark:text-slate-100 cursor-pointer"
                aria-label="Close navigation menu"
              >
                <FiX className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <nav aria-label="Mobile navigation" className="flex-1 overflow-y-auto px-5 py-3">
              <ul className="divide-y divide-[#E7E3D8] dark:divide-[#1A3A58]">
                {[{ label: 'Home', to: '/' }, ...PRIMARY_LINKS].map((item) => (
                  <li key={item.to}>
                    <NavLink
                      to={item.to}
                      end={item.to === '/'}
                      onClick={() => setMobileOpen(false)}
                      className={({ isActive }) =>
                        `flex min-h-11 items-center justify-between py-2.5 text-base ${
                          isActive
                            ? 'font-semibold text-[#082A4A] dark:text-[#D9BA6C]'
                            : 'text-[#263747] dark:text-slate-200'
                        }`
                      }
                    >
                      {item.label}
                    </NavLink>
                  </li>
                ))}
              </ul>

              <div className="mt-5 border-t border-[#E7E3D8] dark:border-[#1A3A58] pt-4">
                <p className="text-sm font-semibold text-[#17669A] dark:text-[#D9BA6C]">Colleges</p>
                <ul className="mt-1 grid grid-cols-1">
                  {COLLEGES.map((college) => (
                    <li key={college.slug}>
                      <Link
                        to={`/colleges/${college.slug}`}
                        onClick={() => setMobileOpen(false)}
                        className="flex min-h-10 items-center justify-between gap-3 py-2 text-sm text-[#263747] dark:text-slate-300"
                      >
                        <span>{college.name}</span>
                        <span className="text-xs text-[#4A5C6E] dark:text-slate-400">
                          {college.code}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </nav>

            <div className="shrink-0 space-y-2.5 border-t border-[#DAD6CB] dark:border-[#234563] px-5 py-4">
              <button
                type="button"
                onClick={toggleTheme}
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-sm border border-[#DAD6CB] dark:border-[#234563] px-4 py-2.5 text-sm font-semibold text-[#082A4A] dark:text-slate-100 cursor-pointer"
              >
                {isDark ? (
                  <FiSun className="h-4 w-4" aria-hidden="true" />
                ) : (
                  <FiMoon className="h-4 w-4" aria-hidden="true" />
                )}
                {isDark ? 'Switch to light mode' : 'Switch to dark mode'}
              </button>
              <a
                href={UNIVERSITY_INFO.officialPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="flex min-h-11 w-full items-center justify-center gap-2 rounded-sm bg-[#082A4A] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#0D3558] transition-colors"
              >
                Official university portal
                <FiArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
