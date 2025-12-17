import Image from "next/image";
import Link from "next/link";
import {
  Check,
  Award,
  Users,
  Clock,
  Shield,
  Target,
  Gem,
  Wrench,
  Heart,
  Star,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import ClientLogos from "../../components/ClientLogos";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-gray-50 to-gray-100">
      {/* Hero Section */}
      <section className="relative py-20 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-emerald-600/10 to-teal-600/10" />
        <div className="max-w-7xl mx-auto px-4 relative">
          <div className="text-center mb-12">
            <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              La Gravure Moderne
            </h1>
            <div className="inline-flex items-center justify-center px-4 py-2 bg-emerald-100 text-emerald-800 rounded-full text-sm font-medium mb-6">
              <span className="w-2 h-2 bg-emerald-500 rounded-full mr-2"></span>
              Expert en gravure depuis 1975
            </div>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Entreprise familiale spécialisée dans la gravure de tampons haut
              de gamme, alliant tradition artisanale et technologies modernes.
            </p>
          </div>

          {/* Stats Section */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-16">
            <div className="bg-white rounded-xl p-6 text-center border border-emerald-100 shadow-sm">
              <div className="text-3xl font-bold text-emerald-700 mb-2">
                1975
              </div>
              <div className="text-sm text-gray-600">Année de création</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center border border-emerald-100 shadow-sm">
              <div className="text-3xl font-bold text-emerald-700 mb-2">
                48+
              </div>
              <div className="text-sm text-gray-600">Ans d'expérience</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center border border-emerald-100 shadow-sm">
              <div className="text-3xl font-bold text-emerald-700 mb-2">7</div>
              <div className="text-sm text-gray-600">Artisans experts</div>
            </div>
            <div className="bg-white rounded-xl p-6 text-center border border-emerald-100 shadow-sm">
              <div className="text-3xl font-bold text-emerald-700 mb-2">
                5000+
              </div>
              <div className="text-sm text-gray-600">Clients satisfaits</div>
            </div>
          </div>
        </div>
      </section>

      {/* Histoire et Mission */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Notre Histoire
              </h2>
              <div className="space-y-4 text-gray-600">
                <p>
                  Fondée en 1975, La Gravure Moderne est née de la passion d'un
                  artisan pour le travail minutieux du métal et du cuivre. Ce
                  qui a commencé comme un petit atelier familial est rapidement
                  devenu une référence dans le domaine de la gravure
                  professionnelle en Tunisie.
                </p>
                <p>
                  Au fil des décennies, nous avons su adapter notre savoir-faire
                  ancestral aux technologies modernes, tout en conservant
                  l'exigence de qualité qui fait notre réputation. Notre
                  croissance a été guidée par un principe simple : chaque tampon
                  doit être une œuvre d'art fonctionnelle.
                </p>
                <p>
                  Aujourd'hui, nous sommes fiers de compter parmi nos clients
                  des ministères tunisiens et de grandes entreprises nationales,
                  qui nous font confiance pour leurs besoins en tampons
                  professionnels.
                </p>
              </div>
            </div>

            <div className="relative">
              <div className="bg-gradient-to-br from-emerald-50 to-teal-100 rounded-2xl p-8 border border-emerald-200">
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                  Notre Mission
                </h2>
                <div className="space-y-6">
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <Gem className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Excellence dans la qualité
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Chaque tampon est conçu et fabriqué avec des matériaux
                        de première qualité, contrôlé à chaque étape de
                        production pour garantir une durabilité exceptionnelle.
                      </p>
                    </div>
                  </div>
                  <div className="flex items-start">
                    <div className="w-10 h-10 bg-emerald-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                      <Heart className="w-5 h-5 text-emerald-600" />
                    </div>
                    <div>
                      <h3 className="text-lg font-semibold text-gray-900 mb-2">
                        Service client personnalisé
                      </h3>
                      <p className="text-gray-600 text-sm">
                        Nous accompagnons chaque client du conseil à la
                        livraison, en proposant des solutions adaptées à ses
                        besoins spécifiques et en garantissant une relation de
                        confiance durable.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Expertise Technique */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Notre Expertise Technique
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Maîtrise complète des techniques de gravure traditionnelles et
              modernes
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Gravure sur Métal */}
            <div className="group relative bg-white rounded-2xl p-8 border border-gray-200 hover:border-emerald-400 transition-all duration-300 hover:shadow-xl">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Wrench className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Gravure sur Métal
              </h3>
              <p className="text-gray-600 mb-4">
                Spécialistes de la gravure sur cuivre et autres métaux précieux,
                pour des tampons d'une précision et durabilité exceptionnelles.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-gray-700">
                  <Check className="w-4 h-4 text-emerald-500 mr-2" />
                  Cuivre massif
                </li>
                <li className="flex items-center text-sm text-gray-700">
                  <Check className="w-4 h-4 text-emerald-500 mr-2" />
                  Précision micronique
                </li>
                <li className="flex items-center text-sm text-gray-700">
                  <Check className="w-4 h-4 text-emerald-500 mr-2" />
                  Gravure manuelle experte
                </li>
              </ul>
            </div>

            {/* Matériaux Variés */}
            <div className="group relative bg-white rounded-2xl p-8 border border-gray-200 hover:border-emerald-400 transition-all duration-300 hover:shadow-xl">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Target className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Matériaux de Qualité
              </h3>
              <p className="text-gray-600 mb-4">
                Nous travaillons une large gamme de matériaux pour répondre à
                tous les besoins et budgets.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-gray-700">
                  <Check className="w-4 h-4 text-emerald-500 mr-2" />
                  Cuivre traditionnel
                </li>
                <li className="flex items-center text-sm text-gray-700">
                  <Check className="w-4 h-4 text-emerald-500 mr-2" />
                  Plexiglas moderne
                </li>
                <li className="flex items-center text-sm text-gray-700">
                  <Check className="w-4 h-4 text-emerald-500 mr-2" />
                  Bois massif
                </li>
                <li className="flex items-center text-sm text-gray-700">
                  <Check className="w-4 h-4 text-emerald-500 mr-2" />
                  Plastique technique
                </li>
              </ul>
            </div>

            {/* Équipe Artisanale */}
            <div className="group relative bg-white rounded-2xl p-8 border border-gray-200 hover:border-emerald-400 transition-all duration-300 hover:shadow-xl">
              <div className="w-16 h-16 bg-gradient-to-br from-emerald-100 to-teal-100 rounded-xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform duration-300">
                <Users className="w-8 h-8 text-emerald-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-4">
                Équipe d&apos;Artisans
              </h3>
              <p className="text-gray-600 mb-4">
                7 artisans passionnés, formés aux techniques traditionnelles et
                modernes de gravure.
              </p>
              <ul className="space-y-2">
                <li className="flex items-center text-sm text-gray-700">
                  <Check className="w-4 h-4 text-emerald-500 mr-2" />
                  Formations continues
                </li>
                <li className="flex items-center text-sm text-gray-700">
                  <Check className="w-4 h-4 text-emerald-500 mr-2" />
                  Expérience moyenne: 15 ans
                </li>
                <li className="flex items-center text-sm text-gray-700">
                  <Check className="w-4 h-4 text-emerald-500 mr-2" />
                  Passion pour le détail
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Bande de Logos Clients */}
      <section className="py-12 bg-white border-y border-gray-200">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-8">
            <h3 className="text-2xl font-bold text-gray-900 mb-2">
              Ils Nous Font Confiance
            </h3>
            <p className="text-gray-600">
              Ministères tunisiens et grandes entreprises nationales
            </p>
          </div>
          <ClientLogos />
        </div>
      </section>

      {/* Normes et Garanties */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            <div>
              <h2 className="text-3xl font-bold text-gray-900 mb-6">
                Normes et Engagement Qualité
              </h2>
              <div className="space-y-6">
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Shield className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Contrôle Qualité Rigoureux
                    </h3>
                    <p className="text-gray-600">
                      Chaque tampon subit 3 contrôles qualité avant livraison :
                      matériaux, gravure et finition. Notre taux de satisfaction
                      client dépasse les 99%.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Award className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Normes Internationales
                    </h3>
                    <p className="text-gray-600">
                      Nos processus respectent les normes ISO 9001 pour la
                      gestion de la qualité et les normes environnementales pour
                      un développement durable.
                    </p>
                  </div>
                </div>
                <div className="flex items-start">
                  <div className="w-12 h-12 bg-emerald-100 rounded-lg flex items-center justify-center mr-4 flex-shrink-0">
                    <Clock className="w-6 h-6 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      Garantie 5 Ans
                    </h3>
                    <p className="text-gray-600">
                      Tous nos tampons bénéficient d&apos;une garantie de 5 ans
                      sur la gravure et les matériaux. Service après-vente
                      réactif sous 24h.
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Pourquoi Nous Choisir */}
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-8 border border-emerald-100">
              <h3 className="text-2xl font-bold text-gray-900 mb-6">
                Pourquoi Choisir La Gravure Moderne ?
              </h3>
              <ul className="space-y-4">
                {[
                  "Expertise de 48 ans en gravure",
                  "7 artisans formés en permanence",
                  "Matériaux de première qualité",
                  "Techniques traditionnelles et modernes",
                  "Service personnalisé sur mesure",
                  "Délais de livraison respectés",
                  "Garantie 5 ans sur tous les produits",
                  "Partenariat avec des institutions nationales",
                ].map((item, index) => (
                  <li key={index} className="flex items-center">
                    <div className="w-6 h-6 bg-emerald-100 rounded-full flex items-center justify-center mr-3">
                      <Check className="w-3 h-3 text-emerald-600" />
                    </div>
                    <span className="text-gray-700">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Coordonnées et Contact */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">
              Contactez-Nous
            </h2>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Notre équipe est à votre disposition pour discuter de votre projet
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <MapPin className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Adresse</h3>
              <p className="text-gray-600 text-sm">
                [Votre adresse complète]
                <br />
                Tunis, Tunisie
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Phone className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Téléphone</h3>
              <p className="text-gray-600 text-sm">
                [Votre numéro de téléphone]
                <br />
                Lundi - Vendredi: 8h - 18h
              </p>
            </div>

            <div className="text-center">
              <div className="w-12 h-12 bg-emerald-100 rounded-full flex items-center justify-center mx-auto mb-4">
                <Mail className="w-6 h-6 text-emerald-600" />
              </div>
              <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
              <p className="text-gray-600 text-sm">
                [Votre adresse email]
                <br />
                Réponse sous 24h
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 bg-gradient-to-r from-emerald-600 to-teal-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-3xl font-bold text-white mb-4">
            Prêt à concrétiser votre projet ?
          </h2>
          <p className="text-emerald-100 mb-8 text-lg">
            Contactez-nous pour un devis personnalisé ou visitez notre catalogue
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="px-8 py-3 bg-white text-emerald-700 font-semibold rounded-lg hover:bg-gray-100 transition-all duration-300 hover:scale-105 shadow-lg"
            >
              Demander un devis
            </Link>
            <Link
              href="/catalog"
              className="px-8 py-3 bg-transparent border-2 border-white text-white font-semibold rounded-lg hover:bg-white/10 transition-all duration-300 hover:scale-105"
            >
              Voir le catalogue
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
