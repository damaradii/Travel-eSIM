import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { eSIM } from "@/data/ESIM";
import { SessionValue } from "@/components/SessionValue";
import type { ReactNode } from "react";
import { CustomerForm } from "@/components/CustomerForm";

export default async function OrderDetail({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  const now = new Date();
  const tanggalPesanan = `${String(now.getDate()).padStart(2, "0")}-${String(
    now.getMonth() + 1,
  ).padStart(2, "0")}-${now.getFullYear()}`;

  type DetailItem = {
    title: string;
    data: ReactNode;
  };

  const detail: DetailItem[] = [
    {
      title: "Paket Terpilih",
      data: `${eSIM.find((item) => String(item.id) === id)?.title}`,
    },
    {
      title: "Data Tersedia",
      data: <SessionValue storageKey="selectedSize" />,
    },
    {
      title: "Tanggal Pesanan",
      data: tanggalPesanan,
    },
    {
      title: "Jumlah",
      data: "1",
    },
  ];

  return (
    <main className="flex min-h-screen flex-col bg-(--primary)">
      {/* header */}
      <div className="mx-auto flex w-full max-w-5xl items-center justify-between gap-2 p-4 mt-3 md:px-8">
        <div className="flex items-center gap-2">
          <Link href={`/detail/${id}`}>
            <ChevronLeft className="text-white" />
          </Link>
          <p className="text-lg text-white font-bold">Detail Pemesanan</p>
        </div>
        <div className="flex items-center">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm font-semibold text-(--primary)">
            1
          </span>
          <span className="h-0.5 w-6 bg-white/40" />
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white/30 text-sm font-semibold text-white">
            2
          </span>
        </div>
      </div>
      {/* konten */}
      <div className="mt-2 flex flex-1 flex-col w-full bg-white rounded-t-4xl p-4 lg:mt-8 lg:rounded-none lg:bg-transparent lg:p-0">
        <div className="flex flex-1 flex-col lg:mx-auto lg:grid lg:w-full lg:max-w-5xl lg:grid-cols-2 lg:items-start lg:gap-6 lg:px-8">
          <div className="lg:rounded-3xl lg:bg-white lg:p-6 lg:shadow-xl">
            <h1 className="font-bold text-black text-xl">Ringkasan Paket</h1>
            {detail.map((item) => (
              <div
                key={item.title}
                className="flex items-center justify-between mt-3 text-gray-500"
              >
                <h2>{item.title}</h2>
                <p>{item.data}</p>
              </div>
            ))}
          </div>

          {/* Data Pelanggan */}
          <div className="mt-6 flex flex-1 flex-col lg:mt-0 lg:rounded-3xl lg:bg-white lg:p-6 lg:shadow-xl">
            <h1 className="font-bold text-black text-xl">Data Pelanggan</h1>
            <CustomerForm id={Number(id)} />
          </div>
        </div>
      </div>
    </main>
  );
}
