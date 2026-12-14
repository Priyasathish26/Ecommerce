function Footer() {
  return (
    <footer className="footer">
      <div className="container footer__inner">
        <p className="footer__brand">🛍️ ShopEase</p>
        <p>Built with React, Vite and the Fake Store API.</p>
        <p>© {new Date().getFullYear()} ShopEase. College Milestone Project 2.</p>
      </div>
    </footer>
  );
}

export default Footer;
