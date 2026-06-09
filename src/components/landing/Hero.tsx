import { SiteConfig } from "@/types";
import Button from "@/components/ui/Button";

const SOCIAL_ICONS: Record<string, string> = {
  tiktok: "🎵",
  telegram: "✈️",
  youtube: "▶️",
  website: "🌐",
  email: "📧",
};

interface HeroProps {
  site: SiteConfig;
}

export default function Hero({ site }: HeroProps) {
  return (
    <section className="relative overflow-hidden">
      {/* Banner background */}
      <div className="absolute inset-0 h-64 sm:h-80 md:h-96 overflow-hidden">
        <div
          className="w-full h-full bg-cover bg-center opacity-30"
          style={{ backgroundImage: `url(${site.bannerImageUrl})` }}
        />
        <div className="absolute inset-0 bg-gradient-to-b from-transparent to-[var(--color-surface)]" />
      </div>

      <div className="relative max-w-6xl mx-auto px-4 sm:px-6 pt-16 sm:pt-24 pb-8">
        <div className="flex flex-col items-center text-center">
          {/* Profile Image */}
          <div className="neo-card rounded-full p-1.5 mb-6">
            <img
              src={site.profileImageUrl}
              alt={site.displayName}
              className="w-24 h-24 sm:w-28 sm:h-28 rounded-full object-cover"
            />
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl font-black tracking-tight leading-tight">
            <span className="text-[var(--color-primary)]">{site.displayName}</span>
          </h1>

          <p className="mt-4 text-lg sm:text-xl max-w-xl text-[var(--color-text)]/70 font-medium">
            {site.bio}
          </p>

          {/* Social Links */}
          <div className="flex items-center gap-4 mt-6">
            {site.socialLinks.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="neo-card px-4 py-2 hover:bg-[var(--color-primary)] transition-colors font-bold text-sm flex items-center gap-2"
                title={link.label}
              >
                <span>{SOCIAL_ICONS[link.platform] || "🔗"}</span>
                <span className="hidden sm:inline">{link.label}</span>
              </a>
            ))}
          </div>

          {/* CTA Buttons */}
          <div className="flex flex-wrap justify-center gap-4 mt-10">
            <Button href="#products" variant="primary" size="lg">
              Lihat Produk
            </Button>
            <Button href="#how-it-works" variant="outline" size="lg">
              Cara Beli
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}
