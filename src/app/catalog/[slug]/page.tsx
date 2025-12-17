import { notFound } from "next/navigation";
import { products } from "../../../../data/products";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, Check, Package, Clock, Truck, Shield } from "lucide-react";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export async function generateStaticParams() {
  return products.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({ params }: PageProps) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Produit non trouvé",
    };
  }

  return {
    title: `${product.name} | Tampons Professionnels`,
    description: product.description,
  };
}

export default async function ProductPage({ params }: PageProps) {
  const { slug } = await params;
  const product = products.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  const relatedProducts = products.filter(
    (p) => p.category === product.category && p.id !== product.id
  );

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100 py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Navigation */}
        <div className="mb-6">
          <Link
            href="/catalog"
            className="inline-flex items-center text-sm text-gray-600 hover:text-emerald-700 transition-colors"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Retour au catalogue
          </Link>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Product Image - Compact */}
          <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden hover:shadow-xl transition-shadow duration-300">
            <div className="relative aspect-square bg-gradient-to-br from-emerald-50 to-teal-100 p-8">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-contain p-6"
                sizes="(max-width: 768px) 100vw, 50vw"
                priority
              />
            </div>

            {/* Badges */}
            <div className="p-4 border-t border-gray-100">
              <div className="flex flex-wrap gap-2 justify-center">
                <span className="px-3 py-1.5 bg-emerald-50 text-emerald-800 rounded-full text-xs font-medium border border-emerald-200">
                  {product.category.replace(/-/g, " ")}
                </span>
                {product.subcategory && (
                  <span className="px-3 py-1.5 bg-teal-50 text-teal-800 rounded-full text-xs font-medium border border-teal-200">
                    {product.subcategory}
                  </span>
                )}
              </div>
            </div>
          </div>

          {/* Product Details - Compact */}
          <div className="space-y-6">
            {/* Header */}
            <div>
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                {product.name}
              </h1>
              <div className="flex items-center justify-between mb-3">
                <p className="text-2xl font-bold text-emerald-700">
                  €{product.price}
                </p>
                <span className="text-sm text-gray-500">
                  Livraison: {product.specifications.deliveryTime}
                </span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">
                {product.description}
              </p>
            </div>

            {/* Features - Compact */}
            <div className="bg-white rounded-xl border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">
                Caractéristiques
              </h3>
              <ul className="space-y-2">
                {product.features.map((feature, index) => (
                  <li key={index} className="flex items-center text-sm">
                    <div className="w-5 h-5 bg-emerald-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                      <Check className="w-3 h-3 text-emerald-600" />
                    </div>
                    <span className="text-gray-700">{feature}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Specifications - Compact */}
            <div className="bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 p-4">
              <h3 className="text-sm font-semibold text-gray-900 mb-3 uppercase tracking-wider">
                Spécifications techniques
              </h3>
              <dl className="grid grid-cols-2 gap-3">
                {Object.entries(product.specifications).map(([key, value]) => (
                  <div
                    key={key}
                    className="bg-white rounded-lg p-3 border border-gray-100"
                  >
                    <dt className="text-xs text-gray-500 uppercase tracking-wider mb-1">
                      {key === "material"
                        ? "Matériau"
                        : key === "dimensions"
                        ? "Dimensions"
                        : key === "weight"
                        ? "Poids"
                        : key === "deliveryTime"
                        ? "Délai"
                        : key}
                    </dt>
                    <dd className="text-sm font-medium text-gray-900">
                      {value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>

            {/* Trust Badges - Compact */}
            <div className="grid grid-cols-2 gap-3">
              <div className="bg-white rounded-lg border border-gray-200 p-3 text-center">
                <Truck className="w-5 h-5 text-emerald-600 mx-auto mb-2" />
                <p className="text-xs font-medium text-gray-900">
                  Livraison rapide
                </p>
                <p className="text-xs text-gray-500">24-48h</p>
              </div>
              <div className="bg-white rounded-lg border border-gray-200 p-3 text-center">
                <Shield className="w-5 h-5 text-emerald-600 mx-auto mb-2" />
                <p className="text-xs font-medium text-gray-900">
                  Garantie qualité
                </p>
                <p className="text-xs text-gray-500">Satisfait ou remboursé</p>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products - Compact Grid */}
        {relatedProducts.length > 0 && (
          <div className="mt-12 pt-8 border-t border-gray-200">
            <h2 className="text-lg font-bold text-gray-900 mb-6">
              Produits similaires
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {relatedProducts.slice(0, 3).map((related) => (
                <Link
                  key={related.id}
                  href={`/catalog/${related.slug}`}
                  className="group bg-white rounded-xl border border-gray-200 overflow-hidden hover:border-emerald-400 hover:shadow-lg transition-all duration-300"
                >
                  <div className="relative h-40 bg-gradient-to-br from-emerald-50 to-teal-100">
                    <Image
                      src={related.image}
                      alt={related.name}
                      fill
                      className="object-contain p-4 group-hover:scale-105 transition-transform duration-300"
                      sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    />
                  </div>
                  <div className="p-3">
                    <h3 className="text-sm font-semibold text-gray-900 group-hover:text-emerald-700 line-clamp-1 mb-1">
                      {related.name}
                    </h3>
                    <p className="text-xs text-gray-600 line-clamp-2 mb-2">
                      {related.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <span className="text-emerald-700 font-bold text-sm">
                        €{related.price}
                      </span>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded-full">
                        {related.category.replace(/-/g, " ")}
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        )}

        {/* Additional Info */}
        <div className="mt-8 bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl border border-emerald-200 p-6">
          <div className="text-center max-w-2xl mx-auto">
            <h3 className="text-base font-bold text-gray-900 mb-2">
              Questions sur ce produit ?
            </h3>
            <p className="text-sm text-gray-600 mb-4">
              Notre équipe est disponible pour vous conseiller sur le tampon
              adapté à vos besoins.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Link
                href="/contact"
                className="px-5 py-2.5 bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105 text-sm"
              >
                Nous contacter
              </Link>
              <Link
                href="/catalog"
                className="px-5 py-2.5 bg-white border border-emerald-300 hover:border-emerald-500 text-emerald-700 hover:text-emerald-800 font-semibold rounded-lg transition-all duration-300 hover:scale-105 text-sm"
              >
                Voir tous les produits
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
