"use client";

import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { categoryCards } from "../../../data/categories";
import Image from "next/image";

export default function CategorySection() {
  return (
    <section className="py-16 bg-gradient-to-b from-gray-50 to-gray-100">
      <div className="max-w-7xl mx-auto px-4">
        {/* En-tête */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Nos Produits d'Excellence
          </h2>
          <p className="text-gray-600 text-base max-w-2xl mx-auto">
            Découvrez notre gamme complète de tampons professionnels, conçus
            pour répondre à tous vos besoins avec précision et qualité.
          </p>
        </div>

        {/* Grille de cartes */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {categoryCards.map((category) => (
            <div
              key={category.id}
              className="group relative bg-white rounded-xl overflow-hidden border border-gray-200 hover:border-emerald-500 transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-200 hover:-translate-y-2 flex flex-col h-full"
            >
              {/* Image - 100% du div */}
              <div className="relative h-64 overflow-hidden bg-gradient-to-br from-emerald-100 to-teal-200">
                <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/10 to-transparent z-10" />

                {/* Image qui prend 100% de l'espace */}
                <div className="relative w-full h-full">
                  <Image
                    src={category.image}
                    alt={category.title}
                    fill
                    className="object-cover group-hover:scale-110 transition-transform duration-500"
                    sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  />
                </div>
              </div>

              {/* Contenu */}
              <div className="p-5 flex flex-col flex-grow">
                <h3 className="text-lg font-bold text-gray-900 mb-2 group-hover:text-emerald-700 transition-colors">
                  {category.title}
                </h3>

                <p className="text-sm text-gray-600 mb-3 flex-grow">
                  {category.description}
                </p>

                {/* Liste des caractéristiques - PLUS PETITE */}
                <ul className="space-y-1.5 mb-4">
                  {category.features.map((feature, index) => (
                    <li
                      key={index}
                      className="flex items-center text-xs text-gray-700"
                    >
                      <Check className="w-3 h-3 text-emerald-600 mr-2 flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>

                {/* Bouton - PLUS PETIT */}
                <Link
                  href={category.link}
                  className="inline-flex items-center justify-between w-full px-3 py-2 bg-gradient-to-r from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 text-emerald-700 hover:text-emerald-900 rounded-lg transition-all duration-300 group-hover:shadow-md group-hover:shadow-emerald-100 border border-emerald-200 hover:border-emerald-400 text-sm"
                >
                  <span className="font-medium">Voir les produits</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </Link>
              </div>

              {/* Effet de brillance */}
              <div className="absolute inset-0 bg-gradient-to-r from-transparent via-emerald-200/10 to-transparent translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-1000" />
            </div>
          ))}
        </div>

        {/* Section inférieure */}
        <div className="mt-16 text-center">
          <div className="inline-flex flex-col sm:flex-row items-center gap-4 bg-white/80 backdrop-blur-sm rounded-2xl p-6 border border-gray-200 shadow-lg max-w-2xl mx-auto">
            <div className="text-left">
              <h3 className="text-lg font-bold text-gray-900 mb-2">
                Besoin d'un tampon personnalisé ?
              </h3>
              <p className="text-sm text-gray-600">
                Contactez-nous pour créer un tampon unique selon vos
                spécifications
              </p>
            </div>
            <Link
              href="/contact"
              className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105 whitespace-nowrap shadow-md hover:shadow-lg text-sm"
            >
              Demander un devis
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
