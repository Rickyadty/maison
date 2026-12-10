"use client";

import { useState, type FormEvent } from "react";
import { Reveal } from "@/components/ui/reveal";

export function Newsletter() {
  const [submitted, setSubmitted] = useState(false);

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Backend newsletter belum tersedia: tidak ada data yang disimpan atau dikirim.
    setSubmitted(true);
  }

  return (
    <section className="bg-primary px-6 py-24 text-center text-ivory">
      <Reveal className="mx-auto max-w-xl">
        <h2 className="font-display text-4xl leading-none font-medium md:text-6xl">
          Jadilah Bagian dari Cerita Kami.
        </h2>
        <p className="mx-auto mt-4 mb-8 text-ivory/75">
          Dapatkan informasi koleksi terbaru, inspirasi gaya, dan penawaran eksklusif dari MAISON ÉLÉGANCE.
        </p>
        <form onSubmit={handleSubmit} className="flex border border-ivory/35">
          <input
            type="email"
            required
            placeholder="Alamat email Anda"
            aria-label="Alamat email"
            className="min-w-0 flex-1 bg-transparent px-4 py-3.5 text-ivory outline-none placeholder:text-ivory/50"
          />
          <button
            type="submit"
            className="cursor-pointer bg-accent px-6 text-[11px] font-medium uppercase tracking-[0.18em] text-primary"
          >
            Berlangganan
          </button>
        </form>
        <p role="status" className="mt-4 min-h-5 text-sm text-ivory/75">
          {submitted && "Ini baru tampilan demo: email Anda belum disimpan karena backend newsletter belum tersedia."}
        </p>
      </Reveal>
    </section>
  );
}
