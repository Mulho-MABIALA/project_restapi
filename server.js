// Chargement des variables d'environnement depuis le fichier .env
require('dotenv').config({ path: './config/.env' });

// Importation des modules nécessaires
const express = require('express');
const connectDB = require('./config/db');
const User = require('./models/User');

// Initialisation de l'application Express
const app = express();

// Connexion à la base de données MongoDB
connectDB();

// Middleware pour parser les données JSON
app.use(express.json());

/**
 * ROUTE GET: /users
 * Récupère tous les utilisateurs de la base de données
 */
app.get('/users', async (req, res) => {
    try {
        // Récupération de tous les utilisateurs
        const users = await User.find();

        // Réponse avec le tableau des utilisateurs
        res.status(200).json({
            success: true,
            count: users.length,
            data: users
        });
    } catch (error) {
        // Gestion des erreurs
        res.status(500).json({
            success: false,
            message: 'Erreur lors de la récupération des utilisateurs',
            error: error.message
        });
    }
});

/**
 * ROUTE POST: /users
 * Ajoute un nouvel utilisateur à la base de données
 */
app.post('/users', async (req, res) => {
    try {
        // Création d'un nouvel utilisateur avec les données du corps de la requête
        const newUser = await User.create(req.body);

        // Réponse avec l'utilisateur créé
        res.status(201).json({
            success: true,
            message: 'Utilisateur créé avec succès',
            data: newUser
        });
    } catch (error) {
        // Gestion des erreurs (validation, duplication, etc.)
        res.status(400).json({
            success: false,
            message: 'Erreur lors de la création de l\'utilisateur',
            error: error.message
        });
    }
});

/**
 * ROUTE PUT: /users/:id
 * Modifie un utilisateur existant par son ID
 */
app.put('/users/:id', async (req, res) => {
    try {
        // Récupération de l'ID depuis les paramètres de l'URL
        const { id } = req.params;

        // Mise à jour de l'utilisateur et retour du document mis à jour
        const updatedUser = await User.findByIdAndUpdate(
            id,
            req.body,
            {
                new: true, // Retourne le document après modification
                runValidators: true // Exécute les validations du schéma
            }
        );

        // Vérification si l'utilisateur existe
        if (!updatedUser) {
            return res.status(404).json({
                success: false,
                message: 'Utilisateur non trouvé'
            });
        }

        // Réponse avec l'utilisateur mis à jour
        res.status(200).json({
            success: true,
            message: 'Utilisateur modifié avec succès',
            data: updatedUser
        });
    } catch (error) {
        // Gestion des erreurs
        res.status(400).json({
            success: false,
            message: 'Erreur lors de la modification de l\'utilisateur',
            error: error.message
        });
    }
});

/**
 * ROUTE DELETE: /users/:id
 * Supprime un utilisateur par son ID
 */
app.delete('/users/:id', async (req, res) => {
    try {
        // Récupération de l'ID depuis les paramètres de l'URL
        const { id } = req.params;

        // Suppression de l'utilisateur
        const deletedUser = await User.findByIdAndDelete(id);

        // Vérification si l'utilisateur existe
        if (!deletedUser) {
            return res.status(404).json({
                success: false,
                message: 'Utilisateur non trouvé'
            });
        }

        // Réponse de confirmation
        res.status(200).json({
            success: true,
            message: 'Utilisateur supprimé avec succès',
            data: deletedUser
        });
    } catch (error) {
        // Gestion des erreurs
        res.status(400).json({
            success: false,
            message: 'Erreur lors de la suppression de l\'utilisateur',
            error: error.message
        });
    }
});

// Définition du port depuis les variables d'environnement ou 5000 par défaut
const PORT = process.env.PORT || 5000;

// Démarrage du serveur
app.listen(PORT, () => {
    console.log(`Serveur démarré sur le port ${PORT}`);
});
