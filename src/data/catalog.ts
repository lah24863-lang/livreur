export interface Category {
  slug: string;
  title: string;
  description: string;
  emoji: string;
  accent: string;
}

export interface Restaurant {
  slug: string;
  name: string;
  description: string;
  location: string;
  categorySlug: string;
  cover: string;
  products: string[];
}

export interface Product {
  slug: string;
  title: string;
  description: string;
  restaurantSlug: string;
  categorySlug: string;
  image: string;
  featured?: boolean;
}

export interface Area {
  slug: string;
  name: string;
  description: string;
  subtitle: string;
}

export interface BlogPost {
  slug: string;
  title: string;
  description: string;
  category: string;
  readingTime: string;
}

export interface ServiceHighlight {
  slug: string;
  title: string;
  description: string;
  badge: string;
  href: string;
  isExternal?: boolean;
}

export interface FaqItem {
  question: string;
  answer: string;
}

export const categories: Category[] = [
  {
    slug: "food",
    title: "Restaurants",
    description: "Fast food, burger, pizza et plats livrés rapidement.",
    emoji: "🍔",
    accent: "from-orange-500 to-red-500",
  },
  {
    slug: "pharmacy",
    title: "Pharmacies",
    description: "Médicaments, soins et produits de première nécessité.",
    emoji: "💊",
    accent: "from-emerald-500 to-teal-500",
  },
  {
    slug: "supermarket",
    title: "Supermarchés",
    description: "Courses quotidiennes, boissons et produits du quotidien.",
    emoji: "🛒",
    accent: "from-sky-500 to-blue-500",
  },
  {
    slug: "flowers",
    title: "Fleurs",
    description: "Bouquets, plantes et surprises pour chaque occasion.",
    emoji: "🌸",
    accent: "from-pink-500 to-rose-500",
  },
  {
    slug: "bakery",
    title: "Boulangerie",
    description: "Pains frais, gâteaux et douceurs du matin.",
    emoji: "🥐",
    accent: "from-amber-500 to-yellow-500",
  },
  {
    slug: "shopping",
    title: "Shopping",
    description: "Achats locaux, gadgets et essentiels à domicile.",
    emoji: "🛍️",
    accent: "from-violet-500 to-fuchsia-500",
  },
];

export const restaurants: Restaurant[] = [
  {
    slug: "mcdonalds",
    name: "McDonald's Marrakech",
    description: "Burgers, wraps et menus rapides disponibles en livraison.",
    location: "Guéliz",
    categorySlug: "food",
    cover: "/placeholder.svg",
    products: ["big-mac", "fries", "coca-cola"],
  },
  {
    slug: "kfc",
    name: "KFC Marrakech",
    description: "Poulet frit, buckets et accompagnements gourmands.",
    location: "Massira",
    categorySlug: "food",
    cover: "/placeholder.svg",
    products: ["bucket-classic", "twister", "coffee"],
  },
  {
    slug: "burger-king",
    name: "Burger King",
    description: "Whoppers, frites et menus rapides pour les repas du jour.",
    location: "Daoudiate",
    categorySlug: "food",
    cover: "/placeholder.svg",
    products: ["whopper", "chicken-fries", "water"],
  },
  {
    slug: "pharmacie-centrale",
    name: "Pharmacie Centrale",
    description: "Livraison de médicaments et conseils de proximité.",
    location: "Hivernage",
    categorySlug: "pharmacy",
    cover: "/placeholder.svg",
    products: ["paracetamol", "vitamins", "gel-hydroalcoolique"],
  },
];

