export const SiteFooter = () => (
  <footer className="border-t border-slate-200 bg-white">
    <div className="mx-auto flex flex-col gap-6 px-4 py-10 text-sm text-slate-500 sm:px-6 lg:max-w-6xl lg:px-8 lg:flex-row lg:items-center lg:justify-between">
      <div>
        <p className="text-base font-semibold text-midnight">ReviewFlow</p>
        <p className="mt-1 text-sm">Automated WhatsApp review collection for local businesses.</p>
      </div>
      <div className="flex flex-wrap gap-4">
        <a href="mailto:hello@reviewflow.app" className="hover:text-midnight">
          Contact
        </a>
        <a href="#pricing" className="hover:text-midnight">
          Pricing
        </a>
        <a href="#faq" className="hover:text-midnight">
          FAQ
        </a>
        <a href="#hero" className="hover:text-midnight">
          Privacy
        </a>
        <span>© {new Date().getFullYear()} ReviewFlow</span>
      </div>
    </div>
  </footer>
)
