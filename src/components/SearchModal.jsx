import { useEffect, useMemo, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FiArrowRight, FiBookOpen, FiFileText, FiGrid, FiSearch, FiX } from 'react-icons/fi';
import { ALL_PROGRAMMES, COLLEGES, NEWS_ARTICLES } from '../data/universityData';

export function SearchModal({ isOpen, onClose }) {
  const [query, setQuery] = useState('');
  const inputRef = useRef(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (isOpen) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => {
      document.body.style.overflow = '';
    };
  }, [isOpen]);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape' && isOpen) onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return {
        colleges: COLLEGES.slice(0, 4),
        programmes: ALL_PROGRAMMES.slice(0, 5),
        news: NEWS_ARTICLES.slice(0, 3),
      };
    }

    return {
      colleges: COLLEGES.filter(
        (c) =>
          c.name.toLowerCase().includes(q) ||
          c.code.toLowerCase().includes(q) ||
          c.tagline.toLowerCase().includes(q)
      ).slice(0, 5),
      programmes: ALL_PROGRAMMES.filter(
        (p) =>
          p.name.toLowerCase().includes(q) ||
          p.degree.toLowerCase().includes(q) ||
          p.collegeName.toLowerCase().includes(q)
      ).slice(0, 8),
      news: NEWS_ARTICLES.filter(
        (n) =>
          n.title.toLowerCase().includes(q) ||
          n.category.toLowerCase().includes(q) ||
          n.excerpt.toLowerCase().includes(q)
      ).slice(0, 5),
    };
  }, [query]);

  if (!isOpen) return null;

  const goTo = (path) => {
    navigate(path);
    onClose();
  };

  const totalCount =
    results.colleges.length + results.programmes.length + results.news.length;

  return (
    <div
      className="fixed inset-0 z-[100] flex items-start justify-center px-4 pt-20 sm:pt-28"
      role="dialog"
      aria-modal="true"
      aria-label="Search Bells University"
    >
      <div
        className="absolute inset-0 bg-slate-950/65 backdrop-blur-sm"
        onClick={onClose}
      />

      <div className="animate-modal-in relative z-10 w-full max-w-2xl overflow-hidden rounded-md bg-white dark:bg-[#0B2B49] shadow-sm border border-[#DAD6CB] dark:border-slate-700">
        {/* Search Input */}
        <div className="flex items-center gap-3 px-5 py-4 border-b border-[#DAD6CB] dark:border-slate-800">
          <FiSearch className="h-5 w-5 text-[#C6A13B] shrink-0" aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search colleges, degrees (e.g. Mechatronics, Architecture), news..."
            className="w-full bg-transparent text-base text-[#082A4A] dark:text-white placeholder:text-slate-400 focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            className="rounded p-1.5 text-slate-400 hover:bg-[#F1EEE5] dark:hover:bg-white/10 hover:text-slate-700 dark:hover:text-white cursor-pointer"
            aria-label="Close search"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        {/* Results */}
        <div className="max-h-[65vh] overflow-y-auto px-4 py-4 space-y-5">
          {totalCount === 0 ? (
            <div className="py-12 text-center">
              <p className="font-serif text-lg text-[#263747] dark:text-slate-200">
                No matches for “{query}”
              </p>
              <p className="text-sm text-[#4A5C6E] dark:text-slate-400 mt-1">
                Try searching for Engineering, Computing, Architecture, Convocation, or Ranking.
              </p>
            </div>
          ) : (
            <>
              {results.colleges.length > 0 && (
                <div>
                  <p className="px-2 mb-2 text-[11px] font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C] flex items-center gap-1.5">
                    <FiGrid className="h-3.5 w-3.5" />
                    Colleges
                  </p>
                  <div className="space-y-1">
                    {results.colleges.map((col) => (
                      <button
                        key={col.slug}
                        type="button"
                        onClick={() => goTo(`/colleges/${col.slug}`)}
                        className="group flex w-full items-center justify-between rounded px-3 py-2.5 text-left hover:bg-[#F1EEE5] dark:hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        <div>
                          <p className="text-sm font-semibold text-[#082A4A] dark:text-white">
                            {col.name}{' '}
                            <span className="text-xs font-normal text-slate-400">({col.code})</span>
                          </p>
                          <p className="text-xs text-[#4A5C6E] dark:text-slate-400 line-clamp-1">
                            {col.tagline}
                          </p>
                        </div>
                        <FiArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#C6A13B] group-hover:translate-x-0.5 transition-all shrink-0" />
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.programmes.length > 0 && (
                <div>
                  <p className="px-2 mb-2 text-[11px] font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C] flex items-center gap-1.5">
                    <FiBookOpen className="h-3.5 w-3.5" />
                    Degree Programmes
                  </p>
                  <div className="space-y-1">
                    {results.programmes.map((prog) => (
                      <button
                        key={`${prog.collegeSlug}-${prog.name}`}
                        type="button"
                        onClick={() => goTo(`/colleges/${prog.collegeSlug}`)}
                        className="group flex w-full items-center justify-between rounded px-3 py-2 text-left hover:bg-[#F1EEE5] dark:hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        <div className="flex items-center gap-2.5 min-w-0">
                          <span className="rounded bg-[#082A4A]/10 dark:bg-[#D9BA6C]/15 px-2 py-0.5 text-[11px] font-bold text-[#082A4A] dark:text-[#D9BA6C] shrink-0">
                            {prog.degree}
                          </span>
                          <span className="text-sm font-medium text-[#082A4A] dark:text-slate-100 truncate">
                            {prog.name}
                          </span>
                          {prog.tuitionFree && (
                            <span className="rounded-full bg-[#28734F]/15 px-2 py-0.5 text-[10px] font-bold text-[#28734F] dark:text-emerald-400 shrink-0">
                              Tuition-Free
                            </span>
                          )}
                        </div>
                        <span className="text-xs text-slate-400 shrink-0 ml-2">
                          {prog.collegeCode}
                        </span>
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {results.news.length > 0 && (
                <div>
                  <p className="px-2 mb-2 text-[11px] font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C] flex items-center gap-1.5">
                    <FiFileText className="h-3.5 w-3.5" />
                    News & Updates
                  </p>
                  <div className="space-y-1">
                    {results.news.map((item) => (
                      <button
                        key={item.slug}
                        type="button"
                        onClick={() => goTo(`/news/${item.slug}`)}
                        className="group flex w-full items-center justify-between rounded px-3 py-2.5 text-left hover:bg-[#F1EEE5] dark:hover:bg-white/5 transition-colors cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-[#082A4A] dark:text-white truncate">
                            {item.title}
                          </p>
                          <p className="text-xs text-[#4A5C6E] dark:text-slate-400">
                            {item.category} • {item.date}
                          </p>
                        </div>
                        <FiArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#C6A13B] shrink-0 ml-2" />
                      </button>
                    ))}
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        <div className="flex items-center justify-between px-5 py-2.5 bg-[#F7F5EF] dark:bg-black/20 border-t border-[#DAD6CB] dark:border-slate-800 text-[11px] text-[#4A5C6E] dark:text-slate-400">
          <span>{query ? 'Filtered live across BellsTech' : 'Quick suggestions'}</span>
          <span>Press Esc to close</span>
        </div>
      </div>
    </div>
  );
}
