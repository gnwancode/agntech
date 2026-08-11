import Link from "next/link";

export const metadata = {
  title: "Kebijakan Privasi - agntech",
  description: "Kebijakan privasi agntech - bagaimana kami mengumpulkan, menggunakan, dan melindungi data Anda.",
};

export default function PrivacyPage() {
  const lastUpdated = "09 Juni 2026";

  return (
    <div className="min-h-screen bg-[var(--color-surface)]">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 py-16">
        <Link
          href="/"
          className="text-sm font-bold hover:text-[var(--color-secondary)] transition-colors"
        >
          &larr; Kembali ke Beranda
        </Link>

        <div className="neo-card mt-6 p-8 sm:p-12">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">
            Kebijakan <span className="text-[var(--color-primary)]">Privasi</span>
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mb-8">
            Terakhir diperbarui: {lastUpdated}
          </p>

          <div className="space-y-8 text-sm leading-relaxed">
            <section>
              <h2 className="font-black text-lg mb-3">1. Informasi yang Kami Kumpulkan</h2>
              <p className="text-[var(--color-text-muted)]">
                Saat Anda melakukan pembelian di Situs, kami mengumpulkan informasi berikut:
              </p>
              <ul className="list-disc pl-5 mt-2 text-[var(--color-text-muted)] space-y-1">
                <li><strong>Nama</strong> — untuk identifikasi pesanan dan pengiriman produk</li>
                <li><strong>Alamat Email</strong> — untuk mengirimkan tautan unduhan dan konfirmasi pesanan</li>
                <li><strong>Data Transaksi</strong> — termasuk order ID, jumlah pembayaran, dan status transaksi</li>
              </ul>
              <p className="text-[var(--color-text-muted)] mt-2">
                Kami <strong>tidak</strong> mengumpulkan atau menyimpan informasi kartu kredit, nomor rekening,
                atau data perbankan lainnya. Seluruh pemrosesan pembayaran dilakukan oleh Midtrans.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">2. Cara Kami Menggunakan Informasi</h2>
              <p className="text-[var(--color-text-muted)]">
                Informasi yang kami kumpulkan digunakan untuk:
              </p>
              <ul className="list-disc pl-5 mt-2 text-[var(--color-text-muted)] space-y-1">
                <li>Memproses dan menyelesaikan pesanan Anda</li>
                <li>Mengirimkan tautan unduhan produk digital yang dibeli</li>
                <li>Mengirim konfirmasi pesanan melalui email</li>
                <li>Menangani permintaan dukungan dan pengembalian dana</li>
                <li>Mematuhi kewajiban hukum yang berlaku</li>
              </ul>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">3. Pembagian Informasi</h2>
              <p className="text-[var(--color-text-muted)]">
                Kami <strong>tidak</strong> menjual, memperdagangkan, atau membagikan informasi pribadi
                Anda kepada pihak ketiga, kecuali:
              </p>
              <ul className="list-disc pl-5 mt-2 text-[var(--color-text-muted)] space-y-1">
                <li><strong>Xenithpay</strong> — payment gateway yang memproses pembayaran Anda</li>
                <li><strong>SQLite</strong> — database lokal di server tempat data pesanan disimpan</li>
                <li>Jika diwajibkan oleh hukum atau perintah pengadilan yang sah</li>
              </ul>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">4. Keamanan Data</h2>
              <p className="text-[var(--color-text-muted)]">
                Kami menerapkan langkah-langkah keamanan teknis dan organisasional untuk melindungi
                data Anda, termasuk:
              </p>
              <ul className="list-disc pl-5 mt-2 text-[var(--color-text-muted)] space-y-1">
                <li>Enkripsi data dalam pengiriman (HTTPS/TLS)</li>
                <li>Enkripsi data saat disimpan (Supabase encryption at rest)</li>
                <li>Akses database terbatas hanya untuk operasi yang diperlukan</li>
                <li>Autentikasi berbasis token untuk akses administratif</li>
              </ul>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">5. Cookie</h2>
              <p className="text-[var(--color-text-muted)]">
                Situs ini menggunakan cookie minimal untuk:
              </p>
              <ul className="list-disc pl-5 mt-2 text-[var(--color-text-muted)] space-y-1">
                <li><strong>Preferensi Tema</strong> — menyimpan pilihan mode gelap/terang Anda</li>
                <li><strong>Session Admin</strong> — cookie httpOnly untuk otentikasi panel admin</li>
              </ul>
              <p className="text-[var(--color-text-muted)] mt-2">
                Kami tidak menggunakan cookie pelacakan (tracking cookies) atau cookie iklan pihak ketiga.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">6. Penyimpanan Data</h2>
              <p className="text-[var(--color-text-muted)]">
                Data transaksi dan informasi pelanggan disimpan di database Supabase yang berlokasi
                di Singapura (Asia Tenggara). Kami menyimpan data Anda selama diperlukan untuk
                memenuhi tujuan yang dijelaskan dalam kebijakan ini, kecuali periode penyimpanan
                yang lebih lama diwajibkan oleh hukum.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">7. Hak Anda</h2>
              <p className="text-[var(--color-text-muted)]">
                Anda memiliki hak untuk:
              </p>
              <ul className="list-disc pl-5 mt-2 text-[var(--color-text-muted)] space-y-1">
                <li>Meminta salinan data pribadi yang kami simpan tentang Anda</li>
                <li>Meminta koreksi data yang tidak akurat</li>
                <li>Meminta penghapusan data Anda (&ldquo;right to be forgotten&rdquo;)</li>
                <li>Mengajukan keberatan atas pemrosesan data Anda</li>
              </ul>
              <p className="text-[var(--color-text-muted)] mt-2">
                Untuk menggunakan hak-hak ini, hubungi kami melalui kontak di bawah.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">8. Perubahan Kebijakan</h2>
              <p className="text-[var(--color-text-muted)]">
                Kami dapat memperbarui Kebijakan Privasi ini sewaktu-waktu. Perubahan akan
                diumumkan melalui Situs. Penggunaan Situs setelah perubahan merupakan persetujuan
                Anda terhadap kebijakan yang diperbarui.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">9. Kontak</h2>
              <p className="text-[var(--color-text-muted)]">
                Untuk pertanyaan, permintaan akses data, atau keluhan terkait privasi, silakan
                hubungi:
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <a
                  href="mailto:adityagnwan@proton.me"
                  className="neo-btn bg-[var(--color-secondary)] text-white px-4 py-2 text-sm font-bold inline-block w-fit"
                >
                  📧 adityagnwan@proton.me
                </a>
                <a
                  href="https://t.me/adityagnwan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-btn bg-[var(--color-primary)] px-4 py-2 text-sm font-bold w-fit"
                >
                  ✈️ Telegram: @adityagnwan
                </a>
              </div>
            </section>
          </div>
        </div>

        <p className="text-center mt-8 text-xs text-[var(--color-text-muted)]">
          &copy; {new Date().getFullYear()} agntech. Hak Cipta Dilindungi.
        </p>
      </div>
    </div>
  );
}
