// app/catalog/page.tsx
import ProductCard from "../../components/common/catalog/ProductCard";
import { products } from "../../../data/products";

export default function CatalogPage() {
  return (
    <>
      {/* Message d'information */}
      <div className="mb-6 p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
        <p className="text-sm text-blue-700 text-center">
          💡 <strong>Conseil :</strong> Cliquez sur un produit pour voir tous
          ses détails, spécifications techniques et options de personnalisation.
        </p>
      </div>

      {/* Grille de produits */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>

      {/* Section informative */}
      <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="text-2xl mb-3">🚚</div>
          <h4 className="font-semibold text-gray-900 mb-2">Livraison Rapide</h4>
          <p className="text-gray-600 text-sm">
            Livraison en 24-48h pour les produits standards, 3-5 jours pour les
            personnalisations.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="text-2xl mb-3">🎨</div>
          <h4 className="font-semibold text-gray-900 mb-2">Personnalisation</h4>
          <p className="text-gray-600 text-sm">
            Tous nos produits sont personnalisables selon vos besoins
            spécifiques.
          </p>
        </div>

        <div className="bg-white p-6 rounded-lg border border-gray-200">
          <div className="text-2xl mb-3">⭐</div>
          <h4 className="font-semibold text-gray-900 mb-2">Garantie Qualité</h4>
          <p className="text-gray-600 text-sm">
            Garantie 2 ans sur tous nos produits. Satisfaction garantie ou
            remboursé.
          </p>
        </div>
      </div>
    </>
  );
}
