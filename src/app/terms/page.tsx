import Link from "next/link";

export const metadata = {
  title: "Terms & Conditions - agntech",
  description: "Syarat dan ketentuan penggunaan produk digital agntech.",
};

export default function TermsPage() {
  const lastUpdated = "09 Juni 2026";

  return (
    <div className="min-h-screen bg-[var(--color-surface)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <Link
          href="/"
          className="text-sm font-bold hover:text-[var(--color-secondary)] transition-colors"
        >
          &larr; Back to Home
        </Link>

        <div className="neo-card mt-6 p-8 sm:p-12">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">
            Terms &amp; <span className="text-[var(--color-primary)]">Conditions</span>
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mb-8">
            Last updated: {lastUpdated}
          </p>

          <div className="space-y-8 text-sm leading-relaxed">
            <section>
              <h2 className="font-black text-lg mb-3">1. Conditions of Use</h2>
              <p className="text-[var(--color-text-muted)]">
                agntech (&quot;the Site&quot;) is offered to you, the user, conditioned on your
                acceptance of the terms, conditions and notices contained herein. By accessing or
                using the Site, you agree to be bound by these Terms and Conditions.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">2. Overview</h2>
              <p className="text-[var(--color-text-muted)]">
                Your use of this Site constitutes your agreement to all terms, conditions and
                notices. Please read them carefully. If you do not agree to these Terms and
                Conditions, you must exit the Site immediately and discontinue any use of
                information or products from this Site.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">3. Modification</h2>
              <p className="text-[var(--color-text-muted)]">
                agntech reserves the right to change, modify, or update these Terms and Conditions
                at any time without prior notice. Prices of products are subject to change without
                notice. agntech reserves the right to refuse or cancel any order at its sole
                discretion. By your continued use of the Site following such modifications, you
                agree to be bound by the updated Terms.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">4. Digital Product License</h2>
              <p className="text-[var(--color-text-muted)]">
                Upon successful payment, agntech grants you a non-exclusive, non-transferable,
                personal license to use the purchased digital product. This license is for your
                personal or internal business use only. You may not:
              </p>
              <ul className="list-disc pl-5 mt-2 text-[var(--color-text-muted)] space-y-1">
                <li>Resell, redistribute, or sublicense the product to any third party</li>
                <li>Modify, decompile, or reverse engineer the product</li>
                <li>Use the product for any illegal or unauthorized purpose</li>
                <li>Share your download link or license key with others</li>
              </ul>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">5. Intellectual Property</h2>
              <p className="text-[var(--color-text-muted)]">
                All digital products, including but not limited to software, code, documentation,
                design assets, and related materials are the exclusive intellectual property of
                agntech. Purchase of a product grants you a license to use it — not ownership of
                the underlying intellectual property. All trademarks, service marks, and logos
                displayed on the Site are the property of agntech.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">6. Pricing &amp; Payment</h2>
              <p className="text-[var(--color-text-muted)]">
                All prices are listed in Indonesian Rupiah (IDR). Payments are processed securely
                through Midtrans, a licensed payment gateway in Indonesia. By completing a purchase,
                you agree to Midtrans&apos; terms of service regarding payment processing. agntech
                does not store your credit card or banking information.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">7. Refund Policy</h2>
              <p className="text-[var(--color-text-muted)]">
                Due to the digital nature of our products, all sales are final and no refunds will
                be issued once the product has been downloaded or accessed. Exceptions may be made
                at our sole discretion in cases of:
              </p>
              <ul className="list-disc pl-5 mt-2 text-[var(--color-text-muted)] space-y-1">
                <li>Technical defects that prevent the product from functioning as described</li>
                <li>Duplicate payment for the same product</li>
                <li>Non-delivery of the product due to system error on our end</li>
              </ul>
              <p className="text-[var(--color-text-muted)] mt-2">
                Refund requests must be submitted within 48 hours of purchase. Contact us via
                Telegram at{" "}
                <a
                  href="https://t.me/vibecodinglessugar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-secondary)] font-bold"
                >
                  @vibecodinglessugar
                </a>{" "}
                to submit a refund request.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">8. Product Descriptions</h2>
              <p className="text-[var(--color-text-muted)]">
                We strive to describe and display our products as accurately as possible. However,
                we do not warrant that product descriptions, images, or other content on the Site
                are accurate, complete, reliable, current, or error-free.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">9. Privacy Policy</h2>
              <p className="text-[var(--color-text-muted)]">
                Your privacy is important to us. Any personal information you provide during the
                checkout process (name, email) is used solely for the purpose of completing your
                order and delivering your digital product. We do not sell, trade, or share your
                personal information with third parties. Payment data is processed by Midtrans and
                is subject to their privacy policy.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">10. Limitation of Liability</h2>
              <p className="text-[var(--color-text-muted)]">
                agntech shall not be liable for any indirect, incidental, special, consequential,
                or punitive damages arising out of or relating to your use of the Site or purchased
                products. Our total liability for any claim arising from your purchase shall not
                exceed the amount paid by you for the specific product that is the subject of the
                claim.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">11. Indemnity</h2>
              <p className="text-[var(--color-text-muted)]">
                You agree to indemnify, defend and hold harmless agntech from and against any and
                all third party claims, liabilities, damages, losses or expenses arising out of
                your use of the Site or violation of these Terms and Conditions.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">12. Disclaimer</h2>
              <p className="text-[var(--color-text-muted)]">
                The Site and all products are provided &quot;as is&quot; without warranty of any
                kind, either express or implied. agntech does not guarantee that the Site will be
                uninterrupted, secure, or error-free at all times.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">13. Governing Law</h2>
              <p className="text-[var(--color-text-muted)]">
                These Terms and Conditions are governed by and construed in accordance with the
                laws of the Republic of Indonesia. Any disputes arising from these terms shall be
                subject to the exclusive jurisdiction of the courts of Indonesia.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">14. Contact</h2>
              <p className="text-[var(--color-text-muted)]">
                For questions, concerns, or feedback regarding these Terms and Conditions, please
                contact us:
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <a
                  href="https://t.me/vibecodinglessugar"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-btn bg-[var(--color-secondary)] text-white px-4 py-2 text-sm font-bold inline-block w-fit"
                >
                  ✈️ Telegram: @vibecodinglessugar
                </a>
                <a
                  href="/"
                  className="neo-btn bg-[var(--color-primary)] px-4 py-2 text-sm font-bold w-fit"
                >
                  ← Back to Home
                </a>
              </div>
            </section>
          </div>
        </div>

        <p className="text-center mt-8 text-xs text-[var(--color-text-muted)]">
          &copy; {new Date().getFullYear()} agntech. All rights reserved.
        </p>
      </div>
    </div>
  );
}
