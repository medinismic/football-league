const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Match = sequelize.define(
  'Match',
  {
    homeTeamId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    awayTeamId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    matchDate: {
      type: DataTypes.DATE,
      allowNull: false,
    },
    round: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    homeGoals: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: { min: 0 },
    },
    awayGoals: {
      type: DataTypes.INTEGER,
      allowNull: true,
      validate: { min: 0 },
    },
    status: {
      type: DataTypes.ENUM('scheduled', 'played'),
      allowNull: false,
      defaultValue: 'scheduled',
    },
  },
  {
    tableName: 'Matches',
    timestamps: true,
    validate: {
      differentTeams() {
        if (Number(this.homeTeamId) === Number(this.awayTeamId)) {
          throw new Error('Domaćin i gost ne mogu biti isti tim.');
        }
      },
      bothGoalsOrNone() {
        const hasHome = this.homeGoals !== null && this.homeGoals !== undefined;
        const hasAway = this.awayGoals !== null && this.awayGoals !== undefined;
        if (hasHome !== hasAway) {
          throw new Error('Unesite golove za oba tima ili ni za jedan.');
        }
      },
    },
  }
);

module.exports = Match;