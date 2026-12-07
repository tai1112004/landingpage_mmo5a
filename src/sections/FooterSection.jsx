import { COURSE_CONFIG } from '../data/courseData';

/**
 * Section 13: Footer đơn giản, gọn gàng.
 */
export default function FooterSection() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-green-500/15 bg-[#030d09]/90 py-10 pb-24 sm:pb-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-4 px-4 text-center sm:flex-row sm:px-6 sm:text-left lg:px-8">
        <div className="flex items-center gap-3">
          <img
            src="/logo-mmo5a.jpg"
            alt="Logo MMO5A - AI5 LMS"
            width={40}
            height={40}
            loading="lazy"
            className="h-10 w-10 shrink-0 rounded-full object-cover ring-1 ring-green-400/40"
          />
          <div>
            <p className="text-sm font-extrabold tracking-wide text-white">
              {COURSE_CONFIG.brandName} •{' '}
              <span className="text-green-400">{COURSE_CONFIG.brandTagline}</span>
            </p>
            <p className="mt-1 text-xs text-slate-400">{COURSE_CONFIG.location}</p>
          </div>
        </div>

        <div className="flex items-center gap-5 text-xs text-slate-400">
          <a
            href={COURSE_CONFIG.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-yellow-300 hover:underline"
          >
            {COURSE_CONFIG.websiteDisplay}
          </a>
          <span>© {year} {COURSE_CONFIG.brandName}.</span>
        </div>
      </div>
    </footer>
  );
}
