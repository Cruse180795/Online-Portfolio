/* Icon Imports */
import ArrowUpIcon from "../icons/ArrowUpIcon";

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-dracula-darker border-t border-dracula-current py-10">
      {/* Inner wrapper to preserve bg color with max-w-* applied */}
      <div className="space-y-4 px-4 md:px-5 lg:px-10 xl:px-0 xl:max-w-7xl xl:mx-auto">
        {/* Top of footer */}
        <div className="text-center space-y-2">
          <h2 className="flex items-center justify-center space-x-1 text-lg sm:text-xl font-bold tracking-tight">
            <span className="text-dracula-pink">&lt;</span>
            <span className="text-dracula-fg ">RyanCruse</span>
            <span className="text-dracula-green">/</span>
            <span className="text-dracula-pink">&gt;</span>
          </h2>

          <p className="text-sm font-semibold leading-6 text-dracula-comment ">
            Created with React, TypeScript, Tailwind CSS, EmailJS and styled with the official{" "}
            <span className="text-dracula-purple">Dracula</span> color palette.
          </p>
        </div>

        <hr className="border-t border-dracula-current" />

        {/* Bottom of footer */}
        <div className="flex flex-col items-center gap-4 md:flex-row md:items-center md:justify-between">
          {/* Copyright block */}
          <p className="text-xs text-dracula-fg/80">© {currentYear} Ryan Cruse. ALL RIGHTS RESERVED.</p>

          {/* Back to top button */}
          <a
            href="#top"
            aria-label="Back to top"
            className="px-4 py-2 rounded-xl bg-dracula-current/70 hover:bg-dracula-purple hover:text-dracula-darker text-dracula-fg text-xs font-semibold transition-all duration-500 flex items-center space-x-1.5"
          >
            <span>Back to Top</span>
            <ArrowUpIcon className="size-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
