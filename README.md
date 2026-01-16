# API REST - Gestion des Utilisateurs

API REST Node.js avec Express et MongoDB pour gérer les utilisateurs.

## Structure du Projet

```
project_restapi/
├── config/
│   ├── .env          # Variables d'environnement
│   └── db.js         # Configuration de la base de données
├── models/
│   └── User.js       # Modèle Mongoose pour les utilisateurs
├── server.js         # Point d'entrée de l'application
├── .gitignore
└── package.json
```

## Installation

1. Cloner le projet
2. Installer les dépendances :

```bash
npm install
```

3. Configurer les variables d'environnement dans `config/.env` :

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/project_restapi
```

Pour MongoDB Atlas, remplacez l'URI par votre connexion :
```env
MONGO_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/project_restapi
```

## Démarrage du Serveur

```bash
npm start
```

Le serveur démarre sur le port 5000 (ou celui défini dans .env).

## Routes de l'API

### 1. GET /users - Récupérer tous les utilisateurs

**Requête :**
```http
GET http://localhost:5000/users
```

**Réponse :**
```json
{
  "success": true,
  "count": 2,
  "data": [
    {
      "_id": "507f1f77bcf86cd799439011",
      "name": "Jean Dupont",
      "email": "jean@example.com",
      "age": 30,
      "phone": "0123456789",
      "createdAt": "2024-01-16T10:00:00.000Z",
      "updatedAt": "2024-01-16T10:00:00.000Z"
    }
  ]
}
```

### 2. POST /users - Créer un nouvel utilisateur

**Requête :**
```http
POST http://localhost:5000/users
Content-Type: application/json

{
  "name": "Marie Martin",
  "email": "marie@example.com",
  "age": 25,
  "phone": "0987654321"
}
```

**Réponse :**
```json
{
  "success": true,
  "message": "Utilisateur créé avec succès",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Marie Martin",
    "email": "marie@example.com",
    "age": 25,
    "phone": "0987654321",
    "createdAt": "2024-01-16T10:00:00.000Z",
    "updatedAt": "2024-01-16T10:00:00.000Z"
  }
}
```

### 3. PUT /users/:id - Modifier un utilisateur

**Requête :**
```http
PUT http://localhost:5000/users/507f1f77bcf86cd799439012
Content-Type: application/json

{
  "age": 26,
  "phone": "0611223344"
}
```

**Réponse :**
```json
{
  "success": true,
  "message": "Utilisateur modifié avec succès",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Marie Martin",
    "email": "marie@example.com",
    "age": 26,
    "phone": "0611223344",
    "createdAt": "2024-01-16T10:00:00.000Z",
    "updatedAt": "2024-01-16T10:30:00.000Z"
  }
}
```

### 4. DELETE /users/:id - Supprimer un utilisateur

**Requête :**
```http
DELETE http://localhost:5000/users/507f1f77bcf86cd799439012
```

**Réponse :**
```json
{
  "success": true,
  "message": "Utilisateur supprimé avec succès",
  "data": {
    "_id": "507f1f77bcf86cd799439012",
    "name": "Marie Martin",
    "email": "marie@example.com",
    "age": 26,
    "phone": "0611223344"
  }
}
```

## Test avec Postman

1. Ouvrir Postman
2. Créer une nouvelle collection "API Users"
3. Ajouter les 4 requêtes ci-dessus
4. Tester chaque route dans l'ordre :
   - GET pour vérifier que la liste est vide
   - POST pour créer des utilisateurs
   - GET pour voir les utilisateurs créés
   - PUT pour modifier un utilisateur
   - DELETE pour supprimer un utilisateur

## Schéma du Modèle User

```javascript
{
  name: String (obligatoire),
  email: String (obligatoire, unique),
  age: Number (optionnel, >= 0),
  phone: String (optionnel),
  createdAt: Date (automatique),
  updatedAt: Date (automatique)
}
```

## Technologies Utilisées

- **Node.js** - Environnement d'exécution JavaScript
- **Express** - Framework web
- **MongoDB** - Base de données NoSQL
- **Mongoose** - ODM pour MongoDB
- **dotenv** - Gestion des variables d'environnement

## Auteur

Projet réalisé dans le cadre du checkpoint GOMYCODE
