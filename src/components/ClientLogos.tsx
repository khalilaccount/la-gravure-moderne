"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const clients = [
  { name: "Attijari Bank", logo: "/images/logos/attijari.png" },
  { name: "BTK Lising", logo: "/images/logos/btk_lising.webp" },
  { name: "OLA Energy", logo: "/images/logos/ola_energy.jpg" },
  { name: "El Mazraa", logo: "/images/logos/EL-Mazraa.png" },
  { name: "SONEDE", logo: "/images/logos/sonede.jpg" },
  { name: "Valeo", logo: "/images/logos/valeo.png" },
  { name: "Ooredoo", logo: "/images/logos/ooredoo.jpg" },
  {
    name: "Ministère des Finances",
    logo: "/images/logos/ministere_de_finance.png",
  },
  { name: "Saiph", logo: "/images/logos/saiph.jpg" },
];

export default function ClientLogos() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    const checkMobile = () => {
      setIsMobile(window.innerWidth < 768);
    };

    checkMobile();
    window.addEventListener("resize", checkMobile);

    return () => window.removeEventListener("resize", checkMobile);
  }, []);

  // Pour mobile: afficher 4 logos en grille
  if (isMobile) {
    return (
      <div className="grid grid-cols-2 gap-4 py-6">
        {clients.slice(0, 4).map((client, index) => (
          <div
            key={index}
            className="bg-white rounded-xl p-4 border border-gray-200 hover:border-emerald-300 transition-all duration-300 hover:shadow-lg flex flex-col items-center justify-center h-40"
          >
            {/* Conteneur circulaire fixe pour l'image */}
            <div className="relative w-20 h-20 mb-3">
              <div className="absolute inset-0 rounded-full overflow-hidden bg-gray-50 flex items-center justify-center">
                <div className="relative w-16 h-16">
                  <Image
                    src={client.logo}
                    alt={client.name}
                    fill
                    className="object-contain"
                    sizes="64px"
                  />
                </div>
              </div>
            </div>
            <div className="text-center">
              <div className="text-xs font-semibold text-gray-800 line-clamp-2">
                {client.name}
              </div>
            </div>
          </div>
        ))}
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden py-10">
      {/* Gradient overlays */}
      <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white via-white/95 to-transparent z-10" />
      <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white via-white/95 to-transparent z-10" />

      <div className="flex animate-marquee">
        {[...clients, ...clients].map((client, index) => (
          <div key={index} className="mx-8 flex-shrink-0 w-48 group">
            <div className="bg-white rounded-2xl p-6 border border-gray-200 hover:border-emerald-300 transition-all duration-300 hover:shadow-xl flex flex-col items-center justify-center h-48">
              {/* Conteneur circulaire fixe avec centrage parfait */}
              <div className="relative mb-4 w-24 h-24 flex items-center justify-center">
                <div className="absolute inset-0 rounded-full overflow-hidden bg-gradient-to-br from-emerald-50 to-teal-100 flex items-center justify-center">
                  <div className="relative w-20 h-20">
                    <Image
                      src={client.logo}
                      alt={client.name}
                      fill
                      className="object-contain p-1"
                      sizes="80px"
                    />
                  </div>
                </div>
              </div>

              {/* Nom du client */}
              <div className="text-center w-full">
                <div className="text-sm font-semibold text-gray-800 group-hover:text-emerald-700 transition-colors line-clamp-2 px-2">
                  {client.name}
                </div>
                <div className="text-xs text-gray-500 mt-1">
                  Client Partenaire
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      <style jsx>{`
        @keyframes marquee {
          0% {
            transform: translateX(0);
          }
          100% {
            transform: translateX(-50%);
          }
        }

        .animate-marquee {
          animation: marquee 40s linear infinite;
          display: flex;
          width: max-content;
        }

        .animate-marquee:hover {
          animation-play-state: paused;
        }

        /* Style pour les images */
        :global(.client-logo-image) {
          border-radius: 50% !important;
          object-fit: contain !important;
        }
      `}</style>
    </div>
  );
}
