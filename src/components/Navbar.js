"use client"
import Link from "next/link";
import { useState } from "react";

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <nav className="mx-auto mt-8 flex max-w-6xl items-center justify-between rounded-full bg-gray-50 p-3 shadow-lg">

      {/* logo */}
<Link
  href="/"
  className="ml-6 text-2xl font-extrabold tracking-tight text-black"
>
  Nefis<span className="text-orange-500">Go</span>
</Link>
  Nefis<span className="text-orange-500">Go</span>


      {/* Desktop Menu */}
      <div className="hidden items-center gap-10 md:flex">
      {["Anasayfa", "Yemekler", "Tarifler","Siparişlerim" ].map(
          (item) => (
            <Link
  key={item}
  href={`#${item.toLowerCase()}`}
  className="text-black font-semibold transition hover:text-blue-400"
>
  {item}
</Link>
          )
        )}
      </div>

      {/* Email */}
      <a
        href="mailto:fire@email.com"
        className="hidden rounded-full bg-white px-5 py-3 text-black sm:block"
      >
        fire@email.com
      </a>

      {/* Hamburger */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        aria-label="Menüyü aç veya kapat"
        aria-expanded={isOpen}
        className="mr-3 text-3xl text-white md:hidden"
      >
        {isOpen ? "×" : "☰"}
      </button>

      {/* Mobile Menu - Navbar'ın içinde */}
      {isOpen && (
        <div className="absolute left-5 right-5 top-28 z-50 flex flex-col items-center gap-6 rounded-3xl bg-black py-8 shadow-xl md:hidden">
          {["Home", "Work", "Prices", "Projects", "Contact"].map(
            (item) => (
              <a
                key={item}
                href={`#${item.toLowerCase()}`}
                onClick={() => setIsOpen(false)}
                className="text-white transition hover:text-blue-400"
              >
                {item}
              </a>
            )
          )}
        </div>
      )}
    </nav>
  );
}
