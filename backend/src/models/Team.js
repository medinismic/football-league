const { DataTypes } = require('sequelize');
const { sequelize } = require('../config/db');

const Team = sequelize.define(
  'Team',
  {
    name: {
      type: DataTypes.STRING(100),
      allowNull: false,
      unique: true,
    },
    shortName: {
      type: DataTypes.STRING(10),
      allowNull: false,
    },
    city: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    stadium: {
      type: DataTypes.STRING(100),
      allowNull: true,
    },
    foundedYear: {
      type: DataTypes.INTEGER,
      allowNull: true,
    },
    primaryColor: {
      type: DataTypes.STRING(20),
      allowNull: true,
      defaultValue: '#4be3a8',
    },
    logoUrl: {
      type: DataTypes.STRING(255),
      allowNull: true,
    },
  },
  {
    tableName: 'Teams',
    timestamps: true, 
  }
);

module.exports = Team;