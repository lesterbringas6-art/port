const Footer = () => (
  <footer className="border-t border-border py-8 text-center">
    <p className="text-sm text-muted-foreground">
      © {new Date().getFullYear()} <span className="neon-text font-mono">&lt;IoT.Dev /&gt;</span> — Built with React & Tailwind CSS
    </p>
  </footer>
);

export default Footer;
