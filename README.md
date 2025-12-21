# 🍿 PasTrèsNetflix

**PasTrèsNetflix** est une application web moderne de découverte de films, inspirée par les géants du streaming. Ce projet a été réalisé dans le cadre d'un devoir académique pour démontrer la maîtrise des dernières technologies web.

🔗 **Démo en ligne** : [https://tmdb-pas-tres-nerflix-oku8.vercel.app/](https://tmdb-pas-tres-nerflix-oku8.vercel.app/)

---

## 🚀 Fonctionnalités Clés

- **Catalogue Dynamique** : Exploration de milliers de films via l'API [The Movie Database (TMDb)](https://www.themoviedb.org/).
- **Interface Moderne** : Design épuré, "Dark Mode" immersif et animations fluides.
- **Responsive Design** : Expérience optimisée pour mobiles, tablettes et ordinateurs.
- **Navigation Fluide** : Système de routage dynamique avec Next.js (pages de détails de films).
- **Performance** : Utilisation du rendu côté serveur (SSR) et statique (SSG) pour une rapidité maximale.

---

## 🛠️ Stack Technique

Ce projet utilise les technologies les plus récentes de l'écosystème React :

- **Framework** : [Next.js 16](https://nextjs.org/) (App Router & Server Components)
- **Langage** : [TypeScript](https://www.typescriptlang.org/) (Typage strict)
- **Styles** : [Tailwind CSS](https://tailwindcss.com/) (Utility-first CSS)
- **Icônes** : [React Icons](https://react-icons.github.io/react-icons/)
- **Déploiement** : [Vercel](https://vercel.com/)

---

## 📦 Installation et Lancement Local

Pour tester le projet sur votre machine, suivez ces étapes :

### 1. Cloner le dépôt
```bash
git clone https://github.com/MKSOW/TMDB-PAS-TRES-NERFLIX.git
cd TMDB-PAS-TRES-NERFLIX
```

### 2. Installer les dépendances
```bash
npm install
```

### 3. Configuration de l'environnement
Créez un fichier `.env.local` à la racine du projet et ajoutez vos clés API TMDb :

```env
# Clé API (v3 auth)
NEXT_PUBLIC_TMDB_API_KEY=votre_cle_api_ici

# URL de base de l'API (Attention au /3 à la fin)
NEXT_PUBLIC_TMDB_API_BASE_URL=https://api.themoviedb.org/3

# URL de base pour les images
NEXT_PUBLIC_TMDB_IMAGE_BASE_URL=https://image.tmdb.org/t/p/
```

### 4. Lancer le serveur de développement
```bash
npm run dev
```

Ouvrez [http://localhost:3000](http://localhost:3000) dans votre navigateur pour voir le résultat.

---

## 📂 Structure du Projet

- `src/app/` : Pages et routes de l'application (Next.js App Router).
  - `page.tsx` : Page d'accueil.
  - `movies/[id]/page.tsx` : Page de détail d'un film (dynamique).
- `src/components/` : Composants Réutilisables (Header, Hero, MovieGrid, etc.).
- `src/lib/` : Utilitaires et fonctions d'appel API (tmdb.ts).

---

## 🎓 Auteur

Projet réalisé par **Mamadou**.
MDS-M1 - Développement Web Avancé.
