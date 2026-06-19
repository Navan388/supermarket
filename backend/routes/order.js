const express = require('express');
const Order = require('../models/Order');

const router = express.Router();

// Create new order
router.post('/', async (req, res) => {
  try {
    const {
      orderItems,
      deliveryAddress,
      paymentMethod,
      itemsPrice,
      deliveryFee,
      grandTotal,
      phone,
      customerId,
    } = req.body;

    if (orderItems && orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items' });
    }

    const order = new Order({
      orderItems,
      customer: customerId,
      deliveryAddress,
      paymentMethod,
      itemsPrice,
      deliveryFee,
      grandTotal,
      phone,
      timeline: [{ status: 'Placed' }],
    });

    const createdOrder = await order.save();

    // Emit event for real-time update
    if (req.io) {
      req.io.emit('new_order', createdOrder);
    }

    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get order by ID
router.get('/:id', async (req, res) => {
  try {
    const order = await Order.findById(req.params.id)
      .populate('customer', 'fullName email')
      .populate('deliveryBoy', 'fullName phone');

    if (order) {
      res.json(order);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get logged in customer orders
router.get('/customer/:id', async (req, res) => {
  try {
    const orders = await Order.find({ customer: req.params.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get all remaining orders for Delivery Boy
router.get('/delivery/available', async (req, res) => {
  try {
    const orders = await Order.find({ status: 'Placed' })
      .populate('customer', 'fullName phone')
      .sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Get logged in delivery boy active/completed orders
router.get('/delivery/:id', async (req, res) => {
  try {
    const orders = await Order.find({ deliveryBoy: req.params.id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

// Update order status
router.put('/:id/status', async (req, res) => {
  try {
    const { status, deliveryBoyId } = req.body;
    const order = await Order.findById(req.params.id);

    if (order) {
      order.status = status;
      order.timeline.push({ status });

      if (deliveryBoyId && status === 'Preparing') {
        order.deliveryBoy = deliveryBoyId;
      }

      const updatedOrder = await order.save();

      if (req.io) {
        req.io.to(updatedOrder._id.toString()).emit('order_status_update', updatedOrder);
      }

      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
});

module.exports = router;
