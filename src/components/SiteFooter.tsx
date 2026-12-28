export function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="container footer-inner">
        <a href="#home" aria-label="VLA Homes home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/vla-homes-horizontal.png" alt="VLA Homes — People, Homes, Opportunity" />
        </a>
        <p>Finished homes · Metro Atlanta · SOBU</p>
        <a href="mailto:info@vestloansatl.com">Contact us</a>
        <p>© {new Date().getFullYear()} VLA Homes · Vest Loans ATL</p>
      </div>
    </footer>
  );
}
