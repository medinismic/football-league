const { Sequelize } = require('sequelize');
const mysql = require('mysql2/promise');

const DB_HOST = process.env.DB_HOST || 'localhost';
const DB_PORT = process.env.DB_PORT || 3306;
const DB_USER = process.env.DB_USER || 'liga';
const DB_PASSWORD = process.env.DB_PASSWORD ?? 'liga123';
const DB_NAME = process.env.DB_NAME || 'football_league';

const sequelize = new Sequelize(DB_NAME, DB_USER, DB_PASSWORD, {
  host: DB_HOST,
  port: DB_PORT,
  dialect: 'mysql',
  logging: false, 
  dialectOptions: {
    allowPublicKeyRetrieval: true,
  },
});

async function connectDB() {
  const connection = await mysql.createConnection({
    host: DB_HOST,
    port: DB_PORT,
    user: DB_USER,
    password: DB_PASSWORD,
    allowPublicKeyRetrieval: true,
  });

  await connection.query(
    `CREATE DATABASE IF NOT EXISTS \`${DB_NAME}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;`
  );
  await connection.end();

  await sequelize.authenticate();
  console.log('Uspješno povezano s MySQL bazom podataka.');
}

module.exports = { sequelize, connectDB };