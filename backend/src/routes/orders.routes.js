const express = require('express');
const authMiddleware = require('../middlewares/auth.middleware');
const roleMiddleware = require('../middlewares/role.middleware');
const ordersController = require('../controllers/orders.controller');

const router = express.Router();

router.use(authMiddleware);

router.post('/', roleMiddleware('CLIENTE', 'ADMIN'), ordersController.createOrder);
router.get('/', roleMiddleware('CLIENTE', 'REPARTIDOR', 'ADMIN'), ordersController.listOrders);
router.patch('/:id/assign', roleMiddleware('REPARTIDOR', 'ADMIN'), ordersController.assignOrder);
router.patch('/:id/status', roleMiddleware('CLIENTE', 'REPARTIDOR', 'ADMIN'), ordersController.updateOrderStatus);

module.exports = router;
