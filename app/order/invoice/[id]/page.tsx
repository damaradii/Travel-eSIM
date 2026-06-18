"use client";

import { Copy, Check, ChevronLeft } from "lucide-react";
import Link from "next/link";
import success from "@/assets/success.webp";
import { use, useEffect, useState } from "react";
import { eSIM } from "@/data/ESIM";
import Image from "next/image";
export default function Invoice({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const [selectedPayment, setSelectedPayment] = useState<number | null>(null);
  const now = new Date();

  type Row = {
    label: string;
    value: string;
  };

  useEffect(() => {
    const storedPayment = sessionStorage.getItem("selectedPayment");
    if (storedPayment) {
      setSelectedPayment(parseInt(storedPayment));
    }
  }, []);

  const maskEmail = (email: string) => {
    const [username, domain] = email.split("@");

    if (!username || !domain) return email;

    return `${"*".repeat(Math.max(username.length - 3, 0))}${username.slice(-3)}@${domain}`;
  };

  const maskPhone = (phone: string) => {
    if (phone.length <= 4) return phone;

    return `${"*".repeat(phone.length - 4)}${phone.slice(-4)}`;
  };

  const transactionInfo: Row[] = [
    { label: "No. Ref", value: "20393848042135" },
    {
      label: "Tgl Transaksi",
      value: now.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric",
      }),
    },
    { label: "Waktu Transaksi", value: now.toLocaleTimeString("id-ID") },
    {
      label: "Metode pembayaran",
      value:
        selectedPayment === 1
          ? "Saldo"
          : selectedPayment === 2
            ? "VA BCA"
            : selectedPayment === 3
              ? "VA Mandiri"
              : selectedPayment === 4
                ? "VA BRI"
                : "",
    },
  ];

  const detailTransaksi: Row[] = [
    {
      label: "Produk",
      value: `${eSIM.find((item) => String(item.id) === id)?.title}`,
    },
    {
      label: "Data Tersedia",
      value: sessionStorage.getItem("selectedSize") || "",
    },
    { label: "Jumlah", value: "1" },
    {
      label: "Nama Pelanggan",
      value: sessionStorage.getItem("customerName") || "",
    },
    {
      label: "Nomor Whatsapp",
      value: maskPhone(sessionStorage.getItem("customerPhone") || ""),
    },
    {
      label: "Email",
      value: maskEmail(sessionStorage.getItem("customerEmail") || ""),
    },
  ];

  const detailPembayaran: Row[] = [
    { label: "Harga", value: "Rp500.000,00" },
    { label: "Biaya Transaksi", value: "Rp2.500,00" },
  ];

  return (
    <main className="flex justify-center items-center md:pb-10 min-h-screen flex-col bg-(--primary)">
      {/* header */}
      <div className="flex items-center justify-between gap-2 p-4 mt-3 md:w-1/2 w-full">
        <div className="flex items-center gap-2">
          <Link href={`/order/payment/${id}`}>
            <ChevronLeft className="text-white" />
          </Link>
          <p className="text-lg text-white font-bold">Invoice</p>
        </div>
        <div className="flex items-center">
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm font-semibold text-(--primary)">
            <Check className="h-4 w-4" />
          </span>
          <span className="h-0.5 w-6 bg-white" />
          <span className="flex h-7 w-7 items-center justify-center rounded-full bg-white text-sm font-semibold text-(--primary)">
            <Check className="h-4 w-4" />
          </span>
        </div>
      </div>
      {/* konten */}
      <div className="mt-2 flex flex-1 flex-col bg-white rounded-t-4xl md:rounded-4xl p-5 md:w-1/2 w-full">
        <div className="flex justify-center">
          <Image
            src={success.src}
            alt="Success"
            width={110}
            height={110}
            className="relative z-10 -mb-12"
          />
        </div>
        <div className="rounded-2xl bg-[#fafbff] px-4 pt-16">
          <div className="flex flex-col items-center text-center">
            <p className="text-3xl font-bold text-(--primary)">Rp502.500</p>
            <div className="mt-1 flex items-center gap-2 text-gray-500">
              <span className="text-sm">No. INV-00019928874</span>
              <button type="button" aria-label="Salin nomor invoice">
                <Copy className="h-4 w-4 text-(--primary)" />
              </button>
            </div>
          </div>
          <div className="my-4 border-t border-dashed border-gray-300" />

          {/* transaksi */}
          <div>
            <div className="flex items-center justify-between">
              <p className="text-gray-500">Status</p>
              <span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-600">
                Berhasil
              </span>
            </div>
            {transactionInfo.map((row) => (
              <div
                key={row.label}
                className="mt-3 flex items-center justify-between"
              >
                <p className="text-gray-500">{row.label}</p>
                <p className="font-medium text-black">{row.value}</p>
              </div>
            ))}
          </div>
          <div className="my-4 border-t border-dashed border-gray-300" />

          <h2 className=" font-bold text-black">Detail Transaksi</h2>
          {detailTransaksi.map((row) => (
            <div
              key={row.label}
              className="mt-3 flex items-center justify-between"
            >
              <p className="text-gray-500">{row.label}</p>
              <p className="font-medium text-black">{row.value}</p>
            </div>
          ))}
          <p className="mt-3 text-xs text-gray-400">
            Kami akan segera mengirimkan kode QR eSIM ke email Anda. Cek inbox
            (atau folder spam) ya!
          </p>

          <div className="my-4 border-t border-dashed border-gray-300" />

          <h2 className="font-bold text-black">Detail Pembayaran</h2>
          {detailPembayaran.map((row) => (
            <div
              key={row.label}
              className="mt-3 flex items-center justify-between"
            >
              <p className="text-gray-500">{row.label}</p>
              <p className="font-medium text-black">{row.value}</p>
            </div>
          ))}

          <div className="mt-4 border-t border-dashed border-gray-300" />
        </div>

        <Link
          href="/"
          onClick={() => sessionStorage.clear()}
          className="mt-15 block w-full rounded-full bg-(--primary) px-6 py-3 text-center font-semibold text-white hover:bg-(--primary)/80"
        >
          Selesai
        </Link>
      </div>
    </main>
  );
}
