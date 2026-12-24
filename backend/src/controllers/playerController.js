const { Player, Team } = require('../models');
const { pick, handleError } = require('../utils/helpers');


const FIELDS = ['name', 'position', 'shirtNumber', 'nationality', 'birthDate', 'teamId'];

//Ovo se koristi kao join u SQL
const WITH_TEAM = { model: Team, as: 'team', attributes: ['id', 'name', 'shortName'] };

async function getAll(req, res) {
  try {
    const where = {};
    if (req.query.teamId) {
      where.teamId = req.query.teamId;
    }
    const players = await Player.findAll({
      where,
      include: WITH_TEAM,
      order: [['teamId', 'ASC'], ['shirtNumber', 'ASC']],
    });
    res.json(players);
  } catch (error) {
    handleError(res, error);
  }
}

async function getById(req, res) {
  try {
    const player = await Player.findByPk(req.params.id, { include: WITH_TEAM });
    if (!player) {
      return res.status(404).json({ message: 'Igrač nije pronađen.' });
    }
    res.json(player);
  } catch (error) {
    handleError(res, error);
  }
}

async function create(req, res) {
  try {
    const player = await Player.create(pick(req.body, FIELDS));
    res.status(201).json(player);
  } catch (error) {
    handleError(res, error);
  }
}

async function update(req, res) {
  try {
    const player = await Player.findByPk(req.params.id);
    if (!player) {
      return res.status(404).json({ message: 'Igrač nije pronađen.' });
    }
    await player.update(pick(req.body, FIELDS));
    res.json(player);
  } catch (error) {
    handleError(res, error);
  }
}

async function remove(req, res) {
  try {
    const player = await Player.findByPk(req.params.id);
    if (!player) {
      return res.status(404).json({ message: 'Igrač nije pronađen.' });
    }
    await player.destroy();
    res.json({ message: 'Igrač je obrisan.' });
  } catch (error) {
    handleError(res, error);
  }
}

module.exports = { getAll, getById, create, update, remove };