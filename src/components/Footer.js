
export default function Footer() {
  return (
    <footer className="mt-16 border-t border-gray-200 bg-white px-6 py-8">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 sm:flex-row">
        <a href="/" className="text-2xl font-extrabold text-black">
          Nefis<span className="text-orange-500">Go</span>
        </a>

        <p className="text-sm text-gray-500">
          © {new Date().getFullYear()} NefisGo. Tüm hakları saklıdır.
        </p>

        <a
          href="/iletisim"
          className="Font font-semibold text-sm text-gray-800 transition hover:text-red-600"
        >
            İletisim

          0531 682 3747
        </a>
      </div>
    </footer>
  );
}
