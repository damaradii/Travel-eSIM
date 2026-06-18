"use client";

type SelectorSheet = {
  options: string[];
  value: string;
  onChange: (value: string) => void;
};

export function SelectorSheet({ options, value, onChange }: SelectorSheet) {
  return (
    <div className="mt-2 flex items-center gap-3 overflow-x-auto">
      {options.map((option) => {
        const isActive = value === option;
        return (
          <button
            key={option}
            type="button"
            onClick={() => onChange(option)}
            className={`shrink-0 rounded-xl px-4 py-2 text-sm font-bold transition-colors ${
              isActive
                ? "bg-(--primary) text-white"
                : "bg-(--primary)/10 text-(--primary)"
            }`}
          >
            {option}
          </button>
        );
      })}
    </div>
  );
}

export const SIZE_OPTIONS = ["3 GB", "5 GB", "10 GB", "15 GB"];
export const DAY_OPTIONS = ["07", "14", "24", "30"];
