import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import { BookingProvider } from "@/context/BookingContext";

export default function RootLayout({ children }) {
  return (
    <html lang="en">

      {/* ✅ ADD THIS HEAD */}
      <head>
        <link
          href="https://fonts.googleapis.com/css2?family=Inter:wght@300;400;500;600&family=Playfair+Display:wght@400;600&display=swap"
          rel="stylesheet"
        />
      </head>

      {/* ✅ UPDATE BODY CLASS */}
      <body className="min-h-screen flex flex-col bg-background text-foreground antialiased">

        <BookingProvider>

          <Navbar />

          <main className="flex-1">
            {children}
          </main>

          <Footer />

        </BookingProvider>

      </body>
    </html>
  );
}