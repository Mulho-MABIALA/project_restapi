// Importation de mongoose pour créer le schéma et le modèle
const mongoose = require('mongoose');

/**
 * Schéma Mongoose pour l'entité User
 * Définit la structure des documents utilisateur dans MongoDB
 */
const userSchema = new mongoose.Schema({
    // Nom de l'utilisateur (obligatoire)
    name: {
        type: String,
        required: [true, 'Le nom est obligatoire'],
        trim: true
    },
    // Email de l'utilisateur (obligatoire et unique)
    email: {
        type: String,
        required: [true, 'L\'email est obligatoire'],
        unique: true,
        lowercase: true,
        trim: true
    },
    // Âge de l'utilisateur (optionnel)
    age: {
        type: Number,
        min: [0, 'L\'âge ne peut pas être négatif']
    },
    // Téléphone de l'utilisateur (optionnel)
    phone: {
        type: String,
        trim: true
    }
}, {
    // Options du schéma
    timestamps: true // Ajoute automatiquement createdAt et updatedAt
});

/**
 * Création et export du modèle User
 * Ce modèle sera utilisé pour interagir avec la collection 'users' dans MongoDB
 */
module.exports = mongoose.model('User', userSchema);
