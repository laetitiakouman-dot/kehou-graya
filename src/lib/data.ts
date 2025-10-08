export const restaurants = [
  { 
    id: '1', 
    name: 'Maquis du Val', 
    description: 'Une expérience culinaire de rue ivoirienne authentique dans un cadre vibrant et animé. Célèbre pour son poisson grillé.',
    imageId: 'restaurant-1',
    cuisine: 'Grillades Ivoiriennes'
  },
  {
    id: '2',
    name: 'Chez Ambroise',
    description: 'Un lieu légendaire à Marcory connu pour ses fruits de mer exceptionnels et son ambiance nocturne animée.',
    imageId: 'restaurant-2',
    cuisine: 'Fruits de mer & Local'
  },
  {
    id: '3',
    name: 'Allocodrome de Cocody',
    description: 'La destination incontournable pour le meilleur Alloco d\'Abidjan. Un vrai goût de la culture de la street food ivoirienne.',
    imageId: 'restaurant-3',
    cuisine: 'Street Food'
  },
  {
    id: '4',
    name: 'La Case Ebène',
    description: 'Découvrez une gastronomie ivoirienne raffinée dans un cadre élégant. Parfait pour les occasions spéciales.',
    imageId: 'restaurant-4',
    cuisine: 'Haute Cuisine'
  }
];

export const dishes = [
  { id: '1', restaurantId: '1', name: 'Attiéké & Poisson Braisé', description: 'Semoule de manioc avec du tilapia grillé signature, servi avec un assortiment de légumes frais.', price: '8,000 CFA', imageId: 'dish-atieke' },
  { id: '2', restaurantId: '1', name: 'Poulet Braisé', description: 'Poulet grillé fumé mariné dans des épices locales. Servi avec de l\'Alloco ou des frites.', price: '7,500 CFA', imageId: 'dish-poulet-braise' },
  { id: '3', restaurantId: '2', name: 'Kedjenou de Poulet', description: 'Un ragoût de poulet savoureux cuit lentement dans une marmite scellée avec des légumes et des épices.', price: '9,000 CFA', imageId: 'dish-kedjenou' },
  { id: '4', restaurantId: '2', name: 'Soupe du Pêcheur', description: 'Une soupe de fruits de mer riche et copieuse, débordante de la prise fraîche du jour.', price: '12,000 CFA', imageId: 'dish-poisson-braise' },
  { id: '5', restaurantId: '3', name: 'Alloco & Oeufs', description: 'Bananes plantains frites dorées servies avec des œufs durs et une sauce épicée.', price: '2,500 CFA', imageId: 'dish-alloco' },
  { id: '6', restaurantId: '3', name: 'Garba', description: 'Le plat de rue ivoirien par excellence : de l\'attiéké accompagné de thon frit et d\'un mélange d\'oignons et de poivrons hachés.', price: '1,500 CFA', imageId: 'dish-garba' },
  { id: '7', restaurantId: '4', name: 'Foutou Banane & Sauce Graine', description: 'Banane plantain pilée servie avec une délicieuse et riche soupe de noix de palme.', price: '10,000 CFA', imageId: 'dish-foutou' },
  { id: '8', restaurantId: '4', name: 'Escargots à l\'Ivoirienne', description: 'Un délice d\'escargots géants sautés dans une sauce tomate épicée et aromatique.', price: '15,000 CFA', imageId: 'hero-1' },
];

export const subscriptions = [
    { 
        id: '1', 
        title: 'Solo Hebdo', 
        price: '25,000 CFA / sem',
        description: 'Parfait pour une personne pour savourer les saveurs ivoiriennes toute la semaine.',
        features: ['5 repas de votre choix', 'Livraison gratuite à Abidjan', 'Annulez à tout moment'],
        cta: 'Choisir ce plan',
        recommended: false,
    },
    { 
        id: '2', 
        title: 'Famille Mensuel', 
        price: '180,000 CFA / mois',
        description: 'Régalez toute la famille avec une variété de plats authentiques.',
        features: ['24 repas (à composer)', 'Créneaux de livraison prioritaires', 'Spéciaux mensuels exclusifs', '10% de réduction sur les commandes supplémentaires'],
        cta: 'Choisir ce plan',
        recommended: true,
    },
    { 
        id: '3', 
        title: 'Boîte Déjeuner Hebdo', 
        price: '30,000 CFA / sem',
        description: 'La solution idéale pour des déjeuners de travail délicieux et pratiques.',
        features: ['5 repas déjeuner sélectionnés', 'Livraison au bureau incluse', 'Nouveau menu chaque semaine'],
        cta: 'Choisir ce plan',
        recommended: false,
    }
];
