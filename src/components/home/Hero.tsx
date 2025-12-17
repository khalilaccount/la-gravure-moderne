"use client";

import { useState, useEffect } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

export default function HeroSection() {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      id: 1,
      image: "./images/hero_1.jpg", // Remplacez par vos images
      title: "L'Art de la Gravure Moderne",
      description:
        "Découpe, gravure et façonnage du plexiglas avec précision pour vos projets professionnels",
    },
    {
      id: 2,
      image: "/images/hero_2.avif",
      title: "Précision & Excellence",
      description:
        "Fabriqués avec les meilleurs matériaux pour une durabilité exceptionnelle",
      cta: "Voir nos réalisations",
    },
    {
      id: 3,
      image: "/images/hero_3.avif",
      title: "Personnalisation Totale",
      description: "Créez votre propre tampon selon vos spécifications exactes",
      cta: "Personnaliser maintenant",
    },
  ];

  // Changement automatique des slides
  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 5000);
    return () => clearInterval(interval);
  }, [slides.length]);

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  return (
    <section className="relative w-full h-[500px] md:h-[600px] lg:h-[700px] overflow-hidden mt-[-64px]">
      {/* Slider d'images */}
      <div className="absolute inset-0">
        {slides.map((slide, index) => (
          <div
            key={slide.id}
            className={`absolute inset-0 transition-opacity duration-1000 ease-in-out ${
              index === currentSlide ? "opacity-100" : "opacity-0"
            }`}
          >
            {/* Image de fond */}
            <div
              className="absolute inset-0 bg-cover bg-center"
              style={{
                backgroundImage: `url(${slide.image})`,
                backgroundSize: "cover",
                backgroundPosition: "center",
              }}
            />

            {/* Overlay sombre pour améliorer la lisibilité */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent" />
            <div className="absolute inset-0 bg-gradient-to-r from-black/60 to-transparent" />
          </div>
        ))}
      </div>

      {/* Contenu du Hero avec la même largeur que la navbar */}
      <div className="relative h-full max-w-7xl mx-auto px-4">
        <div className="h-full flex items-center">
          <div className="text-white max-w-2xl space-y-6">
            {/* Titre avec animation */}
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight animate-fadeInUp">
              {slides[currentSlide].title}
            </h1>

            {/* Description */}
            <p className="text-lg md:text-xl lg:text-2xl text-gray-200 leading-relaxed animate-fadeInUp delay-100">
              {slides[currentSlide].description}
            </p>

            {/* Bouton CTA */}
            <button className="bg-gradient-to-r from-emerald-500 to-teal-500 hover:from-emerald-600 hover:to-teal-600 text-white px-8 py-3 rounded-lg font-semibold text-lg transition-all duration-300 hover:scale-105 shadow-lg hover:shadow-xl animate-fadeInUp delay-200">
              {slides[currentSlide].cta}
            </button>
          </div>
        </div>

        {/* Contrôles du slider */}
        <button
          onClick={prevSlide}
          className="absolute left-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all duration-300 hover:scale-110"
          aria-label="Slide précédent"
        >
          <ChevronLeft className="w-6 h-6" />
        </button>

        <button
          onClick={nextSlide}
          className="absolute right-4 top-1/2 transform -translate-y-1/2 bg-black/30 hover:bg-black/50 text-white p-2 rounded-full transition-all duration-300 hover:scale-110"
          aria-label="Slide suivant"
        >
          <ChevronRight className="w-6 h-6" />
        </button>

        {/* Indicateurs de slide */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 flex space-x-3">
          {slides.map((_, index) => (
            <button
              key={index}
              onClick={() => setCurrentSlide(index)}
              className={`w-3 h-3 rounded-full transition-all duration-300 ${
                index === currentSlide
                  ? "bg-emerald-400 w-8"
                  : "bg-white/50 hover:bg-white/80"
              }`}
              aria-label={`Aller au slide ${index + 1}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
