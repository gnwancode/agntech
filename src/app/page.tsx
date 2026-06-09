export const dynamic = "force-dynamic";

import { getActiveProducts, getSiteConfig } from "@/lib/db";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Products from "@/components/landing/Products";
import HowItWorks from "@/components/landing/HowItWorks";
import About from "@/components/landing/About";
import FAQ from "@/components/landing/FAQ";
import Footer from "@/components/landing/Footer";
import { Product, SiteConfig } from "@/types";

const FALLBACK_SITE: SiteConfig = {
  username: "@agntech",
  displayName: "agntech",
  bio: "Tech Enthusiast 👨‍💻 - Building digital tools for the community.",
  profileImageUrl: "https://cdn.lynkid.my.id/profile/22-06-2025/1750598537612_3006747.webp",
  bannerImageUrl: "https://cdn.lynkid.my.id/banner/11-04-2026/file_1775870919953_9957321.webp",
  socialLinks: [
    { platform: "tiktok", label: "TikTok", url: "https://tiktok.com/@adityagnwann" },
    { platform: "telegram", label: "Telegram", url: "https://t.me/vibecodinglessugar" },
    { platform: "youtube", label: "YouTube", url: "https://youtube.com/@agn_tech" },
    { platform: "website", label: "Website", url: "https://adityagunawan-porto.vercel.app" },
  ],
};

export default async function Home() {
  let site: SiteConfig = FALLBACK_SITE;
  let products: Product[] = [];

  try {
    [site, products] = await Promise.all([getSiteConfig(), getActiveProducts()]);
  } catch (e) {
    console.error("Failed to load from Supabase:", e);
  }

  return (
    <>
      <Navbar />
      <main>
        <Hero site={site} />
        <Products products={products} />
        <HowItWorks />
        <About />
        <FAQ />
      </main>
      <Footer site={site} />
    </>
  );
}
