export const dynamic = "force-dynamic";

import { getActiveProducts, getSiteConfig } from "@/lib/db";
import Navbar from "@/components/landing/Navbar";
import Hero from "@/components/landing/Hero";
import Products from "@/components/landing/Products";
import HowItWorks from "@/components/landing/HowItWorks";
import About from "@/components/landing/About";
import FAQ from "@/components/landing/FAQ";
import Footer from "@/components/landing/Footer";

export default async function Home() {
  const [site, products] = await Promise.all([
    getSiteConfig(),
    getActiveProducts(),
  ]);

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
