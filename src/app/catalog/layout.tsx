// app/catalog/layout.tsx
"use client";

import { useState } from "react";
import { Filter, ChevronRight, Home } from "lucide-react";
import Link from "next/link";

interface CatalogLayoutProps {
  children: React.ReactNode;
}

export default function CatalogLayout({ children }: CatalogLayoutProps) {
  const [priceRange, setPriceRange] = useState({ min: 0, max: 100 });
  const [selectedCategory, setSelectedCategory] = useState<string>("tous");

  const categories = [
    { id: "tous", name: "Tous les produits", count: 9 },
    { id: "tampons-trodat", name: "Tampons Trodat", count: 4 },
    { id: "tampons-bois", name: "Tampons en Bois", count: 1 },
    { id: "tampons-cuivre", name: "Tampons en Cuivre", count: 1 },
    { id: "plexiglass", name: "Plexiglas & Gravure", count: 1 },
    { id: "autres", name: "Autres", count: 2 },
  ];

  const handlePriceChange = (min: number, max: number) => {
    setPriceRange({ min, max });
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Breadcrumb */}
      <div className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 py-3">
          <nav className="flex items-center space-x-2 text-sm">
            <Link
              href="/"
              className="text-gray-500 hover:text-emerald-600 flex items-center"
            >
              <Home className="w-4 h-4" />
              <span className="ml-2">Accueil</span>
            </Link>
            <ChevronRight className="w-4 h-4 text-gray-400" />
            <span className="text-emerald-600 font-medium">Catalogue</span>
          </nav>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        {/* En-tête */}
        <div className="mb-8">
          <h1 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">
            Notre Catalogue de Produits
          </h1>
          <p className="text-gray-600">
            Découvrez notre gamme complète de tampons professionnels et services
            de gravure
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar - Filtres */}
          <aside className="lg:w-1/4">
            <div className="bg-white rounded-lg border border-gray-200 p-6 sticky top-24">
              {/* Titre des filtres */}
              <div className="flex items-center gap-2 mb-6 pb-4 border-b border-gray-200">
                <Filter className="w-5 h-5 text-emerald-600" />
                <h2 className="text-lg font-semibold text-gray-900">Filtres</h2>
              </div>

              {/* Catégories */}
              <div className="mb-8">
                <h3 className="font-medium text-gray-900 mb-4">Catégories</h3>
                <div className="space-y-2">
                  {categories.map((category) => (
                    <button
                      key={category.id}
                      onClick={() => setSelectedCategory(category.id)}
                      className={`flex items-center justify-between w-full text-left px-3 py-2 rounded-lg transition-colors ${
                        selectedCategory === category.id
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "text-gray-700 hover:bg-gray-50"
                      }`}
                    >
                      <span className="font-medium">{category.name}</span>
                      <span
                        className={`text-sm px-2 py-1 rounded-full ${
                          selectedCategory === category.id
                            ? "bg-emerald-100 text-emerald-700"
                            : "bg-gray-100 text-gray-600"
                        }`}
                      >
                        {category.count}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Filtre par prix */}
              <div className="mb-8">
                <h3 className="font-medium text-gray-900 mb-4">Prix (DT)</h3>
                <div className="px-1">
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={priceRange.max}
                    onChange={(e) =>
                      handlePriceChange(
                        priceRange.min,
                        parseInt(e.target.value)
                      )
                    }
                    className="w-full h-2 bg-gray-200 rounded-lg appearance-none cursor-pointer [&::-webkit-slider-thumb]:appearance-none [&::-webkit-slider-thumb]:h-4 [&::-webkit-slider-thumb]:w-4 [&::-webkit-slider-thumb]:rounded-full [&::-webkit-slider-thumb]:bg-emerald-600"
                  />
                  <div className="flex justify-between mt-2 text-sm text-gray-600">
                    <span>0 DT</span>
                    <span>{priceRange.max} DT</span>
                  </div>
                </div>
              </div>

              {/* Filtres rapides */}
              <div className="mb-8">
                <h3 className="font-medium text-gray-900 mb-4">Livraison</h3>
                <div className="space-y-2">
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="rounded text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-gray-700">
                      Livraison rapide (24-48h)
                    </span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="rounded text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-gray-700">En stock</span>
                  </label>
                  <label className="flex items-center gap-3 cursor-pointer">
                    <input
                      type="checkbox"
                      className="rounded text-emerald-600 focus:ring-emerald-500"
                    />
                    <span className="text-gray-700">
                      Personnalisation gratuite
                    </span>
                  </label>
                </div>
              </div>

              {/* Bouton réinitialiser */}
              <button
                onClick={() => {
                  setSelectedCategory("tous");
                  setPriceRange({ min: 0, max: 100 });
                }}
                className="w-full py-2.5 text-center text-emerald-600 hover:text-emerald-700 font-medium rounded-lg border border-emerald-300 hover:border-emerald-400 transition-colors"
              >
                Réinitialiser les filtres
              </button>
            </div>

            {/* Contact rapide */}
            <div className="mt-6 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-lg border border-emerald-200 p-6">
              <h3 className="font-semibold text-gray-900 mb-3">
                Besoin d'un produit personnalisé ?
              </h3>
              <p className="text-gray-600 text-sm mb-4">
                Nous créons des tampons sur mesure selon vos spécifications
              </p>
              <Link
                href="/contact"
                className="inline-block w-full text-center py-2.5 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition-colors"
              >
                Demander un devis
              </Link>
            </div>
          </aside>

          {/* Contenu principal */}
          <main className="lg:w-3/4">
            {/* Barre d'outils */}
            <div className="bg-white rounded-lg border border-gray-200 p-4 mb-6">
              <div className="flex flex-col sm:flex-row justify-between items-center gap-4">
                <div className="text-sm text-gray-600">
                  <span className="font-medium text-gray-900">9</span> produits
                  trouvés
                </div>
                <div className="flex items-center gap-4">
                  <select className="text-sm border border-gray-300 rounded-lg px-3 py-2 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent">
                    <option>Trier par : Pertinence</option>
                    <option>Prix croissant</option>
                    <option>Prix décroissant</option>
                    <option>Nom A-Z</option>
                  </select>
                </div>
              </div>
            </div>

            {/* Grille de produits */}
            {children}

            {/* Pagination */}
            <div className="mt-8 flex justify-center">
              <nav className="flex items-center gap-2">
                <button className="px-3 py-2 text-gray-600 hover:text-emerald-600 rounded-lg hover:bg-gray-100">
                  ← Précédent
                </button>
                <button className="px-3 py-2 bg-emerald-600 text-white rounded-lg">
                  1
                </button>
                <button className="px-3 py-2 text-gray-600 hover:text-emerald-600 rounded-lg hover:bg-gray-100">
                  2
                </button>
                <button className="px-3 py-2 text-gray-600 hover:text-emerald-600 rounded-lg hover:bg-gray-100">
                  3
                </button>
                <span className="px-2 text-gray-400">...</span>
                <button className="px-3 py-2 text-gray-600 hover:text-emerald-600 rounded-lg hover:bg-gray-100">
                  Suivant →
                </button>
              </nav>
            </div>
          </main>
        </div>
      </div>
    </div>
  );
}
