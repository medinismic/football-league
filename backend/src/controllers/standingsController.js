const { Team, Match } = require('../models');
const { handleError } = require('../utils/helpers');

function createRow(team) {
  return {
    team,
    played: 0,
    wins: 0,
    draws: 0,
    losses: 0,
    goalsFor: 0,
    goalsAgainst: 0,
    goalDifference: 0,
    points: 0,
    form: [],
  };
}

function addResult(row, scored, conceded) {
  row.played += 1;
  row.goalsFor += scored;
  row.goalsAgainst += conceded;
  row.goalDifference = row.goalsFor - row.goalsAgainst;

  if (scored > conceded) {
    row.wins += 1;
    row.points += 3;
    row.form.push('W');
  } else if (scored === conceded) {
    row.draws += 1;
    row.points += 1;
    row.form.push('D');
  } else {
    row.losses += 1;
    row.form.push('L');
  }
}

async function getStandings(req, res) {
  try {
    const teams = await Team.findAll({
      attributes: ['id', 'name', 'shortName', 'primaryColor', 'logoUrl'],
    });
    const matches = await Match.findAll({
      where: { status: 'played' },
      order: [['matchDate', 'ASC']],
    });

    const rows = {};
    for (const team of teams) {
      rows[team.id] = createRow(team);
    }

    for (const match of matches) {
      addResult(rows[match.homeTeamId], match.homeGoals, match.awayGoals);
      addResult(rows[match.awayTeamId], match.awayGoals, match.homeGoals);
    }

    const table = Object.values(rows).sort(
      (a, b) =>
        b.points - a.points ||
        b.goalDifference - a.goalDifference ||
        b.goalsFor - a.goalsFor ||
        a.team.name.localeCompare(b.team.name)
    );

    res.json(
      table.map((row, index) => ({ position: index + 1, ...row, form: row.form.slice(-5) }))
    );
  } catch (error) {
    handleError(res, error);
  }
}

module.exports = { getStandings };