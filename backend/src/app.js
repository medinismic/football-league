const express = require('express');
const cors = require('cors');
const teamRoutes = require('./routes/teamRoutes');
const playerRoutes = require('./routes/playerRoutes');
const app = express();

app.use(cors());

app.use(express.json());


app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', message: 'Football League API radi!' });
});

app.use('/api/teams', teamRoutes);
app.use('/api/players', playerRoutes);

module.exports = app;