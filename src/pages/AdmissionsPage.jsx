import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiBookOpen,
  FiCheckCircle,
  FiChevronDown,
  FiCreditCard,
  FiEdit3,
  FiFileText,
  FiUserPlus,
} from 'react-icons/fi';
import {
  ADMISSIONS_FAQS,
  ADMISSION_STEPS,
  ENTRY_ROUTES,
  UNIVERSITY_INFO,
} from '../data/universityData';
import { useSEO } from '../hooks/useSEO';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const STEP_ICONS = [FiBookOpen, FiEdit3, FiFileText, FiCreditCard];
const OFFICIAL_APPLY_URL = 'https://www.bellsuniversity.edu.ng/admissions/undergraduate-study/';
const OFFICIAL_FEES_URL = 'https://www.bellsuniversity.edu.ng/admissions/schools-fees/';
const OFFICIAL_PG_URL = 'https://www.bellsuniversity.edu.ng/post-graduate-school/';

export function AdmissionsPage() {
  const [openFaq, setOpenFaq] = useState(0);

  useSEO({
    title: 'Admissions & Entry Requirements',
    description:
      'Find out how to apply to Bells University of Technology, Ota: UTME, Direct Entry, transfer and postgraduate routes, admission requirements, tuition-free programmes and official application links.',
    path: '/admissions',
    image: '/images/lecture-hall-wide.jpg',
    keywords:
      'Bells University admissions, BellsTech admission requirements, UTME, Direct Entry, transfer, tuition-free programmes, Ota Ogun State',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: ADMISSIONS_FAQS.map((faq) => ({
        '@type': 'Question',
        name: faq.question,
        acceptedAnswer: { '@type': 'Answer', text: faq.answer },
      })),
    },
  });

  return (
    <div>
      <PageHero
        eyebrow="Admissions"
        title="Your Journey to BellsTech Starts Here"
        subtitle="Everything you need to know about joining Nigeria’s first private university of technology — from choosing a programme to completing your application on the official portal."
        image="/images/lecture-hall-wide.jpg"
        imageAlt="Students attending a lecture inside a Bells University lecture hall"
        breadcrumbs={[{ label: 'Admissions' }]}
      />

      {/* Quick actions */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              label: 'Undergraduate Application',
              hint: 'UTME, Direct Entry & Transfer',
              href: OFFICIAL_APPLY_URL,
            },
            {
              label: 'School Fees Structure',
              hint: 'Current session fee schedule',
              href: OFFICIAL_FEES_URL,
            },
            {
              label: 'Postgraduate Admissions',
              hint: 'PGD, Master’s, M.Phil. & Ph.D.',
              href: OFFICIAL_PG_URL,
            },
          ].map((action, i) => (
            <Reveal key={action.label} delay={i * 70}>
              <a
                href={action.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex h-full items-center justify-between gap-4 rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-700 p-5 shadow-sm shadow-slate-900/5 hover:border-[#C6A13B]  transition-all duration-300"
              >
                <span>
                  <span className="block font-serif text-lg font-bold text-[#082A4A] dark:text-white group-hover:text-[#17669A] dark:group-hover:text-[#D9BA6C] transition-colors">
                    {action.label}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#4A5C6E] dark:text-slate-400">
                    {action.hint}
                  </span>
                </span>
                <FiArrowUpRight className="h-5 w-5 shrink-0 text-[#C6A13B] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </a>
            </Reveal>
          ))}
        </div>
      </section>

      {/* How to apply */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20">
        <Reveal className="max-w-2xl">
          <p className="text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
            Application Process
          </p>
          <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#082A4A] dark:text-white">
            Four Simple Steps to Apply
          </h2>
          <p className="mt-4 text-base leading-relaxed text-[#263747] dark:text-slate-300">
            Applications for undergraduate programmes are completed on the official Bells University
            portal. This guide explains the process; always confirm dates and fees on the main
            university website before you apply.
          </p>
        </Reveal>

        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {ADMISSION_STEPS.map((item, idx) => {
            const Icon = STEP_ICONS[idx] || FiCheckCircle;
            return (
              <Reveal key={item.step} delay={idx * 80}>
                <div className="group relative h-full rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 p-6 shadow-sm hover:shadow-sm  transition-all duration-300">
                  <span className="absolute right-5 top-4 font-serif text-4xl font-bold text-[#082A4A]/8 dark:text-white/8">
                    {item.step}
                  </span>
                  <div className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#082A4A] dark:bg-[#C6A13B] text-[#D9BA6C] dark:text-[#082A4A]">
                    <Icon className="h-5 w-5" />
                  </div>
                  <h3 className="mt-4 font-serif text-lg font-bold text-[#082A4A] dark:text-white">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#263747] dark:text-slate-300">
                    {item.text}
                  </p>
                </div>
              </Reveal>
            );
          })}
        </div>

        <Reveal className="mt-8">
          <div className="flex flex-col sm:flex-row sm:items-center gap-4 rounded-md bg-[#082A4A] text-white p-6">
            <div className="flex-1">
              <p className="font-serif text-lg font-bold">Ready to submit your application?</p>
              <p className="mt-1 text-sm text-slate-300">
                You will be redirected to the official Bells University admissions portal.
              </p>
            </div>
            <a
              href={OFFICIAL_APPLY_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded bg-[#C6A13B] px-5 py-3 text-sm font-bold text-[#082A4A] hover:bg-[#D9BA6C] transition-colors shrink-0"
            >
              Start Application
              <FiArrowUpRight className="h-4 w-4" />
            </a>
          </div>
        </Reveal>
      </section>

      {/* Entry routes */}
      <section className="bg-[#F1EEE5] dark:bg-[#08243F] border-y border-[#DAD6CB] dark:border-slate-800 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
              Entry Pathways
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#082A4A] dark:text-white">
              Choose the Route That Fits You
            </h2>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 lg:grid-cols-3 gap-6">
            {ENTRY_ROUTES.map((route, idx) => (
              <Reveal key={route.title} delay={idx * 80}>
                <div className="flex h-full flex-col rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 p-6 shadow-sm hover:border-[#C6A13B] transition-colors">
                  <div className="flex items-center justify-between gap-3">
                    <h3 className="font-serif text-xl font-bold text-[#082A4A] dark:text-white">
                      {route.title}
                    </h3>
                    <span className="rounded-full bg-[#28734F]/12 dark:bg-[#D9BA6C]/15 px-3 py-1 text-[11px] font-bold tracking-normal text-[#28734F] dark:text-[#D9BA6C]">
                      {route.badge}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#263747] dark:text-slate-300">
                    {route.points.map((point) => (
                      <li key={point} className="flex items-start gap-2.5">
                        <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#C6A13B]" />
                        <span>{point}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* Tuition-free callout */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <Reveal className="lg:col-span-6">
            <div className="relative overflow-hidden rounded-md shadow-md border border-[#DAD6CB] dark:border-slate-700">
              <img
                src="/images/food-technology.webp"
                alt="Food Science and Technology students displaying products made during their practical training"
                loading="lazy"
                className="h-full w-full aspect-[4/3] object-cover"
              />
              <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#082A4A]/90 to-transparent p-5">
                <p className="text-xs font-bold tracking-normal text-[#D9BA6C]">
                  Tuition-Free Tracks
                </p>
                <p className="text-sm text-white">
                  Agriculture &amp; Agricultural Technology • Industrial Chemistry • Statistics
                </p>
              </div>
            </div>
          </Reveal>
          <Reveal delay={100} className="lg:col-span-6">
            <p className="text-xs font-bold tracking-normal text-[#28734F] dark:text-[#D9BA6C]">
              Study Without Tuition
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold leading-tight text-[#082A4A] dark:text-white">
              Tuition-Free Programmes in National Priority Fields
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#263747] dark:text-slate-300">
              Bells University of Technology offers tuition-free undergraduate options in strategic
              fields that matter most to Nigeria’s future: agriculture and food security, industrial
              chemistry, and statistics. Eligible students pay no tuition for the normal duration of
              the programme, subject to the university’s terms.
            </p>
            <ul className="mt-5 space-y-3 text-sm text-[#263747] dark:text-slate-200">
              {[
                'B.Tech. Agriculture and Agricultural Technology — Agronomy, Agribusiness, Fisheries & Animal Sciences',
                'B.Sc. Industrial Chemistry',
                'B.Sc. Statistics',
              ].map((item) => (
                <li key={item} className="flex items-start gap-2.5">
                  <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#28734F] dark:text-[#D9BA6C]" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                to="/colleges"
                className="inline-flex items-center gap-2 rounded bg-[#082A4A] dark:bg-[#C6A13B] px-5 py-3 text-sm font-semibold text-white dark:text-[#082A4A] hover:bg-[#17669A] dark:hover:bg-[#D9BA6C] transition-colors"
              >
                Explore All Programmes
                <FiArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={OFFICIAL_FEES_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-slate-300 dark:border-slate-600 px-5 py-3 text-sm font-semibold text-[#082A4A] dark:text-white hover:border-[#C6A13B] transition-colors"
              >
                Official Fee Schedule
                <FiArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-[#F1EEE5] dark:bg-[#08243F] border-t border-[#DAD6CB] dark:border-slate-800 py-20">
        <div className="mx-auto max-w-4xl px-5 sm:px-8 lg:px-10">
          <Reveal className="text-center">
            <p className="text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
              Admissions FAQ
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#082A4A] dark:text-white">
              Questions Prospective Students Ask
            </h2>
          </Reveal>

          <div className="mt-10 space-y-3">
            {ADMISSIONS_FAQS.map((faq, idx) => {
              const isOpen = openFaq === idx;
              return (
                <Reveal key={faq.question} delay={idx * 50}>
                  <div className="overflow-hidden rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800">
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      aria-expanded={isOpen}
                      className="flex w-full items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left cursor-pointer hover:bg-[#F7F5EF] dark:hover:bg-white/5 transition-colors"
                    >
                      <span className="font-serif text-base sm:text-lg font-bold text-[#082A4A] dark:text-white">
                        {faq.question}
                      </span>
                      <FiChevronDown
                        className={`h-5 w-5 shrink-0 text-[#C6A13B] transition-transform duration-300 ${
                          isOpen ? 'rotate-180' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <div
                      className={`grid transition-all duration-300 ease-out ${
                        isOpen ? 'grid-rows-[1fr] opacity-100' : 'grid-rows-[0fr] opacity-0'
                      }`}
                    >
                      <div className="overflow-hidden">
                        <p className="px-5 sm:px-6 pb-5 text-sm sm:text-base leading-relaxed text-[#263747] dark:text-slate-300">
                          {faq.answer}
                        </p>
                      </div>
                    </div>
                  </div>
                </Reveal>
              );
            })}
          </div>

          <Reveal className="mt-10 text-center">
            <p className="text-sm text-[#263747] dark:text-slate-300">
              Still have a question? Visit the official university website or contact the admissions
              office.
            </p>
            <div className="mt-4 flex flex-wrap justify-center gap-3">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 rounded bg-[#082A4A] dark:bg-[#C6A13B] px-5 py-3 text-sm font-semibold text-white dark:text-[#082A4A]"
              >
                Contact BellsTech
                <FiArrowRight className="h-4 w-4" />
              </Link>
              <a
                href={UNIVERSITY_INFO.officialPortal}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded border border-slate-300 dark:border-slate-600 px-5 py-3 text-sm font-semibold text-[#082A4A] dark:text-white"
              >
                Official Portal
                <FiArrowUpRight className="h-4 w-4" />
              </a>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
