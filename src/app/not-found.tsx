import Link from "next/link";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[var(--color-surface)] flex items-center justify-center p-4">
      <div className="neo-card p-12 text-center max-w-md w-full">
        <div className="text-8xl mb-6">🔍</div>
        <h1 className="text-4xl font-black mb-4">404</h1>
        <p className="text-lg text-[var(--color-text-muted)] mb-8">
          Halaman yang kamu cari tidak ditemukan.
        </p>
        <Link
          href="/"
          className="neo-btn bg-[var(--color-primary)] hover:bg-[var(--color-primary-hover)] px-8 py-3 font-bold inline-block"
        >
          ← Kembali ke Beranda
        </Link>
      </div>
    </div>
  );
}
