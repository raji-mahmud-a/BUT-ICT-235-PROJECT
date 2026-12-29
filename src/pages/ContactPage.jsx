import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  FiArrowRight,
  FiArrowUpRight,
  FiCheckCircle,
  FiClock,
  FiMail,
  FiMapPin,
  FiPhone,
  FiSend,
} from 'react-icons/fi';
import { CONTACT_OFFICES, UNIVERSITY_INFO } from '../data/universityData';
import { useSEO } from '../hooks/useSEO';
import { PageHero } from '../components/PageHero';
import { Reveal } from '../components/Reveal';

const MAP_EMBED_URL =
  'https://www.google.com/maps?q=Bells+University+of+Technology+Ota+Ogun+State&output=embed';
const DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=Bells+University+of+Technology+Ota+Ogun+State';

const SUBJECTS = [
  'Undergraduate admissions enquiry',
  'Postgraduate admissions enquiry',
  'School fees & payments',
  'Transcripts & records',
  'Research collaboration',
  'Campus visit / general enquiry',
];

export function ContactPage() {
  const [form, setForm] = useState({
    name: '',
    email: '',
    subject: SUBJECTS[0],
    message: '',
  });
  const [status, setStatus] = useState('idle');

  useSEO({
    title: 'Contact & Visit',
    description:
      'Get in touch with Bells University of Technology, Ota: address on Km 8, Idiroko Road, phone numbers, email, office hours, directions to campus and links to the official admissions and student services portals.',
    path: '/contact',
    image: '/images/bells-main-gate.png',
    keywords:
      'Bells University contact, BellsTech address, Km 8 Idiroko Road Ota, Bells University phone number, Bells University email, Ogun State university',
    jsonLd: {
      '@context': 'https://schema.org',
      '@type': 'CollegeOrUniversity',
      name: UNIVERSITY_INFO.name,
      alternateName: UNIVERSITY_INFO.shortName,
      url: UNIVERSITY_INFO.officialPortal,
      logo: `${UNIVERSITY_INFO.officialPortal}${UNIVERSITY_INFO.logo}`,
      foundingDate: String(UNIVERSITY_INFO.founded),
      motto: UNIVERSITY_INFO.motto,
      telephone: '+2348139327665',
      email: UNIVERSITY_INFO.email,
      address: {
        '@type': 'PostalAddress',
        streetAddress: 'Km 8, Idiroko Road, Benja Village',
        addressLocality: 'Ota',
        addressRegion: 'Ogun State',
        postalCode: '1015',
        addressCountry: 'NG',
      },
      openingHours: 'Mo-Fr 08:00-17:00',
    },
  });

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const body = `Name: ${form.name}%0D%0AEmail: ${form.email}%0D%0A%0D%0A${encodeURIComponent(
      form.message
    )}`;
    window.location.href = `mailto:${UNIVERSITY_INFO.email}?subject=${encodeURIComponent(
      form.subject
    )}&body=${body}`;
    setStatus('sent');
  };

  return (
    <div>
      <PageHero
        eyebrow="Contact & Visit"
        title="We Would Love to Hear From You"
        subtitle="Questions about admissions, programmes, fees, transcripts, research partnerships, or visiting the campus? Reach the right office using the details below."
        image="/images/bells-main-gate.png"
        imageAlt="Main entrance gate of Bells University of Technology, Ota"
        breadcrumbs={[{ label: 'Contact & Visit' }]}
      />

      {/* Primary contact cards */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 -mt-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {[
            {
              icon: FiMapPin,
              label: 'Campus Address',
              lines: ['Km 8, Idiroko Road, Benja Village', 'P.M.B. 1015, Ota, Ogun State, Nigeria'],
              href: DIRECTIONS_URL,
              cta: 'Get directions',
              external: true,
            },
            {
              icon: FiPhone,
              label: 'Call the University',
              lines: [UNIVERSITY_INFO.phone, 'Mon – Fri, 8:00 AM – 5:00 PM WAT'],
              href: `tel:${UNIVERSITY_INFO.phone.replace(/\s+/g, '')}`,
              cta: 'Call now',
              external: false,
            },
            {
              icon: FiMail,
              label: 'Email Enquiries',
              lines: [UNIVERSITY_INFO.email, 'General & admissions enquiries'],
              href: `mailto:${UNIVERSITY_INFO.email}`,
              cta: 'Send an email',
              external: false,
            },
          ].map((card, idx) => (
            <Reveal key={card.label} delay={idx * 70}>
              <div className="flex h-full flex-col rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-700 p-6 shadow-sm shadow-slate-900/5">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-md bg-[#082A4A] dark:bg-[#C6A13B] text-[#D9BA6C] dark:text-[#082A4A]">
                  <card.icon className="h-5 w-5" aria-hidden="true" />
                </span>
                <h2 className="mt-4 font-serif text-lg font-bold text-[#082A4A] dark:text-white">
                  {card.label}
                </h2>
                {card.lines.map((line) => (
                  <p
                    key={line}
                    className="mt-1 text-sm leading-relaxed text-[#263747] dark:text-slate-300 first-of-type:mt-2"
                  >
                    {line}
                  </p>
                ))}
                <a
                  href={card.href}
                  {...(card.external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                  className="mt-auto pt-4 inline-flex items-center gap-1.5 text-sm font-bold text-[#082A4A] dark:text-[#D9BA6C] link-underline w-fit"
                >
                  {card.cta}
                  {card.external ? (
                    <FiArrowUpRight className="h-4 w-4" />
                  ) : (
                    <FiArrowRight className="h-4 w-4" />
                  )}
                </a>
              </div>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Form + Map */}
      <section className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14">
          {/* Enquiry form */}
          <Reveal className="lg:col-span-7">
            <p className="text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
              Send an Enquiry
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#082A4A] dark:text-white">
              How Can We Help?
            </h2>
            <p className="mt-4 text-sm sm:text-base leading-relaxed text-[#263747] dark:text-slate-300">
              Complete the form below and your default email app will open with a pre-filled message
              addressed to the university. Please do not include sensitive personal or payment
              details in email.
            </p>

            <form onSubmit={handleSubmit} className="mt-8 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-bold tracking-normal text-[#263747] dark:text-slate-300"
                  >
                    Full name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={form.name}
                    onChange={handleChange}
                    autoComplete="name"
                    placeholder="Your full name"
                    className="mt-2 w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B2B49] px-4 py-3 text-sm text-[#082A4A] dark:text-white placeholder:text-slate-400 focus:border-[#082A4A] dark:focus:border-[#D9BA6C] focus:outline-none"
                  />
                </div>
                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-bold tracking-normal text-[#263747] dark:text-slate-300"
                  >
                    Email address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    autoComplete="email"
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B2B49] px-4 py-3 text-sm text-[#082A4A] dark:text-white placeholder:text-slate-400 focus:border-[#082A4A] dark:focus:border-[#D9BA6C] focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-xs font-bold tracking-normal text-[#263747] dark:text-slate-300"
                >
                  Subject
                </label>
                <select
                  id="contact-subject"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  className="mt-2 w-full rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B2B49] px-4 py-3 text-sm text-[#082A4A] dark:text-white focus:border-[#082A4A] dark:focus:border-[#D9BA6C] focus:outline-none"
                >
                  {SUBJECTS.map((subject) => (
                    <option key={subject} value={subject}>
                      {subject}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-bold tracking-normal text-[#263747] dark:text-slate-300"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={form.message}
                  onChange={handleChange}
                  placeholder="Tell us how we can help..."
                  className="mt-2 w-full resize-y rounded border border-slate-300 dark:border-slate-700 bg-white dark:bg-[#0B2B49] px-4 py-3 text-sm text-[#082A4A] dark:text-white placeholder:text-slate-400 focus:border-[#082A4A] dark:focus:border-[#D9BA6C] focus:outline-none"
                />
              </div>

              <div className="flex flex-col sm:flex-row sm:items-center gap-4">
                <button
                  type="submit"
                  className="inline-flex items-center justify-center gap-2 rounded bg-[#082A4A] dark:bg-[#C6A13B] px-6 py-3 text-sm font-bold text-white dark:text-[#082A4A] hover:bg-[#17669A] dark:hover:bg-[#D9BA6C] transition-colors cursor-pointer"
                >
                  <FiSend className="h-4 w-4" aria-hidden="true" />
                  Compose Email
                </button>
                {status === 'sent' && (
                  <p
                    role="status"
                    className="inline-flex items-center gap-1.5 text-sm font-medium text-[#28734F] dark:text-emerald-400"
                  >
                    <FiCheckCircle className="h-4 w-4" aria-hidden="true" />
                    Your email app should now be open.
                  </p>
                )}
              </div>
              <p className="text-xs leading-relaxed text-[#4A5C6E] dark:text-slate-400">
                This informational site does not process applications, payments, or store form data.
                For official requests, please use the{' '}
                <a
                  href={UNIVERSITY_INFO.officialPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-semibold text-[#082A4A] dark:text-[#D9BA6C] underline underline-offset-2"
                >
                  official Bells University portal
                </a>
                .
              </p>
            </form>
          </Reveal>

          {/* Map + Visiting */}
          <div className="lg:col-span-5 space-y-6">
            <Reveal delay={80}>
              <div className="overflow-hidden rounded-md border border-[#DAD6CB] dark:border-slate-700 shadow-sm bg-white dark:bg-[#0B2B49]">
                <iframe
                  title="Map showing Bells University of Technology, Ota, Ogun State"
                  src={MAP_EMBED_URL}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  allowFullScreen
                  className="h-72 w-full border-0"
                />
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 p-5">
                  <div>
                    <p className="font-serif text-base font-bold text-[#082A4A] dark:text-white">
                      Bells University of Technology
                    </p>
                    <p className="mt-0.5 text-xs text-[#4A5C6E] dark:text-slate-400">
                      {UNIVERSITY_INFO.shortAddress}
                    </p>
                  </div>
                  <a
                    href={DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex shrink-0 items-center gap-1.5 rounded bg-[#C6A13B] px-4 py-2 text-xs font-bold text-[#082A4A] hover:bg-[#D9BA6C] transition-colors"
                  >
                    Directions
                    <FiArrowUpRight className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </Reveal>

            <Reveal delay={140}>
              <div className="rounded-md bg-[#082A4A] text-white p-6">
                <p className="inline-flex items-center gap-2 text-xs font-bold tracking-normal text-[#D9BA6C]">
                  <FiClock className="h-3.5 w-3.5" aria-hidden="true" />
                  Planning a Visit
                </p>
                <h3 className="mt-2 font-serif text-xl font-bold">Visiting the Ota Campus</h3>
                <ul className="mt-4 space-y-3 text-sm text-slate-300">
                  {[
                    'The campus is along Km 8, Idiroko Road, Benja Village, Ota, Ogun State — about an hour from Lagos.',
                    'Office hours are Monday to Friday, 8:00 AM – 5:00 PM WAT; the admissions office closes at 4:00 PM.',
                    'Prospective students and families can arrange a guided campus visit by contacting the Admissions Office in advance.',
                    'All visitors should report to the security post at the main gate for clearance.',
                  ].map((tip) => (
                    <li key={tip} className="flex items-start gap-2.5">
                      <FiCheckCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#D9BA6C]" />
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* Offices */}
      <section className="bg-[#F1EEE5] dark:bg-[#08243F] border-y border-[#DAD6CB] dark:border-slate-800 py-20">
        <div className="mx-auto max-w-7xl px-5 sm:px-8 lg:px-10">
          <Reveal className="max-w-2xl">
            <p className="text-xs font-bold tracking-normal text-[#17669A] dark:text-[#D9BA6C]">
              Key Offices
            </p>
            <h2 className="mt-2 font-serif text-3xl sm:text-4xl font-bold text-[#082A4A] dark:text-white">
              Who to Contact
            </h2>
            <p className="mt-4 text-base leading-relaxed text-[#263747] dark:text-slate-300">
              Reach the right team directly for faster answers to your questions.
            </p>
          </Reveal>

          <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-6">
            {CONTACT_OFFICES.map((office, idx) => (
              <Reveal key={office.name} delay={idx * 70}>
                <article className="flex h-full flex-col rounded-md bg-white dark:bg-[#0B2B49] border border-[#DAD6CB] dark:border-slate-800 p-6 shadow-sm hover:border-[#C6A13B] transition-colors">
                  <h3 className="font-serif text-xl font-bold text-[#082A4A] dark:text-white">
                    {office.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#263747] dark:text-slate-300">{office.role}</p>
                  <ul className="mt-5 space-y-2.5 text-sm text-[#263747] dark:text-slate-200">
                    <li className="flex items-center gap-2.5">
                      <FiPhone className="h-4 w-4 shrink-0 text-[#C6A13B]" aria-hidden="true" />
                      <a
                        href={`tel:${office.phone.replace(/\s+/g, '')}`}
                        className="hover:text-[#17669A] dark:hover:text-[#D9BA6C] transition-colors"
                      >
                        {office.phone}
                      </a>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <FiMail className="h-4 w-4 shrink-0 text-[#C6A13B]" aria-hidden="true" />
                      <a
                        href={`mailto:${office.email}`}
                        className="break-all hover:text-[#17669A] dark:hover:text-[#D9BA6C] transition-colors"
                      >
                        {office.email}
                      </a>
                    </li>
                    <li className="flex items-center gap-2.5">
                      <FiClock className="h-4 w-4 shrink-0 text-[#C6A13B]" aria-hidden="true" />
                      <span>{office.hours}</span>
                    </li>
                  </ul>
                </article>
              </Reveal>
            ))}
          </div>

          <Reveal className="mt-10">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-md bg-[#082A4A] text-white p-6 sm:p-8">
              <div>
                <p className="font-serif text-xl font-bold">Looking to apply or pay fees?</p>
                <p className="mt-1 text-sm text-slate-300">
                  Applications, fee payments, results, and student services are handled on the
                  official Bells University portal.
                </p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                <a
                  href={UNIVERSITY_INFO.officialPortal}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded bg-[#C6A13B] px-5 py-3 text-sm font-bold text-[#082A4A] hover:bg-[#D9BA6C] transition-colors"
                >
                  Official Portal
                  <FiArrowUpRight className="h-4 w-4" />
                </a>
                <Link
                  to="/admissions"
                  className="inline-flex items-center gap-2 rounded border border-white/40 bg-white/10 px-5 py-3 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                >
                  Admissions Guide
                  <FiArrowRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </div>
  );
}
