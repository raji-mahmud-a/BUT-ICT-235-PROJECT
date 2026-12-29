import { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiFilter, FiSearch } from 'react-icons/fi';
import { ALL_PROGRAMMES, COLLEGES } from '../data/universityData';
import { useSEO } from '../hooks/useSEO';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const DEGREE_FILTERS = ['All', 'B.Eng.', 'B.Tech.', 'B.Sc.', 'B.Agric.', 'Tuition-Free'];

export function CollegesPage() {
  useSEO({
    title: 'Colleges & Programmes',
    description:
      'Explore all 7 academic colleges and 40+ NUC-accredited undergraduate and postgraduate programmes at Bells University of Technology, including Engineering, Computing, Sciences, Architecture, Agriculture, and Management.',
    path: '/colleges',
    image: '/images/bells-science-lab.jpg',
  });

  const [search, setSearch] = useState('');
  const [selectedCollege, setSelectedCollege] = useState('all');
  const [selectedDegree, setSelectedDegree] = useState('All');

  const filteredProgrammes = useMemo(() => {
    const q = search.trim().toLowerCase();
    return ALL_PROGRAMMES.filter((p) => {
      const matchCollege = selectedCollege === 'all' || p.collegeSlug === selectedCollege;
      const matchDegree =
        selectedDegree === 'All'
          ? true
          : selectedDegree === 'Tuition-Free'
          ? p.tuitionFree
          : p.degree.includes(selectedDegree);
      const matchQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.collegeName.toLowerCase().includes(q) ||
        p.department.toLowerCase().includes(q) ||
        p.degree.toLowerCase().includes(q);
      return matchCollege && matchDegree && matchQuery;
    });
  }, [search, selectedCollege, selectedDegree]);

  return (
    <div>
      <PageHero
        eyebrow="Academic Directory"
        title="Colleges & Degree Programmes"
        subtitle="Seven specialized colleges delivering NUC-accredited undergraduate and postgraduate degrees across engineering, computing, applied science, the built environment, agriculture, and management."
        image="/images/bells-lecture-hall.png"
        imageAlt="Bells University lecture hall"
        breadcrumbs={[{ label: 'Colleges & Programmes' }]}
      />

      {/* Colleges Overview Grid */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-16">
        <Reveal>
          <div className="mb-10">
            <p className="text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
              7 Colleges
            </p>
            <h2 className="mt-2 font-serif text-3xl font-bold text-[#082A4A] dark:text-white">
              Browse by College
            </h2>
          </div>
        </Reveal>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {COLLEGES.map((col, idx) => (
            <Reveal key={col.slug} delay={idx * 50}>
              <Link
                to={`/colleges/${col.slug}`}
                className="group flex h-full flex-col overflow-hidden rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 shadow-sm hover:shadow-md  transition-all duration-300"
              >
                <div className="relative overflow-hidden aspect-[16/10] bg-[#F1EEE5] dark:bg-slate-900">
                  <img
                    src={col.image}
                    alt={col.name}
                    onError={(e) => {
                      e.currentTarget.src = col.fallbackImage;
                    }}
                    className="h-full w-full object-cover "
                  />
                  <span className="absolute top-3 left-3 rounded bg-[#082A4A]/85 px-2.5 py-1 text-[10px] font-bold tracking-[0.14em] text-[#D9BA6C]">
                    {col.code}
                  </span>
                </div>
                <div className="flex flex-1 flex-col justify-between p-6">
                  <div>
                    <h3 className="font-serif text-xl font-bold text-[#082A4A] dark:text-white group-hover:text-[#17669A] dark:group-hover:text-[#D9BA6C] transition-colors">
                      {col.name}
                    </h3>
                    <p className="mt-2 text-sm text-[#263747] dark:text-slate-300 leading-relaxed">
                      {col.tagline}
                    </p>
                  </div>
                  <div className="mt-5 pt-4 border-t border-[#E7E3D8] dark:border-slate-800 flex items-center justify-between text-xs">
                    <span className="text-[#4A5C6E] dark:text-slate-400 font-medium">
                      {col.accreditation}
                    </span>
                    <span className="inline-flex items-center gap-1 font-bold text-[#082A4A] dark:text-[#D9BA6C]">
                      Details
                      <FiArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
                    </span>
                  </div>
                </div>
              </Link>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Interactive Programme Finder */}
      <section className="bg-[#F1EEE5] dark:bg-[#08243F] border-t border-[#DAD6CB] dark:border-slate-800 py-16">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8">
              <div>
                <p className="text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C] inline-flex items-center gap-1.5">
                  <FiFilter className="h-3.5 w-3.5" />
                  Programme Finder
                </p>
                <h2 className="mt-1.5 font-serif text-3xl font-bold text-[#082A4A] dark:text-white">
                  Search All Accredited Degrees
                </h2>
              </div>
              <p className="text-sm font-medium text-[#4A5C6E] dark:text-slate-400">
                Showing {filteredProgrammes.length} of {ALL_PROGRAMMES.length} programmes
              </p>
            </div>
          </Reveal>

          {/* Controls */}
          <div className="rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 p-5 shadow-sm mb-8 space-y-4">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-4">
              <div className="md:col-span-7 relative">
                <FiSearch className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                <input
                  type="text"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by programme name (e.g. Cyber Security, Architecture, Economics)..."
                  className="w-full rounded border border-[#DAD6CB] dark:border-slate-700 bg-[#F7F5EF] dark:bg-slate-900 pl-10 pr-4 py-2.5 text-sm text-[#082A4A] dark:text-white placeholder:text-slate-400 focus:outline-none focus:border-[#082A4A] dark:focus:border-[#D9BA6C]"
                />
              </div>

              <div className="md:col-span-5">
                <select
                  value={selectedCollege}
                  onChange={(e) => setSelectedCollege(e.target.value)}
                  aria-label="Filter by college"
                  className="w-full rounded border border-[#DAD6CB] dark:border-slate-700 bg-[#F7F5EF] dark:bg-slate-900 px-3.5 py-2.5 text-sm text-[#082A4A] dark:text-white focus:outline-none focus:border-[#082A4A] dark:focus:border-[#D9BA6C]"
                >
                  <option value="all">All Colleges</option>
                  {COLLEGES.map((col) => (
                    <option key={col.slug} value={col.slug}>
                      {col.name} ({col.code})
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              {DEGREE_FILTERS.map((deg) => (
                <button
                  key={deg}
                  type="button"
                  onClick={() => setSelectedDegree(deg)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all cursor-pointer ${
                    selectedDegree === deg
                      ? 'bg-[#082A4A] text-white dark:bg-[#C6A13B] dark:text-[#082A4A] shadow-sm'
                      : 'bg-[#F1EEE5] dark:bg-slate-800 text-[#263747] dark:text-slate-300 hover:bg-slate-200 dark:hover:bg-slate-700'
                  }`}
                >
                  {deg}
                </button>
              ))}
            </div>
          </div>

          {/* Results Grid */}
          {filteredProgrammes.length === 0 ? (
            <div className="rounded-md bg-white dark:bg-[#0B2B49] border border-dashed border-slate-300 dark:border-slate-700 p-12 text-center">
              <p className="font-serif text-lg text-[#082A4A] dark:text-white">
                No matching programmes found
              </p>
              <button
                type="button"
                onClick={() => {
                  setSearch('');
                  setSelectedCollege('all');
                  setSelectedDegree('All');
                }}
                className="mt-4 text-sm font-semibold text-[#17669A] dark:text-[#D9BA6C] hover:underline cursor-pointer"
              >
                Reset all filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredProgrammes.map((prog) => (
                <Link
                  key={`${prog.collegeSlug}-${prog.name}`}
                  to={`/colleges/${prog.collegeSlug}`}
                  className="group rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 p-5 hover:border-[#C6A13B] hover:shadow-md transition-all flex flex-col justify-between"
                >
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-2.5">
                      <span className="rounded bg-[#082A4A]/8 dark:bg-[#D9BA6C]/15 px-2 py-0.5 text-[11px] font-bold text-[#082A4A] dark:text-[#D9BA6C]">
                        {prog.degree}
                      </span>
                      <span className="text-[11px] font-semibold text-slate-400">
                        {prog.collegeCode}
                      </span>
                      {prog.tuitionFree && (
                        <span className="rounded-full bg-[#28734F]/15 px-2 py-0.5 text-[10px] font-bold text-[#28734F] dark:text-emerald-400">
                          Tuition-Free Track
                        </span>
                      )}
                    </div>
                    <h3 className="font-serif text-base font-bold text-[#082A4A] dark:text-white group-hover:text-[#17669A] dark:group-hover:text-[#D9BA6C] transition-colors">
                      {prog.name}
                    </h3>
                    <p className="mt-1 text-xs text-[#4A5C6E] dark:text-slate-400">
                      {prog.department}
                    </p>
                  </div>
                  <div className="mt-4 flex items-center justify-between text-xs text-[#4A5C6E] dark:text-slate-400">
                    <span>Duration: {prog.duration}</span>
                    <FiArrowRight className="h-3.5 w-3.5 text-[#C6A13B] transition-transform group-hover:translate-x-1" />
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