export const products: Product[] = [
  {
    slug: "big-mac",
    title: "Big Mac",
    description: "Le burger iconique avec salade, oignon et sauce signature.",
    restaurantSlug: "mcdonalds",
    categorySlug: "food",
    image: "/placeholder.svg",
    featured: true,
  },
  {
    slug: "fries",
    title: "Frites",
    description: "Frites croustillantes servies chaudes.",
    restaurantSlug: "mcdonalds",
    categorySlug: "food",
    image: "/placeholder.svg",
  },
  {
    slug: "coca-cola",
    title: "Coca-Cola",
    description: "Boisson fraîche pour accompagner votre repas.",
    restaurantSlug: "mcdonalds",
    categorySlug: "food",
    image: "/placeholder.svg",
  },
  {
    slug: "bucket-classic",
    title: "Bucket Classic",
    description: "Un repas complet pour les grands appétits.",
    restaurantSlug: "kfc",
    categorySlug: "food",
    image: "/placeholder.svg",
    featured: true,
  },
  {
    slug: "twister",
    title: "Twister",
    description: "Wrap croustillant en version gourmande.",
    restaurantSlug: "kfc",
    categorySlug: "food",
    image: "/placeholder.svg",
  },
  {
    slug: "coffee",
    title: "Café noir",
    description: "Boisson chaude à emporter ou à livrer.",
    restaurantSlug: "kfc",
    categorySlug: "food",
    image: "/placeholder.svg",
  },
  {
    slug: "whopper",
    title: "Whopper",
    description: "Burger savoureux au goût authentique.",
    restaurantSlug: "burger-king",
    categorySlug: "food",
    image: "/placeholder.svg",
    featured: true,
  },
  {
    slug: "chicken-fries",
    title: "Chicken Fries",
    description: "Bâtonnets de poulet croustillants avec sauce.",
    restaurantSlug: "burger-king",
    categorySlug: "food",
    image: "/placeholder.svg",
  },
  {
    slug: "water",
    title: "Eau plate",
    description: "Boisson simple et hydratante.",
    restaurantSlug: "burger-king",
    categorySlug: "food",
    image: "/placeholder.svg",
  },
  {
    slug: "paracetamol",
    title: "Paracétamol",
    description: "Traitement symptomatique rapide et pratique.",
    restaurantSlug: "pharmacie-centrale",
    categorySlug: "pharmacy",
    image: "/placeholder.svg",
  },
  {
    slug: "vitamins",
    title: "Vitamines",
    description: "Compléments alimentaires à consommer selon les conseils.",
    restaurantSlug: "pharmacie-centrale",
    categorySlug: "pharmacy",
    image: "/placeholder.svg",
  },
  {
    slug: "gel-hydroalcoolique",
    title: "Gel hydroalcoolique",
    description: "Protection essentielle pour tous les déplacements.",
    restaurantSlug: "pharmacie-centrale",
    categorySlug: "pharmacy",
    image: "/placeholder.svg",
  },
];

export const areas: Area[] = [
  {
    slug: "gueliz",
    name: "Guéliz",
    description: "Centre dynamique avec de nombreux restaurants et boutiques.",
    subtitle: "Livraison rapide dans le cœur de la ville",
  },
  {
    slug: "massira",
    name: "Massira",
    description: "Quartier résidentiel et très actif pour les courses du quotidien.",
    subtitle: "Livraison facile et rapide",
  },
  {
    slug: "daoudiate",
    name: "Daoudiate",
    description: "Zone pratique pour les livraisons de proximité.",
    subtitle: "Service partout dans le quartier",
  },
];

export const blogPosts: BlogPost[] = [
  {
    slug: "best-burger-marrakech",
    title: "Les meilleurs burgers à livrer à Marrakech",
    description: "Découvrez les adresses incontournables pour une livraison rapide.",
    category: "Restaurants",
    readingTime: "4 min",
  },
  {
    slug: "pharmacie-urgence-marrakech",
    title: "Livrer une pharmacie rapidement à Marrakech",
    description: "Un guide simple pour commander vos essentiels en quelques minutes.",
    category: "Santé",
    readingTime: "3 min",
  },
];

