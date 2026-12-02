// app/layout.js
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import "./globals.css";

export default function RootLayout({ children }) {
  return (
    <html lang="tr">
      <body>
        <Navbar /> {/* Tüm sayfalarda üst kısımda görünür */}
        <main>{children}</main>
        <Footer />
      </body>
    </html>
  );
}