"use client";

import Image from "next/image";
import { Camera, Cpu, Settings, Zap } from "lucide-react";

export default function WorkShopGallery() {
  const galleryItems = [
    {
      id: 1,
      title: "Nos Machines Modernes",
      description: "Équipements professionnels pour une précision maximale",
      category: "Machines",
      image: "/images/workshop/machine_a_cachet.jpg",
      stats: "Précision à 0.01mm",
    },
    {
      id: 2,
      title: "Atelier Organisé",
      description: "Espace de travail optimisé pour l'efficacité",
      category: "Workshop",
      image: "/images/workshop/atelier.webp",
      stats: "7 postes de travail",
    },
    {
      id: 3,
      title: "Travaux Finis",
      description: "Exemples de nos réalisations de qualité",
      category: "Réalisations",
      image: "/images/workshop/travaux_finis.webp",
      stats: "1000+ projets",
    },
    {
      id: 4,
      title: "Contrôle Qualité",
      description: "Vérification minutieuse de chaque pièce",
      category: "Qualité",
      image: "/images/workshop/controle_qualite.jpg",
      stats: "3 étapes de contrôle",
    },
    {
      id: 5,
      title: "Zone de Gravure",
      description: "Espace dédié à la gravure sur cuivre",
      category: "Spécialisation",
      image: "/images/workshop/decoupe-mecanique.jpg",
      stats: "Expertise 15 ans",
    },
    {
      id: 6,
      title: "Découpe Laser",
      description: "Technologie laser pour une découpe précise",
      category: "Technologie",
      image: "/images/workshop/decoupe_plexiglass.jpg",
      stats: "Découpe au micron",
    },
  ];

  const stats = [
    {
      icon: <Cpu className="w-6 h-6" />,
      value: "7",
      label: "Machines professionnelles",
    },
    {
      icon: <Settings className="w-6 h-6" />,
      value: "15+",
      label: "Ans d'expérience",
    },
    {
      icon: <Zap className="w-6 h-6" />,
      value: "100%",
      label: "Production locale",
    },
    {
      icon: <Camera className="w-6 h-6" />,
      value: "5000+",
      label: "Projets réalisés",
    },
  ];

  return (
    <section className="py-16 bg-gradient-to-b from-gray-900 to-gray-950">
      <div className="max-w-7xl mx-auto px-4">
        {/* En-tête */}
        <div className="text-center mb-12">
          <span className="inline-block px-4 py-2 bg-emerald-900/30 text-emerald-400 rounded-full text-sm font-semibold mb-4 border border-emerald-800/50">
            Notre Savoir-Faire
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Atelier & Machines
          </h2>
          <p className="text-gray-400 text-lg max-w-3xl mx-auto">
            Découvrez les coulisses de notre production et les équipements qui
            garantissent l'excellence de chaque réalisation
          </p>
        </div>

        {/* Statistiques */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-12">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-gray-800/30 backdrop-blur-sm rounded-xl p-6 border border-gray-700/50 text-center group hover:border-emerald-500/30 transition-all duration-300"
            >
              <div className="w-14 h-14 bg-gradient-to-br from-emerald-900/50 to-teal-900/50 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:scale-110 transition-transform duration-300">
                <div className="text-emerald-400">{stat.icon}</div>
              </div>
              <div className="text-3xl font-bold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-gray-400 text-sm">{stat.label}</div>
            </div>
          ))}
        </div>

        {/* Galerie */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-12">
          {galleryItems.map((item) => (
            <div
              key={item.id}
              className="group relative overflow-hidden rounded-xl bg-gradient-to-br from-gray-800/50 to-gray-900/50 border border-gray-700/50 hover:border-emerald-500/50 transition-all duration-500 hover:-translate-y-1"
            >
              {/* Image */}
              <div className="relative h-64 overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900/80 via-transparent to-transparent z-10" />

                {/* Placeholder pour l'image */}
                <div className="w-full h-full bg-gradient-to-br from-emerald-900/20 to-teal-900/20 flex items-center justify-center">
                  <div className="text-5xl text-emerald-800/30 group-hover:text-emerald-700/40 transition-colors duration-300">
                    <Image
                      src={item.image}
                      alt={item.title}
                      width={500}
                      height={500}
                      className="object-cover transition duration-500 group-hover:scale-105"
                    />
                  </div>
                </div>

                {/* Catégorie */}
                <div className="absolute top-4 left-4 z-20">
                  <span className="px-3 py-1 bg-gray-900/80 backdrop-blur-sm text-emerald-400 text-xs font-semibold rounded-full border border-emerald-800/50">
                    {item.category}
                  </span>
                </div>

                {/* Statistique */}
                <div className="absolute top-4 right-4 z-20">
                  <span className="px-3 py-1 bg-gray-900/80 backdrop-blur-sm text-white text-xs font-semibold rounded-full border border-gray-700">
                    {item.stats}
                  </span>
                </div>
              </div>

              {/* Contenu */}
              <div className="p-6">
                <h3 className="text-xl font-bold text-white mb-2 group-hover:text-emerald-300 transition-colors">
                  {item.title}
                </h3>
                <p className="text-gray-400 text-sm">{item.description}</p>
              </div>

              {/* Effet de survol */}
              <div className="absolute inset-0 bg-gradient-to-t from-emerald-900/10 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
            </div>
          ))}
        </div>

        {/* Section de texte explicative */}
        <div className="bg-gradient-to-r from-gray-800/30 to-gray-900/30 backdrop-blur-sm rounded-2xl p-8 border border-gray-700/50">
          <div className="flex flex-col lg:flex-row items-center gap-8">
            <div className="lg:w-2/3">
              <h3 className="text-2xl font-bold text-white mb-4">
                Pourquoi notre atelier fait la différence ?
              </h3>
              <p className="text-gray-400 mb-6">
                Contrairement aux simples revendeurs, nous maîtrisons
                l'intégralité de la chaîne de production. De la conception à la
                réalisation finale, chaque étape est contrôlée dans notre
                atelier équipé de machines professionnelles.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-emerald-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="text-emerald-400">✓</div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      Production interne
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Tous nos produits sont fabriqués dans notre atelier
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-emerald-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="text-emerald-400">⚙️</div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      Machines dédiées
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Équipements spécialisés pour chaque type de gravure
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-emerald-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="text-emerald-400">👨‍🔧</div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      Équipe expérimentée
                    </h4>
                    <p className="text-gray-400 text-sm">
                      7 artisans spécialisés dans la gravure moderne
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 bg-emerald-900/30 rounded-lg flex items-center justify-center flex-shrink-0">
                    <div className="text-emerald-400">🎯</div>
                  </div>
                  <div>
                    <h4 className="font-semibold text-white mb-1">
                      Contrôle qualité
                    </h4>
                    <p className="text-gray-400 text-sm">
                      Vérification minutieuse avant chaque livraison
                    </p>
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/3">
              <div className="bg-gradient-to-br from-emerald-900/20 to-teal-900/20 border border-emerald-800/30 rounded-xl p-6">
                <h4 className="text-xl font-bold text-white mb-4">
                  Notre Engagement
                </h4>
                <p className="text-gray-300 text-sm mb-6">
                  Nous investissons continuellement dans des machines modernes
                  et la formation de notre équipe pour garantir la meilleure
                  qualité à nos clients.
                </p>
                <div className="space-y-4">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-emerald-500/20 rounded-full flex items-center justify-center">
                      <span className="text-emerald-400 text-sm">★</span>
                    </div>
                    <span className="text-white text-sm">
                      Matériaux premium
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-emerald-500/20 rounded-full flex items-center justify-center">
                      <span className="text-emerald-400 text-sm">⚡</span>
                    </div>
                    <span className="text-white text-sm">
                      Technologie avancée
                    </span>
                  </div>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 bg-emerald-500/20 rounded-full flex items-center justify-center">
                      <span className="text-emerald-400 text-sm">👨‍🏭</span>
                    </div>
                    <span className="text-white text-sm">
                      Savoir-faire artisanal
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
