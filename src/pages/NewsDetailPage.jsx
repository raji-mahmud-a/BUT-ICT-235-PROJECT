import { useEffect, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import {
  FiArrowLeft,
  FiArrowRight,
  FiArrowUpRight,
  FiCheck,
  FiClock,
  FiLink,
  FiShare2,
} from 'react-icons/fi';
import { NEWS_ARTICLES, UNIVERSITY_INFO } from '../data/universityData';
import { useSEO } from '../hooks/useSEO';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { NotFoundPage } from './NotFoundPage';

const SITE_ORIGIN =
  typeof window !== 'undefined' && window.location.origin.startsWith('http')
    ? window.location.origin
    : 'https://www.bellsuniversity.edu.ng';

export function NewsDetailPage() {
  const { slug } = useParams();
  const article = NEWS_ARTICLES.find((item) => item.slug === slug);
  const [copied, setCopied] = useState(false);

  useSEO({
    title: article ? article.title : 'Story Not Found',
    description: article?.excerpt || 'The requested news story could not be found.',
    path: article ? `/news/${article.slug}` : '/news',
    image: article?.image || '/images/bells-convocation.png',
    imageAlt: article?.alt,
    type: article ? 'article' : 'website',
    noindex: !article,
    jsonLd: article
      ? {
          '@context': 'https://schema.org',
          '@type': 'NewsArticle',
          headline: article.title,
          description: article.excerpt,
          image: article.image.startsWith('http')
            ? article.image
            : `${SITE_ORIGIN}${article.image}`,
          datePublished: article.date,
          articleSection: article.category,
          publisher: {
            '@type': 'CollegeOrUniversity',
            name: UNIVERSITY_INFO.name,
            logo: {
              '@type': 'ImageObject',
              url: `${SITE_ORIGIN}${UNIVERSITY_INFO.logo}`,
            },
          },
          mainEntityOfPage: `${SITE_ORIGIN}/news/${article.slug}`,
        }
      : undefined,
  });

  useEffect(() => {
    setCopied(false);
  }, [slug]);

  if (!article) {
    return <NotFoundPage />;
  }

  const related = NEWS_ARTICLES.filter(
    (item) => item.slug !== article.slug && item.category === article.category
  );
  const fallbackRelated = NEWS_ARTICLES.filter((item) => item.slug !== article.slug);
  const suggestions = [...related, ...fallbackRelated]
    .filter((item, index, arr) => arr.findIndex((x) => x.slug === item.slug) === index)
    .slice(0, 3);

  const shareUrl = `${SITE_ORIGIN}/news/${article.slug}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div>
      <PageHero
        eyebrow={`${article.category} • ${article.date}`}
        title={article.title}
        subtitle={article.excerpt}
        image={article.image}
        imageAlt={article.alt}
        breadcrumbs={[
          { label: 'News & Events', to: '/news' },
          { label: article.category },
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12">
          {/* Article body */}
          <article className="lg:col-span-8">
            <Reveal>
              <Link
                to="/news"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#082A4A] dark:text-[#D9BA6C] hover:underline mb-6"
              >
                <FiArrowLeft className="h-4 w-4" />
                Back to all stories
              </Link>

              <div className="flex flex-wrap items-center gap-x-4 gap-y-2 text-xs font-medium text-[#4A5C6E] dark:text-slate-400 pb-6 border-b border-[#DAD6CB] dark:border-slate-800">
                <span className="rounded-full bg-[#082A4A]/8 dark:bg-[#D9BA6C]/12 px-3 py-1 font-bold tracking-normal text-[#082A4A] dark:text-[#D9BA6C]">
                  {article.category}
                </span>
                <span>{article.date}</span>
                <span className="inline-flex items-center gap-1">
                  <FiClock className="h-3.5 w-3.5" />
                  {article.readTime}
                </span>
              </div>
            </Reveal>

            <figure className="mt-8 overflow-hidden rounded-md shadow-sm border border-[#DAD6CB] dark:border-slate-800">
              <img
                src={article.image}
                alt={article.alt}
                className="w-full max-h-[460px] object-cover object-top"
              />
              <figcaption className="bg-white dark:bg-[#0B2B49] px-4 py-3 text-xs text-[#4A5C6E] dark:text-slate-400 border-t border-[#E7E3D8] dark:border-slate-800">
                {article.alt}
              </figcaption>
            </figure>

            <div className="mt-10 space-y-6">
              {article.body.map((paragraph, idx) => (
                <Reveal key={paragraph.slice(0, 40)} delay={idx * 40}>
                  <p
                    className={`leading-relaxed text-[#263747] dark:text-slate-200 ${
                      idx === 0
                        ? 'text-lg sm:text-xl font-medium text-[#082A4A] dark:text-slate-100'
                        : 'text-base'
                    }`}
                  >
                    {paragraph}
                  </p>
                </Reveal>
              ))}
            </div>

            <Reveal className="mt-10">
              <blockquote className="rounded-md border-l-4 border-[#C6A13B] bg-[#F1EEE5] dark:bg-[#08243F] p-6">
                <p className="font-serif text-lg sm:text-xl italic leading-relaxed text-[#082A4A] dark:text-white">
                  “{UNIVERSITY_INFO.motto}.”
                </p>
                <footer className="mt-2 text-xs font-bold tracking-normal text-[#082A4A] dark:text-[#D9BA6C]">
                  {UNIVERSITY_INFO.name}
                </footer>
              </blockquote>
            </Reveal>

            <Reveal className="mt-10">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-md border border-[#DAD6CB] dark:border-slate-800 bg-white dark:bg-[#0B2B49] p-5">
                <div className="flex items-center gap-2 text-sm font-semibold text-[#263747] dark:text-slate-200">
                  <FiShare2 className="h-4 w-4 text-[#C6A13B]" />
                  Share this story
                </div>
                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center justify-center gap-2 rounded border border-[#DAD6CB] dark:border-slate-700 px-4 py-2.5 text-sm font-semibold text-[#082A4A] dark:text-white hover:border-[#C6A13B] transition-colors cursor-pointer"
                >
                  {copied ? (
                    <>
                      <FiCheck className="h-4 w-4 text-[#28734F] dark:text-emerald-400" />
                      Link copied
                    </>
                  ) : (
                    <>
                      <FiLink className="h-4 w-4" />
                      Copy article link
                    </>
                  )}
                </button>
              </div>
            </Reveal>
          </article>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <Reveal>
              <div className="rounded-md bg-[#082A4A] text-white p-6 shadow-sm">
                <p className="text-xs font-bold tracking-normal text-[#D9BA6C]">
                  About BellsTech
                </p>
                <h2 className="mt-2 font-serif text-xl font-bold">
                  {UNIVERSITY_INFO.tagline}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  Founded in {UNIVERSITY_INFO.founded}, Bells University of Technology is
                  committed to transforming society through environment-friendly technologies and
                  innovations.
                </p>
                <Link
                  to="/about"
                  className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#D9BA6C] link-underline"
                >
                  Discover our story
                  <FiArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={80}>
              <div className="rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 p-6">
                <h2 className="font-serif text-lg font-bold text-[#082A4A] dark:text-white">
                  More Stories
                </h2>
                <div className="mt-4 space-y-4">
                  {suggestions.map((item) => (
                    <Link
                      key={item.slug}
                      to={`/news/${item.slug}`}
                      className="group block border-b border-[#E7E3D8] dark:border-slate-800 pb-4 last:border-0 last:pb-0"
                    >
                      <span className="text-[10px] font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
                        {item.category}
                      </span>
                      <p className="mt-1 text-sm font-semibold leading-snug text-[#082A4A] dark:text-slate-100 group-hover:text-[#17669A] dark:group-hover:text-[#D9BA6C] transition-colors">
                        {item.title}
                      </p>
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="rounded-md bg-[#F1EEE5] dark:bg-[#08243F] border border-[#DAD6CB] dark:border-slate-800 p-6">
                <p className="text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
                  Official Source
                </p>
                <p className="mt-2 text-sm leading-relaxed text-[#263747] dark:text-slate-300">
                  Read official press releases, circulars, and announcements on the main Bells
                  University website.
                </p>
                <a
                  href={`${UNIVERSITY_INFO.officialPortal}/news/`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#082A4A] dark:text-[#D9BA6C] link-underline"
                >
                  bellsuniversity.edu.ng
                  <FiArrowUpRight className="h-4 w-4" />
                </a>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </div>
  );
}
