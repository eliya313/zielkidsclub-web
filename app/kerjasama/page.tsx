import type { Metadata } from "next";
import KerjasamaForm from "./kerjasama-form";

export const metadata: Metadata = {
  title: "Kerjasama Pop Up Class dan Event Anak",
  description:
    "Kerjasama Pop Up Class dan event anak di Malang bersama Ziel Kids Club: sekolah, hotel, mal, dan komunitas. Ajukan kemitraan program anak usia dini.",
  alternates: { canonical: "/kerjasama" },
};

export default function KerjasamaPage() {
  return <KerjasamaForm />;
}
