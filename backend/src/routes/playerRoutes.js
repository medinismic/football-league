const express = require('express');
const router = express.Router();
const playerController = require('../controllers/playerController');
const requireAuth = require('../middleware/auth');

router.get('/', playerController.getAll);
router.get('/:id', playerController.getById);
router.post('/', requireAuth, playerController.create);
router.put('/:id', requireAuth, playerController.update);
router.delete('/:id', requireAuth, playerController.remove);

module.exports = router;