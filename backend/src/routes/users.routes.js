const express = require('express');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const usersController = require('../controllers/users.controller');

const router = express.Router();

router.get('/me', authMiddleware, usersController.getMyProfile);
router.get('/', authMiddleware, roleMiddleware('ADMIN'), usersController.listUsers);

module.exports = router;
