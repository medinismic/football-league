const express = require('express');
const matchController = require('../controllers/matchController');
const requireAuth = require('../middleware/auth');

const router = express.Router();

router.get('/', matchController.getAll);
router.post('/generate', requireAuth, matchController.generateSchedule);
router.delete('/reset', requireAuth, matchController.resetLeague);
router.get('/:id', matchController.getById);
router.post('/', requireAuth, matchController.create);
router.put('/:id', requireAuth, matchController.update);
router.delete('/:id', requireAuth, matchController.remove);

module.exports = router;