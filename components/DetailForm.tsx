"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  SelectorSheet,
  SIZE_OPTIONS,
  DAY_OPTIONS,
} from "@/components/Selector";

export function DetailForm({ id }: { id: number }) {
  const [size, setSize] = useState("");
  const [days, setDays] = useState("");

  const isValid = size !== "" && days !== "";

  useEffect(() => {
    const storedSize = sessionStorage.getItem("selectedSize");
    const storedDays = sessionStorage.getItem("selectedDay");

    if (storedSize) {
      setSize(storedSize);
    }
    if (storedDays) {
      setDays(storedDays);
    }
  }, []);

  const handleSize = (value: string) => {
    setSize(value);
    sessionStorage.setItem("selectedSize", value);
  };

  const handleDays = (value: string) => {
    setDays(value);
    sessionStorage.setItem("selectedDay", value);
  };

  return (
    <>
      <div className="mt-5">
        <h2 className="font-bold text-black">Ukuran Data</h2>
        <SelectorSheet
          options={SIZE_OPTIONS}
          value={size}
          onChange={handleSize}
        />
      </div>
      <div className="mt-5">
        <h2 className="font-bold text-black">Pilih Jumlah Hari</h2>
        <SelectorSheet
          options={DAY_OPTIONS}
          value={days}
          onChange={handleDays}
        />
      </div>
      <div className="mt-5">
        <h2 className="font-bold text-black">Deskripsi</h2>
        <ul className="list-disc pl-5 text-black">
          <li>SIM/eSIM dengan koneksi cepat 4G.</li>
          <li>
            SIM tersedia dengan tiga ukuran; eSIM dilengkapi dengan kode QR dan
            petunjuk pemasangan.
          </li>
          <li>
            Terhubung ke operator terbaik untuk cakupan dan kecepatan optimal.
          </li>
          <li>
            Masa berlaku data dimulai saat pertama kali digunakan di negara
            tujuan.
          </li>
          <li>
            Paket mulai dari 500MB/hari hingga 30GB/bulan, dengan durasi dari 1
            hari hingga 1 bulan.
          </li>
        </ul>
      </div>

      {isValid ? (
        <Link
          href={`/order/${id}`}
          className="mb-5 mt-5 block w-full rounded-full bg-(--primary) px-6 py-3 text-center text-white hover:bg-(--primary)/80"
        >
          Pesan Sekarang
        </Link>
      ) : (
        <button
          type="button"
          disabled
          className="mb-5 mt-5 block w-full cursor-not-allowed rounded-full bg-(--primary)/80 px-6 py-3 text-center text-white"
        >
          Pesan Sekarang
        </button>
      )}
    </>
  );
}
