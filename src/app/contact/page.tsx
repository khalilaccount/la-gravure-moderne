"use client";

import { useState, useEffect } from "react";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  X,
  Printer,
  Shield,
  Truck,
  Users,
} from "lucide-react";
import Image from "next/image";

export default function ContactPage() {
  const [showHoursPopup, setShowHoursPopup] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowHoursPopup(false);
    }, 10000);

    return () => clearTimeout(timer);
  }, []);

  const workingHours = [
    { day: "Lundi - Vendredi", hours: "7:30 - 17:30" },
    { day: "Samedi", hours: "7:30 - 13:00" },
    { day: "Dimanche", hours: "Fermé" },
  ];

  const services = [
    {
      icon: Printer,
      title: "Gravure sur mesure",
      description: "Personnalisation totale de vos tampons",
    },
    {
      icon: Shield,
      title: "Garantie 5 ans",
      description: "Sur tous nos produits",
    },
    {
      icon: Truck,
      title: "Livraison rapide",
      description: "24-48h sur Tunis",
    },
    {
      icon: Users,
      title: "Support expert",
      description: "Conseils techniques gratuits",
    },
  ];

  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Popup des horaires */}
      {showHoursPopup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full animate-fade-in">
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-t-2xl p-6 text-white">
              <div className="flex justify-between items-center">
                <h3 className="text-xl font-bold">Horaires d&apos;ouverture</h3>
                <button
                  onClick={() => setShowHoursPopup(false)}
                  className="p-1 hover:bg-white/20 rounded-full transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
              <p className="text-emerald-100 mt-1">
                Préférez nos horaires de travail
              </p>
            </div>

            <div className="p-6">
              <div className="space-y-3">
                {workingHours.map((item, index) => (
                  <div
                    key={index}
                    className="flex justify-between items-center py-2 border-b border-gray-100 last:border-0"
                  >
                    <span className="font-medium text-gray-700">
                      {item.day}
                    </span>
                    <span className="font-bold text-emerald-600">
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>

              <div className="mt-6 p-4 bg-emerald-50 rounded-lg">
                <div className="flex items-center">
                  <Phone className="w-5 h-5 text-emerald-600 mr-3" />
                  <div>
                    <p className="text-sm text-gray-600">Pour nous appeler</p>
                    <p className="font-bold text-gray-900 text-lg">
                      71 717 171
                    </p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setShowHoursPopup(false)}
                className="w-full mt-6 py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors"
              >
                Compris, merci
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Hero Section avec image de fond */}
      <div className="relative h-[400px] w-full overflow-hidden">
        {/* Image de fond */}
        <div className="absolute inset-0">
          <Image
            src="/images/tunis-tunisia-bab-bhar.webp" // Remplacez par le chemin de votre image
            alt="Atelier de gravure"
            fill
            className="object-cover"
            priority
            sizes="100vw"
          />
        </div>
        {/* Superposition de couleur */}
        <div className="absolute inset-0 bg-black/20">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center text-white px-4 max-w-3xl">
              <h1 className="text-4xl md:text-5xl font-bold mb-4">
                Contactez-Nous
              </h1>
              <p className="text-xl text-emerald-100">
                Votre partenaire de confiance pour la gravure depuis 1975
              </p>
              <div className="mt-8 flex flex-wrap justify-center gap-4">
                <a
                  href="tel:71717171"
                  className="px-6 py-3 bg-white text-emerald-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors flex items-center"
                >
                  <Phone className="w-5 h-5 mr-2" />
                  Appeler maintenant
                </a>
                <a
                  href="mailto:gravure-moderne@gmail.com"
                  className="px-6 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-colors flex items-center"
                >
                  <Mail className="w-5 h-5 mr-2" />
                  Envoyer un email
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Services */}
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold text-gray-900 mb-4">
            Pourquoi Nous Choisir ?
          </h2>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Expertise de 48 ans dans la gravure professionnelle
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-16">
          {services.map((service, index) => {
            const Icon = service.icon;
            return (
              <div
                key={index}
                className="bg-white rounded-xl p-6 border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300 text-center"
              >
                <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Icon className="w-6 h-6 text-emerald-600" />
                </div>
                <h3 className="font-bold text-gray-900 mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-gray-600">{service.description}</p>
              </div>
            );
          })}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Informations de Contact */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-8">
                Nos Coordonnées
              </h2>

              <div className="space-y-8">
                {/* Téléphone & Fax */}
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Phone className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Téléphone & Fax
                    </h3>
                    <div className="space-y-2">
                      <p className="text-gray-700">
                        <strong>Tél:</strong>{" "}
                        <a
                          href="tel:71717171"
                          className="text-emerald-600 hover:text-emerald-700 font-medium"
                        >
                          71 717 171
                        </a>
                      </p>
                      <p className="text-gray-700">
                        <strong>Fax:</strong> 71 707 070
                      </p>
                      <p className="text-sm text-gray-500">
                        Réponse immédiate pendant les heures d&apos;ouverture
                      </p>
                    </div>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Mail className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Email
                    </h3>
                    <div className="space-y-2">
                      <a
                        href="mailto:gravure-moderne@gmail.com"
                        className="text-emerald-600 hover:text-emerald-700 font-medium block"
                      >
                        gravure-moderne@gmail.com
                      </a>
                      <p className="text-sm text-gray-500">
                        Réponse garantie sous 24h ouvrées
                      </p>
                    </div>
                  </div>
                </div>

                {/* Adresse */}
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <MapPin className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">
                      Adresse
                    </h3>
                    <div className="space-y-2">
                      <p className="text-gray-700">
                        02 Rue Mustapha Mubarek
                        <br />
                        Bab Bhar, Tunis
                        <br />
                        Tunisie
                      </p>
                      <p className="text-sm text-gray-500">
                        Accès facile depuis le centre-ville, parking disponible
                      </p>
                    </div>
                  </div>
                </div>

                {/* Horaires */}
                <div className="pt-6 border-t border-gray-200">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <Clock className="w-5 h-5 text-emerald-600 mr-3" />
                    Horaires d&apos;ouverture
                  </h3>
                  <div className="space-y-3">
                    {workingHours.map((item, index) => (
                      <div
                        key={index}
                        className="flex justify-between items-center"
                      >
                        <span className="text-gray-700">{item.day}</span>
                        <span className="font-semibold text-emerald-700">
                          {item.hours}
                        </span>
                      </div>
                    ))}
                  </div>
                  <button
                    onClick={() => setShowHoursPopup(true)}
                    className="mt-6 w-full py-3 border-2 border-emerald-600 text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-colors"
                  >
                    Voir les horaires détaillés
                  </button>
                </div>
              </div>
            </div>

            {/* Appel direct */}
            <div className="bg-gradient-to-r from-emerald-600 to-teal-600 rounded-2xl p-8 text-center text-white">
              <h3 className="text-2xl font-bold mb-4">Conseil immédiat ?</h3>
              <p className="text-emerald-100 mb-6">
                Notre équipe d&apos;experts est disponible pour vous conseiller
                sur vos projets de gravure
              </p>
              <div className="space-y-4">
                <a
                  href="tel:71717171"
                  className="block px-8 py-4 bg-white text-emerald-700 font-semibold rounded-lg hover:bg-gray-100 transition-colors text-lg"
                >
                  <Phone className="w-6 h-6 inline-block mr-2" />
                  71 717 171
                </a>
                <p className="text-sm text-emerald-200">
                  Appel gratuit depuis la Tunisie
                </p>
              </div>
            </div>
          </div>

          {/* Carte Google Maps */}
          <div className="space-y-8">
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 overflow-hidden">
              <div className="p-6 border-b border-gray-200">
                <h3 className="text-2xl font-bold text-gray-900">
                  Notre Atelier
                </h3>
                <p className="text-gray-600 mt-2">
                  Situé au cœur de Tunis, venez nous rendre visite pour discuter
                  de votre projet
                </p>
              </div>

              <div className="relative h-[400px]">
                <iframe
                  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d474.91164185627315!2d10.175452037134912!3d36.79905822478425!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x12fd35ef39c4809b%3A0x65ff92d6c27bcd6f!2sHorlogerie%20Rais%20haithem!5e0!3m2!1sen!2stn!4v1766002957968!5m2!1sen!2stn"
                  width="100%"
                  height="100%"
                  style={{ border: 0 }}
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  title="Localisation de La Gravure Moderne"
                />
                <div className="absolute bottom-4 left-4 right-4 flex justify-center">
                  <a
                    href="https://maps.google.com/?q=02+Rue+Mustapha+Mubarek+bab+bhar+tunis"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-6 py-3 bg-white text-gray-800 font-semibold rounded-lg shadow-lg hover:shadow-xl transition-shadow flex items-center"
                  >
                    <MapPin className="w-5 h-5 mr-2" />
                    Itinéraire Google Maps
                  </a>
                </div>
              </div>
            </div>

            {/* Informations pratiques */}
            <div className="bg-white rounded-2xl shadow-lg border border-gray-200 p-6">
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Informations pratiques
              </h3>
              <div className="space-y-4">
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-emerald-700 font-bold">✓</span>
                  </div>
                  <p className="text-gray-700">
                    Parking gratuit disponible sur place
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-emerald-700 font-bold">✓</span>
                  </div>
                  <p className="text-gray-700">
                    Accessible en transports en commun
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-emerald-700 font-bold">✓</span>
                  </div>
                  <p className="text-gray-700">
                    Accueil professionnel sur rendez-vous
                  </p>
                </div>
                <div className="flex items-start">
                  <div className="w-8 h-8 bg-emerald-100 rounded-full flex items-center justify-center mr-3 flex-shrink-0">
                    <span className="text-emerald-700 font-bold">✓</span>
                  </div>
                  <p className="text-gray-700">Devis gratuit en 24h</p>
                </div>
              </div>
            </div>

            {/* Contact rapide */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl border border-emerald-200 p-6 text-center">
              <h3 className="text-lg font-bold text-gray-900 mb-3">
                Besoin d&apos;un devis ?
              </h3>
              <p className="text-gray-600 mb-4 text-sm">
                Envoyez-nous vos spécifications par email pour recevoir un devis
                personnalisé sous 24h
              </p>
              <a
                href="mailto:gravure-moderne@gmail.com?subject=Demande%20de%20devis&body=Bonjour,%0D%0A%0D%0AJe%20souhaiterais%20obtenir%20un%20devis%20pour%20:%0D%0A%0D%0A-%20Type%20de%20tampon%20:%0D%0A-%20Dimensions%20:%0D%0A-%20Quantité%20:%0D%0A-%20Délai%20souhaité%20:%0D%0A%0D%0AMerci%20de%20me%20recontacter.%0D%0A%0D%0ACordialement,"
                className="inline-flex items-center px-6 py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors"
              >
                <Mail className="w-5 h-5 mr-2" />
                Demander un devis par email
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Footer contact */}
      <div className="bg-white border-t border-gray-200 py-8">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center">
            <h3 className="text-2xl font-bold text-gray-900 mb-4">
              La Gravure Moderne - Depuis 1975
            </h3>
            <p className="text-gray-600 mb-6 max-w-2xl mx-auto">
              Votre partenaire de confiance pour tous vos besoins en tampons
              professionnels et gravure sur mesure
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <a
                href="tel:71717171"
                className="px-6 py-3 bg-emerald-600 text-white font-semibold rounded-lg hover:bg-emerald-700 transition-colors flex items-center"
              >
                <Phone className="w-5 h-5 mr-2" />
                71 717 171
              </a>
              <a
                href="mailto:gravure-moderne@gmail.com"
                className="px-6 py-3 bg-white border-2 border-emerald-600 text-emerald-600 font-semibold rounded-lg hover:bg-emerald-50 transition-colors flex items-center"
              >
                <Mail className="w-5 h-5 mr-2" />
                gravure-moderne@gmail.com
              </a>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        @keyframes fade-in {
          from {
            opacity: 0;
            transform: translateY(20px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-fade-in {
          animation: fade-in 0.3s ease-out;
        }
      `}</style>
    </div>
  );
}
