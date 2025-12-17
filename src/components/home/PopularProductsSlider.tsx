"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ChevronLeft, ChevronRight } from "lucide-react";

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
      className="group relative bg-white rounded-md border border-gray-200 overflow-hidden transition-all duration-300 hover:shadow-lg hover:-translate-y-1 flex flex-col h-full"
    >
      {/* Image avec effet de zoom et conteneur plus grand */}
      <div className="relative w-full h-52 overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100">
        <Image
          src={image}
          alt={title}
          fill
          className="object-contain p-3 transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          priority={false}
        />
        {/* Fond de dégradé pour améliorer la visibilité */}
        <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-white/10" />
      </div>

      {/* Contenu */}
      <div className="p-3 flex flex-col flex-grow">
        <h3 className="text-sm font-semibold text-gray-900 line-clamp-1 mb-1">
          {title}
        </h3>
        <p className="text-xs text-gray-600 line-clamp-2 mb-2 flex-grow">
          {description}
        </p>
        <p className="text-base font-bold text-emerald-600 mt-auto">
          {price} DT
        </p>
      </div>
    </Link>
  );
}

// Données des produits populaires
export const popularProducts = [
  {
    id: 1,
    title: "Tampon Automatique Trodat",
    description: "Tampon professionnel automatique pour usage quotidien",
    image: "/images/popular/dateur_composteur.jpg",
    price: 45,
    link: "/products/tampon-trodat",
  },
  {
    id: 2,
    title: "Tampon en Cuivre Artisanal",
    description: "Gravure sur cuivre pour une précision maximale",
    image: "/images/popular/printy_4630_bleu.jpg",
    price: 65,
    link: "/products/tampon-cuivre",
  },
  {
    id: 3,
    title: "Tampon Plexiglas Moderne",
    description: "Design transparent et élégant en plexiglas",
    image: "/images/popular/printy_4913.jpg",
    price: 55,
    link: "/products/tampon-plexiglas",
  },
  {
    id: 4,
    title: "Tampon Dateur Automatique",
    description: "Pour dater vos documents automatiquement",
    image: "/images/popular/plexiglass.webp",
    price: 50,
    link: "/products/tampon-dateur",
  },
  {
    id: 5,
    title: "Tampon Signature Personnalisé",
    description: "Votre signature gravée pour une validation rapide",
    image: "/images/popular/printy_pocket.jpg",
    price: 75,
    link: "/products/tampon-signature",
  },
  {
    id: 6,
    title: "Tampon Logo Entreprise",
    description: "Logo de votre entreprise gravé sur tampon",
    image: "/images/popular/trodat-stamp-model.avif",
    price: 80,
    link: "/products/tampon-logo",
  },
];

// Composant du slider de produits populaires
export default function PopularProductsSlider() {
  const [currentIndex, setCurrentIndex] = useState(0);

  // Calcul du nombre de produits visibles en fonction de la taille de l'écran
  const getVisibleProducts = () => {
    const totalProducts = popularProducts.length;
    const startIndex = currentIndex;

    // Crée un tableau avec les produits à afficher (4 produits à la fois)
    const visible = [];
    for (let i = 0; i < Math.min(4, totalProducts); i++) {
      const productIndex = (startIndex + i) % totalProducts;
      visible.push(popularProducts[productIndex]);
    }

    return visible;
  };

  const nextSlide = () => {
    setCurrentIndex((prev) => (prev + 1) % popularProducts.length);
  };

  const prevSlide = () => {
    setCurrentIndex(
      (prev) => (prev - 1 + popularProducts.length) % popularProducts.length
    );
  };

  const goToSlide = (index: number) => {
    setCurrentIndex(index);
  };

  return (
    <section className="py-12 bg-gradient-to-b from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* En-tête */}
        <div className="flex flex-col sm:flex-row justify-between items-center mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
              Produits Populaires
            </h2>
            <p className="text-gray-600 text-sm">
              Nos produits les plus demandés par nos clients
            </p>
          </div>
          <Link
            href="/catalog"
            className="mt-4 sm:mt-0 px-4 py-2 bg-emerald-50 hover:bg-emerald-100 text-emerald-700 text-sm font-semibold rounded-lg transition-colors duration-300"
          >
            Voir tous les produits →
          </Link>
        </div>

        {/* Slider */}
        <div className="relative">
          {/* Boutons de navigation - repositionnés pour éviter le chevauchement */}
          <button
            onClick={prevSlide}
            className="absolute left-0 top-1/2 transform -translate-y-1/2 -translate-x-3 md:-translate-x-5 z-10 bg-white border border-gray-300 rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center text-gray-600 hover:text-emerald-600 hover:border-emerald-400 transition-all duration-300 shadow-sm hover:shadow-md"
            aria-label="Produits précédents"
          >
            <ChevronLeft className="w-5 h-5" />
          </button>

          <button
            onClick={nextSlide}
            className="absolute right-0 top-1/2 transform -translate-y-1/2 translate-x-3 md:translate-x-5 z-10 bg-white border border-gray-300 rounded-full w-8 h-8 md:w-10 md:h-10 flex items-center justify-center text-gray-600 hover:text-emerald-600 hover:border-emerald-400 transition-all duration-300 shadow-sm hover:shadow-md"
            aria-label="Produits suivants"
          >
            <ChevronRight className="w-5 h-5" />
          </button>

          {/* Grille de produits */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {getVisibleProducts().map((product) => (
              <ProductCard
                key={product.id}
                title={product.title}
                description={product.description}
                image={product.image}
                price={product.price}
                link={product.link}
              />
            ))}
          </div>
        </div>

        {/* Indicateurs de slide */}
        <div className="flex justify-center mt-8 space-x-2">
          {Array.from({ length: Math.ceil(popularProducts.length / 4) }).map(
            (_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index * 4)}
                className={`w-2 h-2 rounded-full transition-all duration-300 ${
                  currentIndex >= index * 4 && currentIndex < (index + 1) * 4
                    ? "bg-emerald-600 w-6"
                    : "bg-gray-300 hover:bg-gray-400"
                }`}
                aria-label={`Aller au groupe de produits ${index + 1}`}
              />
            )
          )}
        </div>

        {/* Statistiques */}
        <div className="mt-12 grid grid-cols-2 md:grid-cols-4 gap-6 max-w-4xl mx-auto">
          <div className="text-center p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="text-2xl font-bold text-emerald-600 mb-1">500+</div>
            <div className="text-xs text-gray-600">Produits vendus</div>
          </div>
          <div className="text-center p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="text-2xl font-bold text-emerald-600 mb-1">98%</div>
            <div className="text-xs text-gray-600">Clients satisfaits</div>
          </div>
          <div className="text-center p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="text-2xl font-bold text-emerald-600 mb-1">24h</div>
            <div className="text-xs text-gray-600">Livraison express</div>
          </div>
          <div className="text-center p-4 bg-white rounded-lg border border-gray-200 shadow-sm">
            <div className="text-2xl font-bold text-emerald-600 mb-1">15+</div>
            <div className="text-xs text-gray-600">Ans d'expérience</div>
          </div>
        </div>
      </div>
    </section>
  );
}