export const serviceHighlights: ServiceHighlight[] = [
  {
    slug: "mcdonalds",
    title: "McDonald's Marrakech",
    description: "Burgers et menus préférés livrés rapidement chez vous 24h/24.",
    badge: "Fast food",
    href: "/restaurants/mcdonalds",
  },
  {
    slug: "kfc",
    title: "KFC Marrakech",
    description: "Poulet croustillant, buckets et accompagnements livrés à domicile.",
    badge: "Popular",
    href: "/restaurants/kfc",
  },
  {
    slug: "amoud",
    title: "Amoud",
    description: "Pâtisseries, pains frais et douceurs pour tous les moments.",
    badge: "Boulangerie",
    href: "/restaurants/burger-king",
  },
  {
    slug: "crusty",
    title: "Crusty",
    description: "Le meilleur du croustillant avec une livraison rapide et simple.",
    badge: "Snack",
    href: "/restaurants/burger-king",
  },
  {
    slug: "pizza-hut",
    title: "Pizza Hut",
    description: "Pizzas, menus et offres spéciales livrés à Marrakech.",
    badge: "Pizza",
    href: "/restaurants/burger-king",
  },
  {
    slug: "otacos",
    title: "O'Tacos",
    description: "Tacos personnalisables, menus et boissons à livrer rapidement.",
    badge: "Tacos",
    href: "/restaurants/burger-king",
  },
  {
    slug: "courses",
    title: "Livraison Courses",
    description: "Courses du quotidien et produits frais à domicile.",
    badge: "Courses",
    href: "https://wa.me/212708561113?text=Bonjour%20je%20souhaite%20commander%20des%20courses%20a%20Marrakech",
    isExternal: true,
  },
  {
    slug: "shawarma",
    title: "Shawarma Al Agha",
    description: "Shawarmas, burgers et falafels livrés à votre porte.",
    badge: "Street food",
    href: "https://wa.me/212708561113?text=Bonjour%20je%20souhaite%20commander%20chez%20Shawrma%20Al%20Agha%20a%20Marrakech",
    isExternal: true,
  },
  {
    slug: "little-mama",
    title: "Little Mama",
    description: "Pâtes fraîches, pizzas italiennes et antipasti faits maison.",
    badge: "Italien",
    href: "https://wa.me/212708561113?text=Bonjour%20je%20souhaite%20commander%20chez%20Little%20Mamma%20Marrakech",
    isExternal: true,
  },
  {
    slug: "flowers",
    title: "Fleurs & Cadeaux",
    description: "Bouquets frais et surprises pour vos proches à Marrakech.",
    badge: "Cadeaux",
    href: "https://wa.me/212708561113?text=Bonjour%20je%20souhaite%20commander%20des%20fleurs%20ou%20un%20cadeau%20a%20Marrakech",
    isExternal: true,
  },
];

export const trustPoints = [
  "Livraison express en moins de 45 minutes",
  "Service multi-services à Marrakech",
  "Suivi simple via WhatsApp",
  "Disponibilité 24h/24 et 7j/7",
];

export const faqItems: FaqItem[] = [
  {
    question: "Comment passer votre commande ?",
    answer: "Vous commandez directement via WhatsApp en quelques clics ou en envoyant votre demande au numéro de livraison.",
  },
  {
    question: "Quelles zones sont couvertes ?",
    answer: "Nous livrons dans les quartiers principaux de Marrakech, notamment Guéliz, l'Hivernage, la Médina, l'Agdal, Massira et la Palmeraie.",
  },
  {
    question: "Livrez-vous en dehors du centre-ville ?",
    answer: "Oui, nous couvrons aussi les zones résidentielles et périphériques selon la disponibilité du service.",
  },
  {
    question: "Quels sont les délais ?",
    answer: "Les délais sont généralement inférieurs à 45 minutes dans Marrakech selon la zone et l'heure.",
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find((category) => category.slug === slug);
}

export function getRestaurantBySlug(slug: string) {
  return restaurants.find((restaurant) => restaurant.slug === slug);
}

export function getProductBySlug(slug: string) {
  return products.find((product) => product.slug === slug);
}

export function getAreaBySlug(slug: string) {
  return areas.find((area) => area.slug === slug);
}

export function getProductsByRestaurant(slug: string) {
  return products.filter((product) => product.restaurantSlug === slug);
}

export function getFeaturedProducts() {
  return products.filter((product) => product.featured);
}

export function getSearchResults(query: string) {
  const normalized = query.toLowerCase();
  if (!normalized) {
    return [];
  }

  return [
    ...restaurants.filter((restaurant) =>
      restaurant.name.toLowerCase().includes(normalized) ||
      restaurant.description.toLowerCase().includes(normalized)
    ),
    ...products.filter((product) =>
      product.title.toLowerCase().includes(normalized) ||
      product.description.toLowerCase().includes(normalized)
    ),
    ...categories.filter((category) =>
      category.title.toLowerCase().includes(normalized) ||
      category.description.toLowerCase().includes(normalized)
    ),
  ];
}
