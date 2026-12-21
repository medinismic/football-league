const { sequelize } = require('../config/db');
const Team = require('./Team');
const Player = require('./Player');


Team.hasMany(Player, {
  foreignKey: 'teamId',
  as: 'players',
  onDelete: 'CASCADE',
  hooks: true,
});

Player.belongsTo(Team, {
  foreignKey: 'teamId',
  as: 'team',
});

module.exports = {
  sequelize,
  Team,
  Player,
};