import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiSearch } from 'react-icons/fi';
import {
  ALL_PROGRAMMES,
  COLLEGES,
  NEWS_ARTICLES,
  RESEARCH_THEMES,
  UNIVERSITY_INFO,
} from '../data/universityData';
import { useSEO } from '../hooks/useSEO';

const UNDERGRADUATE = ALL_PROGRAMMES.filter((p) => p.collegeSlug !== 'postgraduate-studies');
const POSTGRADUATE = ALL_PROGRAMMES.filter((p) => p.collegeSlug === 'postgraduate-studies');
const UNDERGRAD_COLLEGES = COLLEGES.filter((c) => c.slug !== 'postgraduate-studies');
const POSTGRAD_COLLEGE = COLLEGES.find((c) => c.slug === 'postgraduate-studies');
const FEATURED_NEWS = NEWS_ARTICLES.slice(0, 3);

const FACTS = [
  {
    value: '1,061',
    label: 'Graduates in the 18th Convocation class',
    detail: '114 of them earned First-Class honours.',
  },
  {
    value: '7th',
    label: 'Overall in Nigeria',
    detail: '2026 Times Higher Education Impact Rankings.',
  },
  {
    value: '7 colleges',
    label: 'One residential campus in Ota',
    detail: 'Founded in 2004 as Nigeria’s first private university of technology.',
  },
];

const LEVELS = [
  { id: 'undergraduate', label: 'Undergraduate' },
  { id: 'postgraduate', label: 'Postgraduate' },
];

