// data/products.ts
export interface Product {
  id: number;
  name: string;
  description: string;
  price: number;
  category: string;
  subcategory?: string;
  image: string;
  slug: string;
  features: string[];
  specifications: {
    material: string;
    dimensions: string;
    weight: string;
    deliveryTime: string;
  };
}

export const products: Product[] = [
  {
    id: 1,
    name: "Tampon Automatique Printy 4913",
    description: "Tampon automatique professionnel avec support en métal",
    price: 45,
    category: "tampons-trodat",
    subcategory: "automatique",
    image: "/images/products/printy_4913.jpg",
    slug: "tampon-automatique-printy-4913",
    features: [
      "Encreur intégré",
      "Support métal durable",
      "Personnalisation gratuite",
    ],
    specifications: {
      material: "Plastique ABS et métal",
      dimensions: "45x25x30 mm",
      weight: "80g",
      deliveryTime: "24-48h",
    },
  },
  {
    id: 2,
    name: "Tampon en Cuivre Artisanal",
    description: "Gravure sur cuivre pour une précision exceptionnelle",
    price: 65,
    category: "tampons-cuivre",
    image: "/images/products/tampons_en_cuivre_1.jpeg",
    slug: "tampon-cuivre-artisanal",
    features: [
      "Gravure manuelle",
      "Durabilité extrême",
      "Précision micron",
      "Finition soignée",
    ],
    specifications: {
      material: "Cuivre massif",
      dimensions: "40x30x20 mm",
      weight: "120g",
      deliveryTime: "3-5 jours",
    },
  },
  {
    id: 3,
    name: "Tampon Plexiglas Moderne",
    description: "Design transparent élégant pour bureau professionnel",
    price: 55,
    category: "plexiglass",
    image: "/images/products/4817_rip.jpg",
    slug: "tampon-plexiglas-moderne",
    features: [
      "Transparence élégante",
      "Design contemporain",
      "Léger et pratique",
      "Personnalisation totale",
    ],
    specifications: {
      material: "Plexiglas PMMA",
      dimensions: "50x35x15 mm",
      weight: "60g",
      deliveryTime: "2-3 jours",
    },
  },
  {
    id: 4,
    name: "Tampon en Bois Traditionnel",
    description: "Tampon en bois avec poignée ergonomique",
    price: 35,
    category: "tampons-bois",
    image: "/images/products/bois_rec.jpg",
    slug: "tampon-bois-traditionnel",
    features: [
      "Bois de hêtre",
      "Poignée ergonomique",
      "Style traditionnel",
      "Prix économique",
    ],
    specifications: {
      material: "Bois de hêtre",
      dimensions: "60x40x30 mm",
      weight: "90g",
      deliveryTime: "2-4 jours",
    },
  },
  {
    id: 5,
    name: "Tampon Dateur Automatique",
    description: "Pour dater vos documents avec réglage facile",
    price: 50,
    category: "tampons-trodat",
    subcategory: "dateur",
    image: "/images/products/trodat_simple_dateur.webp",
    slug: "tampon-dateur-automatique",
    features: [
      "Réglage manuel facile",
      "Changement de date rapide",
      "Encreur intégré",
      "Usage quotidien",
    ],
    specifications: {
      material: "Plastique ABS",
      dimensions: "55x40x25 mm",
      weight: "85g",
      deliveryTime: "24-48h",
    },
  },
  {
    id: 6,
    name: "Tampon Signature Personnalisé",
    description: "Votre signature gravée pour validation rapide",
    price: 75,
    category: "autres",
    image: "/images/products/signature.jpg",
    slug: "tampon-signature-personnalise",
    features: [
      "Signature exacte",
      "Validation rapide",
      "Sécurité accrue",
      "Gravure précise",
    ],
    specifications: {
      material: "Caoutchouc naturel",
      dimensions: "45x25x20 mm",
      weight: "70g",
      deliveryTime: "3-5 jours",
    },
  },
  {
    id: 7,
    name: "Tampon Logo Entreprise",
    description: "Logo de votre entreprise gravé avec précision",
    price: 80,
    category: "autres",
    image: "/images/products/printy_4910.jpg",
    slug: "tampon-logo-entreprise",
    features: [
      "Reproduction fidèle",
      "Couleurs disponibles",
      "Multi-usage",
      "Image professionnelle",
    ],
    specifications: {
      material: "Caoutchouc polymère",
      dimensions: "50x50x25 mm",
      weight: "95g",
      deliveryTime: "4-6 jours",
    },
  },
  {
    id: 8,
    name: "Tampon Adresse Professionnel",
    description: "Votre adresse complète pour l'expédition",
    price: 40,
    category: "tampons-trodat",
    subcategory: "professionnel",
    image: "/images/products/p_4724.jpg",
    slug: "tampon-adresse-professionnel",
    features: [
      "Adresse complète",
      "Lecture claire",
      "Encre longue durée",
      "Format standard",
    ],
    specifications: {
      material: "Plastique ABS",
      dimensions: "70x35x30 mm",
      weight: "100g",
      deliveryTime: "2-3 jours",
    },
  },
  {
    id: 9,
    name: "Tampon Numérique",
    description: "Tampon avec numérotation automatique",
    price: 70,
    category: "tampons-trodat",
    subcategory: "numerique",
    image: "/images/products/numerator.avif",
    slug: "tampon-numerique",
    features: [
      "Numérotation automatique",
      "Réinitialisation facile",
      "Compteur intégré",
      "Précision digitale",
    ],
    specifications: {
      material: "Plastique et métal",
      dimensions: "60x40x35 mm",
      weight: "110g",
      deliveryTime: "5-7 jours",
    },
  },
];
