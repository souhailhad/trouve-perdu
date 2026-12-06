// backend/src/prisma/client.js
// Une seule instance de PrismaClient, partagée par toute l'application.
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

module.exports = prisma;
