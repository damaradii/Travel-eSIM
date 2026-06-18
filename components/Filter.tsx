"use client";

import { useState } from "react";
import { ChevronDown } from "lucide-react";

type FilterSheetProps = {
  title: string;
  name: string;
  options: string[];
  defaultValue: string;
  value: string;
  onChange: (value: string) => void;
};

function FilterSheet({
  title,
  name,
  options,
  defaultValue,
  value,
  onChange,
}: FilterSheetProps) {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className="flex items-center gap-2 rounded-full border px-4 py-2 text-white"
      >
        {value}
        <ChevronDown className="h-5 w-5" />
      </button>
      <div
        onClick={() => setOpen(false)}
        className={`fixed inset-0 z-50 bg-gray-800/40 transition-opacity duration-300 ${
          open ? "opacity-100" : "pointer-events-none opacity-0"
        }`}
      />
      <div
        className={`fixed inset-x-0 bottom-0 z-50 rounded-t-3xl bg-white p-5 transition-transform duration-300 ease-out ${
          open ? "translate-y-0" : "translate-y-full"
        }`}
      >
        <div className="mx-auto mb-6 h-1.5 w-16 rounded-full bg-gray-300" />

        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-black">{title}</h2>
          <button
            type="button"
            className="text-(--primary) font-medium"
            onClick={() => onChange(defaultValue)}
          >
            Reset
          </button>
        </div>

        {options.map((option) => (
          <label
            key={option}
            className="flex cursor-pointer items-center justify-between py-2 text-black"
          >
            <span>{option}</span>
            <input
              type="radio"
              name={name}
              checked={value === option}
              onChange={() => onChange(option)}
              className="h-5 w-5 accent-(--primary)"
            />
          </label>
        ))}

        <button
          type="button"
          onClick={() => setOpen(false)}
          className="mt-8 w-full rounded-full bg-(--primary) py-3 font-semibold text-white"
        >
          Terapkan
        </button>
      </div>
    </>
  );
}

type FilterProps = {
  value: string;
  onChange: (value: string) => void;
};

export function RegionFilter({ value, onChange }: FilterProps) {
  return (
    <FilterSheet
      title="Pilih Region"
      name="region"
      defaultValue="Semua Region"
      options={[
        "Semua Region",
        "Asia",
        "Amerika",
        "Oseania",
        "Eropa",
        "Afrika",
      ]}
      value={value}
      onChange={onChange}
    />
  );
}

export function TypeFilter({ value, onChange }: FilterProps) {
  return (
    <FilterSheet
      title="Pilih Jenis"
      name="jenis"
      defaultValue="Semua Jenis"
      options={["Semua Jenis", "Instant", "Topupable"]}
      value={value}
      onChange={onChange}
    />
  );
}
