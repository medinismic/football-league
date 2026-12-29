// Seed skripta: briše tabele, pravi ih ponovo i ubacuje početne podatke.
require('dotenv').config();
const bcrypt = require('bcryptjs');
const { connectDB } = require('../config/db');
const { sequelize, User, Team } = require('../models');

// Klubovi: naziv, skraćenica, grad, stadion, godina osnivanja, boja.
const CLUBS = [
  ['Arsenal', 'ARS', 'London', 'Emirates Stadium', 1886, '#ef0107'],
  ['Aston Villa', 'AVL', 'Birmingham', 'Villa Park', 1874, '#670e36'],
  ['Bournemouth', 'BOU', 'Bournemouth', 'Vitality Stadium', 1899, '#da291c'],
  ['Brentford', 'BRE', 'London', 'Gtech Community Stadium', 1889, '#e30613'],
  ['Brighton & Hove Albion', 'BHA', 'Brighton', 'Amex Stadium', 1901, '#0057b8'],
  ['Chelsea', 'CHE', 'London', 'Stamford Bridge', 1905, '#034694'],
  ['Coventry City', 'COV', 'Coventry', 'Coventry Building Society Arena', 1883, '#59cbe8'],
  ['Crystal Palace', 'CRY', 'London', 'Selhurst Park', 1905, '#1b458f'],
  ['Everton', 'EVE', 'Liverpool', 'Hill Dickinson Stadium', 1878, '#003399'],
  ['Fulham', 'FUL', 'London', 'Craven Cottage', 1879, '#000000'],
  ['Hull City', 'HUL', 'Hull', 'MKM Stadium', 1904, '#f5971d'],
  ['Ipswich Town', 'IPS', 'Ipswich', 'Portman Road', 1878, '#0044a9'],
  ['Leeds United', 'LEE', 'Leeds', 'Elland Road', 1919, '#1d428a'],
  ['Liverpool', 'LIV', 'Liverpool', 'Anfield', 1892, '#c8102e'],
  ['Manchester City', 'MCI', 'Manchester', 'Etihad Stadium', 1880, '#6cabdd'],
  ['Manchester United', 'MUN', 'Manchester', 'Old Trafford', 1878, '#da291c'],
  ['Newcastle United', 'NEW', 'Newcastle', "St James' Park", 1892, '#241f20'],
  ['Nottingham Forest', 'NFO', 'Nottingham', 'City Ground', 1865, '#dd0000'],
  ['Sunderland', 'SUN', 'Sunderland', 'Stadium of Light', 1879, '#eb172b'],
  ['Tottenham Hotspur', 'TOT', 'London', 'Tottenham Hotspur Stadium', 1882, '#132257'],
];

async function seed() {
  await connectDB();
  // force: true briše postojeće tabele i pravi ih ponovo.
  await sequelize.sync({ force: true });

  await User.create({
    name: 'Administrator',
    email: 'admin@liga.ba',
    password: await bcrypt.hash('admin123', 10),
  });

  const teams = [];
  for (const [name, shortName, city, stadium, foundedYear, primaryColor] of CLUBS) {
    teams.push(await Team.create({ name, shortName, city, stadium, foundedYear, primaryColor }));
  }

  console.log(`Ubačeno: admin i ${teams.length} timova.`);
}

seed()
  .catch((error) => {
    console.error('Greška pri punjenju baze:', error.message);
    process.exitCode = 1;
  })
  .finally(() => sequelize.close());
