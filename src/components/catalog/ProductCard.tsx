// components/catalog/ProductCard.tsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { Star, Truck, Check } from "lucide-react";

interface ProductCardProps {
  product: {
    id: number;
    name: string;
    description: string;
    price: number;
    image: string;
    slug: string;
    features: string[];
    category: string;
  };
}

export default function ProductCard({ product }: ProductCardProps) {
  return (
    <Link href={`/catalog/${product.slug}`}>
      <div className="group bg-white rounded-lg border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-xl hover:-translate-y-1 hover:border-emerald-300 h-full flex flex-col">
        {/* Image */}
        <div className="relative h-48 bg-gradient-to-br from-gray-50 to-gray-100 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-t from-black/5 to-transparent z-10" />
          <div className="w-full h-full flex items-center justify-center">
            {/* Placeholder pour l'image */}
            <div className="text-5xl text-emerald-800/20 group-hover:text-emerald-800/30 transition-colors">
              <Image
                src={product.image}
                alt={product.name}
                width={200}
                height={200}
                className="object-contain"
              />
            </div>
          </div>

          {/* Badge catégorie */}
          <div className="absolute top-3 left-3 z-20">
            <span className="px-2 py-1 bg-white/90 backdrop-blur-sm text-emerald-700 text-xs font-medium rounded">
              {product.category}
            </span>
          </div>

          {/* Badge livraison rapide */}
          <div className="absolute top-3 right-3 z-20">
            <span className="px-2 py-1 bg-emerald-600 text-white text-xs font-medium rounded flex items-center gap-1">
              <Truck className="w-3 h-3" />
              <span>Rapide</span>
            </span>
          </div>
        </div>

        {/* Contenu */}
        <div className="p-4 flex flex-col flex-grow">
          <h3 className="font-semibold text-gray-900 text-sm line-clamp-2 mb-2 group-hover:text-emerald-700 transition-colors">
            {product.name}
          </h3>

          <p className="text-gray-600 text-xs line-clamp-2 mb-3 flex-grow">
            {product.description}
          </p>

          {/* Étoiles (avis) */}
          <div className="flex items-center gap-1 mb-3">
            {[...Array(5)].map((_, i) => (
              <Star key={i} className="w-3 h-3 fill-amber-400 text-amber-400" />
            ))}
            <span className="text-xs text-gray-500 ml-1">(12 avis)</span>
          </div>

          {/* Liste des caractéristiques */}
          <div className="mb-4">
            {product.features.slice(0, 2).map((feature, index) => (
              <div key={index} className="flex items-center gap-2 mb-1">
                <Check className="w-3 h-3 text-emerald-500 flex-shrink-0" />
                <span className="text-xs text-gray-700">{feature}</span>
              </div>
            ))}
          </div>

          {/* Prix et bouton */}
          <div className="mt-auto pt-4 border-t border-gray-100">
            <div className="flex items-center justify-between">
              <div>
                <span className="text-lg font-bold text-emerald-600">
                  {product.price} DT
                </span>
                <p className="text-xs text-gray-500">TTC</p>
              </div>
              <button className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-xs font-medium rounded-lg transition-colors group-hover:bg-emerald-100">
                Voir détails
              </button>
            </div>
          </div>
        </div>
      </div>
    </Link>
  );
}
