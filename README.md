# ADS Demo - Portail applicatif

Démonstration de portail micro-frontend illustrant la fédération de modules avec Angular et Spring Boot.

Ce projet a été largement réalisé avec l'aide de l'IA (Claude Sonnet 4.6).

## Architecture

```
ads-demo/
├── frontend/    Angular Nx workspace (Module Federation, Webpack)
├── backend/     Spring Boot + Maven + PostgreSQL
└── docker-compose.yml
```

### Applications frontend

| App                       | Port | Description                     |
| ------------------------- | ---- | ------------------------------- |
| `portal` (host)           | 4200 | Authentification et navigation  |
| `leaveRequests` (remote)  | 4201 | Formulaire de demande de congé  |
| `expenseReports` (remote) | 4202 | Formulaire de note de frais     |
| `meetingRooms` (remote)   | 4203 | Réservation de salle de réunion |

## Lancement avec Docker Desktop

> Prérequis : avoir [Docker Desktop](https://www.docker.com/products/docker-desktop/) installé et en cours d'exécution.

### En une seule commande

```bash
docker compose up --build
```

Accéder au portail sur http://localhost:4200

### Étape par étape

1. Cloner le dépôt
2. Ouvrir un terminal à la racine du projet
3. Lancer la commande :

```bash
docker compose up --build
```

4. Attendre que tous les services démarrent (environ 2 à 3 minutes la première fois)
5. Ouvrir http://localhost:4200 dans un navigateur

Pour arrêter :

```bash
docker compose down
```

## Comptes utilisateurs

| Utilisateur | Mot de passe | Rôle           |
| ----------- | ------------ | -------------- |
| `alice`     | `password`   | Utilisateur    |
| `bob`       | `password`   | Utilisateur    |
| `admin`     | `admin123`   | Administrateur |

## Inspecter la base de données

La base PostgreSQL est exposée sur le port **5434** (pour ne pas entrer en conflit avec une installation locale).

### Avec un client graphique (ex. DBeaver, pgAdmin, TablePlus)

| Paramètre    | Valeur      |
| ------------ | ----------- |
| Hôte         | `localhost` |
| Port         | `5434`      |
| Base         | `adsdemo`   |
| Utilisateur  | `adsdemo`   |
| Mot de passe | `adsdemo`   |

### En ligne de commande via Docker

```bash
docker compose exec postgres psql -U adsdemo -d adsdemo
```

Quelques requêtes utiles :

```sql
-- Lister les tables
\dt

-- Inspecter la structure d'une table
\d nom_de_la_table

-- Voir les utilisateurs
SELECT * FROM app_user;

-- Voir les demandes de congé
SELECT * FROM leave_request;

-- Voir les notes de frais
SELECT * FROM expense_report;

-- Voir les réservations de salles
SELECT * FROM room_booking;

-- Quitter
\q
```

## Lancement manuel (développement)

### Prérequis

- Node.js 22+
- Java 21
- Maven 3.9+
- PostgreSQL 16

### Base de données

En mode développement, le backend se connecte par défaut à `localhost:5434`. La solution la plus simple est de lancer uniquement le conteneur PostgreSQL via Docker :

```bash
docker compose up postgres -d
```

Le schéma est créé automatiquement par Hibernate au démarrage du backend.

### Backend

```bash
cd backend
mvn spring-boot:run
```

L'API démarre sur http://localhost:8080

### Frontend

```bash
cd frontend
npm install
npx nx serve portal
```

Le portail démarre sur http://localhost:4200. Les remotes démarrent automatiquement.

## Endpoints API

| Méthode | Chemin                        | Auth | Description                    |
| ------- | ----------------------------- | ---- | ------------------------------ |
| POST    | `/api/auth/login`             | Non  | Retourne un token JWT          |
| GET     | `/api/leave-requests`         | Oui  | Liste les demandes de congé    |
| POST    | `/api/leave-requests`         | Oui  | Soumettre une demande de congé |
| GET     | `/api/expense-reports`        | Oui  | Liste les notes de frais       |
| POST    | `/api/expense-reports`        | Oui  | Soumettre une note de frais    |
| GET     | `/api/meeting-rooms/rooms`    | Oui  | Liste les salles de réunion    |
| POST    | `/api/meeting-rooms/bookings` | Oui  | Réserver une salle de réunion  |
