// Middleware koji štiti rute: propušta samo zahtjeve s ispravnim JWT tokenom.
const jwt = require('jsonwebtoken');

function requireAuth(req, res, next) {
  const [type, token] = (req.headers.authorization || '').split(' ');
  if (type !== 'Bearer' || !token) {
    return res.status(401).json({ message: 'Morate biti prijavljeni.' });
  }

  try {
    req.user = jwt.verify(token, process.env.JWT_SECRET);
    next();
  } catch (error) {
    res.status(401).json({ message: 'Token je neispravan ili je istekao.' });
  }
}

module.exports = requireAuth;
