const { Match, Team, Player } = require('../models');
const { pick, handleError } = require('../utils/helpers');

const FIELDS = ['homeTeamId', 'awayTeamId', 'matchDate', 'round', 'homeGoals', 'awayGoals'];

const TEAM_FIELDS = ['id', 'name', 'shortName', 'primaryColor', 'logoUrl'];
const WITH_TEAMS = [
  { model: Team, as: 'homeTeam', attributes: TEAM_FIELDS },
  { model: Team, as: 'awayTeam', attributes: TEAM_FIELDS },
];

function setStatus(match) {
  const played = match.homeGoals != null && match.awayGoals != null;
  match.status = played ? 'played' : 'scheduled';
}

async function getAll(req, res) {
  try {
    const matches = await Match.findAll({
      include: WITH_TEAMS,
      order: [['round', 'ASC'], ['matchDate', 'ASC']],
    });
    res.json(matches);
  } catch (error) {
    handleError(res, error);
  }
}

async function getById(req, res) {
  try {
    const match = await Match.findByPk(req.params.id, { include: WITH_TEAMS });
    if (!match) {
      return res.status(404).json({ message: 'Utakmica nije pronađena.' });
    }
    res.json(match);
  } catch (error) {
    handleError(res, error);
  }
}

async function create(req, res) {
  try {
    const match = Match.build(pick(req.body, FIELDS));
    setStatus(match);
    await match.save();
    res.status(201).json(match);
  } catch (error) {
    handleError(res, error);
  }
}

async function update(req, res) {
  try {
    const match = await Match.findByPk(req.params.id);
    if (!match) {
      return res.status(404).json({ message: 'Utakmica nije pronađena.' });
    }
    match.set(pick(req.body, FIELDS));
    setStatus(match);
    await match.save();
    if (Array.isArray(req.body.scorerIds)) {
      for (const playerId of req.body.scorerIds) {
        if (playerId) {
          await Player.increment('goals', { where: { id: playerId } });
        }
      }
    }
    res.json(match);
  } catch (error) {
    handleError(res, error);
  }
}

async function remove(req, res) {
  try {
    const match = await Match.findByPk(req.params.id);
    if (!match) {
      return res.status(404).json({ message: 'Utakmica nije pronađena.' });
    }
    await match.destroy();
    res.json({ message: 'Utakmica je obrisana.' });
  } catch (error) {
    handleError(res, error);
  }
}

async function generateSchedule(req, res) {
  try {
    const existingCount = await Match.count();
    if (existingCount > 0) {
      return res.status(400).json({ message: 'Raspored lige je već generisan.' });
    }

    const teams = await Team.findAll({ order: [['id', 'ASC']] });
    if (teams.length < 2) {
      return res.status(400).json({ message: 'Potrebna su najmanje 2 kluba za početak lige.' });
    }

    const ids = teams.map((t) => t.id);
    if (ids.length % 2 !== 0) {
      ids.push(null);
    }

    const halfRounds = ids.length - 1;
    const firstHalf = [];

    for (let round = 1; round <= halfRounds; round++) {
      for (let i = 0; i < ids.length / 2; i++) {
        let home = ids[i];
        let away = ids[ids.length - 1 - i];
        if (round % 2 === 0) {
          [home, away] = [away, home];
        }
        if (home !== null && away !== null) {
          firstHalf.push({ round, homeTeamId: home, awayTeamId: away });
        }
      }
      ids.splice(1, 0, ids.pop());
    }

    const secondHalf = firstHalf.map((m) => ({
      round: m.round + halfRounds,
      homeTeamId: m.awayTeamId,
      awayTeamId: m.homeTeamId,
    }));

    const startDate = new Date();
    const matches = [...firstHalf, ...secondHalf].map((m) => {
      const matchDate = new Date(startDate);
      matchDate.setUTCDate(matchDate.getUTCDate() + (m.round - 1) * 7);
      return {
        ...m,
        matchDate,
        homeGoals: null,
        awayGoals: null,
        status: 'scheduled',
      };
    });

    await Match.bulkCreate(matches);
    res.status(201).json({ message: 'Raspored lige je generisan.', count: matches.length });
  } catch (error) {
    handleError(res, error);
  }
}

async function resetLeague(req, res) {
  try {
    await Match.destroy({ where: {} });
    await Player.update({ goals: 0 }, { where: {} });
    res.json({ message: 'Liga je resetovana.' });
  } catch (error) {
    handleError(res, error);
  }
}

module.exports = { getAll, getById, create, update, remove, generateSchedule, resetLeague };