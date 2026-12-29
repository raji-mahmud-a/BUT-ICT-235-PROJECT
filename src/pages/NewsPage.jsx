import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCalendar,
  FiClock,
  FiMapPin,
  FiSearch,
} from 'react-icons/fi';
import { NEWS_ARTICLES, UPCOMING_EVENTS, UNIVERSITY_INFO } from '../data/universityData';
import { useSEO } from '../hooks/useSEO';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

export function NewsPage() {
  const [category, setCategory] = useState('All');
  const [query, setQuery] = useState('');

  useSEO({
    title: 'News & Events',
    description:
      'Read the latest news, announcements, academic calendar notices and stories from Bells University of Technology, Ota — convocation, rankings, research, leadership and campus life.',
    path: '/news',
    image: '/images/bells-convocation.png',
    keywords:
      'Bells University news, BellsTech events, convocation, THE Impact Rankings, university announcements, Ota news',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollectionPage',
      name: 'News & Events | Bells University of Technology',
      hasPart: NEWS_ARTICLES.map((article) => ({
        '@type': 'NewsArticle',
        headline: article.title,
        datePublished: article.date,
        image: article.image,
        url: `/news/${article.slug}`,
      })),
    },
  });

  const categories = useMemo(
    () => ['All', ...new Set(NEWS_ARTICLES.map((article) => article.category))],
    []
  );

  const leadArticle = NEWS_ARTICLES.find((article) => article.featured) || NEWS_ARTICLES[0];

  const filteredArticles = useMemo(() => {
    const q = query.trim().toLowerCase();
    return NEWS_ARTICLES.filter((article) => {
      const matchesCategory = category === 'All' || article.category === category;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [category, query]);

  const showLead = category === 'All' && !query.trim();

  return (
    <div>
      <PageHero
        eyebrow="Newsroom"
        title="News, Stories & Events"
        subtitle="Stay close to the BellsTech community — the achievements, research breakthroughs, ceremonies, and announcements shaping our campus."
        image="/images/bells-convocation.png"
        imageAlt="Bells University graduates at a convocation ceremony"
        breadcrumbs={[{ label: 'News & Events' }]}
      />

      {/* Lead story */}
      {leadArticle && (
        <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16">
          <Reveal>
            <article className="group grid grid-cols-1 lg:grid-cols-12 overflow-hidden rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 shadow-sm hover:shadow-md transition-all duration-300">
              <Link
                to={`/news/${leadArticle.slug}`}
                className="relative lg:col-span-7 overflow-hidden bg-[#F1EEE5] dark:bg-slate-900 aspect-[16/10] lg:aspect-auto lg:min-h-[380px]"
              >
                <img
                  src={leadArticle.image}
                  alt={leadArticle.alt}
                  className="absolute inset-0 h-full w-full object-cover object-top "
                />
                <span className="absolute left-4 top-4 rounded-full bg-[#082A4A]/90 px-3 py-1 text-[11px] font-bold tracking-normal text-[#D9BA6C] backdrop-blur-sm">
                  Featured Story
                </span>
              </Link>
              <div className="lg:col-span-5 flex flex-col justify-center p-6 sm:p-8 lg:p-10">
                <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#4A5C6E] dark:text-slate-400">
                  <span className="font-bold tracking-normal text-[#28734F] dark:text-[#D9BA6C]">
                    {leadArticle.category}
                  </span>
                  <span>•</span>
                  <span>{leadArticle.date}</span>
                  <span>•</span>
                  <span>{leadArticle.readTime}</span>
                </div>
                <h2 className="mt-3 font-serif text-2xl sm:text-3xl font-bold leading-snug text-[#082A4A] dark:text-white group-hover:text-[#17669A] dark:group-hover:text-[#D9BA6C] transition-colors">
                  <Link to={`/news/${leadArticle.slug}`}>{leadArticle.title}</Link>
                </h2>
                <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#263747] dark:text-slate-300">
                  {leadArticle.excerpt}
                </p>
                <Link
                  to={`/news/${leadArticle.slug}`}
                  className="mt-6 inline-flex w-fit items-center gap-2 rounded bg-[#082A4A] dark:bg-[#C6A13B] px-5 py-3 text-sm font-semibold text-white dark:text-[#082A4A] hover:bg-[#17669A] dark:hover:bg-[#D9BA6C] transition-colors"
                >
                  Read the Full Story
                  <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </Link>
              </div>
            </article>
          </Reveal>
        </section>
      )}

      {/* All stories with filters */}
      <section className="bg-[#F1EEE5] dark:bg-[#08243F] border-y border-[#DAD6CB] dark:border-slate-800 py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
              <div>
                <p className="text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
                  News Archive
                </p>
                <h2 className="mt-2 font-serif text-3xl font-bold text-[#082A4A] dark:text-white">
                  Latest From BellsTech
                </h2>
              </div>
              <div className="relative w-full lg:w-80">
                <FiSearch className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
                <input
                  type="search"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="Search stories..."
                  aria-label="Search news stories"
                  className="w-full rounded border border-[#DAD6CB] dark:border-slate-700 bg-white dark:bg-[#0B2B49] py-2.5 pl-10 pr-4 text-sm text-[#082A4A] dark:text-white placeholder:text-slate-400 focus:border-[#082A4A] dark:focus:border-[#D9BA6C] focus:outline-none"
                />
              </div>
            </div>

            <div className="mt-6 flex flex-wrap gap-2">
              {categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setCategory(cat)}
                  aria-pressed={category === cat}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                    category === cat
                      ? 'bg-[#082A4A] text-white dark:bg-[#C6A13B] dark:text-[#082A4A] shadow-sm'
                      : 'bg-white dark:bg-[#0B2B49] text-[#263747] dark:text-slate-300 border border-[#DAD6CB] dark:border-slate-700 hover:border-[#C6A13B]'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </Reveal>

          {(() => {
            const visible = showLead
              ? filteredArticles.filter((article) => article.slug !== leadArticle?.slug)
              : filteredArticles;

            if (visible.length === 0) {
              return (
                <div className="mt-10 rounded-md border border-dashed border-slate-300 dark:border-slate-700 bg-white/60 dark:bg-[#0B2B49]/60 p-12 text-center">
                  <p className="font-serif text-lg font-bold text-[#082A4A] dark:text-white">
                    No stories match your search
                  </p>
                  <button
                    type="button"
                    onClick={() => {
                      setCategory('All');
                      setQuery('');
                    }}
                    className="mt-3 text-sm font-semibold text-[#17669A] dark:text-[#D9BA6C] hover:underline cursor-pointer"
                  >
                    Reset filters
                  </button>
                </div>
              );
            }

            return (
              <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {visible.map((article, idx) => (
                  <Reveal key={article.slug} delay={idx * 55}>
                    <article className="group flex h-full flex-col overflow-hidden rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 shadow-sm hover:shadow-md  transition-all duration-300">
                      <Link
                        to={`/news/${article.slug}`}
                        className="relative block aspect-[16/10] overflow-hidden bg-[#F1EEE5] dark:bg-slate-900"
                      >
                        <img
                          src={article.image}
                          alt={article.alt}
                          loading="lazy"
                          className="h-full w-full object-cover object-top "
                        />
                        <span className="absolute left-3 top-3 rounded-full bg-[#082A4A]/90 px-2.5 py-1 text-[10px] font-bold tracking-normal text-[#D9BA6C]">
                          {article.category}
                        </span>
                      </Link>
                      <div className="flex flex-1 flex-col justify-between p-5">
                        <div>
                          <p className="text-xs text-[#4A5C6E] dark:text-slate-400">
                            {article.date} • {article.readTime}
                          </p>
                          <h3 className="mt-2 font-serif text-lg font-bold leading-snug text-[#082A4A] dark:text-white group-hover:text-[#17669A] dark:group-hover:text-[#D9BA6C] transition-colors">
                            <Link to={`/news/${article.slug}`}>{article.title}</Link>
                          </h3>
                          <p className="mt-2 text-sm leading-relaxed text-[#263747] dark:text-slate-300 line-clamp-3">
                            {article.excerpt}
                          </p>
                        </div>
                        <Link
                          to={`/news/${article.slug}`}
                          className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold tracking-normal text-[#082A4A] dark:text-[#D9BA6C]"
                        >
                          Read more
                          <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                        </Link>
                      </div>
                    </article>
                  </Reveal>
                ))}
              </div>
            );
          })()}
        </div>
      </section>

      {/* Calendar & notices */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-4">
            <p className="text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
              Academic Calendar
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#082A4A] dark:text-white">
              2026/2027 Session Notices
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#263747] dark:text-slate-300">
              Key dates from the 2026/2027 academic session circular. For the complete,
              Senate-approved calendar and any updates, always check the official university
              website.
            </p>
            <a
              href="https://www.bellsuniversity.edu.ng/academic-activities-at-bells-university/academic-calendar/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#082A4A] dark:text-[#D9BA6C] link-underline"
            >
              Official Academic Calendar
              <FiArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>

          <div className="lg:col-span-8 space-y-4">
            {UPCOMING_EVENTS.map((event, idx) => (
              <Reveal key={event.title} delay={idx * 70}>
                <div className="group flex items-start gap-5 rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 p-5 shadow-sm hover:border-[#C6A13B] transition-colors">
                  <div className="flex h-16 w-16 shrink-0 flex-col items-center justify-center rounded-md bg-[#082A4A] dark:bg-[#0D3558] text-white border-b-4 border-[#C6A13B] ">
                    <span className="font-serif text-2xl font-bold leading-none">{event.day}</span>
                    <span className="mt-1 text-[10px] font-bold tracking-[0.16em] text-[#D9BA6C]">
                      {event.month}
                    </span>
                  </div>
                  <div className="min-w-0 flex-1">
                    <span className="text-[10px] font-bold tracking-normal text-[#28734F] dark:text-emerald-400">
                      {event.category} • {event.year}
                    </span>
                    <h3 className="mt-1 font-serif text-lg font-bold text-[#082A4A] dark:text-white">
                      {event.title}
                    </h3>
                    <div className="mt-1.5 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-[#4A5C6E] dark:text-slate-400">
                      <span className="inline-flex items-center gap-1">
                        <FiMapPin className="h-3.5 w-3.5" />
                        {event.location}
                      </span>
                      <span className="inline-flex items-center gap-1">
                        <FiClock className="h-3.5 w-3.5" />
                        {event.time}
                      </span>
                    </div>
                  </div>
                </div>
              </Reveal>
            ))}

            <Reveal>
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-md bg-[#082A4A] text-white p-6">
                <div className="flex items-start gap-3">
                  <FiCalendar className="mt-1 h-5 w-5 shrink-0 text-[#D9BA6C]" />
                  <div>
                    <p className="font-serif text-lg font-bold">Looking for more university news?</p>
                    <p className="mt-1 text-sm text-slate-300">
                      The official BellsTech website publishes press releases, circulars, and
                      event updates throughout the year.
                    </p>
                  </div>
                </div>
                <a
                  href={`${UNIVERSITY_INFO.officialPortal}/news/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex shrink-0 items-center justify-center gap-2 rounded bg-[#C6A13B] px-5 py-3 text-sm font-bold text-[#082A4A] hover:bg-[#D9BA6C] transition-colors"
                >
                  Visit Newsroom
                  <FiArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </div>
        </div>
      </section>
    </div>
  );
}
