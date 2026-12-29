import { Link } from 'react-router-dom';
import {
  FiActivity,
  FiArrowRight,
  FiArrowUpRight,
  FiAward,
  FiBookOpen,
  FiCheckCircle,
  FiClipboard,
  FiCpu,
  FiFileText,
  FiGlobe,
  FiLayers,
  FiLink,
  FiSun,
  FiTrendingUp,
} from 'react-icons/fi';
import { RESEARCH_CENTRES, RESEARCH_JOURNALS, RESEARCH_THEMES } from '../data/universityData';
import { useSEO } from '../hooks/useSEO';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const THEME_ICONS = [FiSun, FiCpu, FiActivity, FiLayers, FiGlobe, FiTrendingUp];
const CENTRE_ICONS = {
  climate: FiSun,
  ai: FiCpu,
  leaf: FiLayers,
  link: FiLink,
  cpu: FiCpu,
  clipboard: FiClipboard,
};

export function ResearchPage() {
  useSEO({
    title: 'Research & Innovation',
    description:
      'Discover research at Bells University of Technology, Ota: sustainable engineering, AI and data, food security, resilient cities, applied sciences and management — plus research centres and academic journals.',
    path: '/research',
    image: '/images/bells-science-lab.jpg',
    keywords:
      'Bells University research, BellsTech innovation, THE Impact Rankings, sustainable engineering, artificial intelligence, food security, research centres, BUJASE',
  });

  return (
    <div>
      <PageHero
        eyebrow="Research & Innovation"
        title="Research That Moves Society Forward"
        subtitle="From clean energy and food security to artificial intelligence and resilient cities, BellsTech scholars are turning applied research into practical solutions for Nigeria and the world."
        image="/images/bells-science-lab.jpg"
        imageAlt="Teaching and research laboratory at Bells University of Technology"
        breadcrumbs={[{ label: 'Research' }]}
      />

      {/* Impact metrics */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
          {[
            { icon: FiTrendingUp, value: '7th', label: 'in Nigeria', sub: 'THE Impact Rankings 2026' },
            { icon: FiAward, value: 'Top 2%', label: 'Global scientists', sub: 'Engineering faculty recognised worldwide' },
            { icon: FiGlobe, value: '6', label: 'Research centres & units', sub: 'Focused on national priorities' },
            { icon: FiFileText, value: '4', label: 'Academic journals', sub: 'Peer-reviewed Bells publications' },
          ].map((stat, idx) => (
            <Reveal key={stat.label} delay={idx * 70}>
              <div className="group h-full rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 p-5 sm:p-6 shadow-sm hover:border-[#C6A13B]  transition-all duration-300">
                <stat.icon className="h-6 w-6 text-[#C6A13B]" aria-hidden="true" />
                <p className="mt-4 font-serif text-3xl sm:text-4xl font-bold text-[#082A4A] dark:text-white">
                  {stat.value}
                </p>
                <p className="mt-1 text-sm font-semibold text-[#082A4A] dark:text-slate-100">
                  {stat.label}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-[#4A5C6E] dark:text-slate-400">
                  {stat.sub}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Research themes */}
      <section className="bg-[#F1EEE5] dark:bg-[#08243F] border-y border-[#DAD6CB] dark:border-slate-800 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
              Research Themes
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#082A4A] dark:text-white">
              Where Our Scholars Focus
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#263747] dark:text-slate-300">
              Our research agenda is organised around six interdisciplinary themes that connect
              colleges, laboratories, and industry partners.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {RESEARCH_THEMES.map((theme, idx) => {
              const Icon = THEME_ICONS[idx] || FiActivity;
              return (
                <Reveal key={theme.title} delay={idx * 60}>
                  <article className="group flex h-full flex-col rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 p-6 shadow-sm hover:shadow-sm  hover:border-[#C6A13B]/70 transition-all duration-300">
                    <div className="flex items-center justify-between gap-3">
                      <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#082A4A] dark:bg-[#C6A13B] text-[#D9BA6C] dark:text-[#082A4A] ">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <span className="rounded-full bg-[#082A4A]/8 dark:bg-[#D9BA6C]/12 px-2.5 py-1 text-[10px] font-bold tracking-normal text-[#082A4A] dark:text-[#D9BA6C]">
                        {theme.college}
                      </span>
                    </div>
                    <h3 className="mt-4 font-serif text-xl font-bold text-[#082A4A] dark:text-white">
                      {theme.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#263747] dark:text-slate-300">
                      {theme.description}
                    </p>
                  </article>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Impact ranking feature */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-md shadow-md border border-[#DAD6CB] dark:border-slate-700">
              <img
                src="/images/students-lab.jpg"
                alt="Bells University students performing an experiment in a teaching laboratory"
                loading="lazy"
                className="h-full w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#082A4A]/90 to-transparent p-5">
                <p className="text-xs font-bold tracking-normal text-[#D9BA6C]">
                  Sustainability Impact
                </p>
                <p className="text-sm text-white">United Nations Sustainable Development Goals</p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-6">
            <p className="text-xs font-bold tracking-normal text-[#28734F] dark:text-[#D9BA6C]">
              Global Recognition
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold leading-tight text-[#082A4A] dark:text-white">
              7th in Nigeria in the 2026 THE Impact Rankings
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#263747] dark:text-slate-300">
              In its historic debut in the Times Higher Education Sustainability Impact Rankings,
              Bells University of Technology placed 7th overall in Nigeria and 6th among private
              universities — recognition of how our teaching, research, outreach, and campus
              stewardship align with the UN Sustainable Development Goals.
            </p>
            <ul className="mt-6 space-y-3 text-sm text-[#263747] dark:text-slate-200">
              {[
                'Research linked to clean energy, climate action, food systems, and quality education.',
                'Two engineering professors recognised among the world’s top 2% scientists.',
                'BUMARC 2026 hosted on campus, marking a decade of multidisciplinary research exchange.',
                'The 10th Inaugural Lecture delivered by Prof. John Abiodun Daramola.',
              ].map((point) => (
                <li key={point} className="flex items-start gap-2.5">
                  <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A13B]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
            <Link
              to="/news/the-impact-rankings-2026-seventh-nigeria"
              className="group mt-7 inline-flex items-center gap-2 rounded bg-[#082A4A] dark:bg-[#C6A13B] px-5 py-3 text-sm font-semibold text-white dark:text-[#082A4A] hover:bg-[#17669A] dark:hover:bg-[#D9BA6C] transition-colors"
            >
              Read the Full Story
              <FiArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>
        </div>
      </section>

      {/* Centres & units */}
      <section className="bg-[#082A4A] text-white py-20 relative overflow-hidden">
        <div className="academic-grid-pattern pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-bold tracking-normal text-[#D9BA6C]">
              Centres &amp; Units
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-white">
              Specialist Hubs for Applied Research
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-300">
              Our centres and units bring researchers together across disciplines and connect them
              with industry, government, and international partners.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {RESEARCH_CENTRES.map((centre, idx) => {
              const Icon = CENTRE_ICONS[centre.icon] || FiGlobe;
              return (
                <Reveal key={centre.name} delay={idx * 60}>
                  <div className="group h-full rounded-md bg-white/5 border border-white/10 p-6 backdrop-blur-sm hover:bg-white/10 hover:border-[#D9BA6C]/50 transition-all duration-300">
                    <Icon className="h-6 w-6 text-[#D9BA6C]" aria-hidden="true" />
                    <h3 className="mt-4 font-serif text-lg font-bold text-white">{centre.name}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{centre.focus}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Journals */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          <Reveal className="lg:col-span-4">
            <FiBookOpen className="h-8 w-8 text-[#C6A13B]" aria-hidden="true" />
            <p className="mt-4 text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
              Scholarly Publishing
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#082A4A] dark:text-white">
              Bells University Journals
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#263747] dark:text-slate-300">
              Our peer-reviewed journals publish original research from BellsTech faculty and
              collaborators worldwide, covering applied sciences, management, technology, and the
              built environment.
            </p>
            <a
              href="https://www.bellsuniversity.edu.ng/journals/"
              target="_blank"
              rel="noopener noreferrer"
              className="mt-6 inline-flex items-center gap-2 text-sm font-bold text-[#082A4A] dark:text-[#D9BA6C] link-underline"
            >
              Visit the Journals Portal
              <FiArrowUpRight className="h-4 w-4" />
            </a>
          </Reveal>

          <div className="lg:col-span-8 space-y-4">
            {RESEARCH_JOURNALS.map((journal, idx) => (
              <Reveal key={journal.title} delay={idx * 60}>
                <article className="group flex items-start gap-4 rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 p-5 sm:p-6 shadow-sm hover:border-[#C6A13B] transition-colors">
                  <span className="mt-0.5 inline-flex h-10 w-10 shrink-0 items-center justify-center rounded bg-[#082A4A]/8 dark:bg-[#D9BA6C]/12 font-serif text-sm font-bold text-[#082A4A] dark:text-[#D9BA6C]">
                    0{idx + 1}
                  </span>
                  <div>
                    <h3 className="font-serif text-base sm:text-lg font-bold text-[#082A4A] dark:text-white">
                      {journal.title}
                    </h3>
                    <p className="mt-1 text-sm leading-relaxed text-[#263747] dark:text-slate-300">
                      {journal.description}
                    </p>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 pb-20">
        <Reveal>
          <div className="rounded-md bg-[#082A4A] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold tracking-normal text-[#D9BA6C]">
                Partner With BellsTech
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold">
                Let’s turn research into real-world impact
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-200">
                Industry, government agencies, and international institutions can collaborate with
                our centres, units, and college researchers.
              </p>
            </div>
            <Link
              to="/contact"
              className="inline-flex shrink-0 items-center justify-center gap-2 rounded bg-[#C6A13B] px-5 py-3 text-sm font-bold text-[#082A4A] hover:bg-[#D9BA6C] transition-colors"
            >
              Start a Conversation
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </Reveal>
      </section>
    </div>
  );
}
