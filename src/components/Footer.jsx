export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="footer-grid shell">
        <a className="brand brand--footer" href="#top" aria-label="Axiom Build London home">
          <span className="brand-mark" aria-hidden="true"><i /><i /></span>
          <span><strong>AXIOM</strong><small>BUILD LONDON</small></span>
        </a>
        <div><span>New business</span><a href="mailto:projects@axiombuild.co.uk">projects@axiombuild.co.uk</a></div>
        <div><span>Based in</span><p>London, United Kingdom</p></div>
        <div><span>Follow</span><a href="#projects">LinkedIn / Instagram</a></div>
      </div>
      <div className="footer-bottom shell"><span>© 2026 Axiom Build London</span><a href="#top">Back to top</a></div>
    </footer>
  );
}
