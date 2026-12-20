import type { Metadata } from "next";
import { Lora, Nunito_Sans } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import GoogleAnalytics from "@/components/GoogleAnalytics";

const lora = Lora({
  variable: "--font-lora",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
});

const nunitoSans = Nunito_Sans({
  variable: "--font-nunito-sans",
  subsets: ["latin"],
  weight: ["400", "600", "700", "800"],
});

export const metadata: Metadata = {
  title: {
    default: "Kelas Stimulasi Anak Malang | Ziel Kids Club",
    template: "%s | Ziel Kids Club",
  },
  description:
    "Kelas stimulasi anak di Malang untuk usia 6 bulan sampai 6 tahun. Ziel Kids Club, Child Development Center berbasis play based learning. Mulai dari Trial Class.",
  metadataBase: new URL("https://zielkidsclub.com"),
  alternates: { canonical: "/" },
  openGraph: {
    title: "Kelas Stimulasi Anak Malang | Ziel Kids Club",
    url: "https://zielkidsclub.com/",
    siteName: "Ziel Kids Club",
    description:
      "Pusat pendampingan perkembangan anak usia 6 bulan sampai 6 tahun di Malang, berbentuk kelas stimulasi terstruktur berbasis play based learning. Understanding Children. Strengthening Families.",
    type: "website",
    locale: "id_ID",
    images: [
      {
        url: "/og-image.jpg",
        width: 1200,
        height: 630,
        alt: "Ziel Kids Club - Child Development Center Malang",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Kelas Stimulasi Anak Malang | Ziel Kids Club",
    description:
      "Kelas stimulasi anak di Malang untuk usia 6 bulan sampai 6 tahun, berbasis play based learning dan pemetaan 9 Aspek Perkembangan.",
    images: ["/og-image.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="id" className={`${lora.variable} ${nunitoSans.variable} h-full antialiased`}>
      <body className="flex min-h-full flex-col bg-cream-50 text-bark-900">
        <GoogleAnalytics />
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
        <a
          href={`https://wa.me/6285117623313?text=${encodeURIComponent(
            "Halo admin Ziel Kids Club, saya ingin bertanya."
          )}`}
          target="_blank"
          rel="noreferrer"
          aria-label="Chat WhatsApp admin"
          className="fixed bottom-5 right-5 z-40 flex h-14 w-14 items-center justify-center rounded-full bg-[#25D366] shadow-lg transition-transform hover:scale-105 active:scale-95"
        >
          <svg viewBox="0 0 24 24" fill="#ffffff" className="h-7 w-7" aria-hidden="true">
            <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
          </svg>
        </a>
      </body>
    </html>
  );
}
