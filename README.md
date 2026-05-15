# FocusSport

Application de citations sportives motivantes — React + Vite frontend, Express + SQLite backend.

---

## Stack

| Couche | Technologie |
|---|---|
| Frontend | React 18, Vite 5, Tailwind CSS 3 |
| Backend | Node.js 20, Express 4, JWT |
| Base de données | SQLite via @libsql/client |
| Auth | bcryptjs + jsonwebtoken (7 jours) |
| Déploiement | Docker, Railway, Render |

---

## Variables d'environnement

### Backend — `server/.env`

| Variable | Exemple | Description |
|---|---|---|
| `PORT` | `3001` | Port du serveur Express |
| `JWT_SECRET` | `un_secret_long_et_aléatoire` | Clé de signature JWT **(changer en prod)** |
| `DATABASE_URL` | `./data/focussport.db` | Chemin du fichier SQLite |
| `NODE_ENV` | `production` | Active le serving du frontend et désactive CORS |

Copier depuis le template :
```bash
cp server/.env.example server/.env
```

### Frontend — `.env`

| Variable | Exemple | Description |
|---|---|---|
| `VITE_API_URL` | `http://localhost:3001` | URL du backend (dev uniquement) |

> En production Docker, laisser `VITE_API_URL` vide — le frontend utilise des chemins relatifs servis par Express.

---

## Développement local

```bash
# 1. Dépendances frontend
npm install

# 2. Dépendances backend
cd server && npm install && cd ..

# 3. Variables d'environnement
cp server/.env.example server/.env   # éditer JWT_SECRET
echo "VITE_API_URL=http://localhost:3001" > .env

# 4. Démarrer le backend (terminal 1)
cd server && npm run dev

# 5. Démarrer le frontend Vite (terminal 2)
npm run dev
```

Frontend : http://localhost:5173  
API : http://localhost:3001

---

## Build de production

```bash
# Build frontend + démarrer Express (sert aussi le dist/)
npm run build:full
```

L'app complète est disponible sur http://localhost:3001

---

## Docker

```bash
# Build et démarrage
docker compose up --build

# Arrêt
docker compose down

# Arrêt + suppression du volume SQLite
docker compose down -v
```

L'app est disponible sur http://localhost:3001  
Le fichier SQLite est persisté dans le volume Docker `sqlite_data`.

---

## Déploiement Railway

1. Connecter le repo GitHub sur [railway.app](https://railway.app)
2. Le fichier `railway.json` configure le build Dockerfile automatiquement
3. Ajouter les variables dans **Settings → Variables** :
   ```
   JWT_SECRET=<générer une clé longue>
   NODE_ENV=production
   DATABASE_URL=./data/focussport.db
   ```
4. Ajouter un **Volume** monté sur `/app/data` pour persister SQLite

---

## Déploiement Render

1. Nouveau service → **Web Service** → connecter le repo
2. Render détecte `render.yaml` automatiquement
3. Décommenter la section `disk` dans `render.yaml` pour persister SQLite  
   (nécessite un plan payant)
4. `JWT_SECRET` est auto-généré par `generateValue: true`

---

## Routes API

### Public

| Méthode | Route | Description |
|---|---|---|
| `GET` | `/api/health` | Statut du serveur |
| `GET` | `/api/quotes` | Liste paginée (`?category=&sport=&search=&page=&limit=`) |
| `GET` | `/api/quotes/random` | Citation aléatoire |
| `GET` | `/api/quotes/:id` | Citation par id |
| `POST` | `/api/quotes/:id/like` | Incrémenter les likes |
| `POST` | `/api/auth/register` | Créer un compte → `{ token, user }` |
| `POST` | `/api/auth/login` | Connexion → `{ token, user }` |

### Authentifié (`Authorization: Bearer <token>`)

| Méthode | Route | Description |
|---|---|---|
| `GET` | `/api/me/favorites` | Favoris de l'utilisateur |
| `POST` | `/api/me/favorites` | Ajouter `{ quoteId }` |
| `DELETE` | `/api/me/favorites/:quoteId` | Retirer un favori |
