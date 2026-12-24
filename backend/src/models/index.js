const { sequelize } = require('../config/db');
const Team = require('./Team');
const Player = require('./Player');
const Match = require('./Match');
const User = require('./User');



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

Team.hasMany(Match, {
  foreignKey: 'homeTeamId',
  as: 'homeMatches',
  onDelete: 'CASCADE',
});
Team.hasMany(Match, { 
  foreignKey: 'awayTeamId',
  as: 'awayMatches',
  onDelete: 'CASCADE' 
});
Match.belongsTo(Team, { 
  foreignKey: 'homeTeamId',
  as: 'homeTeam' });
Match.belongsTo(Team, { 
  foreignKey: 'awayTeamId',
  as: 'awayTeam' 
});

module.exports = {
  sequelize,
  Team,
  Player,
  Match,
  User
};