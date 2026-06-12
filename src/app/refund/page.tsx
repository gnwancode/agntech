import Link from "next/link";

export const metadata = {
  title: "Kebijakan Pengembalian Dana - agntech",
  description: "Kebijakan pengembalian dana agntech - syarat, ketentuan, dan prosedur refund produk digital.",
};

export default function RefundPage() {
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
            Kebijakan{" "}
            <span className="text-[var(--color-primary)]">Pengembalian Dana</span>
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mb-8">
            Terakhir diperbarui: {lastUpdated}
          </p>

          <div className="space-y-8 text-sm leading-relaxed">
            <section>
              <h2 className="font-black text-lg mb-3">1. Sifat Produk Digital</h2>
              <p className="text-[var(--color-text-muted)]">
                Seluruh produk yang dijual di agntech adalah produk digital (perangkat lunak,
                kode sumber, ebook, template, dan aset digital lainnya). Karena sifatnya yang
                tidak berwujud dan dapat langsung diakses setelah pembelian, kebijakan kami
                berbeda dengan kebijakan pengembalian barang fisik.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">2. Kebijakan Umum</h2>
              <p className="text-[var(--color-text-muted)]">
                Semua penjualan produk digital bersifat <strong>final</strong>. Kami tidak
                menerima pengembalian dana setelah produk berhasil diunduh atau diakses oleh
                pembeli. Dengan menyelesaikan pembelian, Anda menyetujui bahwa:
              </p>
              <ul className="list-disc pl-5 mt-2 text-[var(--color-text-muted)] space-y-1">
                <li>Anda telah membaca deskripsi produk dengan saksama sebelum membeli</li>
                <li>Anda memahami bahwa produk yang Anda beli bersifat digital</li>
                <li>Anda melepaskan hak pembatalan setelah produk diunduh/diakses</li>
              </ul>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">3. Pengecualian Pengembalian Dana</h2>
              <p className="text-[var(--color-text-muted)]">
                Pengembalian dana <strong>dapat</strong> diberikan atas kebijakan kami dalam
                situasi berikut:
              </p>
              <ul className="list-disc pl-5 mt-2 text-[var(--color-text-muted)] space-y-1">
                <li>
                  <strong>Cacat Teknis</strong> — Produk tidak berfungsi sebagaimana dijelaskan
                  dalam deskripsi dan masalah tidak dapat diselesaikan dalam waktu 7 hari kerja
                </li>
                <li>
                  <strong>Pembayaran Ganda</strong> — Anda secara tidak sengaja melakukan
                  pembayaran dua kali untuk produk yang sama
                </li>
                <li>
                  <strong>Produk Tidak Terkirim</strong> — Sistem kami gagal mengirimkan tautan
                  unduhan atau akses produk karena kesalahan teknis di pihak kami
                </li>
                <li>
                  <strong>Produk Tidak Sesuai Deskripsi</strong> — Produk yang diterima secara
                  material berbeda dari deskripsi yang tercantum di Situs
                </li>
              </ul>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">4. Situasi yang TIDAK Memenuhi Syarat</h2>
              <p className="text-[var(--color-text-muted)]">
                Pengembalian dana <strong>tidak</strong> akan diberikan dalam situasi berikut:
              </p>
              <ul className="list-disc pl-5 mt-2 text-[var(--color-text-muted)] space-y-1">
                <li>Anda berubah pikiran setelah membeli</li>
                <li>Anda tidak membaca deskripsi produk sebelum membeli</li>
                <li>Anda membeli produk yang salah karena kelalaian sendiri</li>
                <li>Anda tidak memiliki perangkat atau software yang diperlukan untuk menjalankan produk</li>
                <li>Produk tidak memenuhi ekspektasi subjektif yang tidak dijanjikan dalam deskripsi</li>
                <li>Anda mengalami kesulitan teknis yang dapat diselesaikan dengan membaca dokumentasi</li>
                <li>Permintaan diajukan lebih dari 48 jam setelah pembelian (kecuali cacat teknis)</li>
              </ul>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">5. Prosedur Pengajuan Refund</h2>
              <p className="text-[var(--color-text-muted)]">
                Untuk mengajukan permintaan pengembalian dana:
              </p>
              <ol className="list-decimal pl-5 mt-2 text-[var(--color-text-muted)] space-y-2">
                <li>
                  Kirim email ke{" "}
                  <a href="mailto:adityagnwan@proton.me" className="text-[var(--color-secondary)] font-bold">
                    adityagnwan@proton.me
                  </a>{" "}
                  dengan subjek: <strong>Refund: [Nama Produk]</strong>
                </li>
                <li>Sertakan Order ID pembelian Anda</li>
                <li>Jelaskan alasan pengembalian dana secara detail</li>
                <li>Untuk cacat teknis: sertakan screenshot/error log yang relevan</li>
                <li>
                  Kami akan merespons dalam waktu <strong>2×24 jam</strong> (hari kerja)
                </li>
              </ol>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">6. Proses Review</h2>
              <p className="text-[var(--color-text-muted)]">
                Setelah menerima permintaan Anda:
              </p>
              <ol className="list-decimal pl-5 mt-2 text-[var(--color-text-muted)] space-y-2">
                <li>Tim kami akan memverifikasi Order ID dan status pembelian Anda</li>
                <li>Untuk klaim cacat teknis: kami akan mencoba mereproduksi masalah</li>
                <li>Kami berhak meminta informasi tambahan sebelum membuat keputusan</li>
                <li>Keputusan akhir disampaikan melalui email dalam 2×24 jam</li>
              </ol>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">7. Pengembalian Dana yang Disetujui</h2>
              <p className="text-[var(--color-text-muted)]">
                Jika pengembalian dana disetujui:
              </p>
              <ul className="list-disc pl-5 mt-2 text-[var(--color-text-muted)] space-y-1">
                <li>Dana dikembalikan ke metode pembayaran yang sama dengan pembelian awal</li>
                <li>Proses pengembalian dana memakan waktu <strong>5-14 hari kerja</strong> tergantung bank/payment gateway</li>
                <li>Lisensi produk Anda akan dicabut dan akses unduhan dinonaktifkan</li>
                <li>Anda setuju untuk menghapus semua salinan produk dari perangkat Anda</li>
              </ul>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">8. Produk Gratis</h2>
              <p className="text-[var(--color-text-muted)]">
                Produk yang berlabel &ldquo;Free&rdquo; atau dengan harga Rp 0 tidak
                memenuhi syarat untuk klaim pengembalian dana karena tidak ada pembayaran
                yang dilakukan.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">9. Perubahan Kebijakan</h2>
              <p className="text-[var(--color-text-muted)]">
                Kami berhak mengubah Kebijakan Pengembalian Dana ini sewaktu-waktu. Pembelian
                tunduk pada kebijakan yang berlaku pada saat transaksi dilakukan.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">10. Kontak</h2>
              <p className="text-[var(--color-text-muted)]">
                Untuk pertanyaan atau pengajuan refund, hubungi:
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
