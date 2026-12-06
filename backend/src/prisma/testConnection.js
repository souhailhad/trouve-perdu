// backend/src/prisma/testConnection.js
// Script de vérification : npm run db:test
// Se connecte à MySQL et compte les annonces de la table "items".
require('dotenv').config();
const prisma = require('./client');

async function main() {
  try {
    await prisma.$connect();
    const total = await prisma.item.count();
    console.log(`Connexion MySQL OK. Table items accessible (${total} annonce(s)).`);
  } catch (error) {
    console.error('Échec de la connexion ou table absente :', error.message);
    process.exitCode = 1;
  } finally {
    await prisma.$disconnect();
  }
}

main();
