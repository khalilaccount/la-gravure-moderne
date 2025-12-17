"use client";

import Link from "next/link";
import { ArrowRight } from "lucide-react";

export default function CTAMinimal() {
  return (
    <section className="py-16 bg-white">
      <div className="max-w-3xl mx-auto px-4">
        <div className="text-center">
          {/* Ligne décorative */}
          <div className="w-24 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 mx-auto mb-8 rounded-full"></div>

          {/* Texte */}
          <h2 className="text-2xl md:text-3xl font-bold text-gray-900 mb-4">
            Un projet en tête ?
          </h2>

          <p className="text-gray-600 mb-8 max-w-xl mx-auto">
            Parlons-en. Notre équipe vous accompagne dans la réalisation de
            votre projet de gravure ou de tampon personnalisé.
          </p>

          {/* Bouton simple */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
            <Link
              href="/contact"
              className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-md transition-colors duration-300 inline-flex items-center gap-2"
            >
              <span>Nous contacter</span>
              <ArrowRight className="w-4 h-4" />
            </Link>

            <Link
              href="/catalog"
              className="px-6 py-3 text-emerald-700 hover:text-emerald-800 font-medium rounded-md transition-colors duration-300"
            >
              Voir nos produits
            </Link>
          </div>

          {/* Texte secondaire discret */}
          <p className="mt-8 text-sm text-gray-400">
            Réponse sous 24h • Devis gratuit • Pas d'engagement
          </p>
        </div>
      </div>
    </section>
  );
}
