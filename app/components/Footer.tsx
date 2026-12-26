const Footer = () => (
  <footer className="bg-paper text-ink">
    <div className="shell">
      <div className="flex items-center justify-between border-t border-ink/25 py-5 text-[14px]">
        <p>© {new Date().getFullYear()} Mohit Chandel</p>
        <a href="#top" className="py-3 hover:underline">
          Back to top
        </a>
      </div>
    </div>
  </footer>
);

export default Footer;
