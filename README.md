# Portfolio — Orace EDJO

Portfolio professionnel Angular 19 + API NestJS/PostgreSQL, avec une partie publique
(vitrine) et une partie admin (`/admin`) protégée par JWT pour gérer les projets sans
toucher au code.

## Stack

- **Frontend** (`/`) : Angular 19 (standalone, signals, `@if`/`@for`), SCSS pur,
  responsive mobile-first.
- **Backend** (`/backend`) : NestJS + PostgreSQL, auth JWT, projets et fichiers image stockés
  dans la base (`bytea` pour les images).

## 1. Base PostgreSQL avec Neon

Le dépôt est lié au projet Neon `polished-resonance-54028396`. La CLI Neon garde ses
identifiants locaux dans `.env.local` à la racine, fichier ignoré par Git. Le backend
charge cette URL en priorité, puis les autres paramètres depuis `backend/.env`.
Depuis la racine du dépôt, connectez la CLI et actualisez les variables locales ainsi :

```bash
npm exec --yes --package=neon@latest -- neon login
npm exec --yes --package=neon@latest -- neon env pull
```

Au démarrage, TypeORM crée les tables nécessaires.

## 2. Configurer et lancer le backend

```bash
cd backend
cp .env.example .env
```

Renseignez dans `.env` :

- `DATABASE_URL` — l'URL PostgreSQL. Neon la fournit dans `.env.local`.
- `DATABASE_SSL` — `true` si votre hébergeur exige TLS, sinon `false` en local.
- `TYPEORM_SYNCHRONIZE` — `true` pour créer/mettre à jour automatiquement les tables.
- `JWT_SECRET` — une longue chaîne aléatoire (sert à signer les sessions admin).
- `ADMIN_EMAIL` / `ADMIN_PASSWORD` — les identifiants de connexion à `/admin` (utilisés
  une seule fois par le script de seed ci-dessous, pas stockés en clair en base).
- `CORS_ORIGIN` — l'URL du frontend (`http://localhost:4200` en dev).

Installez, créez le compte admin, puis lancez l'API :

```bash
npm install
npm run seed:admin   # crée/actualise le compte admin dans PostgreSQL à partir du .env
npm run start:dev    # API sur http://localhost:3000
```

Pour recréer le compte admin avec un nouveau mot de passe : changez `ADMIN_PASSWORD`
dans `.env` et relancez `npm run seed:admin`.

## 3. Lancer le frontend

Depuis la racine du dépôt :

```bash
npm install
npm start
```

L'application est disponible sur `http://localhost:4200`. Connectez-vous sur
`http://localhost:4200/admin/login` avec le compte admin créé à l'étape 2.

En développement, `src/environments/environment.ts` pointe déjà vers
`http://localhost:3000` (l'API locale) — rien à configurer pour tourner en local une
fois le backend lancé.

## 4. Importer les données de démarrage

Depuis le dashboard admin (`/admin`), cliquez sur **"Importer les données de départ"**
si la liste de projets est vide : cela insère les 10 projets de démarrage en base
(GazFacile, BeChat, oTrip, Kalltake, TonDi, Kimo, Vote Event, Espace Show+, Eranou,
Traffic IA). Les champs Play Store et GitHub sont volontairement vides ; complétez-les
ensuite via le formulaire d'édition de chaque projet. Ajoutez également une image de
couverture pour chaque projet depuis le formulaire (upload stocké dans PostgreSQL, 10 Mo max,
JPEG/PNG/WebP).

## 5. Reprendre les données de l'ancien MongoDB

Pour copier les projets, les comptes admin et les images GridFS existants, renseignez
`MONGODB_MIGRATION_URI` (source MongoDB) et `DATABASE_URL` (base PostgreSQL cible) dans
`backend/.env`, puis lancez depuis `backend/` :

```bash
npm run migrate:mongodb
```

La migration copie les identifiants et les hashes de mots de passe. Elle ne supprime pas
les données MongoDB. Lancez-la avant le seed admin et avant de diriger l'API de production
vers PostgreSQL.

## 6. Build de production

**Frontend** :

```bash
npm run build
```

Le résultat est généré dans `dist/portfolio/browser`.

**Backend** :

```bash
cd backend
npm run build
npm start   # sert dist/main.js
```

## 7. Déploiement

Le frontend (statique) et le backend (serveur Node persistant) se déploient
séparément :

- **Frontend sur Netlify** :
  1. Connecter le dépôt Git à Netlify (ou déployer manuellement `dist/portfolio/browser`).
  2. Build command : `npm run build` — Publish directory : `dist/portfolio/browser`.
  3. Le fichier `public/_redirects` (copié dans le build) gère déjà le routing Angular
     (`/* /index.html 200`) — un `netlify.toml` équivalent est aussi fourni à la racine.
  4. Avant de builder, mettez à jour `src/environments/environment.prod.ts` avec l'URL
     publique de votre API backend (étape suivante).

- **Backend sur un hébergeur Node** (Render, Railway, Fly.io, VM Oracle Cloud...) :
  Netlify ne sert que du statique, il faut héberger `backend/` ailleurs. Renseignez les
  mêmes variables que `.env` (`DATABASE_URL`, `DATABASE_SSL`, `TYPEORM_SYNCHRONIZE`,
  `JWT_SECRET`, `ADMIN_EMAIL`, `ADMIN_PASSWORD`, `CORS_ORIGIN` avec l'URL Netlify du
  frontend) dans les variables d'environnement de l'hébergeur, buildez avec
  `npm run build`, lancez avec `npm start`.

## Notes

- Aucun secret réel n'est committé : `backend/.env` est gitignored, seul
  `backend/.env.example` (placeholders) est versionné.
- La partie publique fonctionne même si la base est vide (état vide élégant, pas d'écran
  cassé).
- Pour un bel aperçu de lien sur WhatsApp/Facebook/LinkedIn, ajoutez une image
  `public/og-image.jpg` (1200×630px) reprenant votre identité visuelle — la balise
  `og:image` du site pointe déjà vers `/og-image.jpg`.
