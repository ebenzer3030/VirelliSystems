export default function Footer() {
  return (
    <footer className="hairline-top">
      <div className="container-content flex flex-col gap-6 py-10 sm:flex-row sm:items-center sm:justify-between">
        <p className="text-sm text-mutedDark">
          © {new Date().getFullYear()} Virelli Systems. Melbourne, Australia.
        </p>

        <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-muted">
          <a href="tel:+61411272805" className="hover:text-ink">
            0411 272 805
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
