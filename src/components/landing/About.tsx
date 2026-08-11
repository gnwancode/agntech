import Card from "@/components/ui/Card";

export default function About() {
  return (
    <section className="max-w-6xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
          Kenapa Beli <span className="text-[var(--color-primary)]">Disini?</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto">
        <Card hover={false}>
          <div className="text-3xl mb-3">💰</div>
          <h3 className="font-bold text-lg mb-2">No Platform Fee</h3>
          <p className="text-sm text-[var(--color-text-muted)]">
            Bayar langsung ke kreator. Ga ada potongan platform. Harga lebih murah, kreator dapat full!
          </p>
        </Card>

        <Card hover={false}>
          <div className="text-3xl mb-3">🔒</div>
          <h3 className="font-bold text-lg mb-2">Pembayaran Aman</h3>
          <p className="text-sm text-[var(--color-text-muted)]">
            Transaksi diproses Xenithpay - payment gateway terpercaya dengan enkripsi end-to-end.
          </p>
        </Card>

        <Card hover={false}>
          <div className="text-3xl mb-3">⚡</div>
          <h3 className="font-bold text-lg mb-2">Instant Access</h3>
          <p className="text-sm text-[var(--color-text-muted)]">
            Pembayaran sukses? Langsung download. Ga nunggu konfirmasi manual, ga ada delay.
          </p>
        </Card>

        <Card hover={false}>
          <div className="text-3xl mb-3">🔄</div>
          <h3 className="font-bold text-lg mb-2">Lifetime Update</h3>
          <p className="text-sm text-[var(--color-text-muted)]">
            Beli sekali, dapat update selamanya. Tools selalu up-to-date dengan fitur terbaru.
          </p>
        </Card>
      </div>

      {/* Social Proof */}
      <div className="mt-12 flex flex-wrap justify-center gap-6">
        {[
          { icon: "🛒", text: "50+ Pembeli" },
          { icon: "⭐", text: "4.9/5 Rating" },
          { icon: "🔄", text: "Free Lifetime Update" },
        ].map((item) => (
          <div key={item.text} className="neo-card px-6 py-4 flex items-center gap-3">
            <span className="text-2xl">{item.icon}</span>
            <span className="font-bold text-sm">{item.text}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