function ProgrammeFinder() {
  const [level, setLevel] = useState('undergraduate');
  const [query, setQuery] = useState('');
  const [college, setCollege] = useState('all');

  const pool = level === 'undergraduate' ? UNDERGRADUATE : POSTGRADUATE;

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return pool.filter((programme) => {
      const matchesCollege =
        level === 'postgraduate' || college === 'all' || programme.collegeSlug === college;
      const matchesQuery =
        !q ||
        [programme.name, programme.degree, programme.collegeName, programme.department].some(
          (value) => value.toLowerCase().includes(q)
        );
      return matchesCollege && matchesQuery;
    });
  }, [pool, level, college, query]);

  const visible = results.slice(0, 5);

  const chooseLevel = (nextLevel) => {
    setLevel(nextLevel);
    setCollege('all');
    setQuery('');
  };

  return (
    <div className="rounded-md border border-[#DAD6CB] dark:border-[#234563] bg-white dark:bg-[#0B2B49] p-5 sm:p-7 lg:p-8">
      <div
        className="flex gap-7 border-b border-[#E7E3D8] dark:border-[#234563]"
        role="tablist"
        aria-label="Choose level of study"
      >
        {LEVELS.map((item) => {
          const selected = level === item.id;
          return (
            <button
              key={item.id}
              type="button"
              role="tab"
              id={`level-tab-${item.id}`}
              aria-selected={selected}
              aria-controls="programme-results"
              onClick={() => chooseLevel(item.id)}
              className={`-mb-px border-b-2 pb-3 font-serif text-base sm:text-lg font-bold transition-colors cursor-pointer ${
                selected
                  ? 'border-[#C6A13B] text-[#082A4A] dark:text-white'
                  : 'border-transparent text-[#4A5C6E] dark:text-slate-400 hover:text-[#082A4A] dark:hover:text-white'
              }`}
            >
              {item.label}
            </button>
          );
        })}
      </div>

      <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-[1fr_auto]">
        <div>
          <label
            htmlFor="programme-search"
            className="block text-sm font-medium text-[#263747] dark:text-slate-200"
          >
            Search programmes
          </label>
          <div className="relative mt-1.5">
            <FiSearch
              className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#4A5C6E] dark:text-slate-400"
              aria-hidden="true"
            />
            <input
              id="programme-search"
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder={
                level === 'undergraduate'
                  ? 'e.g. Mechatronics, Architecture, Food Technology'
                  : 'e.g. MBA, M.Sc., Ph.D.'
              }
              className="w-full rounded-sm border border-[#DAD6CB] dark:border-[#234563] bg-white dark:bg-[#08243F] py-2.5 pl-9 pr-3 text-[15px] text-[#082A4A] dark:text-white placeholder:text-[#4A5C6E] dark:placeholder:text-slate-400 focus:border-[#17669A] dark:focus:border-[#D9BA6C]"
            />
          </div>
        </div>

        {level === 'undergraduate' && (
          <div>
            <label
              htmlFor="programme-college"
              className="block text-sm font-medium text-[#263747] dark:text-slate-200"
            >
              College
            </label>
            <select
              id="programme-college"
              value={college}
              onChange={(event) => setCollege(event.target.value)}
              className="mt-1.5 w-full sm:w-56 rounded-sm border border-[#DAD6CB] dark:border-[#234563] bg-white dark:bg-[#08243F] px-3 py-2.5 text-[15px] text-[#082A4A] dark:text-white focus:border-[#17669A] dark:focus:border-[#D9BA6C]"
            >
              <option value="all">All colleges</option>
              {UNDERGRAD_COLLEGES.map((item) => (
                <option key={item.slug} value={item.slug}>
                  {item.shortName}
                </option>
              ))}
            </select>
          </div>
        )}
      </div>

      <div
        id="programme-results"
        role="tabpanel"
        aria-labelledby={`level-tab-${level}`}
        aria-live="polite"
        className="mt-6 border-t border-[#E7E3D8] dark:border-[#234563]"
      >
        {visible.length === 0 ? (
          <p className="py-8 text-center text-sm text-[#4A5C6E] dark:text-slate-400">
            No programmes match your search. Try a different term or{' '}
            <Link
              to="/colleges"
              className="font-semibold text-[#17669A] dark:text-[#D9BA6C] underline underline-offset-4"
            >
              browse all programmes
            </Link>
            .
          </p>
        ) : (
          <ul className="divide-y divide-[#E7E3D8] dark:divide-[#1A3A58]">
            {visible.map((programme, index) => (
              <li key={`${programme.collegeSlug}-${programme.degree}-${programme.name}-${index}`}>
                <Link
                  to={`/colleges/${programme.collegeSlug}`}
                  className="group flex flex-col gap-1.5 py-3.5 sm:flex-row sm:items-center sm:justify-between sm:gap-4"
                >
                  <span className="flex flex-wrap items-center gap-x-2.5 gap-y-1">
                    <span className="whitespace-nowrap rounded-sm bg-[#082A4A] dark:bg-[#D9BA6C] px-2 py-0.5 text-[11px] font-semibold text-white dark:text-[#082A4A]">
                      {programme.degree}
                    </span>
                    <span className="font-semibold text-[#082A4A] dark:text-slate-100 decoration-[#C6A13B] decoration-2 underline-offset-4 group-hover:underline">
                      {programme.name}
                    </span>
                    {programme.tuitionFree && (
                      <span className="rounded-sm bg-[#28734F]/10 dark:bg-[#28734F]/30 px-2 py-0.5 text-[11px] font-semibold text-[#28734F] dark:text-emerald-300">
                        Tuition-free
                      </span>
                    )}
                  </span>
                  <span className="flex shrink-0 items-center gap-2 text-xs text-[#4A5C6E] dark:text-slate-400">
                    <span>
                      {programme.collegeName} · {programme.duration}
                    </span>
                    <FiArrowRight
                      className="h-4 w-4 text-[#082A4A] dark:text-[#D9BA6C]"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="mt-5 flex flex-col gap-3 border-t border-[#E7E3D8] dark:border-[#234563] pt-5 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-[#4A5C6E] dark:text-slate-400">
          Showing {visible.length} of {results.length} {level} programme
          {results.length === 1 ? '' : 's'}
        </p>
        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
          <Link
            to="/colleges"
            className="text-[#082A4A] dark:text-[#D9BA6C] link-underline"
          >
            View all programmes
          </Link>
          <Link
            to={level === 'undergraduate' ? '/admissions' : '/colleges/postgraduate-studies'}
            className="text-[#17669A] dark:text-[#D9BA6C] link-underline"
          >
            {level === 'undergraduate' ? 'How to apply' : 'Postgraduate school'}
          </Link>
        </div>
      </div>
    </div>
  );
}

export function HomePage() {
  useSEO({
    title: undefined,
    description:
      "Welcome to Bells University of Technology, Ota — Nigeria's first private university of technology. Explore our colleges, programmes, research, admissions information, news and campus life.",
    path: '/',
    image: '/images/bells-main-gate.png',
  });

  return (
    <div>
      {/* Hero — authentic campus photograph with a concise, specific university story */}
      <section className="relative isolate overflow-hidden bg-[#082A4A] text-white">
        <img
          src="/images/bells-main-gate.png"
          alt="The main entrance gate of Bells University of Technology in Ota, Ogun State"
          className="absolute inset-0 h-full w-full object-cover object-center"
        />
        <div className="absolute inset-0 bg-[#082A4A]/60 sm:bg-[#082A4A]/25" aria-hidden="true" />
        <div
          className="absolute inset-0 hidden bg-gradient-to-r from-[#082A4A] via-[#082A4A]/80 to-transparent sm:block"
          aria-hidden="true"
        />

        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20 sm:py-28 lg:py-36">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#E9D394]">
              Bells University of Technology, Ota
            </p>
            <h1 className="mt-3 font-serif text-[2rem] leading-[1.15] sm:text-5xl lg:text-[3.4rem] font-bold text-white">
              Nigeria’s first private university of technology
            </h1>
            <p className="mt-5 max-w-xl text-base sm:text-lg leading-relaxed text-slate-50">
              Founded in 2004 by The Bells Educational Foundation, BellsTech brings together seven
              colleges in engineering, science, computing, environmental studies, management and
              agriculture on one residential campus in Ota, Ogun State.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <a
                href="#programmes"
                className="inline-flex items-center gap-2 rounded-sm bg-[#C6A13B] px-5 py-3 text-sm font-semibold text-[#082A4A] hover:bg-[#D9BA6C] transition-colors"
              >
                Find your programme
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                to="/about"
                className="inline-flex items-center gap-2 rounded-sm border border-white/70 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
              >
                About BellsTech
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Key facts */}
      <section
        aria-label="Bells University of Technology at a glance"
        className="border-b border-[#DAD6CB] dark:border-[#234563] bg-white dark:bg-[#0B2B49]"
      >
        <dl className="mx-auto grid max-w-7xl grid-cols-1 divide-y divide-[#E7E3D8] dark:divide-[#1A3A58] px-5 sm:grid-cols-3 sm:divide-x sm:divide-y-0 sm:px-8 lg:px-10">
          {FACTS.map((fact) => (
            <div key={fact.label} className="py-6 sm:px-8 sm:first:pl-0 sm:last:pr-0">
              <dt className="text-sm text-[#4A5C6E] dark:text-slate-400">{fact.label}</dt>
              <dd>
                <span className="mt-1 block font-serif text-2xl sm:text-3xl font-bold text-[#082A4A] dark:text-white">
                  {fact.value}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-[#263747] dark:text-slate-300">
                  {fact.detail}
                </span>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Programme finder */}
      <section
        id="programmes"
        aria-labelledby="programmes-heading"
        className="scroll-mt-24 py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-12 lg:px-10">
          <div className="lg:col-span-4">
            <p className="text-sm font-semibold text-[#17669A] dark:text-[#D9BA6C]">Study at BellsTech</p>
            <h2
              id="programmes-heading"
              className="mt-2 font-serif text-3xl sm:text-4xl font-bold leading-tight text-[#082A4A] dark:text-white"
            >
              Find your programme
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#263747] dark:text-slate-300">
              Search undergraduate and postgraduate degrees by name or college, then follow the link
              to the department offering your course.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[#263747] dark:text-slate-300">
              Applications are submitted through the official university portal. Our admissions guide
              explains entry routes, requirements and the documents you will need.
            </p>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              <Link to="/admissions" className="text-[#082A4A] dark:text-[#D9BA6C] link-underline">
                Admissions guide
              </Link>
              <Link to="/colleges" className="text-[#17669A] dark:text-[#D9BA6C] link-underline">
                Colleges A–Z
              </Link>
            </div>
          </div>

          <div className="lg:col-span-8">
            <ProgrammeFinder />
          </div>
        </div>
      </section>

      {/* Latest news */}
      <section
        aria-labelledby="news-heading"
        className="border-y border-[#DAD6CB] dark:border-[#234563] bg-white dark:bg-[#0B2B49] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-sm font-semibold text-[#17669A] dark:text-[#D9BA6C]">Newsroom</p>
              <h2
                id="news-heading"
                className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#082A4A] dark:text-white"
              >
                Latest news
              </h2>
            </div>
            <Link
              to="/news"
              className="shrink-0 text-sm font-semibold text-[#082A4A] dark:text-[#D9BA6C] link-underline"
            >
              All news &amp; events
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-12">
            {FEATURED_NEWS.slice(0, 1).map((article) => (
              <article key={article.slug} className="group lg:col-span-7">
                <Link
                  to={`/news/${article.slug}`}
                  className="block overflow-hidden rounded-sm border border-[#DAD6CB] dark:border-[#234563] bg-[#F1EEE5] dark:bg-[#08243F]"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <img
                    src={article.image}
                    alt={article.alt}
                    className="aspect-[16/10] w-full object-cover"
                  />
                </Link>
                <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#4A5C6E] dark:text-slate-400">
                  <span className="font-semibold text-[#17669A] dark:text-[#D9BA6C]">
                    {article.category}
                  </span>
                  <span aria-hidden="true">·</span>
                  <time>{article.date}</time>
                  <span aria-hidden="true">·</span>
                  <span>{article.readTime}</span>
                </div>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-bold leading-snug text-[#082A4A] dark:text-white">
                  <Link
                    to={`/news/${article.slug}`}
                    className="decoration-[#C6A13B] decoration-2 underline-offset-4 hover:underline"
                  >
                    {article.title}
                  </Link>
                </h3>
                <p className="mt-3 text-base leading-relaxed text-[#263747] dark:text-slate-300">
                  {article.excerpt}
                </p>
                <Link
                  to={`/news/${article.slug}`}
                  className="mt-4 text-sm font-semibold text-[#082A4A] dark:text-[#D9BA6C] link-underline"
                  aria-label={`Read the full story: ${article.title}`}
                >
                  Read the story
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}

            <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
              {FEATURED_NEWS.slice(1, 3).map((article, index) => (
                <article
                  key={article.slug}
                  className={`group ${
                    index > 0 ? 'border-t border-[#E7E3D8] dark:border-[#1A3A58] pt-8' : ''
                  }`}
                >
                  <Link
                    to={`/news/${article.slug}`}
                    className="block overflow-hidden rounded-sm border border-[#DAD6CB] dark:border-[#234563] bg-[#F1EEE5] dark:bg-[#08243F]"
                    tabIndex={-1}
                    aria-hidden="true"
                  >
                    <img
                      src={article.image}
                      alt={article.alt}
                      loading="lazy"
                      className="aspect-[16/10] w-full object-cover"
                    />
                  </Link>
                  <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-[#4A5C6E] dark:text-slate-400">
                    <span className="font-semibold text-[#17669A] dark:text-[#D9BA6C]">
                      {article.category}
                    </span>
                    <span aria-hidden="true">·</span>
                    <time>{article.date}</time>
                  </div>
                  <h3 className="mt-1.5 font-serif text-lg sm:text-xl font-bold leading-snug text-[#082A4A] dark:text-white">
                    <Link
                      to={`/news/${article.slug}`}
                      className="decoration-[#C6A13B] decoration-2 underline-offset-4 hover:underline"
                    >
                      {article.title}
                    </Link>
                  </h3>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Academic colleges */}
      <section aria-labelledby="colleges-heading" className="py-16 sm:py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div className="max-w-2xl">
              <p className="text-sm font-semibold text-[#17669A] dark:text-[#D9BA6C]">
                Academic colleges
              </p>
              <h2
                id="colleges-heading"
                className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#082A4A] dark:text-white"
              >
                Our colleges
              </h2>
              <p className="mt-3 text-base leading-relaxed text-[#263747] dark:text-slate-300">
                Each college brings together teaching departments, laboratories and studios across
                the sciences, engineering, the built environment, management and agriculture.
              </p>
            </div>
            <Link
              to="/colleges"
              className="shrink-0 text-sm font-semibold text-[#082A4A] dark:text-[#D9BA6C] link-underline"
            >
              All colleges &amp; programmes
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-3">
            {UNDERGRAD_COLLEGES.map((college) => (
              <article key={college.slug} className="group">
                <Link
                  to={`/colleges/${college.slug}`}
                  className="block overflow-hidden rounded-sm border border-[#DAD6CB] dark:border-[#234563] bg-[#F1EEE5] dark:bg-[#08243F]"
                  tabIndex={-1}
                  aria-hidden="true"
                >
                  <img
                    src={college.image}
                    alt={college.name}
                    loading="lazy"
                    onError={(event) => {
                      event.currentTarget.src = college.fallbackImage;
                    }}
                    className="aspect-[4/3] w-full object-cover object-center"
                  />
                </Link>
                <p className="mt-4 text-sm text-[#4A5C6E] dark:text-slate-400">
                  {college.code} <span aria-hidden="true">·</span> {college.duration}
                </p>
                <h3 className="mt-1 font-serif text-xl font-bold leading-snug text-[#082A4A] dark:text-white">
                  <Link
                    to={`/colleges/${college.slug}`}
                    className="decoration-[#C6A13B] decoration-2 underline-offset-4 group-hover:underline"
                  >
                    {college.name}
                  </Link>
                </h3>
                <p className="mt-2 text-[15px] leading-relaxed text-[#263747] dark:text-slate-300">
                  {college.tagline}
                </p>
                <Link
                  to={`/colleges/${college.slug}`}
                  className="mt-3 text-sm font-semibold text-[#082A4A] dark:text-[#D9BA6C] link-underline"
                  aria-label={`Departments and programmes in the ${college.name}`}
                >
                  Departments &amp; programmes
                  <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </article>
            ))}
          </div>

          {POSTGRAD_COLLEGE && (
            <div className="mt-14 grid grid-cols-1 items-center gap-8 border-t border-[#DAD6CB] dark:border-[#234563] pt-10 md:grid-cols-12 lg:gap-12">
              <div className="md:col-span-7">
                <p className="text-sm font-semibold text-[#17669A] dark:text-[#D9BA6C]">
                  Postgraduate study
                </p>
                <h3 className="mt-2 font-serif text-2xl sm:text-3xl font-bold text-[#082A4A] dark:text-white">
                  <Link
                    to={`/colleges/${POSTGRAD_COLLEGE.slug}`}
                    className="decoration-[#C6A13B] decoration-2 underline-offset-4 hover:underline"
                  >
                    {POSTGRAD_COLLEGE.name}
                  </Link>
                </h3>
                <p className="mt-3 max-w-2xl text-base leading-relaxed text-[#263747] dark:text-slate-300">
                  {POSTGRAD_COLLEGE.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
                  <Link
                    to={`/colleges/${POSTGRAD_COLLEGE.slug}`}
                    className="text-[#082A4A] dark:text-[#D9BA6C] link-underline"
                  >
                    Explore postgraduate programmes
                    <FiArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                  <Link to="/admissions" className="text-[#17669A] dark:text-[#D9BA6C] link-underline">
                    Admissions guide
                  </Link>
                </div>
              </div>
              <div className="md:col-span-5">
                <img
                  src={POSTGRAD_COLLEGE.image}
                  alt="A lecturer speaking at a Bells University seminar"
                  loading="lazy"
                  onError={(event) => {
                    event.currentTarget.src = POSTGRAD_COLLEGE.fallbackImage;
                  }}
                  className="aspect-[16/10] w-full rounded-sm border border-[#DAD6CB] dark:border-[#234563] object-cover object-center"
                />
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Campus life */}
      <section
        aria-labelledby="campus-life-heading"
        className="border-y border-[#DAD6CB] dark:border-[#234563] bg-white dark:bg-[#0B2B49] py-16 sm:py-20"
      >
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <figure className="lg:col-span-6">
            <img
              src="/images/football-team.jpg"
              alt="The Bells University football team in yellow kits on the campus pitch"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-sm border border-[#DAD6CB] dark:border-[#234563] object-cover object-center"
            />
            <figcaption className="mt-2 text-sm text-[#4A5C6E] dark:text-slate-400">
              The Bells University football team on the Ota campus.
            </figcaption>
          </figure>

          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#17669A] dark:text-[#D9BA6C]">Campus life</p>
            <h2
              id="campus-life-heading"
              className="mt-2 font-serif text-3xl sm:text-4xl font-bold leading-tight text-[#082A4A] dark:text-white"
            >
              A residential campus in Ota
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#263747] dark:text-slate-300">
              Students live and study on a green, secure campus along Km 8, Idiroko Road, close to
              lecture theatres, teaching laboratories and the university library. Between classes,
              clubs, societies, faith groups and inter-university sport keep the community active.
            </p>
            <ul className="mt-6 space-y-2.5 text-[15px] text-[#263747] dark:text-slate-300">
              {[
                'On-campus halls of residence for a focused living and learning community.',
                'Interactive lecture theatres, science laboratories and engineering workshops.',
                'BUFF International Conference Centre for lectures, workshops and ceremonies.',
                'Football, athletics and recreation on campus green spaces.',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#28734F]"
                    aria-hidden="true"
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              <Link to="/campus-life" className="text-[#082A4A] dark:text-[#D9BA6C] link-underline">
                Explore campus life
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link to="/contact" className="text-[#17669A] dark:text-[#D9BA6C] link-underline">
                Visit the campus
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Research */}
      <section aria-labelledby="research-heading" className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-5 sm:px-8 lg:grid-cols-12 lg:gap-14 lg:px-10">
          <div className="lg:col-span-6">
            <p className="text-sm font-semibold text-[#17669A] dark:text-[#D9BA6C]">
              Research &amp; innovation
            </p>
            <h2
              id="research-heading"
              className="mt-2 font-serif text-3xl sm:text-4xl font-bold leading-tight text-[#082A4A] dark:text-white"
            >
              Research that answers real-world questions
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#263747] dark:text-slate-300">
              From renewable energy and food security to artificial intelligence and resilient
              cities, BellsTech staff and students work on applied problems with industry and
              communities. In 2026 the University placed 7th overall in Nigeria in the Times Higher
              Education Impact Rankings.
            </p>
            <ul className="mt-6 grid grid-cols-1 gap-x-6 gap-y-2.5 text-sm sm:grid-cols-2">
              {RESEARCH_THEMES.slice(0, 4).map((theme) => (
                <li key={theme.title} className="flex items-start gap-2.5">
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C6A13B]"
                    aria-hidden="true"
                  />
                  <span>
                    <span className="font-semibold text-[#082A4A] dark:text-slate-100">
                      {theme.title}
                    </span>{' '}
                    <span className="text-[#4A5C6E] dark:text-slate-400">({theme.college})</span>
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm font-semibold">
              <Link to="/research" className="text-[#082A4A] dark:text-[#D9BA6C] link-underline">
                Explore research at BellsTech
                <FiArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                to="/news/the-impact-rankings-2026-seventh-nigeria"
                className="text-[#17669A] dark:text-[#D9BA6C] link-underline"
              >
                Read the rankings story
              </Link>
            </div>
          </div>

          <figure className="lg:col-span-6">
            <img
              src="/images/bells-science-lab.jpg"
              alt="Students working in a teaching laboratory at Bells University of Technology"
              loading="lazy"
              className="aspect-[4/3] w-full rounded-sm border border-[#DAD6CB] dark:border-[#234563] object-cover object-center"
            />
            <figcaption className="mt-2 text-sm text-[#4A5C6E] dark:text-slate-400">
              Students and staff at work in a teaching laboratory at BellsTech.
            </figcaption>
          </figure>
        </div>
      </section>

      {/* Admissions call to action */}
      <section className="bg-[#082A4A] text-white">
        <div className="mx-auto flex max-w-7xl flex-col gap-8 px-5 sm:px-8 lg:flex-row lg:items-center lg:justify-between lg:px-10 py-14">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-[#E9D394]">Admissions 2026/2027</p>
            <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold">
              Ready to take the next step?
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-200">
              Read our admissions guide for entry requirements and application steps, then submit
              your application on the official Bells University portal.
            </p>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Link
              to="/admissions"
              className="inline-flex items-center gap-2 rounded-sm bg-[#C6A13B] px-5 py-3 text-sm font-semibold text-[#082A4A] hover:bg-[#D9BA6C] transition-colors"
            >
              Admissions guide
              <FiArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
            <Link
              to="/contact"
              className="inline-flex items-center gap-2 rounded-sm border border-white/60 px-5 py-3 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Contact us
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
