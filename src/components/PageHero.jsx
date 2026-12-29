import { Link } from 'react-router-dom';
import { FiChevronRight } from 'react-icons/fi';

export function PageHero({ eyebrow, title, subtitle, image, imageAlt, breadcrumbs = [] }) {
  return (
    <section className="relative overflow-hidden bg-[#082A4A] text-white">
      {image && (
        <>
          <img
            src={image}
            alt={imageAlt || title}
            className="absolute inset-0 h-full w-full object-cover object-center opacity-35"
          />
          <div className="absolute inset-0 bg-[#082A4A]/70" aria-hidden="true" />
        </>
      )}

      <div className="relative mx-auto max-w-7xl px-5 sm:px-8 lg:px-10 py-14 sm:py-18 lg:py-20">
        {breadcrumbs.length > 0 && (
          <nav aria-label="Breadcrumb" className="mb-6">
            <ol className="flex flex-wrap items-center gap-1.5 text-sm text-slate-200">
              <li>
                <Link to="/" className="hover:text-[#D9BA6C] underline-offset-4 hover:underline transition-colors">
                  Home
                </Link>
              </li>
              {breadcrumbs.map((crumb, idx) => (
                <li key={crumb.label} className="flex items-center gap-1.5">
                  <FiChevronRight className="h-3.5 w-3.5 text-slate-300" aria-hidden="true" />
                  {idx === breadcrumbs.length - 1 || !crumb.to ? (
                    <span aria-current="page" className="text-[#D9BA6C]">
                      {crumb.label}
                    </span>
                  ) : (
                    <Link to={crumb.to} className="hover:text-[#D9BA6C] underline-offset-4 hover:underline transition-colors">
                      {crumb.label}
                    </Link>
                  )}
                </li>
              ))}
            </ol>
          </nav>
        )}

        {eyebrow && (
          <p className="mb-3 text-sm font-semibold tracking-wide text-[#D9BA6C]">{eyebrow}</p>
        )}

        <h1 className="max-w-4xl font-serif text-3xl sm:text-4xl lg:text-5xl font-bold leading-[1.15] text-white">
          {title}
        </h1>

        {subtitle && (
          <p className="mt-4 max-w-2xl text-base sm:text-lg leading-relaxed text-slate-100">
            {subtitle}
          </p>
        )}
      </div>

      <div className="h-1 w-full bg-[#C6A13B]" aria-hidden="true" />
    </section>
  );
}
