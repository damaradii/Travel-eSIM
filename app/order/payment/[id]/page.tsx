import { ChevronLeft, Check } from "lucide-react";

import Link from "next/link";
import { eSIM } from "@/data/ESIM";
import { SessionValue } from "@/components/SessionValue";
import { ReactNode } from "react";
import { PaymentForm } from "@/components/PaymentForm";

export default async function Dashboard({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  type DetailItem = {
    title: string;
    data: ReactNode;
  };

  const now = new Date();
  const tanggalPesanan = `${String(now.getDate()).padStart(2, "0")}-${String(
    now.getMonth() + 1,
  ).padStart(2, "0")}-${now.getFullYear()}`;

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
          <Link href={`/order/${id}`}>
            <ChevronLeft className="text-white" />
          </Link>
          <p className="text-lg text-white font-bold">Metode Pembayaran</p>
        </div>
        <div className="flex items-center">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm font-semibold text-(--primary)">
            <Check className="h-4 w-4" />
          </span>
          <span className="h-0.5 w-6 bg-white" />
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm font-semibold text-(--primary)">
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

          <div className="my-3 border-t border-dashed border-gray-300 block lg:hidden" />

          <div className=" flex flex-1 flex-col lg:mt-0 lg:rounded-3xl lg:bg-white lg:p-6 lg:shadow-xl">
            <h1 className=" font-bold text-black text-xl">
              Pilih Metode Pembayaran
            </h1>
            <PaymentForm id={id} />
          </div>
        </div>
      </div>
    </main>
  );
}
