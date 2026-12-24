const { Match, Team } = require('../models');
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

module.exports = { getAll, getById, create, update, remove };