const express = require('express');
const router = express.Router();
const teamController = require('../controllers/teamController')
const requireAuth = require('../middleware/auth');

router.get('/', teamController.getAll);
router.get('/:id', teamController.getById);
router.post('/', requireAuth, teamController.create);
router.put('/:id', requireAuth, teamController.update);
router.delete('/:id', requireAuth, teamController.remove);

module.exports = router;


