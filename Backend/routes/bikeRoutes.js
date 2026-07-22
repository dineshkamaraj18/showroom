const express = require('express');
const router = express.Router();
const bikeController = require('../controllers/bikeController');

router.get('/', bikeController.getAll);
router.get('/:id', bikeController.getById);
router.post('/', bikeController.create);
router.put('/:id', bikeController.update);
router.delete('/:id', bikeController.remove);

module.exports = router;

