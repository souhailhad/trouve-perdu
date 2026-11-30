// backend/src/app.js
// Point d'entrée du serveur Express.
require('dotenv').config(); // charge les variables du fichier .env (PORT, ...)
const express = require('express');
const cors = require('cors');

const app = express();

// CORS : le frontend peut être servi depuis une autre origine que l'API.
app.use(cors());

// Lecture des corps JSON. Doit être déclaré AVANT les routes.
app.use(express.json());

// Route de santé : vérifie que le serveur répond.
app.get('/api/health', (req, res) => {
  res.status(200).json({ message: 'API opérationnelle' });
});

// Port lu dans l'environnement (3000 par défaut).
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`Serveur sur le port ${PORT}`));