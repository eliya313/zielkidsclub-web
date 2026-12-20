import Image from "next/image";
import Link from "next/link";
import { SectionHeading, CtaButton, Badge } from "@/components/ui";
import {
  SITE,
  waLink,
  rupiah,
  ARTICLE_CATEGORIES,
  ARTICLE_COVERS,
  ASPEK_PERKEMBANGAN,
  PROGRAM_PAKET,
  TRIAL_PRICE,
  GOOGLE_REVIEWS,
} from "@/lib/site";
import { getArticles } from "@/lib/api";
import JsonLd from "@/components/JsonLd";

const UNTUK_SIAPA = [
  {
    title: "Anak Usia 6 Bulan sampai 6 Tahun",
    desc: "Anak yang sedang berada di masa emas pertumbuhan dan membutuhkan stimulasi yang tepat sejak dini.",
  },
  {
    title: "Penguatan Fondasi Perkembangan",
    desc: "Anak yang mudah terjatuh, sulit memegang sendok atau pensil, dan cepat lelah saat beraktivitas. Gerak adalah fondasi belajar, tubuh yang kuat menopang fokus, bahasa, dan kesiapan anak.",
  },
  {
    title: "Regulasi Diri dan Kesiapan Belajar",
    desc: "Anak yang sulit menenangkan diri, mudah menangis atau marah, dan cepat berpindah dari satu kegiatan ke kegiatan lain.",
  },
  {
    title: "Belum Siap Kelompok Besar",
    desc: "Anak yang masih cemas berpisah dari orang tua, malu bergabung dengan teman, dan kewalahan saat berada di keramaian.",
  },
  {
    title: "Orang Tua yang Ingin Terlibat",
    desc: "Orang tua yang ingin ikut memantau perkembangan anak dari waktu ke waktu dan berdiskusi langsung dengan pendamping tentang langkah lanjutannya.",
  },
];

const PRINSIP = [
  {
    title: "Regulate Before Academics",
    desc: "Anak yang tenang dan teratur lebih siap belajar.",
  },
  {
    title: "Connecting Before Correcting",
    desc: "Hubungan dan rasa aman dibangun lebih dulu sebelum perilaku diarahkan.",
  },
  {
    title: "Foundation Before Acceleration",
    desc: "Fondasi perkembangan dikuatkan lebih dulu sebelum anak melaju ke tahap berikutnya.",
  },
];

const MONTHS_ID = [
  "Januari",
  "Februari",
  "Maret",
  "April",
  "Mei",
  "Juni",
  "Juli",
  "Agustus",
  "September",
  "Oktober",
  "November",
  "Desember",
];

