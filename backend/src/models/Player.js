const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Player = sequelize.define(
  'Player',
  {
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
    },
    position: {
      type: DataTypes.ENUM('GK', 'DEF', 'MID', 'FWD'),
      allowNull: false,
      validate: {
        isIn: {
          args: [['GK', 'DEF', 'MID', 'FWD']],
          msg: 'Pozicija mora biti GK, DEF, MID ili FWD.',
        },
      },
    },
    shirtNumber: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
    goals: {
      type: DataTypes.INTEGER,
      allowNull: false,
      defaultValue: 0,
    },
    nationality: {
      type: DataTypes.STRING(80),
      allowNull: true,
    },
    birthDate: {
      type: DataTypes.DATEONLY,
      allowNull: true,
    },
    teamId: {
      type: DataTypes.INTEGER,
      allowNull: false,
    },
  },
  {
    tableName: 'Players',
    timestamps: true,
  }
);

module.exports = Player;