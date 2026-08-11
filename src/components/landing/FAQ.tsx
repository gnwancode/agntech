import Accordion from "@/components/ui/Accordion";

const faqItems = [
  {
    question: "Pembayaran bisa pake apa aja?",
    answer:
      "Semua metode! BCA, Mandiri, BNI, BRI, GoPay, OVO, Dana, ShopeePay, QRIS, Alfamart, Indomaret, dan masih banyak lagi. Powered by Xenithpay.",
  },
  {
    question: "Setelah bayar, gimana cara download produknya?",
    answer:
      "Setelah pembayaran sukses, kamu akan otomatis di-redirect ke halaman sukses. Disitu ada link download atau instruksi akses produknya.",
  },
  {
    question: "Produknya bentuk apa? File atau akses?",
    answer:
      "Tergantung produknya. Ada yang berupa file download (ZIP, PDF), ada juga yang berupa akses ke tool online atau kode lisensi. Detail ada di deskripsi masing-masing produk.",
  },
  {
    question: "Bisa refund ga?",
    answer:
      "Karena ini produk digital, umumnya tidak ada refund setelah produk di-download. Tapi kalau ada masalah teknis, langsung hubungi lewat Telegram atau email yang ada di halaman utama.",
  },
  {
    question: "Keamanan pembayaran gimana?",
    answer:
      "Pembayaran diproses oleh Xenithpay, payment gateway resmi yang sudah berlisensi. Data kartu dan pembayaran kamu dienkripsi dan tidak disimpan di server kami.",
  },
];

export default function FAQ() {
  return (
    <section id="faq" className="max-w-3xl mx-auto px-4 sm:px-6 py-16 sm:py-24">
      <div className="text-center mb-12">
        <h2 className="text-3xl sm:text-4xl md:text-5xl font-black tracking-tight">
          FAQ
        </h2>
        <p className="mt-4 text-lg text-[var(--color-text-muted)]">
          Pertanyaan yang sering ditanyain
        </p>
      </div>

      <Accordion items={faqItems} />
    </section>
  );
}
