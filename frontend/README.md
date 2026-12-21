# BacRepère — Frontend

Application web de BacRepère développée avec React, TypeScript et Vite.

## Prérequis

- Node.js
- npm

## Installation

```bash
npm install
```

## Configuration

Initialiser les variables d'environnement :

```bash
cp .env.example .env
```

Renseigner les valeurs nécessaires dans le fichier .env.

Cette variable définit l'URL de base de l'API backend.

## Développement

```bash
npm run dev
```

L'application sera accessible à l'adresse indiquée par Vite, généralement :

http://localhost:5173

## Build de production

```bash
npm run build
```

Cette commande génère les fichiers optimisés pour la production dans le dossier `dist/`.

## Vérification du build

```bash
npm run preview
```

Cette commande permet de tester localement le build de production.

## Technologies

- React
- TypeScript
- Vite
- Tailwind CSS
- React Router