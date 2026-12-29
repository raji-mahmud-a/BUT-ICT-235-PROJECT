import { Link } from 'react-router-dom';
import { FiArrowRight, FiAward, FiCheckCircle, FiShield, FiTarget } from 'react-icons/fi';
import {
  LEADERSHIP_PROFILES,
  MILESTONES,
  UNIVERSITY_INFO,
} from '../data/universityData';
import { useSEO } from '../hooks/useSEO';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

export function AboutPage() {
  useSEO({
    title: 'About Bells University',
    description:
      'Discover the history, vision, mission, motto, leadership, milestones, and crest of Bells University of Technology, Ota — Nigeria’s first private university of technology.',
    path: '/about',
    image: '/images/bells-founder-leadership.png',
  });

  return (
    <div>
      <PageHero
        eyebrow="About BellsTech"
        title="Nigeria's First Private University of Technology"
        subtitle="Founded in 2004 with an enduring mandate to blend scientific knowledge, practical technology, and moral integrity for societal transformation."
        image="/images/bells-main-gate.png"
        imageAlt="Bells University of Technology main gate in Ota"
        breadcrumbs={[{ label: 'About' }]}
      />

      {/* Heritage Story & Crest */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <Reveal className="lg:col-span-7 space-y-5">
            <p className="text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
              Who We Are
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-bold text-[#082A4A] dark:text-white leading-tight">
              Pioneering Purpose-Driven Technology Education Since 2004
            </h2>
            <p className="text-base leading-relaxed text-[#263747] dark:text-slate-300">
              Bells University of Technology (BellsTech), situated on {UNIVERSITY_INFO.shortAddress},
              was established in {UNIVERSITY_INFO.founded} by {UNIVERSITY_INFO.foundation}, founded
              by former President of Nigeria {UNIVERSITY_INFO.founder}. It began full academic
              operations in the {UNIVERSITY_INFO.academicStart} session as the first private
              university of technology in Nigeria.
            </p>
            <p className="text-base leading-relaxed text-[#263747] dark:text-slate-300">
              Guided by the philosophy that theory must always meet hands-on application, our seven
              academic colleges train engineers, computer scientists, architects, food technologists,
              natural scientists, and principled business leaders equipped to address real global
              and African challenges.
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-3">
              {[
                'Fully accredited by the National Universities Commission (NUC)',
                'Engineering programmes accredited by COREN & NSE',
                '7th overall in Nigeria, 2026 THE Impact Rankings',
                'Serene, secure residential campus in Ota, Ogun State',
              ].map((item) => (
                <div key={item} className="flex items-start gap-2.5">
                  <FiCheckCircle className="h-5 w-5 text-[#28734F] dark:text-emerald-400 shrink-0 mt-0.5" />
                  <span className="text-sm text-[#263747] dark:text-slate-200">{item}</span>
                </div>
              ))}
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-5">
            <div className="rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 p-8 text-center shadow-sm">
              <div className="mx-auto flex h-44 w-44 items-center justify-center rounded-full bg-white p-3 shadow-md ring-2 ring-[#C6A13B]/50 overflow-hidden">
                <img
                  src={UNIVERSITY_INFO.logo}
                  alt="Bells University of Technology Official Crest reading Chords of Knowledge"
                  className="h-full w-full object-contain"
                />
              </div>
              <p className="mt-6 text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
                Official University Crest
              </p>
              <h3 className="mt-1 font-serif text-xl font-bold text-[#082A4A] dark:text-white">
                “{UNIVERSITY_INFO.crestMotto}”
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#263747] dark:text-slate-300">
                Three golden bells ring above an open book cradling the globe — symbolizing harmony,
                universal knowledge, global impact, and our motto:{' '}
                <strong className="text-[#082A4A] dark:text-[#D9BA6C]">
                  “{UNIVERSITY_INFO.motto}.”
                </strong>
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Vision, Mission & Values */}
      <section className="bg-[#082A4A] text-white py-20 relative overflow-hidden">
        <div className="academic-grid-pattern absolute inset-0 opacity-35" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                icon: FiTarget,
                title: 'Our Vision',
                text: UNIVERSITY_INFO.vision,
              },
              {
                icon: FiAward,
                title: 'Our Mission',
                text: UNIVERSITY_INFO.mission,
              },
              {
                icon: FiShield,
                title: 'Our Motto & Ethos',
                text: `“${UNIVERSITY_INFO.motto}” — championing discipline, creativity, environmental stewardship, and world-class academic standards in every student.`,
              },
            ].map((card, i) => (
              <Reveal key={card.title} delay={i * 80}>
                <div className="h-full rounded-md bg-white/5 border border-white/10 p-7 backdrop-blur-sm">
                  <card.icon className="h-7 w-7 text-[#D9BA6C]" aria-hidden="true" />
                  <h3 className="mt-4 font-serif text-2xl font-bold text-white">{card.title}</h3>
                  <p className="mt-3 text-sm sm:text-base leading-relaxed text-slate-200">
                    {card.text}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Leadership Section with Real Photo */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          <Reveal className="lg:col-span-5">
            <div className="overflow-hidden rounded-md shadow-md border border-[#DAD6CB] dark:border-slate-700">
              <img
                src="/images/bells-founder-leadership.png"
                alt="Founder Chief Olusegun Obasanjo with Bells University of Technology leadership"
                className="w-full aspect-[4/3] object-cover object-top"
              />
              <div className="bg-white dark:bg-[#0B2B49] p-5 border-t border-[#E7E3D8] dark:border-slate-800">
                <p className="text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
                  Heritage &amp; Stewardship
                </p>
                <p className="mt-1 text-sm text-[#263747] dark:text-slate-300">
                  Founder Chief Olusegun Obasanjo alongside university leadership at Ota campus.
                </p>
              </div>
            </div>
          </Reveal>

          <div className="lg:col-span-7">
            <Reveal>
              <p className="text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
                University Governance
              </p>
              <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#082A4A] dark:text-white">
                Leadership &amp; Legacy
              </h2>
            </Reveal>

            <div className="mt-8 space-y-5">
              {LEADERSHIP_PROFILES.map((person, i) => (
                <Reveal key={person.name} delay={i * 75}>
                  <div className="rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 p-6 shadow-sm">
                    <p className="text-xs font-bold tracking-normal text-[#28734F] dark:text-[#D9BA6C]">
                      {person.role}
                    </p>
                    <h3 className="mt-1 font-serif text-xl font-bold text-[#082A4A] dark:text-white">
                      {person.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#263747] dark:text-slate-300">
                      {person.detail}
                    </p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Historical Milestones Timeline */}
      <section className="bg-[#F1EEE5] dark:bg-[#08243F] border-t border-[#DAD6CB] dark:border-slate-800 py-20">
        <div className="mx-auto max-w-5xl px-5 sm:px-8 lg:px-10">
          <Reveal className="text-center mb-14">
            <p className="text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
              Key Milestones
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#082A4A] dark:text-white">
              Our Journey Through Time
            </h2>
          </Reveal>

          <div className="relative border-l-2 border-[#C6A13B]/50 ml-3 sm:ml-6 space-y-10 pl-8">
            {MILESTONES.map((m, idx) => (
              <Reveal key={m.year} delay={idx * 70}>
                <div className="relative">
                  <span
                    className="absolute -left-[41px] top-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-[#C6A13B] ring-4 ring-[#F7F5EF] dark:ring-[#08243F]"
                    aria-hidden="true"
                  />
                  <span className="inline-block rounded-full bg-[#082A4A] dark:bg-[#D9BA6C]/15 px-3 py-0.5 text-xs font-bold text-[#D9BA6C]">
                    {m.year}
                  </span>
                  <h3 className="mt-2 font-serif text-xl font-bold text-[#082A4A] dark:text-white">
                    {m.title}
                  </h3>
                  <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-[#263747] dark:text-slate-300">
                    {m.description}
                  </p>
                </div>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-14 text-center">
            <Link
              to="/colleges"
              className="inline-flex items-center gap-2 rounded bg-[#082A4A] dark:bg-[#C6A13B] px-6 py-3.5 text-sm font-semibold text-white dark:text-[#082A4A] hover:bg-[#17669A] dark:hover:bg-[#D9BA6C] transition-colors"
            >
              Explore Our Academic Colleges
              <FiArrowRight className="h-4 w-4" />
            </Link>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
