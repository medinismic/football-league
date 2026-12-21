require('dotenv').config();
const app = require('./app');
const { connectDB } = require('./config/db');
const { sequelize } = require('./models');

const PORT = process.env.PORT || 3000;

async function startServer() {
  try {
    await connectDB();
    await sequelize.sync();
    app.listen(PORT, () => {
      console.log(`Server je pokrenut na http://localhost:${PORT}`);
    });
  } catch (error) {
    console.error('Greška pri pokretanju servera:', error.message);
    process.exit(1);
  }
}

startServer();