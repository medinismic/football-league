const { Team, Player, Match } = require('../models');
const { pick, handleError } = require('../utils/helpers');

const FIELDS = ['name', 'shortName', 'city', 'stadium', 'foundedYear', 'primaryColor', 'logoUrl'];

async function getAll(req, res) {
    try {
        const teams = await Team.findAll({
            order: [['name', 'ASC']]
        });
        res.json(teams);
    }catch (error) {
        handleError(res, error);
    }
}

async function getById(req, res) {
    try {
        const team = await Team.findByPk(req.params.id, {
            include: [{ model: Player, as: 'players' }],
            order: [[{ model: Player, as: 'players' }, 'shirtNumber', 'ASC']]
        });
        if (!team) {
            return res.status(404).json({ message: 'Tim nije pronađen.' });
        }
        res.json(team);
    } catch (error) {
        handleError(res, error);
    }
}
async function create(req, res) {
    try {
        const matchCount = await Match.count();
        if (matchCount > 0) {
            return res.status(400).json({ message: 'Liga je u toku. Nije moguće dodavati klubove.' });
        }
        const team = await Team.create(pick(req.body, FIELDS));
        res.status(201).json(team);
    } catch (error) {
        handleError(res, error);
    }
}
async function update(req, res) {
  try {
    const team = await Team.findByPk(req.params.id);
    if (!team) {
      return res.status(404).json({ message: 'Tim nije pronađen.' });
    }
    await team.update(pick(req.body, FIELDS));
    res.json(team);
  } catch (error) {
    handleError(res, error);
  }
}

async function remove(req, res) {
  try {
    const matchCount = await Match.count();
    if (matchCount > 0) {
      return res.status(400).json({ message: 'Liga je u toku. Nije moguće brisati klubove.' });
    }
    const team = await Team.findByPk(req.params.id);
    if (!team) {
      return res.status(404).json({ message: 'Tim nije pronađen.' });
    }
    await team.destroy();
    res.json({ message: 'Tim je obrisan.' });
  } catch (error) {
    handleError(res, error);
  }
}

module.exports = { getAll, getById, create, update, remove };