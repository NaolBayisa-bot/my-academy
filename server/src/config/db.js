require('dotenv').config();
const { Sequelize } = require('sequelize');

// Only require SSL for remote databases (e.g. Neon). Local Docker Compose
// Postgres does not have SSL enabled, so we skip it when DATABASE_URL points
// at localhost/db.
const isRemoteDb = /^(https?|postgres(ql)?):\/\/.*\.(neon\.tech|aws|azure|gcp|db\.|ec2\.|compute\.|[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+)/i.test(
  process.env.DATABASE_URL || ''
);

const sequelize = new Sequelize(process.env.DATABASE_URL, {
  dialect: 'postgres',
  dialectModule: require('pg'), // helps bundling on Vercel
  dialectOptions: isRemoteDb
    ? { ssl: { require: true, rejectUnauthorized: false } }
    : {},
  pool: { max: 5, min: 0, idle: 10000 }, // keep small for serverless
  prepareThreshold: 0, // Neon pooler (PgBouncer) does not support prepared statements
});

module.exports = sequelize;
