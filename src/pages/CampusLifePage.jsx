import { useCallback, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiAward,
  FiCamera,
  FiCompass,
  FiHeart,
  FiUsers,
} from 'react-icons/fi';
import {
  CAMPUS_FACILITIES,
  GALLERY_ITEMS,
  STUDENT_LIFE_PILLARS,
} from '../data/universityData';
import { useSEO } from '../hooks/useSEO';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';
import { LightboxModal } from '../components/LightboxModal';

const PILLAR_ICONS = {
  users: FiUsers,
  trophy: FiAward,
  heart: FiHeart,
  compass: FiCompass,
};

export function CampusLifePage() {
  const [galleryFilter, setGalleryFilter] = useState('All');
  const [lightboxIndex, setLightboxIndex] = useState(null);

  useSEO({
    title: 'Campus Life',
    description:
      'Experience campus life at Bells University of Technology, Ota: modern lecture theatres, laboratories, on-campus halls of residence, sports, clubs and societies, faith and community — see our photo gallery.',
    path: '/campus-life',
    image: '/images/campus-aerial.jpeg',
    keywords:
      'Bells University campus life, BellsTech hostels, university facilities, student clubs, sports, Ota campus, photo gallery',
  });

  const galleryCategories = useMemo(
    () => ['All', ...new Set(GALLERY_ITEMS.map((item) => item.category))],
    []
  );

  const filteredGallery = useMemo(
    () =>
      galleryFilter === 'All'
        ? GALLERY_ITEMS
        : GALLERY_ITEMS.filter((item) => item.category === galleryFilter),
    [galleryFilter]
  );

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const showPrev = useCallback(() => {
    setLightboxIndex((prev) =>
      prev === null ? null : (prev - 1 + filteredGallery.length) % filteredGallery.length
    );
  }, [filteredGallery.length]);
  const showNext = useCallback(() => {
    setLightboxIndex((prev) => (prev === null ? null : (prev + 1) % filteredGallery.length));
  }, [filteredGallery.length]);

  return (
    <div>
      <PageHero
        eyebrow="Campus Life"
        title="Life at BellsTech"
        subtitle="A green, residential campus in Ota where rigorous study is balanced with friendship, sport, faith, and service — a community built around becoming your best."
        image="/images/campus-aerial.jpeg"
        imageAlt="Aerial view of the Bells University of Technology campus in Ota, Ogun State"
        breadcrumbs={[{ label: 'Campus Life' }]}
      />

      {/* Welcome collage */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          <Reveal className="lg:col-span-6">
            <p className="text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
              A Community to Belong To
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold leading-tight text-[#082A4A] dark:text-white">
              Focused Learning, Lasting Friendships
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#263747] dark:text-slate-300">
              Bells University of Technology sits on a serene, green campus along Km 8, Idiroko
              Road, Ota. Students live, study, and grow here within a close-knit residential
              community — close to lecture halls, laboratories, the library, and spaces for sport
              and worship.
            </p>
            <p className="mt-3 text-base leading-relaxed text-[#263747] dark:text-slate-300">
              From engineering workshops to food technology exhibitions, from inter-university
              football to professional student societies, there is always a way to get involved,
              build confidence, and serve others.
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/colleges"
                className="inline-flex items-center gap-2 rounded bg-[#082A4A] dark:bg-[#C6A13B] px-5 py-3 text-sm font-semibold text-white dark:text-[#082A4A] hover:bg-[#17669A] dark:hover:bg-[#D9BA6C] transition-colors"
              >
                Explore Academics
                <FiArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded border border-slate-300 dark:border-slate-600 px-5 py-3 text-sm font-semibold text-[#082A4A] dark:text-white hover:border-[#C6A13B] transition-colors"
              >
                Visit the Campus
              </Link>
            </div>
          </Reveal>

          <Reveal delay={100} className="lg:col-span-6">
            <div className="grid grid-cols-2 gap-4">
              <div className="col-span-2 overflow-hidden rounded-md shadow-sm border border-[#DAD6CB] dark:border-slate-700">
                <img
                  src="/images/campus-residence.webp"
                  alt="On-campus halls of residence surrounded by trees at Bells University"
                  className="h-52 sm:h-60 w-full object-cover "
                />
              </div>
              <div className="overflow-hidden rounded-md shadow-sm border border-[#DAD6CB] dark:border-slate-700">
                <img
                  src="/images/students-collaboration.jpg"
                  alt="Bells University students studying together around a table"
                  loading="lazy"
                  className="h-40 sm:h-48 w-full object-cover "
                />
              </div>
              <div className="overflow-hidden rounded-md shadow-sm border border-[#DAD6CB] dark:border-slate-700">
                <img
                  src="/images/football-team.jpg"
                  alt="Bells University football team posing on the field"
                  loading="lazy"
                  className="h-40 sm:h-48 w-full object-cover object-top "
                />
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* Student life pillars */}
      <section className="bg-[#082A4A] text-white py-20 relative overflow-hidden">
        <div className="academic-grid-pattern pointer-events-none absolute inset-0 opacity-35" aria-hidden="true" />
        <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-bold tracking-normal text-[#D9BA6C]">
              Beyond the Lecture Hall
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-white">
              The BellsTech Student Experience
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STUDENT_LIFE_PILLARS.map((pillar, idx) => {
              const Icon = PILLAR_ICONS[pillar.icon] || FiUsers;
              return (
                <Reveal key={pillar.title} delay={idx * 70}>
                  <div className="group h-full rounded-md bg-white/5 border border-white/10 p-6 backdrop-blur-sm hover:bg-white/10  transition-all duration-300">
                    <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#C6A13B] text-[#082A4A] ">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <h3 className="mt-4 font-serif text-xl font-bold text-white">{pillar.title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">{pillar.text}</p>
                  </div>
                </Reveal>
              );
            })}
          </div>
        </div>
      </section>

      {/* Facilities */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
            Campus Facilities
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#082A4A] dark:text-white">
            Spaces Built for Learning and Living
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#263747] dark:text-slate-300">
            Our facilities bring together the practical and the academic — from well-equipped
            laboratories and workshops to welcoming halls of residence.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {CAMPUS_FACILITIES.map((facility, idx) => (
            <Reveal key={facility.title} delay={idx * 55}>
              <article className="group flex h-full flex-col overflow-hidden rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 shadow-sm hover:shadow-md  transition-all duration-300">
                <div className="relative aspect-[16/10] overflow-hidden bg-[#F1EEE5] dark:bg-slate-900">
                  <img
                    src={facility.image}
                    alt={facility.title}
                    loading="lazy"
                    onError={(e) => {
                      e.currentTarget.src = facility.fallbackImage;
                    }}
                    className="h-full w-full object-cover "
                  />
                  <span className="absolute left-3 top-3 rounded-full bg-[#082A4A]/85 px-3 py-1 text-[10px] font-bold tracking-normal text-[#D9BA6C] backdrop-blur-sm">
                    {facility.tag}
                  </span>
                </div>
                <div className="flex flex-1 flex-col p-6">
                  <h3 className="font-serif text-xl font-bold text-[#082A4A] dark:text-white">
                    {facility.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#263747] dark:text-slate-300">
                    {facility.description}
                  </p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Gallery */}
      <section className="bg-[#F1EEE5] dark:bg-[#08243F] border-y border-[#DAD6CB] dark:border-slate-800 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal>
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div>
                <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
                  <FiCamera className="h-3.5 w-3.5" />
                  Photo Gallery
                </p>
                <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#082A4A] dark:text-white">
                  Moments From Around Campus
                </h2>
              </div>
              <div className="flex flex-wrap gap-2">
                {galleryCategories.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => {
                      setGalleryFilter(cat);
                      setLightboxIndex(null);
                    }}
                    aria-pressed={galleryFilter === cat}
                    className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all duration-200 cursor-pointer ${
                      galleryFilter === cat
                        ? 'bg-[#082A4A] text-white dark:bg-[#C6A13B] dark:text-[#082A4A] shadow-sm'
                        : 'bg-white dark:bg-[#0B2B49] text-[#263747] dark:text-slate-300 border border-[#DAD6CB] dark:border-slate-700 hover:border-[#C6A13B]'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredGallery.map((item, idx) => (
              <Reveal key={item.src} delay={idx * 45}>
                <button
                  type="button"
                  onClick={() => setLightboxIndex(idx)}
                  className="group relative block w-full overflow-hidden rounded-md bg-slate-200 dark:bg-slate-800 text-left shadow-sm focus:outline-none focus-visible:ring-2 focus-visible:ring-[#C6A13B] cursor-pointer"
                  aria-label={`Open image: ${item.title}`}
                >
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={item.src}
                      alt={item.title}
                      loading="lazy"
                      className="h-full w-full object-cover "
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-[#082A4A]/90 via-[#082A4A]/20 to-transparent opacity-90 transition-opacity duration-300 group-hover:opacity-100" />
                  <div className="absolute inset-x-0 bottom-0 p-4">
                    <span className="text-[10px] font-bold tracking-normal text-[#D9BA6C]">
                      {item.category}
                    </span>
                    <p className="mt-0.5 font-serif text-base font-bold text-white">{item.title}</p>
                  </div>
                  <span className="absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-full bg-black/30 text-white opacity-0 backdrop-blur-sm transition-opacity duration-300 group-hover:opacity-100">
                    <FiCamera className="h-4 w-4" />
                  </span>
                </button>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20">
        <Reveal>
          <div className="rounded-md bg-[#082A4A] text-white p-8 sm:p-10 flex flex-col md:flex-row md:items-center justify-between gap-6">
            <div>
              <p className="text-xs font-bold tracking-normal text-[#D9BA6C]">
                See It For Yourself
              </p>
              <h2 className="mt-2 font-serif text-2xl sm:text-3xl font-bold">
                Ready to join the BellsTech community?
              </h2>
              <p className="mt-2 max-w-xl text-sm text-slate-200">
                Explore admissions, find your programme, or plan a visit to our Ota campus.
              </p>
            </div>
            <div className="flex flex-wrap gap-3 shrink-0">
              <Link
                to="/admissions"
                className="inline-flex items-center justify-center gap-2 rounded bg-[#C6A13B] px-5 py-3 text-sm font-bold text-[#082A4A] hover:bg-[#D9BA6C] transition-colors"
              >
                Admissions Guide
                <FiArrowRight className="h-4 w-4" />
              </Link>
              <Link
                to="/contact"
                className="inline-flex items-center justify-center gap-2 rounded border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
              >
                Contact Us
              </Link>
            </div>
          </div>
        </Reveal>
      </section>

      <LightboxModal
        item={lightboxIndex !== null ? filteredGallery[lightboxIndex] : null}
        onClose={closeLightbox}
        onPrev={showPrev}
        onNext={showNext}
      />
    </div>
  );
}
