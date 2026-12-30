# Boutique React

Mini-boutique réalisée avec React et TypeScript.

## Installation

bash
npm install


## Lancement du projet

bash
npm run dev


## Fonctionnalités

- Affichage du catalogue
- Recherche de produits
- Filtre par catégorie
- Ajout au panier
- Retrait du panier
- Calcul automatique du total
- Compteur d'articles

## Comparaison Atelier 1 et Atelier 2

### 1. Affichage

Dans l'atelier 1, les fonctions afficherCatalogue()
et afficherPanier() étaient appelées pour mettre à jour
l'affichage.

Dans l'atelier 2, React met à jour automatiquement
les composants lorsque leur état change.

### 2. Fichiers identiques

Les fichiers types.ts, catalogue.ts, outils.ts
et panier.ts sont repris de l'atelier 1.

Ils contiennent les types, les données et les calculs
qui restent indépendants de l'affichage.

### 3. Avantage et difficulté

Avantage : React facilite la réutilisation des composants
et la mise à jour automatique de l'interface.

Difficulté : comprendre useState et le passage des props
entre les composants.