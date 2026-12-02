const Footer = () => (
  <footer className="w-full border-t border-white/10 py-8">
    <div className="mx-auto flex w-[90%] max-w-[1200px] items-center justify-between font-mono text-[13px] text-[#9a968f]">
      <p>© {new Date().getFullYear()} Mohit Chandel</p>
      <a href="#top" className="hover:text-[#f3efe9]">
        Back to top ↑
      </a>
    </div>
  </footer>
);

export default Footer;
