// Seed skripta: briše tabele, pravi ih ponovo i ubacuje početne podatke.
require('dotenv').config();
const bcrypt = require('bcryptjs');
const { connectDB } = require('../config/db');
const { sequelize, User, Team, Player, Match } = require('../models');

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

// Formacija 4-3-3: golman, 4 odbrambena, 3 vezna i 3 napadača.
const POSITIONS = ['GK', 'DEF', 'DEF', 'DEF', 'DEF', 'MID', 'MID', 'MID', 'FWD', 'FWD', 'FWD'];

const TOTAL_ROUNDS = 10;
const PLAYED_ROUNDS = 8;
const FIRST_ROUND_DATE = new Date('2026-10-31T15:00:00Z');

// Pravi generator koji za isti "seed" uvijek daje isti niz brojeva.
function createRandom(seed) {
  return function () {
    seed = (seed * 16807) % 2147483647;
    return seed / 2147483647;
  };
}

// Vraća broj golova; manji rezultati su češći.
function randomGoals(random) {
  const goals = [0, 0, 0, 1, 1, 1, 1, 2, 2, 2, 3, 3, 4];
  return goals[Math.floor(random() * goals.length)];
}

// "Circle" algoritam: prvi tim stoji, ostali rotiraju za jedno mjesto po kolu.
function createSchedule(teamIds, rounds) {
  const ids = [...teamIds];
  const schedule = [];

  for (let round = 1; round <= rounds; round++) {
    for (let i = 0; i < ids.length / 2; i++) {
      let home = ids[i];
      let away = ids[ids.length - 1 - i];
      // Svako drugo kolo mijenjamo domaćina i gosta.
      if (round % 2 === 0) {
        [home, away] = [away, home];
      }
      schedule.push({ round, homeTeamId: home, awayTeamId: away });
    }
    // Zadnji tim prebacujemo na drugo mjesto.
    ids.splice(1, 0, ids.pop());
  }
  return schedule;
}

// Glavna funkcija koja puni bazu.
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

  // Svaki klub dobija 11 igrača s privremenim imenima.
  const players = teams.flatMap((team) =>
    POSITIONS.map((position, index) => ({
      name: `${team.shortName} Igrač ${index + 1}`,
      position,
      shirtNumber: index + 1,
      teamId: team.id,
    }))
  );
  await Player.bulkCreate(players);

  const random = createRandom(2026);
  const schedule = createSchedule(teams.map((team) => team.id), TOTAL_ROUNDS);

  const matches = schedule.map((match) => {
    const played = match.round <= PLAYED_ROUNDS;
    const matchDate = new Date(FIRST_ROUND_DATE);
    matchDate.setUTCDate(matchDate.getUTCDate() + (match.round - 1) * 7);

    return {
      ...match,
      matchDate,
      homeGoals: played ? randomGoals(random) : null,
      awayGoals: played ? randomGoals(random) : null,
      status: played ? 'played' : 'scheduled',
    };
  });
  await Match.bulkCreate(matches);

  console.log(`Ubačeno: ${teams.length} timova, ${players.length} igrača, ${matches.length} utakmica.`);
}

seed()
  .catch((error) => {
    console.error('Greška pri punjenju baze:', error.message);
    process.exitCode = 1;
  })
  .finally(() => sequelize.close());
