import { ChevronLeft, Zap, BanknoteArrowUp } from "lucide-react";
import { eSIM } from "@/data/ESIM";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DetailForm } from "@/components/DetailForm";
import { ImageCarousel } from "@/components/ImageCarousel";

export default async function Detail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const sim = eSIM.find((item) => String(item.id) === id);

  if (!sim) {
    notFound();
  }

  return (
    <main className="flex min-h-screen flex-col bg-(--primary) md:pb-10">
      {/* header */}
      <div className="mx-auto hidden w-full max-w-5xl items-center gap-2 px-4 pt-8 md:px-8 md:flex">
        <Link
          aria-label="Kembali"
          className="flex items-center gap-2 text-white"
          href="/"
        >
          <ChevronLeft />
          <span className="text-lg font-bold">Kembali</span>
        </Link>
      </div>

      {/* konten */}
      <div className="flex flex-1 flex-col lg:mx-auto lg:grid lg:w-full lg:max-w-5xl lg:grid-cols-2 lg:items-start lg:gap-6 lg:px-8 lg:pt-4">
        <div className="relative h-80 w-full lg:sticky lg:top-8 lg:h-100 lg:overflow-hidden lg:rounded-3xl lg:shadow-xl">
          <ImageCarousel images={sim.images} alt={sim.title} />
          <Link
            aria-label="Kembali"
            href="/"
            className="absolute left-4 top-5 z-10 flex h-10 w-10 items-center justify-center text-white lg:hidden"
          >
            <ChevronLeft />
          </Link>
        </div>

        {/* Detail */}
        <div className="relative z-10 -mt-6 flex flex-1 flex-col rounded-t-3xl bg-white p-5 lg:mt-0 lg:rounded-3xl lg:p-6 lg:shadow-xl">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-2xl font-bold text-black">{sim.title}</h1>
              <p className="mt-1 text-gray-400">Region {sim.region}</p>
            </div>
            <p className="text-2xl font-bold text-(--primary)">
              Rp{sim.price.toLocaleString("id-ID")}
            </p>
          </div>

          {/* tipe */}
          <div className="mt-3 flex items-center gap-1 text-(--primary)">
            {sim.type === "Instant" ? (
              <Zap className="h-4 w-4" />
            ) : (
              <BanknoteArrowUp className="h-4 w-4" />
            )}
            <span className="text-sm font-medium text-black">{sim.type}</span>
          </div>
          <div className="mt-5 rounded-2xl border border-(--primary)/30 p-4 bg-blue-50/30">
            <h2 className="font-bold text-black">Cakupan negara</h2>
            <p className="mt-1 text-gray-600">{sim.country}</p>
          </div>

          <DetailForm id={sim.id} />
        </div>
      </div>
    </main>
  );
}
