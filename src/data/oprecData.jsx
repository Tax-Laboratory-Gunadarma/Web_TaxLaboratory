import React from "react";
// Tambahkan React di atas jika file lu error, tapi di Vite/Next.js modern biasanya langsung jalan.
export const IS_OPREC_OPEN = true;
export const OPREC_FORM_URL = "https://docs.google.com/forms/d/e/GANTI_DENGAN_ID_FORM_KALIAN/viewform";
export const TIMELINE_DATA = [
  {
    step: "1",
    date: "TBA",
    title: "Pengumpulan Berkas",
    desc: "Upload berkas pendaftaran melalui link resmi yang telah disediakan",
    icon: (
      <svg
        className="w-6 h-6 shrink-0 text-orange-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
        />
      </svg>
    ),
  },
  {
    step: "2",
    date: "TBA",
    title: "Lolos Berkas",
    desc: "Peserta yang lolos berkas akan diumumkan melalui Instagram TaxLaboratorium dan grup WhatsApp calon asisten.",
    icon: (
      <svg
        className="w-6 h-6 shrink-0 text-emerald-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4"
        />
      </svg>
    ),
  },
  {
    step: "3",
    date: "TBA",
    title: "Tes Pengetahuan",
    desc: "Ujian tertulis teori tentang perpajakan",
    icon: (
      <svg
        className="w-6 h-6 shrink-0 text-purple-600"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z"
        />
      </svg>
    ),
  },
  {
    step: "4",
    date: "TBA",
    title: "Hasil Pengetahuan",
    desc: "Pengumuman seleksi tertulis.",
    icon: (
      <svg
        className="w-6 h-6 shrink-0 text-blue-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z"
        />
      </svg>
    ),
  },
  {
    step: "5",
    date: "TBA",
    title: "Tes Keahlian & Wawancara",
    desc: (
      <>
        <span className="block">
          <strong className="text-purple-700">Asisten Lab:</strong> Tes Tutor & Wawancara.
        </span>
        <span className="block mt-2">
          <strong className="text-orange-600">IT Support:</strong> Tes Design & Wawancara.
        </span>
      </>
    ),
    icon: (
      <svg
        className="w-6 h-6 shrink-0 text-rose-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M15 10l4.553-2.276A1 1 0 0121 8.618v6.764a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z"
        />
      </svg>
    ),
  },
  {
    step: "6",
    date: "TBA",
    title: "Hasil Wawancara 1",
    desc: "Pengumuman seleksi tahap dua.",
    icon: (
      <svg
        className="w-6 h-6 shrink-0 text-teal-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M11 5.882V19.24a1.76 1.76 0 01-3.417.592l-2.147-6.15M18 13a3 3 0 100-6M5.436 13.683A4.001 4.001 0 017 6h1.832c4.1 0 7.625-1.234 9.168-3v14c-1.543-1.766-5.067-3-9.168-3H7a3.988 3.988 0 01-1.564-.317z"
        />
      </svg>
    ),
  },
  {
    step: "7",
    date: "TBA",
    title: "Wawancara Staff",
    desc: "Tanya jawab bersama Staff Lab.",
    icon: (
      <svg
        className="w-6 h-6 shrink-0 text-indigo-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M17 8h2a2 2 0 012 2v6a2 2 0 01-2 2h-2v4l-4-4H9a1.994 1.994 0 01-1.414-.586m0 0L11 14h4a2 2 0 002-2V6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2v4l.586-.586z"
        />
      </svg>
    ),
  },
  {
    step: "8",
    date: "TBA",
    title: "Final Asisten & IT",
    desc: "Pengumuman Akhir Oprec 2027/2028.",
    icon: (
      <svg
        className="w-6 h-6 shrink-0 text-amber-500"
        fill="none"
        stroke="currentColor"
        viewBox="0 0 24 24"
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          strokeWidth={2.5}
          d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z"
        />
      </svg>
    ),
  },
];
