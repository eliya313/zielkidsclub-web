// Halaman daftar event Ziel Kids Club.
// Server Component: ambil data lewat getEvents(), saring status
// selesai/dibatalkan, lalu oper ke komponen filter (client).
// Selama belum ada event asli terjadwal, halaman menampilkan keadaan
// kosong yang jujur, bukan data contoh.

import type { Metadata } from "next";
import { SectionHeading, CtaButton } from "@/components/ui";
import { SITE, waLink } from "@/lib/site";
import { getEvents } from "@/lib/api";
import { EventFilter } from "./event-filter";
import JsonLd from "@/components/JsonLd";

export const metadata: Metadata = {
  title: "Event Playdate dan Pop Up Class",
  description:
    "Playdate dan Pop Up Class anak di Malang bersama Ziel Kids Club, plus Talkshow Parenting, Workshop Montessori, dan Pelatihan Guru. Community Class tiap Minggu.",
  alternates: { canonical: "/event" },
};

export default async function EventPage() {
  const allEvents = await getEvents();
  const activeEvents = allEvents.filter(
    (event) => event.status !== "completed" && event.status !== "cancelled"
  );

  const eventSchema =
    activeEvents.length > 0
      ? {
          "@context": "https://schema.org",
          "@type": "ItemList",
          name: "Event Ziel Kids Club",
          itemListElement: activeEvents.map((event, i) => ({
            "@type": "ListItem",
            position: i + 1,
            item: {
              "@type": "Event",
              name: event.name,
              description: event.description,
              startDate: `${event.date}T${event.startTime}:00+07:00`,
              endDate: `${event.date}T${event.endTime}:00+07:00`,
              eventStatus: "https://schema.org/EventScheduled",
              location: {
                "@type": "Place",
                name: event.location,
                address: {
                  "@type": "PostalAddress",
                  addressLocality: "Malang",
                  addressCountry: "ID",
                },
              },
              organizer: {
                "@type": "Organization",
                name: "Ziel Kids Club",
                url: "https://zielkidsclub.com/",
              },
              offers: {
                "@type": "Offer",
                price: event.priceIdr,
                priceCurrency: "IDR",
                availability: "https://schema.org/InStock",
                url: "https://zielkidsclub.com/jadwal",
              },
            },
          })),
        }
      : null;

  return (
    <main className="bg-cream-50">
      {eventSchema && <JsonLd data={eventSchema} />}
      <section className="mx-auto max-w-6xl px-5 pb-10 pt-12 md:px-8 md:pt-16">
        <p className="text-center text-xs font-bold uppercase tracking-[0.2em] text-terracotta-600">
          Kegiatan Kami
        </p>
        <SectionHeading
          title="Event Ziel Kids Club"
          subtitle="Pop Up Class atau Playdate, Talkshow Parenting, Workshop Montessori, dan Pelatihan Guru. Jadwal edisi berikutnya diumumkan di halaman ini dan Instagram @zielkidsclub."
        />
      </section>

      <section
        aria-label="Daftar event"
        className="mx-auto max-w-6xl px-5 pb-10 md:px-8"
      >
        <EventFilter events={activeEvents} />
      </section>

      <section className="mx-auto max-w-6xl px-5 pb-16 md:px-8 md:pb-20">
        <div className="grid grid-cols-1 items-center gap-8 rounded-[1.25rem] bg-mustard-100 p-7 shadow-sm ring-1 ring-mustard-500/20 md:p-10 lg:grid-cols-[1fr_auto]">
          <div>
            <h2 className="font-display text-2xl font-bold text-bark-900">
              Community Class Setiap Hari Minggu
            </h2>
            <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-bark-800 md:text-base">
              Kelas komunitas untuk melatih keterampilan sosial anak.
              Preschool (3 sampai 6 tahun) pukul 08.30 - 09.30 dan Baby
              Toddler (6 sampai 36 bulan) pukul 10.30 - 11.30. Untuk info
              Pop Up Class dan event terdekat, silakan hubungi admin.
            </p>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
            <CtaButton
              href={waLink(
                "Halo admin Ziel Kids Club, saya ingin info Community Class dan event terdekat."
              )}
              external
            >
              Tanya Admin via WhatsApp
            </CtaButton>
            <CtaButton href={SITE.instagram} variant="outline" external>
              Instagram @zielkidsclub
            </CtaButton>
          </div>
        </div>
      </section>
    </main>
  );
}
