"use client";

import Link from "next/link";
import { useState, useEffect } from "react";

export function CustomerForm({ id }: { id: number }) {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");

  const isValid = name !== "" && email !== "" && phone !== "";

  useEffect(() => {
    const storedName = sessionStorage.getItem("customerName");
    const storedEmail = sessionStorage.getItem("customerEmail");
    const storedPhone = sessionStorage.getItem("customerPhone");

    if (storedName) {
      setName(storedName);
    }
    if (storedEmail) {
      setEmail(storedEmail);
    }
    if (storedPhone) {
      setPhone(storedPhone);
    }
  }, []);

  const handleNameChange = (value: string) => {
    setName(value);
    sessionStorage.setItem("customerName", value);
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    sessionStorage.setItem("customerEmail", value);
  };

  const handlePhoneChange = (value: string) => {
    setPhone(value);
    sessionStorage.setItem("customerPhone", value);
  };

  return (
    <div className="mt-3 flex flex-1 flex-col">
      <label htmlFor="name" className="block text-sm font-medium text-gray-700">
        Nama
      </label>
      <input
        type="text"
        placeholder="Masukan Nama Pelanggan"
        className="w-full text-black mt-1 px-4 font-medium py-3 pr-12 rounded-xl border border-gray-300  "
        required
        onChange={(e) => handleNameChange(e.target.value)}
        value={name}
      />
      <label
        htmlFor="email"
        className="block text-sm font-medium text-gray-700 mt-3"
      >
        Email
      </label>
      <input
        type="email"
        placeholder="Masukan Email Pelanggan"
        className="w-full text-black mt-1 px-4 font-medium py-3 pr-12 rounded-xl border border-gray-300 "
        required
        onChange={(e) => handleEmailChange(e.target.value)}
        value={email}
      />
      <label
        htmlFor="phone"
        className="block text-sm font-medium text-gray-700 mt-3"
      >
        Nomor Telepon
      </label>
      <input
        type="number"
        placeholder="Masukan Nomor HP Pelanggan"
        className="w-full text-black mt-1 px-4 font-medium py-3 pr-12 rounded-xl border border-gray-300 "
        required
        onChange={(e) => handlePhoneChange(e.target.value)}
        value={phone}
      />
      <p className="text-xs text-black mt-2 mb-8">
        Jika terjadi kendala, kami akan menghubungi ke nomor ini
      </p>

      {isValid ? (
        <Link
          href={`/order/payment/${id}`}
          className="mt-auto w-full rounded-full bg-(--primary) px-6 py-3 text-center text-white hover:bg-(--primary)/80"
        >
          Lanjutkan
        </Link>
      ) : (
        <button
          type="button"
          disabled
          className="mt-auto w-full cursor-not-allowed rounded-full bg-(--primary)/80 px-6 py-3 text-center text-white"
        >
          Lanjutkan
        </button>
      )}
    </div>
  );
}
