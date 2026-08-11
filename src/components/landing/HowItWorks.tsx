import Card from "@/components/ui/Card";

const steps = [
  {
    number: "01",
    title: "Pilih Produk",
    description:
      "Browse katalog produk digital. Pilih yang kamu butuh - dari AI tools, trading bot, sampe resource coding.",
    icon: "🛒",
  },
  {
    number: "02",
    title: "Bayar via Xenithpay",
    description:
      "Checkout aman lewat Xenithpay. Support BCA, GoPay, QRIS, OVO, dan banyak lagi. Transaksi instant!",
    icon: "💳",
  },
  {
    number: "03",
    title: "Download & Pakai",
    description:
      "Setelah pembayaran sukses, langsung dapat akses download. Produk siap dipakai. Ga pake ribet!",
    icon: "🚀",
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="bg-[var(--color-primary)] border-y-3 border-[var(--color-border)] py-16 sm:py-24 transition-colors">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="text-center mb-12">
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
            How It <span className="text-[var(--color-secondary)]">Works</span>
          </h2>
          <p className="mt-4 text-lg text-[var(--color-text-muted)] max-w-lg mx-auto font-medium">
            Tiga langkah simpel buat dapetin produk digital.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {steps.map((step, idx) => (
            <Card key={idx} hover={false} className="text-center bg-[var(--color-card)]">
              <div className="text-4xl mb-4">{step.icon}</div>
              <div className="text-3xl font-black text-[var(--color-primary)] mb-3">
                {step.number}
              </div>
              <h3 className="font-bold text-xl mb-3">{step.title}</h3>
              <p className="text-sm text-[var(--color-text-muted)] leading-relaxed">
                {step.description}
              </p>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
}
