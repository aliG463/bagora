import { Product } from '../models/product.model';

export const PRODUCTS: Product[] = [
  {
    id: 'mila-cuir',
    name: 'Mila — Sac porté épaule',
    category: 'Sacs à main',
    price: 89,
    previousPrice: 119,
    image: 'https://images.unsplash.com/photo-1584917865442-de89df76afd3?auto=format&fit=crop&w=900&h=1050&q=85',
    imageAlt: 'Sac à main élégant en cuir brun posé sur un fond clair',
    description:
      'La silhouette essentielle du quotidien. Mila accueille vos indispensables dans un cuir souple au toucher naturel, avec une poche intérieure facile d’accès.',
    color: 'Cognac',
    badge: 'Bestseller',
    rating: 4.9,
    reviewCount: 48,
    featured: true
  },
  {
    id: 'sac-dos-nomade',
    name: 'Nomade — Sac à dos',
    category: 'Sacs à dos',
    price: 74,
    image: 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=900&h=1050&q=85',
    imageAlt: 'Sac à dos pratique conçu pour les déplacements',
    description:
      'Pensé pour les journées qui ne tiennent pas en place : une toile résistante, un compartiment rembourré et des bretelles confortables.',
    color: 'Olive',
    badge: 'Nouveau',
    rating: 4.8,
    reviewCount: 31,
    featured: true
  },
  {
    id: 'weekender-soleil',
    name: 'Soleil — Sac week-end',
    category: 'Voyage',
    price: 98,
    image: 'https://images.pexels.com/photos/6773814/pexels-photo-6773814.jpeg?auto=compress&cs=tinysrgb&w=900&h=1050&fit=crop',
    imageAlt: 'Sac week-end noir avec des anses écrues posé sur un canapé clair',
    description:
      'Le compagnon idéal des départs improvisés. Son grand compartiment et sa poche extérieure gardent vos essentiels bien organisés.',
    color: 'Noir et écru',
    rating: 4.7,
    reviewCount: 22,
    featured: true
  },
  {
    id: 'mini-lune',
    name: 'Lune — Mini sac bandoulière',
    category: 'Sacs à main',
    price: 62,
    image: 'https://images.unsplash.com/photo-1590874103328-eac38a683ce7?auto=format&fit=crop&w=900&h=1050&q=85',
    imageAlt: 'Sac à main tressé couleur corail avec bandoulière',
    description:
      'Petit format, grandes journées. Lune se porte près de soi et libère les mains grâce à sa bandoulière ajustable.',
    color: 'Noir',
    rating: 4.8,
    reviewCount: 19,
    featured: true
  },
  {
    id: 'urbain-atelier',
    name: 'Atelier — Sac à dos urbain',
    category: 'Sacs à dos',
    price: 82,
    image: 'https://images.unsplash.com/photo-1622560480654-d96214fdc887?auto=format&fit=crop&w=900&h=1050&q=85',
    imageAlt: 'Sac à dos urbain aux lignes épurées',
    description:
      'Une allure épurée et un intérieur malin avec une poche dédiée à votre ordinateur et de la place pour tout le reste.',
    color: 'Noir',
    rating: 4.6,
    reviewCount: 27
  },
  {
    id: 'valise-escale',
    name: 'Escale — Sac de voyage',
    category: 'Voyage',
    price: 115,
    image: 'https://images.pexels.com/photos/9391902/pexels-photo-9391902.jpeg?auto=compress&cs=tinysrgb&w=900&h=1050&fit=crop',
    imageAlt: 'Sac de voyage noir avec des sangles orange posé sur une table',
    description:
      'Un sac spacieux et léger pour partir l’esprit libre. Les poignées renforcées et la bandoulière amovible s’adaptent à votre voyage.',
    color: 'Terracotta',
    badge: 'Coup de cœur',
    rating: 4.9,
    reviewCount: 36
  },
  {
    id: 'pochette-iris',
    name: 'Iris — Portefeuille compact',
    category: 'Accessoires',
    price: 35,
    image: 'https://images.pexels.com/photos/7952556/pexels-photo-7952556.jpeg?auto=compress&cs=tinysrgb&w=900&h=1050&fit=crop',
    imageAlt: 'Portefeuilles et porte-cartes en cuir présentés en studio',
    description:
      'Un format compact pour garder cartes et essentiels bien rangés. Sa finition en cuir accompagne facilement vos déplacements.',
    color: 'Taupe',
    rating: 4.7,
    reviewCount: 14
  },
  {
    id: 'porte-cartes-solis',
    name: 'Solis — Porte-cartes en cuir',
    category: 'Accessoires',
    price: 29,
    image: 'https://images.pexels.com/photos/6444094/pexels-photo-6444094.jpeg?auto=compress&cs=tinysrgb&w=900&h=1050&fit=crop',
    imageAlt: 'Porte-cartes compacts en cuir présentés sur des socles blancs',
    description:
      'Le porte-cartes essentiel, pensé pour emporter vos cartes sans encombrer votre sac.',
    color: 'Multicolore',
    rating: 4.6,
    reviewCount: 11
  },
  {
    id: 'cabas-marin',
    name: 'Marin — Cabas du quotidien',
    category: 'Sacs à main',
    price: 69,
    image: 'https://images.unsplash.com/photo-1548036328-c9fa89d128fa?auto=format&fit=crop&w=900&h=1050&q=85',
    imageAlt: 'Cabas spacieux au style intemporel',
    description:
      'Le cabas généreux qui vous accompagne partout, du marché au bureau, avec une poche intérieure pour retrouver vos clés.',
    color: 'Naturel',
    rating: 4.8,
    reviewCount: 25
  }
];
