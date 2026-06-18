import { BanknoteArrowUp, Zap } from "lucide-react";
import Link from "next/link";
import Image from "next/image";

type ProductCardProps = {
  id: number;
  image: string;
  title: string;
  region: string;
  type: string;
  price: number;
};

export function ProductCard({
  id,
  image,
  title,
  region,
  type,
  price,
}: ProductCardProps) {
  return (
    <Link
      href={`/detail/${id}`}
      className="group block rounded-2xl bg-white p-3 shadow-md ring-1 ring-gray-100 transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:ring-(--primary)/20"
    >
      <div className="overflow-hidden rounded-2xl">
        <Image
          src={image}
          alt={title}
          width={300}
          height={300}
          className="aspect-square w-full object-cover transition-transform duration-300 group-hover:scale-105"
        />
      </div>

      <h3 className="mt-3 text-lg font-bold text-black">{title}</h3>
      <p className="text-sm text-gray-400">Region {region}</p>

      <div className="mt-2 flex items-center gap-1 text-(--primary)">
        {type === "Instant" && (
          <>
            <Zap className="h-4 w-4" />
            <span className="text-sm font-medium text-black">{type}</span>
          </>
        )}
        {type === "Topupable" && (
          <>
            <BanknoteArrowUp className="h-4 w-4" />
            <span className="text-sm font-medium text-black">{type}</span>
          </>
        )}
      </div>
      <p className="mt-2 text-lg font-bold text-(--primary)">
        Rp{price.toLocaleString("id-ID")}
      </p>
    </Link>
  );
}
