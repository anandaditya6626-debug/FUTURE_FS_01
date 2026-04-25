export default function Footer() {
  return (
    <footer className="py-8 border-t border-[rgba(212,255,0,0.06)]">
      <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg border border-[rgba(212,255,0,0.18)] flex items-center justify-center">
            <span className="neon font-bold text-xs" style={{ fontFamily:'Space Grotesk' }}>AA</span>
          </div>
          <span className="font-mono text-xs text-[#333]" style={{ fontFamily:'JetBrains Mono' }}>
            © {new Date().getFullYear()} Aditya Anand
          </span>
        </div>
        <p className="font-mono text-xs text-[#333] text-center" style={{ fontFamily:'JetBrains Mono' }}>
          Built with React · GSAP · TailwindCSS
        </p>
        <a href="#about" className="font-mono text-xs text-[#333] hover:text-[#d4ff00] transition-colors" style={{ fontFamily:'JetBrains Mono' }}>
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