function formatTanggal(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS_ID[m - 1]} ${y}`;
}

function labelOf(
  list: readonly { slug: string; label: string }[],
  slug: string
): string {
  return list.find((c) => c.slug === slug)?.label ?? slug;
}

function IconArrow({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className={className}
      fill="none"
      stroke="currentColor"
      strokeWidth={2}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14M13 6l6 6-6 6" />
    </svg>
  );
}

export default async function Home() {
  const articles = (await getArticles()).slice(0, 3);

  const orgSchema = {
    "@context": "https://schema.org",
    "@type": "ChildCare",
    "@id": "https://zielkidsclub.com/#organisasi",
    name: "Ziel Kids Club",
    slogan: SITE.motto,
    description:
      "Child Development Center di Malang. Pusat pendampingan perkembangan anak usia 6 bulan sampai 6 tahun, berbentuk kelas stimulasi terstruktur berbasis play based learning yang disusun individual dari hasil pemetaan kebutuhan perkembangan anak. Program: Trial Class, Foundation, Growth, Advanced, dan Signature.",
    url: "https://zielkidsclub.com/",
    logo: "https://zielkidsclub.com/logo-zkc.png",
    image: "https://zielkidsclub.com/illustrations/ilus-08.jpg",
    telephone: "+62-851-1762-3313",
    priceRange: "Rp110.000 - Rp1.200.000",
    address: {
      "@type": "PostalAddress",
      streetAddress: "Jl. Karanglo Indah Blok A No.26, Balearjosari, Kec. Blimbing",
      addressLocality: "Malang",
      addressRegion: "Jawa Timur",
      postalCode: "65126",
      addressCountry: "ID",
    },
    openingHoursSpecification: [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday"],
        opens: "08:30",
        closes: "11:30",
      },
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: ["Saturday", "Sunday"],
        opens: "08:30",
        closes: "11:30",
      },
    ],
    sameAs: [SITE.instagram, SITE.threads],
    makesOffer: [
      {
        "@type": "Offer",
        name: "Trial Class",
        description:
          "Sesi 60 menit setiap Sabtu, termasuk asesmen lisan 15 menit bersama orang tua.",
        price: TRIAL_PRICE,
        priceCurrency: "IDR",
        url: "https://zielkidsclub.com/jadwal",
      },
      ...PROGRAM_PAKET.map((p) => ({
        "@type": "Offer",
        name: `Program ${p.name}`,
        description: `${p.perWeek}x per minggu, ${p.sessions} sesi per periode. Harga Spesial per bulan.`,
        price: p.hargaSpesial,
        priceCurrency: "IDR",
        url: "https://zielkidsclub.com/program",
      })),
    ],
    parentOrganization: {
      "@type": "Organization",
      name: SITE.yayasan,
    },
  };

  return (
    <main>
      <JsonLd data={orgSchema} />
      {/* 1. HERO */}
      <section className="texture-paper relative overflow-hidden bg-cream-50">
        <div className="relative mx-auto grid w-full max-w-6xl grid-cols-1 items-center gap-12 px-5 pb-10 pt-12 md:pt-16 lg:grid-cols-[1.05fr_0.95fr] lg:gap-16">
          <div>
            <p className="text-xs font-bold uppercase tracking-[0.18em] text-terracotta-600">
              Child Development Center, Kelas Stimulasi Anak di Malang
            </p>
            <h1 className="mt-5 font-display text-4xl font-bold leading-[1.15] text-bark-900 md:text-[3.4rem] md:leading-[1.08]">
              Anak Belajar Paling Baik Saat Ia{" "}
              <em className="text-terracotta-600">Merasa Aman</em>
            </h1>
            <p className="mt-5 max-w-[52ch] text-base leading-relaxed text-bark-700 md:text-lg">
              Ziel Kids Club mendampingi anak usia 6 bulan sampai 6 tahun
              melalui kelas stimulasi terstruktur berbasis play based
              learning, disusun individual dari hasil pemetaan kebutuhan
              perkembangan anak.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <CtaButton href="/jadwal">Daftar Sekarang</CtaButton>
              <CtaButton href="/program" variant="outline">
                Lihat Program
              </CtaButton>
            </div>
          </div>
          <div className="relative mx-auto w-full max-w-md lg:max-w-none">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-4 translate-y-4 rounded-sm bg-mustard-300"
            />
            <div className="relative -rotate-1 rounded-sm bg-white p-2.5 pb-3 shadow-md ring-1 ring-bark-500/10">
              <div className="relative overflow-hidden rounded-[2px]">
                <Image
                  src="/illustrations/ilus-08.jpg"
                  alt="Kelas stimulasi anak di Malang, guru mendampingi anak bermain dengan mainan kayu di Ziel Kids Club"
                  width={800}
                  height={600}
                  priority
                  className="h-auto w-full object-cover"
                />
              </div>
              <p className="px-1.5 pb-1 pt-3 font-display text-sm italic text-bark-700">
                Understanding Children. Strengthening Families.
              </p>
            </div>
            <div className="absolute -left-3 -top-4 -rotate-6 rounded-full bg-sage-600 px-4 py-2 text-xs font-bold text-white shadow-md md:-left-6">
              Usia 6 bln - 6 thn
            </div>
          </div>
        </div>
        <div className="relative mx-auto max-w-6xl px-5 pb-12">
          <ul className="flex flex-wrap items-center gap-x-3 gap-y-2 border-t border-bark-500/20 pt-5 text-sm font-semibold text-bark-700">
            <li>Malang, Jawa Timur</li>
            <li aria-hidden="true" className="text-terracotta-500">•</li>
            <li>Play based learning</li>
            <li aria-hidden="true" className="text-terracotta-500">•</li>
            <li>Pemetaan 9 Aspek Perkembangan</li>
            <li aria-hidden="true" className="text-terracotta-500">•</li>
            <li>Laporan per periode dan Parent Insight</li>
          </ul>
        </div>
      </section>

      {/* 2. BENTO KEUNGGULAN */}
      <section className="bg-cream-100 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            align="left"
            title="Memahami Anak. Menguatkan Keluarga."
            subtitle="Sebelum siap belajar, anak perlu tenang, mampu menenangkan dirinya, dan percaya pada kemampuannya sendiri. Di Ziel Kids Club, pendampingan selalu dimulai dari rasa aman itu."
          />
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="reveal rounded-[1.25rem] bg-white p-7 shadow-sm ring-1 ring-bark-500/10 md:col-span-2 md:p-8">
              <h3 className="font-display text-2xl font-bold text-bark-900">
                Bukan Sekolah, Bukan Daycare, Bukan Tempat Terapi
              </h3>
              <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-bark-700 md:text-base">
                Ziel Kids Club adalah Child Development Center, pusat
                pendampingan perkembangan anak usia 6 bulan sampai 6 tahun
                di Malang. Setiap anak didampingi berdasarkan hasil pemetaan
                kebutuhan perkembangan, dan hasilnya menjadi dasar rencana
                pendampingan individual anak. Hasil pemetaan kami adalah
                pemetaan kebutuhan dan rekomendasi stimulasi, bukan diagnosis
                klinis. Bila ditemukan red flag, anak kami rujuk kepada
                psikolog klinis mitra.
              </p>
            </div>
            <div className="reveal relative min-h-52 overflow-hidden rounded-[1.25rem] shadow-sm ring-1 ring-bark-500/10">
              <Image
                src="/illustrations/ilus-01.jpg"
                alt="Guru mendampingi tiga balita dalam aktivitas bermain sensori"
                fill
                sizes="(max-width: 768px) 100vw, 33vw"
                className="object-cover"
              />
            </div>
            <div className="reveal rounded-[1.25rem] bg-mustard-100 p-7 shadow-sm ring-1 ring-mustard-500/20 md:col-span-2 md:p-8">
              <h3 className="font-display text-2xl font-bold text-bark-900">
                9 Aspek Perkembangan
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-bark-700 md:text-base">
                Dari kebutuhan yang dikenali, anak dipahami secara utuh.
                Kesembilan aspek ini saling terhubung, dan prosesnya dibaca
                sebagai perjalanan bertahap, bukan angka untuk dibandingkan.
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {ASPEK_PERKEMBANGAN.map((a) => (
                  <li
                    key={a.name}
                    className="rounded-full bg-white px-3.5 py-1.5 text-xs font-bold text-bark-800 shadow-sm"
                  >
                    {a.name}
                  </li>
                ))}
              </ul>
            </div>
            <div className="reveal rounded-[1.25rem] bg-sage-600 p-7 text-white shadow-sm md:p-8">
              <h3 className="font-display text-xl font-bold">
                Observe First. Understand Before Responding.
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-sage-100">
                Perilaku anak adalah informasi. Pendamping membaca informasi
                itu lebih dahulu, lalu membantu anak menyampaikan
                kebutuhannya dengan cara yang lebih tepat.
              </p>
            </div>
            <div className="reveal rounded-[1.25rem] bg-white p-7 shadow-sm ring-1 ring-bark-500/10 md:col-span-3 md:flex md:items-center md:gap-8 md:p-8">
              <h3 className="font-display text-xl font-bold text-bark-900 md:shrink-0 md:text-2xl">
                Pendampingan Individual
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-bark-700 md:mt-0 md:text-base">
                Hasil pemetaan disusun menjadi IDP atau Individual
                Development Plan, rencana pendampingan individual anak.
                Pendampingannya bersifat individual, tidak disamaratakan, dan
                orang tua dilibatkan sebagai mitra melalui Parent Insight
                serta laporan per periode.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 3. PROGRAM RINGKAS */}
      <section className="texture-paper bg-cream-50 py-16 md:py-24">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            align="left"
            title="Program Journey"
            subtitle="Perjalanan pendampingan anak berjalan bertahap sesuai kebutuhan perkembangan dan ritme setiap anak. Kenaikan tahap bukan target yang dikejar, melainkan hasil dari fondasi yang sudah kuat."
          />
          <div className="mt-10 grid grid-cols-1 gap-10 lg:grid-cols-5 lg:gap-14">
            <article className="reveal lg:col-span-2">
              <div className="relative overflow-hidden rounded-[1.25rem] shadow-sm ring-1 ring-bark-500/10">
                <Image
                  src="/illustrations/ilus-07.jpg"
                  alt="Balita menuang air ke gelas dalam aktivitas practical life Montessori"
                  width={800}
                  height={500}
                  className="h-52 w-full object-cover lg:h-60"
                />
                <span className="absolute left-4 top-4 rounded-full bg-terracotta-500 px-3 py-1 text-xs font-bold text-white shadow">
                  Mulai dari sini
                </span>
              </div>
              <h3 className="mt-5 font-display text-2xl font-bold text-bark-900">
                Trial Class
              </h3>
              <p className="mt-2 max-w-[48ch] text-sm leading-relaxed text-bark-700 md:text-base">
                Sesi 60 menit setiap hari Sabtu untuk mengenal anak dan
                adaptasinya terhadap lingkungan, sudah termasuk asesmen lisan
                15 menit bersama orang tua mengenai hasil observasi dan
                pemetaan awal anak. Investasi {rupiah(TRIAL_PRICE)}.
              </p>
              <Link
                href="/jadwal"
                className="mt-4 inline-flex items-center gap-1.5 text-sm font-bold text-terracotta-600 transition hover:gap-2.5"
              >
                Daftar Sekarang
                <IconArrow />
              </Link>
            </article>
            <div className="lg:col-span-3">
              {PROGRAM_PAKET.map((prog, i) => (
                <article
                  key={prog.name}
                  className="reveal group flex items-start gap-5 border-t border-bark-500/20 py-6 transition-colors first:border-t-0 first:pt-0 hover:bg-cream-100/60 lg:px-3"
                >
                  <span className="font-display text-lg font-bold text-terracotta-500">
                    {String(i + 2).padStart(2, "0")}
                  </span>
                  <div className="flex-1">
                    <h3 className="font-display text-xl font-bold text-bark-900">
                      {prog.journey}
                      {prog.badge && (
                        <span className="ml-3 align-middle">
                          <Badge>{prog.badge}</Badge>
                        </span>
                      )}
                    </h3>
                    <p className="mt-1.5 max-w-[52ch] text-sm leading-relaxed text-bark-700">
                      {prog.perWeek}x per minggu, {prog.sessions} sesi per
                      periode. Harga Spesial {rupiah(prog.hargaSpesial)} per
                      bulan.
                    </p>
                  </div>
                  <Link
                    href="/program"
                    className="mt-1 inline-flex shrink-0 items-center gap-1.5 text-sm font-bold text-sage-700 transition group-hover:gap-2.5"
                    aria-label={`Lihat detail program ${prog.name}`}
                  >
                    <span className="hidden sm:inline">Detail {prog.name}</span>
                    <IconArrow />
                  </Link>
                </article>
              ))}
              <p className="mt-2 border-t border-bark-500/20 pt-5 text-sm text-bark-700 lg:px-3">
                Belum yakin program mana yang cocok?{" "}
                <a
                  href={waLink(
                    "Halo Ziel Kids Club, saya ingin konsultasi program yang cocok untuk anak saya."
                  )}
                  target="_blank"
                  rel="noreferrer"
                  className="font-bold text-terracotta-600 underline decoration-terracotta-300 underline-offset-4 hover:decoration-terracotta-600"
                >
                  Konsultasi awal lewat WhatsApp
                </a>{" "}
                bersama admin kami.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. BAND JADWAL RINGKAS */}
      <section className="bg-cream-50 pb-12 md:pb-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="grid grid-cols-1 items-center gap-8 rounded-[1.25rem] bg-mustard-100 p-7 shadow-sm ring-1 ring-mustard-500/20 md:p-10 lg:grid-cols-[1fr_auto]">
            <div>
              <Badge>Jadwal Layanan</Badge>
              <h2 className="mt-3 font-display text-2xl font-bold text-bark-900 md:text-3xl">
                Kelas Reguler Senin sampai Kamis, Trial Sabtu, Community
                Minggu
              </h2>
              <p className="mt-3 max-w-[62ch] text-sm leading-relaxed text-bark-800 md:text-base">
                Preschool (3 sampai 6 tahun) pukul 08.30 - 09.30 dan Baby
                Toddler (6 sampai 36 bulan) pukul 10.30 - 11.30. Setiap sesi
                berjalan 60 menit, dan anak diminta hadir 15 menit sebelum
                kelas dimulai agar bertransisi dengan tenang.
              </p>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row lg:flex-col">
              <CtaButton href="/jadwal">Daftar Sekarang</CtaButton>
              <CtaButton href="/jadwal" variant="outline">
                Lihat Jadwal Lengkap
              </CtaButton>
            </div>
          </div>
        </div>
      </section>

      {/* 5. UNTUK SIAPA */}
      <section className="bg-cream-100 py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            align="left"
            title="Untuk Siapa Ziel Kids Club"
            subtitle="Bapak dan Ibu dapat mengenali kesesuaiannya dari lima gambaran berikut. Ziel Kids Club terbuka untuk anak dengan beragam profil perkembangan, termasuk anak dengan keterlambatan bicara dan bahasa, kesulitan atensi dan konsentrasi, atau kebutuhan perkembangan khusus."
          />
          <ol className="mt-10 grid grid-cols-1 gap-x-12 sm:grid-cols-2">
            {UNTUK_SIAPA.map((item, i) => (
              <li
                key={item.title}
                className="reveal flex gap-4 border-t border-bark-500/20 py-5"
              >
                <span className="font-display text-base font-bold text-terracotta-500">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold text-bark-900">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed text-bark-700">
                    {item.desc}
                  </p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </section>


      {/* 5b. KATA ORANG TUA (ulasan Google asli) */}
      <section className="texture-paper bg-cream-50 py-14 md:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            align="left"
            title="Kata Orang Tua"
            subtitle={`Di Google Maps, Ziel Kids Club dinilai ${GOOGLE_REVIEWS.rating} dari ${GOOGLE_REVIEWS.total} ulasan orang tua, seluruhnya bintang lima. Berikut sebagian di antaranya, dikutip apa adanya.`}
          />
          <figure className="reveal mt-10 max-w-3xl">
            <blockquote className="font-display text-2xl font-medium leading-snug text-bark-900 md:text-[1.75rem]">
              &ldquo;{GOOGLE_REVIEWS.items[0].text}&rdquo;
            </blockquote>
            <figcaption className="mt-4 text-sm text-bark-700">
              <span className="font-bold text-bark-900">
                {GOOGLE_REVIEWS.items[0].name}
              </span>
              {" · Ulasan Google · "}
              {GOOGLE_REVIEWS.items[0].when}
            </figcaption>
          </figure>
          <div className="mt-10 grid grid-cols-1 gap-x-12 md:grid-cols-3">
            {GOOGLE_REVIEWS.items.slice(1).map((r) => (
              <figure
                key={r.name}
                className="reveal border-t border-bark-500/20 py-6"
              >
                <blockquote className="text-[0.95rem] leading-relaxed text-bark-800">
                  &ldquo;{r.text}&rdquo;
                </blockquote>
                <figcaption className="mt-3 text-sm text-bark-700">
                  <span className="font-bold text-bark-900">{r.name}</span>
                  {" · Ulasan Google · "}
                  {r.when}
                </figcaption>
              </figure>
            ))}
          </div>
          <a
            href={GOOGLE_REVIEWS.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex items-center gap-2 text-sm font-bold text-terracotta-600 transition hover:text-terracotta-500"
          >
            Baca semua {GOOGLE_REVIEWS.total} ulasan di Google Maps
            <span aria-hidden="true">&rarr;</span>
          </a>
        </div>
      </section>

      {/* 6. PRINSIP (selingan gelap) */}
      <section className="bg-bark-800 py-16 md:py-20">
        <div className="mx-auto max-w-6xl px-5">
          <SectionHeading
            dark
            align="left"
            title="Cara Kami Mendampingi"
            subtitle="Kelas berlangsung dalam lingkungan yang tenang dan terstruktur, dengan jumlah peserta terbatas. Anak belajar melalui play based learning, gerak, dan pengalaman nyata, tanpa tekanan akademik dan tidak berpusat pada lembar kerja."
          />
          <figure className="reveal mt-10 max-w-3xl">
            <blockquote className="font-display text-2xl font-medium leading-snug text-cream-50 md:text-[1.8rem]">
              &ldquo;Help me to do it myself.&rdquo;
            </blockquote>
            <figcaption className="mt-4">
              <p className="font-bold text-cream-50">Maria Montessori</p>
              <p className="mt-1 max-w-[62ch] text-sm leading-relaxed text-cream-200">
                Anak tidak diambil alih. Anak diberi kesempatan mencoba
                sendiri, pendamping menyiapkan cara dan waktunya, lalu
                mundur dan mengamati. Dari mencoba sendiri itulah kemandirian
                serta percaya diri anak bertumbuh.
              </p>
            </figcaption>
          </figure>
          <div className="mt-12 grid grid-cols-1 gap-8 md:grid-cols-3 md:gap-10">
            {PRINSIP.map((p) => (
              <div key={p.title} className="reveal border-t border-cream-50/15 pt-6">
                <h3 className="font-display text-lg font-bold text-mustard-300">
                  {p.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-cream-100">
                  {p.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. ARTIKEL TERBARU */}
      <section className="bg-cream-50 py-14 md:py-16">
        <div className="mx-auto max-w-6xl px-5">
          <div className="flex flex-wrap items-end justify-between gap-4">
            <SectionHeading
              align="left"
              title="Artikel Terbaru"
              subtitle="Bacaan ringan seputar tumbuh kembang dan parenting dari tim kami."
            />
            <Link
              href="/artikel"
              className="inline-flex items-center gap-1.5 pb-1 text-sm font-bold text-terracotta-600 transition hover:gap-2.5"
            >
              Semua artikel
              <IconArrow />
            </Link>
          </div>
          <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
            {articles.map((a) => {
              const cover = ARTICLE_COVERS[a.slug];
              return (
                <Link
                  key={a.slug}
                  href={`/artikel/${a.slug}`}
                  className="group flex flex-col overflow-hidden rounded-[1.25rem] bg-white shadow-sm ring-1 ring-bark-500/10 transition hover:-translate-y-1 hover:shadow-md"
                >
                  {cover && (
                    <div className="relative h-44 w-full shrink-0 overflow-hidden">
                      <Image
                        src={cover.src}
                        alt={cover.alt}
                        fill
                        sizes="(max-width: 768px) 100vw, 33vw"
                        className="object-cover transition duration-500 group-hover:scale-[1.03]"
                      />
                    </div>
                  )}
                  <div className="flex flex-1 flex-col p-6">
                    <Badge>
                      {labelOf(ARTICLE_CATEGORIES, a.category)}
                    </Badge>
                    <h3 className="mt-3 font-display text-lg font-bold leading-snug text-bark-900">
                      {a.title}
                    </h3>
                    <p className="mt-2 line-clamp-2 flex-1 text-sm leading-relaxed text-bark-700">
                      {a.excerpt}
                    </p>
                    <div className="mt-5 flex items-center justify-between border-t border-bark-500/15 pt-4">
                      <span className="text-xs font-semibold text-bark-700">
                        {formatTanggal(a.publishedAt)}
                      </span>
                      <span className="inline-flex items-center gap-1.5 text-sm font-bold text-terracotta-600 transition group-hover:gap-2.5">
                        Baca
                        <IconArrow />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>
      </section>

      {/* 8. CTA KERJASAMA */}
      <section className="bg-cream-100 py-14 md:py-16">
        <div className="mx-auto max-w-4xl px-5 text-center">
          <SectionHeading
            title="Mari Berkolaborasi"
            subtitle="Sekolah, komunitas, hotel, atau brand yang ingin menghadirkan kegiatan anak yang bermakna? Kami terbuka untuk kerjasama."
          />
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <CtaButton href="/kerjasama">Ajukan Kerjasama</CtaButton>
            <CtaButton
              href={waLink(
                "Halo Ziel Kids Club, saya ingin berdiskusi tentang peluang kerjasama."
              )}
              variant="outline"
              external
            >
              Chat WhatsApp
            </CtaButton>
          </div>
          <p className="mt-6 text-sm text-bark-700">
            Atau kunjungi kami langsung di {SITE.address}
          </p>
        </div>
      </section>
    </main>
  );
}
