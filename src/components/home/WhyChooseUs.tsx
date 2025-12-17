"use client";

import { Factory, Users, Settings, MapPin } from "lucide-react";

export default function WhyChooseUs() {
  const reasons = [
    {
      icon: <Factory className="w-8 h-8" />,
      title: "Équipements professionnels",
      description: "Machines modernes pour une finition précise",
    },
    {
      icon: <Users className="w-8 h-8" />,
      title: "Équipe expérimentée",
      description: "7 personnes au savoir-faire et travail soigné",
    },
    {
      icon: <Settings className="w-8 h-8" />,
      title: "Travail sur mesure",
      description: "Tampons et plexiglas personnalisés",
    },
    {
      icon: <MapPin className="w-8 h-8" />,
      title: "Entreprise locale",
      description: "Basée en Tunisie, proche de ses clients",
    },
  ];

  return (
    <section className="py-16 bg-white">
      <div className="max-w-7xl mx-auto px-4">
        {/* En-tête */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            Pourquoi Nous Choisir ?
          </h2>
          <p className="text-gray-600 text-lg max-w-2xl mx-auto">
            L'excellence dans chaque détail, la qualité dans chaque réalisation
          </p>
        </div>

        {/* Grille de raisons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {reasons.map((reason, index) => (
            <div
              key={index}
              className="group relative p-6 bg-gradient-to-br from-gray-50 to-white rounded-xl border border-gray-200 hover:border-emerald-500 transition-all duration-300 hover:shadow-xl hover:-translate-y-2 text-center sm:text-left"
            >
              {/* Numéro d'ordre - Centré sur mobile, à gauche sur desktop */}
              <div className="absolute -top-3 left-1/2 sm:-left-3 transform -translate-x-1/2 sm:translate-x-0 w-10 h-10 bg-emerald-500 text-white rounded-full flex items-center justify-center font-bold text-lg">
                {index + 1}
              </div>

              {/* Icône - Centrée sur mobile, à gauche sur desktop */}
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-lg flex items-center justify-center mb-5 mx-auto sm:mx-0 group-hover:scale-110 transition-transform duration-300">
                <div className="text-emerald-600">{reason.icon}</div>
              </div>

              {/* Contenu */}
              <h3 className="text-xl font-bold text-gray-900 mb-3">
                {reason.title}
              </h3>
              <p className="text-gray-600 text-base">{reason.description}</p>

              {/* Ligne décorative - Centrée sur mobile, pleine largeur sur desktop */}
              <div className="absolute bottom-0 left-1/2 sm:left-6 sm:right-6 h-1 bg-gradient-to-r from-emerald-400 to-teal-400 transform -translate-x-1/2 sm:translate-x-0 scale-x-0 group-hover:scale-x-100 transition-transform duration-500 origin-center sm:origin-left w-24 sm:w-auto"></div>
            </div>
          ))}
        </div>

        {/* Section inférieure */}
        <div className="mt-16 text-center">
          <div className="inline-block bg-gradient-to-r from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-200 max-w-2xl mx-auto">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              Prêt à concrétiser votre projet ?
            </h3>
            <p className="text-gray-700 mb-6">
              Contactez-nous dès aujourd'hui pour un devis gratuit et
              personnalisé.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href="tel:+21627175370"
                aria-label="Appeler La Gravure Moderne"
                className="px-6 py-3 bg-emerald-600 hover:bg-emerald-700 text-white font-semibold rounded-lg transition-all duration-300 hover:scale-105"
              >
                📞 Nous appeler
              </a>
              <a
                href="mailto:contact@lagravuremoderne.tn"
                aria-label="Envoyer un email à La Gravure Moderne"
                className="px-6 py-3 bg-white hover:bg-gray-50 text-emerald-700 font-semibold rounded-lg border border-emerald-300 transition-all duration-300 hover:scale-105"
              >
                ✉️ Nous écrire
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
