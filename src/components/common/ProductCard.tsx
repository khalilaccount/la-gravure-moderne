import Image from "next/image";
import Link from "next/link";

interface ProductCardProps {
  title: string;
  description: string;
  image: string;
  price: number;
  link: string;
}

export function ProductCard({
  title,
  description,
  image,
  price,
  link,
}: ProductCardProps) {
  return (
    <Link
      href={link}
      className="group relative overflow-hidden rounded-lg border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-md"
    >
      <div className="relative h-48 overflow-hidden">
        <Image
          src={image}
          alt={title}
          fill
          className="object-cover transition duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
      </div>
      <div className="p-3">
        <h3 className="text-base font-semibold text-gray-900 line-clamp-1">
          {title}
        </h3>
        <p className="mt-1 text-xs text-gray-600 line-clamp-2">{description}</p>
        <p className="mt-2 text-base font-semibold text-gray-900">{price} DT</p>
      </div>
    </Link>
  );
}
