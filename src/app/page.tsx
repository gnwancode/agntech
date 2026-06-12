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
  bio: "Tech Enthusiast \uD83D\uDC68\u200D\uD83D\uDCBB - Building digital tools for the community.",
  profileImageUrl: "",
  bannerImageUrl: "",
  socialLinks: [
    { platform: "tiktok", label: "TikTok", url: "https://tiktok.com/@adityagnwann" },
    { platform: "instagram", label: "Instagram", url: "https://www.instagram.com/lessugarcode/" },
    { platform: "telegram", label: "Telegram", url: "https://t.me/adityagnwan" },
    { platform: "youtube", label: "YouTube", url: "https://youtube.com/@agn_tech" },
    { platform: "website", label: "Website", url: "https://adityagunawan-porto.vercel.app" },
    { platform: "email", label: "Email", url: "mailto:adityagnwan@proton.me" },
  ],
};

export default async function Home() {
  let site: SiteConfig = FALLBACK_SITE;
  let products: Product[] = [];

  try {
    site = await getSiteConfig();
  } catch (e) {
    console.error("Site config load failed:", e);
  }

  try {
    products = await getActiveProducts();
  } catch (e) {
    console.error("Products load failed:", e);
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
