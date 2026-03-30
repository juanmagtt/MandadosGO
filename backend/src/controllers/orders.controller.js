const prisma = require('../config/prisma');

async function createOrder(req, res, next) {
  try {
    const { title, description, pickupAddress, deliveryAddress, estimatedPrice } = req.body;

    if (!title || !pickupAddress || !deliveryAddress) {
      return res.status(400).json({
        message: 'title, pickupAddress y deliveryAddress son obligatorios'
      });
    }

    const order = await prisma.order.create({
      data: {
        title,
        description,
        pickupAddress,
        deliveryAddress,
        estimatedPrice,
        clientId: req.user.sub
      }
    });

    return res.status(201).json({ order });
  } catch (error) {
    return next(error);
  }
}

async function listOrders(req, res, next) {
  try {
    const where = {};

    if (req.user.role === 'CLIENTE') {
      where.clientId = req.user.sub;
    }

    if (req.user.role === 'REPARTIDOR') {
      where.OR = [{ driverId: req.user.sub }, { status: 'PENDING' }];
    }

    const orders = await prisma.order.findMany({
      where,
      include: {
        client: { select: { id: true, fullName: true, email: true, phone: true } },
        driver: { select: { id: true, fullName: true, email: true, phone: true } }
      },
      orderBy: { createdAt: 'desc' }
    });

    return res.json({ orders });
  } catch (error) {
    return next(error);
  }
}

async function assignOrder(req, res, next) {
  try {
    const orderId = Number(req.params.id);

    if (Number.isNaN(orderId)) {
      return res.status(400).json({ message: 'ID de orden inválido' });
    }

    const order = await prisma.order.findUnique({ where: { id: orderId } });

    if (!order) {
      return res.status(404).json({ message: 'Orden no encontrada' });
    }

    if (order.driverId) {
      return res.status(409).json({ message: 'La orden ya tiene repartidor asignado' });
    }

    const updated = await prisma.order.update({
      where: { id: orderId },
      data: {
        driverId: req.user.sub,
        status: 'ACCEPTED'
      }
    });

    return res.json({ order: updated });
  } catch (error) {
    return next(error);
  }
}

async function updateOrderStatus(req, res, next) {
  try {
    const orderId = Number(req.params.id);
    const { status } = req.body;

    const allowedStatuses = ['PENDING', 'ACCEPTED', 'IN_PROGRESS', 'DELIVERED', 'CANCELED'];
    if (!allowedStatuses.includes(status)) {
      return res.status(400).json({ message: 'Estado inválido' });
    }

    const order = await prisma.order.findUnique({ where: { id: orderId } });

    if (!order) {
      return res.status(404).json({ message: 'Orden no encontrada' });
    }

    if (req.user.role === 'CLIENTE' && order.clientId !== req.user.sub) {
      return res.status(403).json({ message: 'No tienes permisos sobre esta orden' });
    }

    if (req.user.role === 'REPARTIDOR' && order.driverId !== req.user.sub) {
      return res.status(403).json({ message: 'No tienes permisos sobre esta orden' });
    }

    const updated = await prisma.order.update({
      where: { id: orderId },
      data: { status }
    });

    return res.json({ order: updated });
  } catch (error) {
    return next(error);
  }
}

module.exports = {
  createOrder,
  listOrders,
  assignOrder,
  updateOrderStatus
};
