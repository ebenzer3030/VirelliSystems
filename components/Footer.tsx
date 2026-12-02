export default function Footer() {
  return (
    <footer className="hairline-top">
      <div className="container-content flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <p className="text-sm font-medium text-ink">Virelli Systems</p>
          <p className="mt-1 text-sm text-mutedDark">
            AI engineering &amp; business systems · Melbourne, VIC
          </p>
          <p className="mt-1 text-xs text-mutedDark">
            © {new Date().getFullYear()} Virelli Systems. All rights reserved.
          </p>
        </div>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <a href="tel:+61411272805" className="hover:text-ink">
            0411 272 805
          </a>
          <a href="mailto:berihun@virelli.com.au" className="hover:text-ink">
            Email us
          </a>
          <a href="/contact" className="hover:text-ink">
            Contact
          </a>
          <a href="/privacy" className="hover:text-ink">
            Privacy Policy
          </a>
          <a href="/terms" className="hover:text-ink">
            Terms
          </a>
          <a
            href="https://www.instagram.com/virellisystems"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-ink"
          >
            Instagram
          </a>
        </div>
      </div>
    </footer>
  );
}
