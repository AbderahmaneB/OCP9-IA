# FishEye

Site web accessible pour une plateforme de photographes freelance, permettant de consulter leurs profils et portfolios.

Projet réalisé dans le cadre de la formation Développeur Web d'OpenClassrooms (Projet 9).

## Prérequis

- [Node.js](https://nodejs.org/) (v18 ou supérieur)
- npm

## Installation

1. Cloner le dépôt : `git clone https://github.com/Mawabaca/OCP9-IA.git` puis `cd OCP9-IA`
2. Installer les dépendances : `npm install`
3. Initialiser la base de données : `npx prisma migrate dev`
4. Insérer les données de démonstration : `npx prisma db seed`

## Lancement

Démarrer le serveur de développement : `npm run dev`

Ouvrir [http://localhost:3000](http://localhost:3000) dans le navigateur.

## Technologies

- [Next.js](https://nextjs.org/) 16
- [React](https://react.dev/) 19
- [Prisma](https://www.prisma.io/) (SQLite)
