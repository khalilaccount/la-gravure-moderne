"use client";

import { useState } from "react";
import Link from "next/link";
import { ChevronUp, Mail, Phone, MapPin } from "lucide-react";

export default function Footer() {
  const [year] = useState(new Date().getFullYear());

  const scrollToTop = () => {
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  return (
    <>
      {/* Bouton pour remonter en haut */}
      <button
        onClick={scrollToTop}
        className="fixed bottom-8 right-8 w-12 h-12 bg-gradient-to-br from-emerald-600 to-teal-600 hover:from-emerald-700 hover:to-teal-700 text-white rounded-full flex items-center justify-center transition-all duration-300 hover:scale-110 shadow-lg hover:shadow-xl z-40"
        aria-label="Remonter en haut"
      >
        <ChevronUp className="w-6 h-6" />
      </button>

      {/* Footer principal */}
      <footer className="bg-gradient-to-b from-gray-900 to-gray-950 text-white pt-16 pb-8">
        <div className="max-w-7xl mx-auto px-4">
          {/* Logo et colonnes */}
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 mb-12">
            {/* Logo */}
            <div className="lg:col-span-2">
              <Link href="/" className="inline-block mb-6">
                <h2 className="text-2xl font-bold">
                  <span className="bg-gradient-to-r from-emerald-400 via-green-300 to-teal-400 bg-clip-text text-transparent">
                    La Gravure Moderne
                  </span>
                </h2>
                <p className="text-gray-400 text-sm mt-2">
                  Expertise en gravure et tampons personnalisés depuis plus de
                  15 ans
                </p>
              </Link>

              {/* Informations de contact */}
              <div className="space-y-4">
                <a
                  href="tel:+216XXXXXXXX"
                  className="flex items-center gap-3 text-gray-300 hover:text-emerald-300 transition-colors group"
                >
                  <div className="w-10 h-10 bg-emerald-900/30 rounded-lg flex items-center justify-center group-hover:bg-emerald-800/40 transition-colors">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-sm text-gray-400">Téléphone</span>
                    <p className="font-medium">+216 55 555 555</p>
                  </div>
                </a>

                <a
                  href="mailto:contact@lagravuremoderne.tn"
                  className="flex items-center gap-3 text-gray-300 hover:text-emerald-300 transition-colors group"
                >
                  <div className="w-10 h-10 bg-emerald-900/30 rounded-lg flex items-center justify-center group-hover:bg-emerald-800/40 transition-colors">
                    <Mail className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-sm text-gray-400">Email</span>
                    <p className="font-medium">
                      info@gravure-moderne@gmail.com
                    </p>
                  </div>
                </a>

                <div className="flex items-center gap-3 text-gray-300">
                  <div className="w-10 h-10 bg-emerald-900/30 rounded-lg flex items-center justify-center">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <span className="text-sm text-gray-400">Adresse</span>
                    <p className="font-medium">Tunis, Tunisie</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Colonne 1: Produits */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6 pb-2 border-b border-emerald-800/50">
                Produits
              </h3>
              <ul className="space-y-3">
                {[
                  { name: "Printy Trodat", href: "/catalog/printy-trodat" },
                  { name: "Tampons en Bois", href: "/catalog/tampons-bois" },
                  {
                    name: "Tampons en Cuivre",
                    href: "/catalog/tampons-cuivre",
                  },
                  { name: "Autres Produits", href: "/catalog/autres" },
                  { name: "Plexiglas & Gravure", href: "/catalog/plexiglass" },
                ].map((product) => (
                  <li key={product.name}>
                    <Link
                      href={product.href}
                      className="text-gray-400 hover:text-emerald-300 transition-colors text-sm flex items-center gap-2 group"
                    >
                      <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                      {product.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>

            {/* Colonne 2: Services et À propos */}
            <div>
              <div className="mb-8">
                <h3 className="text-lg font-bold text-white mb-4 pb-2 border-b border-emerald-800/50">
                  Services
                </h3>
                <ul className="space-y-3">
                  {[
                    {
                      name: "Tampons Personnalisés",
                      href: "/services/tampons-personnalises",
                    },
                    {
                      name: "Gravure Cuivre",
                      href: "/services/gravure-cuivre",
                    },
                    {
                      name: "Découpe Plexiglas",
                      href: "/services/decoupe-plexiglas",
                    },
                    {
                      name: "Réparation Cachets",
                      href: "/services/reparation-cachets",
                    },
                  ].map((service) => (
                    <li key={service.name}>
                      <Link
                        href={service.href}
                        className="text-gray-400 hover:text-emerald-300 transition-colors text-sm flex items-center gap-2 group"
                      >
                        <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                        {service.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="text-lg font-bold text-white mb-4 pb-2 border-b border-emerald-800/50">
                  À propos
                </h3>
                <ul className="space-y-3">
                  {[
                    { name: "Notre Histoire", href: "/about#histoire" },
                    { name: "Notre Atelier", href: "/about#atelier" },
                    { name: "Notre Équipe", href: "/about#equipe" },
                  ].map((item) => (
                    <li key={item.name}>
                      <Link
                        href={item.href}
                        className="text-gray-400 hover:text-emerald-300 transition-colors text-sm flex items-center gap-2 group"
                      >
                        <span className="w-1.5 h-1.5 bg-emerald-600 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"></span>
                        {item.name}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Colonne 3: Contact */}
            <div>
              <h3 className="text-lg font-bold text-white mb-6 pb-2 border-b border-emerald-800/50">
                Contact
              </h3>
              <div className="space-y-4">
                <div>
                  <h4 className="text-emerald-300 font-medium mb-2">
                    Horaires d'ouverture
                  </h4>
                  <p className="text-gray-400 text-sm">
                    Lundi - Vendredi: 8h00 - 18h00
                    <br />
                    Samedi: 8h00 - 13h00
                    <br />
                    Dimanche: Fermé
                  </p>
                </div>

                <div>
                  <h4 className="text-emerald-300 font-medium mb-2">
                    Demandez un devis
                  </h4>
                  <p className="text-gray-400 text-sm mb-4">
                    Un projet en tête ? Contactez-nous pour un devis gratuit et
                    personnalisé.
                  </p>
                  <Link
                    href="/contact"
                    className="inline-block px-4 py-2 bg-emerald-900/30 hover:bg-emerald-800/40 text-emerald-300 hover:text-white text-sm font-medium rounded-lg transition-colors border border-emerald-800/50"
                  >
                    Demander un devis
                  </Link>
                </div>
              </div>
            </div>
          </div>

          {/* Bordure */}
          <div className="border-t border-gray-800 pt-8 mb-8">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              {/* Logo Trodat avec police spéciale */}
              <div className="flex items-center gap-4">
                <div className="text-gray-400 text-sm">
                  Notre partenaire officiel:
                </div>
                <div
                  className="text-3xl font-bold tracking-tighter"
                  style={{
                    fontFamily:
                      "'Arial Black', 'Arial Bold', Gadget, sans-serif",
                    color: "#1a5fb4", // Bleu Trodat
                    letterSpacing: "-0.05em",
                    textShadow: "1px 1px 2px rgba(0,0,0,0.3)",
                  }}
                >
                  TRODAT
                </div>
              </div>

              {/* Droits d'auteur */}
              <div className="text-center md:text-right">
                <p className="text-gray-400 text-sm">
                  © {year} La Gravure Moderne. Tous droits réservés.
                </p>
                <p className="text-gray-500 text-xs mt-1">
                  Conception et réalisation faites avec passion en Tunisie
                </p>
              </div>
            </div>
          </div>

          {/* Mentions légales */}
          <div className="text-center pt-6 border-t border-gray-800">
            <div className="flex flex-col sm:flex-row justify-center items-center gap-4 text-gray-500 text-sm">
              <Link
                href="/mentions-legales"
                className="hover:text-emerald-300 transition-colors"
              >
                Mentions légales
              </Link>
              <span className="hidden sm:inline">•</span>
              <Link
                href="/confidentialite"
                className="hover:text-emerald-300 transition-colors"
              >
                Politique de confidentialité
              </Link>
              <span className="hidden sm:inline">•</span>
              <Link
                href="/cgu"
                className="hover:text-emerald-300 transition-colors"
              >
                Conditions générales
              </Link>
              <span className="hidden sm:inline">•</span>
              <span className="text-gray-600">SIRET: XXX XXX XXX</span>
            </div>
          </div>
        </div>
      </footer>
    </>
  );
}
