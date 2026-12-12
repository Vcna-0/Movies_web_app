# Frontend Mentor - Movies web app

Ma solution au challenge de __frontend mentor__.

![Logo](Front/src/assets/MovieIcon.svg) 

## Table des matières

- [Le projet](#le-projet)
  - [Installer et executer le projet](#installer-et-executer-le-projet)
  - [Contexte du projet](#contexte-du-projet)
  - [Fonctionnalités encore manquantes](#fonctionnalités-encore-manquantes)
  - [Éléments fournis pour la réalisation du projet](#éléments-fournis-pour-la-réalisation-du-projet)
  - [Fonts](#fonts)
- [Mon processus](#mon-processus)
  - [Outils et technologies utilisés](#outils-et-technologies-utilisés)
  - [Ressources utiles](#ressources-utiles)
- [Livrables](#livrables)
  - [Screenshots](#screenshots)
- [Auteur](#auteur)


## 🚀 Le projet

### Installer et executer le projet

1. Cloner le projet
2. `npm install` puis `npm run dev` dans les dossiers Front et Back
3. Renseigner les variables d’environnement.

| Variable | Fichier local | Service Render |
| --- | --- | --- |
| `TMDB_API_KEY` | `Back/.env` | Service Node.js |
| `VITE_APP_TMDB_IMAGE_ENDPOINT` | `Front/.env.local` | Site statique, `https://image.tmdb.org/t/p` |

### URL de l’API

| Environnement | `VITE_API_URL` |
| --- | --- |
| Développement local | Facultative, `http://localhost:3000` par défaut |
| Front et API hébergés séparément | URL publique du serveur Node.js, définie au build du front |

### Contexte du projet

Le challenge est de développer une application web de catalogue de films et de la rendre aussi proche que possible du design. 
L'utilisateur doit pouvoir :

- Naviguer entre les pages Accueil, Films, Séries TV et Favoris
- Ajouter/Supprimer des favoris pour tous les films et les séries TV
- Rechercher des émissions pertinentes sur toutes les pages
- Voir les états de survol de tous les éléments interactifs de la page
- Visualiser la mise en page optimale de l'application en fonction de la taille de l'écran de leur appareil
- __Bonus__ : Construire ce projet comme une application complète full-stack
- __Bonus__ : Creer un flux d'authentification

### Fonctionnalités encore manquantes

- Conteneurisation du projet avec Docker
- Déploiement  

### Éléments fournis pour la réalisation du projet

- Maquette figma pour l'authentification et la page d'accueil

### Fonts

La police du site est `Outfit Light`

## 🔨 Mon processus

### Outils et technologies utilisés

- Styled-components
- Typescript
- React
- React router
- React hook form
- Vite
- Axios

- Node.js
- Express
- MongoDB
- Mongoose
- Postman

- The movie database

### Ressources utiles

- [TMDB](https://www.themoviedb.org/?language=fr)

## 📚 Livrables

### Screenshots

<details>
  <summary>Desktop</summary>
  <p align="center">
    <img src="" alt=""/>
  </p>
  <p align="center">
    <img src="" alt=""/>
  </p>
</details>

<details>
  <summary>Tablette</summary>
  <p align="center">
    <img src="" alt=""/>
  </p>
  <p align="center">
    <img src="" alt=""/>
  </p>
</details>

<details>
  <summary>Mobile</summary>
  <p align="center">
    <img src="" alt=""/>
  </p>
  <p align="center">
    <img src="" alt=""/>
  </p>
</details>

## 👷 Auteur

- [Noëmie C](https://odymonie.netlify.app/)
