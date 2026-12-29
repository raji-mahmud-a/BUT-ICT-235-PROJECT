import { Link, useParams } from 'react-router-dom';
import { FiArrowLeft, FiArrowRight, FiAward, FiCheckCircle, FiClock } from 'react-icons/fi';
import { COLLEGES } from '../data/universityData';
import { useSEO } from '../hooks/useSEO';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { NotFoundPage } from './NotFoundPage';

export function CollegeDetailPage() {
  const { slug } = useParams();
  const college = COLLEGES.find((c) => c.slug === slug);

  useSEO({
    title: college ? `${college.name} (${college.code})` : 'College Not Found',
    description: college?.description || 'Explore colleges at Bells University of Technology.',
    path: college ? `/colleges/${college.slug}` : '/colleges',
    image: college?.image || '/images/bells-main-gate.png',
  });

  if (!college) return <NotFoundPage />;

  const otherColleges = COLLEGES.filter((c) => c.slug !== college.slug).slice(0, 3);

  return (
    <div>
      <PageHero
        eyebrow={`${college.code} • ${college.accreditation}`}
        title={college.name}
        subtitle={college.tagline}
        image={college.image}
        imageAlt={college.name}
        breadcrumbs={[
          { label: 'Colleges', to: '/colleges' },
          { label: college.shortName },
        ]}
      />

      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          {/* Main Content */}
          <div className="lg:col-span-8 space-y-12">
            <Reveal>
              <Link
                to="/colleges"
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#082A4A] dark:text-[#D9BA6C] hover:underline mb-6"
              >
                <FiArrowLeft className="h-4 w-4" />
                All Colleges
              </Link>
              <h2 className="font-serif text-3xl font-bold text-[#082A4A] dark:text-white">
                College Overview
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#263747] dark:text-slate-300">
                {college.description}
              </p>
            </Reveal>

            {/* Departments & Programmes */}
            <div className="space-y-6">
              <Reveal>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#082A4A] dark:text-white">
                  Departments &amp; Degree Programmes
                </h2>
              </Reveal>

              {college.departments.map((dept, i) => (
                <Reveal key={dept.name} delay={i * 70}>
                  <div className="rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 p-6 shadow-sm">
                    <h3 className="font-serif text-xl font-bold text-[#082A4A] dark:text-white pb-3 border-b border-[#E7E3D8] dark:border-slate-800">
                      {dept.name}
                    </h3>
                    <div className="mt-4 divide-y divide-[#E7E3D8] dark:divide-slate-800/80">
                      {dept.programmes.map((prog) => (
                        <div
                          key={prog.name}
                          className="flex flex-wrap items-center justify-between gap-3 py-3"
                        >
                          <div className="flex flex-wrap items-center gap-2.5">
                            <span className="rounded bg-[#082A4A]/8 dark:bg-[#D9BA6C]/15 px-2.5 py-0.5 text-xs font-bold text-[#082A4A] dark:text-[#D9BA6C]">
                              {prog.degree}
                            </span>
                            <span className="text-sm font-semibold text-[#082A4A] dark:text-slate-100">
                              {prog.name}
                            </span>
                            {prog.tuitionFree && (
                              <span className="rounded-full bg-[#28734F]/15 px-2.5 py-0.5 text-[11px] font-bold text-[#28734F] dark:text-emerald-400">
                                Tuition-Free Option
                              </span>
                            )}
                          </div>
                          <span className="inline-flex items-center gap-1 text-xs font-medium text-[#4A5C6E] dark:text-slate-400">
                            <FiClock className="h-3.5 w-3.5" />
                            {prog.duration}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Sidebar */}
          <aside className="lg:col-span-4 space-y-6">
            <Reveal>
              <div className="rounded-md bg-[#082A4A] text-white p-6 shadow-sm">
                <FiAward className="h-7 w-7 text-[#D9BA6C]" aria-hidden="true" />
                <h3 className="mt-3 font-serif text-xl font-bold">College Highlights</h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-200 leading-relaxed">
                  {college.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5">
                      <FiCheckCircle className="h-4 w-4 text-[#D9BA6C] mt-0.5 shrink-0" />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
                <Link
                  to="/admissions"
                  className="mt-6 flex w-full items-center justify-center gap-2 rounded bg-[#C6A13B] px-4 py-3 text-sm font-bold text-[#082A4A] hover:bg-[#D9BA6C] transition-colors"
                >
                  Admissions Guide
                  <FiArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </Reveal>

            <Reveal delay={90}>
              <div className="rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 p-6">
                <h3 className="font-serif text-lg font-bold text-[#082A4A] dark:text-white mb-4">
                  Explore Other Colleges
                </h3>
                <div className="space-y-2">
                  {otherColleges.map((c) => (
                    <Link
                      key={c.slug}
                      to={`/colleges/${c.slug}`}
                      className="group flex items-center justify-between rounded px-3 py-2.5 hover:bg-[#F7F5EF] dark:hover:bg-white/5 transition-colors"
                    >
                      <div>
                        <p className="text-sm font-semibold text-[#082A4A] dark:text-slate-100 group-hover:text-[#082A4A] dark:group-hover:text-[#D9BA6C]">
                          {c.shortName}
                        </p>
                        <p className="text-xs text-slate-400">{c.code}</p>
                      </div>
                      <FiArrowRight className="h-4 w-4 text-slate-400 group-hover:text-[#C6A13B]" />
                    </Link>
                  ))}
                </div>
              </div>
            </Reveal>
          </aside>
        </div>
      </section>
    </div>
  );
}
