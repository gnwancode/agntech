import { SiteConfig } from "@/types";

interface FooterProps {
  site: SiteConfig;
}

export default function Footer({ site }: FooterProps) {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t-3 border-[var(--color-border)] bg-[#1C293C] text-white transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-12">
        <div className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div>
            <span className="font-black text-2xl tracking-tight">
              agn<span className="text-[var(--color-primary)]">tech</span>
            </span>
            <p className="mt-2 text-sm text-white/60 max-w-xs">
              Digital tools untuk tech enthusiast. No platform fee, langsung ke kreator.
            </p>
          </div>

          <div className="flex items-center gap-6">
            {site.socialLinks.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="text-white/60 hover:text-[var(--color-primary)] transition-colors font-bold text-sm"
                aria-label={`Visit ${link.label}`}
              >
                {link.label}
              </a>
            ))}
          </div>
        </div>

        <div className="border-t border-white/10 mt-8 pt-8 flex flex-col sm:flex-row justify-between items-center gap-4">
          <p className="text-sm text-white/40">
            &copy; {currentYear} {site.displayName}. All rights reserved.
          </p>
          <div className="flex items-center gap-4">
            <a href="/terms" className="text-sm text-white/40 hover:text-[var(--color-primary)] transition-colors font-bold">
              Syarat &amp; Ketentuan
            </a>
            <a href="/privacy" className="text-sm text-white/40 hover:text-[var(--color-primary)] transition-colors font-bold">
              Kebijakan Privasi
            </a>
            <a href="/refund" className="text-sm text-white/40 hover:text-[var(--color-primary)] transition-colors font-bold">
              Pengembalian Dana
            </a>
            <p className="text-sm text-white/40">
              Built with ❤️ in Indonesia
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
