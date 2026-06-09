import Link from "next/link";

export const metadata = {
  title: "Syarat & Ketentuan - agntech",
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
          &larr; Kembali ke Beranda
        </Link>

        <div className="neo-card mt-6 p-8 sm:p-12">
          <h1 className="text-3xl sm:text-4xl font-black tracking-tight mb-2">
            Syarat &amp; <span className="text-[var(--color-primary)]">Ketentuan</span>
          </h1>
          <p className="text-sm text-[var(--color-text-muted)] mb-8">
            Terakhir diperbarui: {lastUpdated}
          </p>

          <div className="space-y-8 text-sm leading-relaxed">
            <section>
              <h2 className="font-black text-lg mb-3">1. Ketentuan Penggunaan</h2>
              <p className="text-[var(--color-text-muted)]">
                agntech (&ldquo;Situs&rdquo;) tersedia untuk Anda, pengguna, dengan syarat
                penerimaan terhadap syarat, ketentuan, dan pemberitahuan yang tercantum di sini.
                Dengan mengakses atau menggunakan Situs, Anda menyetujui untuk terikat oleh
                Syarat dan Ketentuan ini.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">2. Ikhtisar</h2>
              <p className="text-[var(--color-text-muted)]">
                Penggunaan Situs ini merupakan persetujuan Anda terhadap seluruh syarat,
                ketentuan, dan pemberitahuan. Harap baca dengan saksama. Jika Anda tidak
                menyetujui Syarat dan Ketentuan ini, Anda harus segera meninggalkan Situs dan
                menghentikan penggunaan informasi atau produk dari Situs ini.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">3. Perubahan Ketentuan</h2>
              <p className="text-[var(--color-text-muted)]">
                agntech berhak mengubah, memodifikasi, atau memperbarui Syarat dan Ketentuan ini
                sewaktu-waktu tanpa pemberitahuan sebelumnya. Harga produk dapat berubah tanpa
                pemberitahuan. agntech berhak menolak atau membatalkan pesanan atas kebijakannya
                sendiri. Dengan terus menggunakan Situs setelah perubahan tersebut, Anda
                menyetujui Syarat dan Ketentuan yang diperbarui.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">4. Lisensi Produk Digital</h2>
              <p className="text-[var(--color-text-muted)]">
                Setelah pembayaran berhasil, agntech memberikan Anda lisensi non-eksklusif,
                non-transferable, dan bersifat pribadi untuk menggunakan produk digital yang
                dibeli. Lisensi ini hanya untuk penggunaan pribadi atau bisnis internal Anda.
                Anda dilarang:
              </p>
              <ul className="list-disc pl-5 mt-2 text-[var(--color-text-muted)] space-y-1">
                <li>Menjual kembali, mendistribusikan ulang, atau mensublisensikan produk kepada pihak ketiga</li>
                <li>Memodifikasi, mendekompilasi, atau merekayasa balik produk</li>
                <li>Menggunakan produk untuk tujuan ilegal atau tidak sah</li>
                <li>Membagikan tautan unduhan atau kunci lisensi kepada orang lain</li>
              </ul>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">5. Tujuan Penggunaan</h2>
              <p className="text-[var(--color-text-muted)]">
                Seluruh produk digital yang dijual melalui Situs ini disediakan{" "}
                <strong>semata-mata untuk tujuan edukasi, penelitian, dan pembelajaran</strong>.
                Pengguna dilarang menggunakan produk untuk:
              </p>
              <ul className="list-disc pl-5 mt-2 text-[var(--color-text-muted)] space-y-1">
                <li>Aktivitas ilegal atau melanggar hukum yang berlaku</li>
                <li>Merugikan, melecehkan, atau melanggar hak pihak ketiga</li>
                <li>Mengakses sistem atau data tanpa izin (unauthorized access)</li>
                <li>Trading atau investasi dengan uang sungguhan tanpa memahami risiko</li>
                <li>Menyebarkan konten berbahaya, spam, atau phishing</li>
              </ul>
              <p className="text-[var(--color-text-muted)] mt-3">
                Pengguna bertanggung jawab penuh atas segala konsekuensi dari penggunaan produk.
                agntech tidak bertanggung jawab atas penyalahgunaan produk oleh pembeli.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">6. Hak Kekayaan Intelektual</h2>
              <p className="text-[var(--color-text-muted)]">
                Seluruh produk digital, termasuk namun tidak terbatas pada perangkat lunak, kode,
                dokumentasi, aset desain, dan materi terkait adalah kekayaan intelektual eksklusif
                milik agntech. Pembelian produk memberikan Anda lisensi untuk menggunakannya —
                bukan kepemilikan atas kekayaan intelektual yang mendasarinya. Semua merek dagang,
                merek layanan, dan logo yang ditampilkan di Situs adalah milik agntech.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">7. Harga &amp; Pembayaran</h2>
              <p className="text-[var(--color-text-muted)]">
                Semua harga tercantum dalam Rupiah Indonesia (IDR). Pembayaran diproses secara
                aman melalui Midtrans, payment gateway berlisensi di Indonesia. Dengan menyelesaikan
                pembelian, Anda menyetujui ketentuan layanan Midtrans terkait pemrosesan pembayaran.
                agntech tidak menyimpan informasi kartu kredit atau data perbankan Anda.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">8. Kebijakan Pengembalian Dana</h2>
              <p className="text-[var(--color-text-muted)]">
                Karena sifat digital dari produk kami, semua penjualan bersifat final dan tidak ada
                pengembalian dana setelah produk diunduh atau diakses. Pengecualian dapat diberikan
                atas kebijakan kami dalam kasus:
              </p>
              <ul className="list-disc pl-5 mt-2 text-[var(--color-text-muted)] space-y-1">
                <li>Cacat teknis yang menyebabkan produk tidak berfungsi sebagaimana dijelaskan</li>
                <li>Pembayaran ganda untuk produk yang sama</li>
                <li>Produk tidak terkirim karena kesalahan sistem di pihak kami</li>
              </ul>
              <p className="text-[var(--color-text-muted)] mt-2">
                Permintaan pengembalian dana harus diajukan dalam waktu 48 jam setelah pembelian.
                Hubungi kami melalui Telegram di{" "}
                <a
                  href="https://t.me/adityagnwan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-[var(--color-secondary)] font-bold"
                >
                  @adityagnwan
                </a>{" "}
                untuk mengajukan permintaan pengembalian dana.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">9. Deskripsi Produk</h2>
              <p className="text-[var(--color-text-muted)]">
                Kami berusaha mendeskripsikan dan menampilkan produk kami seakurat mungkin. Namun,
                kami tidak menjamin bahwa deskripsi produk, gambar, atau konten lain di Situs
                bersifat akurat, lengkap, andal, terkini, atau bebas dari kesalahan.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">10. Kebijakan Privasi</h2>
              <p className="text-[var(--color-text-muted)]">
                Privasi Anda penting bagi kami. Informasi pribadi yang Anda berikan selama proses
                checkout (nama, email) hanya digunakan untuk menyelesaikan pesanan dan mengirimkan
                produk digital Anda. Kami tidak menjual, memperdagangkan, atau membagikan informasi
                pribadi Anda kepada pihak ketiga. Data pembayaran diproses oleh Midtrans dan tunduk
                pada kebijakan privasi mereka.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">11. Batasan Tanggung Jawab</h2>
              <p className="text-[var(--color-text-muted)]">
                agntech tidak bertanggung jawab atas kerusakan tidak langsung, insidental, khusus,
                konsekuensial, atau punitif yang timbul dari atau terkait dengan penggunaan Situs
                atau produk yang dibeli. Total tanggung jawab kami atas klaim apa pun yang timbul
                dari pembelian Anda tidak akan melebihi jumlah yang dibayarkan oleh Anda untuk
                produk spesifik yang menjadi subjek klaim.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">12. Ganti Rugi</h2>
              <p className="text-[var(--color-text-muted)]">
                Anda setuju untuk mengganti rugi, membela, dan membebaskan agntech dari segala
                klaim, kewajiban, kerusakan, kerugian, atau biaya pihak ketiga yang timbul dari
                penggunaan Situs atau pelanggaran terhadap Syarat dan Ketentuan ini.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">13. Penyangkalan</h2>
              <p className="text-[var(--color-text-muted)]">
                Situs dan semua produk disediakan &ldquo;sebagaimana adanya&rdquo; tanpa jaminan
                apa pun, baik tersurat maupun tersirat. agntech tidak menjamin bahwa Situs akan
                tersedia tanpa gangguan, aman, atau bebas dari kesalahan setiap saat.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">14. Hukum yang Berlaku</h2>
              <p className="text-[var(--color-text-muted)]">
                Syarat dan Ketentuan ini diatur oleh dan ditafsirkan sesuai dengan hukum Republik
                Indonesia. Setiap sengketa yang timbul dari ketentuan ini akan tunduk pada
                yurisdiksi eksklusif pengadilan Indonesia.
              </p>
            </section>

            <section>
              <h2 className="font-black text-lg mb-3">15. Kontak</h2>
              <p className="text-[var(--color-text-muted)]">
                Untuk pertanyaan, masukan, atau keluhan terkait Syarat dan Ketentuan ini, silakan
                hubungi kami:
              </p>
              <div className="mt-3 flex flex-col gap-2">
                <a
                  href="https://t.me/adityagnwan"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-btn bg-[var(--color-secondary)] text-white px-4 py-2 text-sm font-bold inline-block w-fit"
                >
                  ✈️ Telegram: @adityagnwan
                </a>
                <a
                  href="https://www.instagram.com/lessugarcode/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="neo-btn bg-[var(--color-primary)] px-4 py-2 text-sm font-bold w-fit"
                >
                  📷 Instagram: @lessugarcode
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
