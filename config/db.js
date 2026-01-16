// Importation de mongoose pour la gestion de la base de données
const mongoose = require('mongoose');

/**
 * Fonction pour connecter l'application à MongoDB
 * Utilise l'URI de connexion défini dans les variables d'environnement
 */
const connectDB = async () => {
    try {
        // Connexion à MongoDB avec mongoose
        const conn = await mongoose.connect(process.env.MONGO_URI);

        console.log(`MongoDB connecté avec succès: ${conn.connection.host}`);
    } catch (error) {
        // En cas d'erreur, afficher le message et arrêter l'application
        console.error(`Erreur de connexion à MongoDB: ${error.message}`);
        process.exit(1);
    }
};

// Export de la fonction pour l'utiliser dans d'autres fichiers
module.exports = connectDB;
