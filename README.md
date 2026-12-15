# Bagora

Bagora est une vitrine e-commerce de sacs à main, sacs à dos et sacs de voyage, réalisée avec Angular 21. Le projet comprend une page d’accueil, un catalogue filtrable, des fiches produit et un panier interactif alimenté par des données statiques.

## Démarrer le projet

```bash
npm install
npm start
```

Le serveur de développement est disponible sur `http://localhost:4200/`.

## Vérification

```bash
npm test
npm run build
```

Les produits sont définis dans `src/app/core/data/products.ts`. Le panier fonctionne côté interface, sans API de paiement ni persistance serveur.
