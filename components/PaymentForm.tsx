"use client";

import Link from "next/link";
import bca from "@/assets/bca.webp";
import bri from "@/assets/bri.webp";
import mandiri from "@/assets/mandiri.webp";
import wallet from "@/assets/wallet.webp";
import { useEffect, useState } from "react";
import Image from "next/image";

export function PaymentForm({ id }: { id: string }) {
  const [selectedPayment, setSelectedPayment] = useState<number | null>(null);

  useEffect(() => {
    const storedPayment = sessionStorage.getItem("selectedPayment");
    if (storedPayment) {
      setSelectedPayment(parseInt(storedPayment));
    }
  }, []);

  const handlePaymentSelect = (paymentId: number) => {
    setSelectedPayment(paymentId);
    sessionStorage.setItem("selectedPayment", String(paymentId));
  };

  const paymentMethods = [
    {
      id: 1,
      name: "Saldo",
      icon: wallet,
      balance: 200000,
    },
    {
      id: 2,
      name: "VA BCA",
      icon: bca,
      balance: null,
    },
    {
      id: 3,
      name: "VA Mandiri",
      icon: mandiri,
      balance: null,
    },
    {
      id: 4,
      name: "VA BRI",
      icon: bri,
      balance: null,
    },
  ];

  return (
    <div className="flex flex-1 flex-col">
      {paymentMethods.map((method) => (
        <div
          className="flex items-center justify-between gap-3 mt-3 border border-gray-300 rounded-xl p-4"
          key={method.id}
        >
          <div className="flex items-center gap-2">
            <div className="w-14 flex items-center justify-center">
              {method.icon && (
                <Image
                  src={method.icon.src}
                  alt={method.name}
                  width={100}
                  height={100}
                  className="h-4 w-auto"
                  loading="lazy"
                />
              )}
            </div>
            <h2 className="font-bold text-black">{method.name}</h2>
          </div>
          <div className="flex items-center justify-center gap-2">
            {method.balance && (
              <p className="text-sm text-gray-500 font-medium">
                Rp{method.balance.toLocaleString()}
              </p>
            )}
            <input
              type="radio"
              name="payment"
              className="w-4 h-4 accent-(--primary)"
              checked={selectedPayment === method.id}
              onChange={() => handlePaymentSelect(method.id)}
            />
          </div>
        </div>
      ))}
      <div className="mt-auto">
        <div className="mt-5 flex items-center justify-between text-black">
          <p className="font-normal text-gray-500">Harga</p>
          <p className="font-bold">Rp32.000,00</p>
        </div>
        <div className="flex items-center justify-between text-black">
          <p className="font-normal text-gray-500">Biaya Layanan</p>
          <p className="font-bold">Rp500,00</p>
        </div>
        <div className="mt-2 flex items-center justify-between text-black">
          <p className="font-bold text-black">Total</p>
          <p className="font-bold text-(--primary)">Rp32.500,00</p>
        </div>
      </div>

      <Link
        href={`/order/invoice/${id}`}
        className="mt-4 w-full rounded-full bg-(--primary) px-6 py-3 text-center text-white hover:bg-(--primary)/80"
      >
        Lanjutkan
      </Link>
    </div>
  );
}
