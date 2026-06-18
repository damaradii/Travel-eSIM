"use client";

import { useState } from "react";
import { Search, Globe } from "lucide-react";
import { RegionFilter, TypeFilter } from "@/components/Filter";
import { ProductCard } from "@/components/ProductCard";
import { eSIM } from "@/data/ESIM";

export default function Dashboard() {
  const [search, setSearch] = useState("");
  const [region, setRegion] = useState("Semua Region");
  const [type, setType] = useState("Semua Jenis");

  const filtered = eSIM.filter((sim) => {
    const keyword = search.trim().toLowerCase();
    const cocokSearch =
      keyword === "" ||
      sim.title.toLowerCase().includes(keyword) ||
      sim.country.toLowerCase().includes(keyword);
    const cocokRegion = region === "Semua Region" || sim.region === region;
    const cocokType = type === "Semua Jenis" || sim.type === type;
    return cocokSearch && cocokRegion && cocokType;
  });

  return (
    <main className="flex flex-1 flex-col bg-(--primary)">
      {/* header */}
      <header className="mx-auto flex w-full max-w-6xl items-center justify-between gap-2 px-6 py-6 md:px-8 md:py-6">
        <div className="flex items-center gap-2">
          <Globe className="h-7 w-7 text-white" />
          <p className="text-lg font-bold text-white md:text-2xl">
            Travel eSIM
          </p>
        </div>
      </header>

      {/* hero */}
      <section className="mx-auto w-full max-w-6xl px-4 md:px-8 md:pb-6 md:pt-6">
        <div className="md:max-w-2xl">
          <h1 className="hidden md:block text-2xl font-bold leading-tight text-white md:text-4xl lg:text-5xl">
            Tetap terhubung di mana pun kamu bepergian
          </h1>
          <p className="hidden md:block mt-3 text-sm text-white/70 md:text-base">
            Aktifkan eSIM dalam hitungan menit, tanpa kartu fisik, tanpa repot.
            Pilih paket sesuai negara tujuanmu.
          </p>
        </div>
        <form className="mt-3 flex gap-4 flex-col">
          <div className="relative flex-1">
            <input
              type="text"
              name="search"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full rounded-xl bg-(--search) px-4 py-3 pr-12 text-white placeholder:text-white/60 focus:outline-none focus:ring-2 focus:ring-blue-700 md:py-3.5"
              placeholder="Cari Produk yang Anda Mau"
            />
            <span
              className="absolute right-3 top-1/2 -translate-y-1/2 text-white"
              aria-label="Cari"
            >
              <Search size={20} />
            </span>
          </div>
          <div className="flex gap-2">
            <RegionFilter value={region} onChange={setRegion} />
            <TypeFilter value={type} onChange={setType} />
          </div>
        </form>
      </section>

      {/* daftar sim */}
      <section id="paket" className="mt-4 flex-1 rounded-t-4xl bg-white">
        <div className="mx-auto w-full max-w-6xl px-4 py-6 md:px-8 md:py-10">
          <div className="mb-4 flex items-end justify-between md:mb-6">
            <h2 className="text-xl font-bold text-black md:text-2xl">
              Pilihan Paket eSIM
            </h2>
          </div>
          <div className="grid grid-cols-2 gap-4 md:grid-cols-3 md:gap-6 lg:grid-cols-4">
            {filtered.map((sim) => (
              <ProductCard key={sim.title} {...sim} />
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
