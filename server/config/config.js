'use strict';

// sequelize-cli configuration.
//
// Loaded by sequelize-cli via `.sequelizerc`. We call `dotenv` here so the
// CLI reads `DATABASE_URL` from `server/.env` and uses the exact same
// database as the application runtime.
//
//   - use_env_variable tells sequelize-cli to pull the connection string from
//     the named environment variable (set below by dotenv).
//   - env values (development/test/production) all share the connection URI.
//
require('dotenv').config();

// Only require SSL for remote databases (e.g. Neon). Local Docker Compose
// Postgres does not have SSL enabled.
const isRemoteDb = /^(https?|postgres(ql)?):\/\/.*\.(neon\.tech|aws|azure|gcp|db\.|ec2\.|compute\.|[0-9]+\.[0-9]+\.[0-9]+\.[0-9]+)/i.test(
  process.env.DATABASE_URL || ''
);

const base = {
  use_env_variable: 'DATABASE_URL',
  dialect: 'postgres',
  logging: false,
  prepareThreshold: 0, // Neon pooler (PgBouncer) does not support prepared statements
  dialectOptions: isRemoteDb
    ? { ssl: { require: true, rejectUnauthorized: false } }
    : {},
};

module.exports = {
  development: { ...base },
  test: { ...base },
  production: { ...base },
};
