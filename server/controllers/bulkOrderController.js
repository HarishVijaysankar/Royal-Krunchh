const BulkOrder = require('../models/BulkOrder');

// @desc    Submit new bulk order enquiry
// @route   POST /api/bulk-orders
// @access  Public
const createBulkOrder = async (req, res, next) => {
  try {
    const {
      businessName,
      phone,
      address,
      product,
      quantity,
      frequency,
      makingMethod,
    } = req.body;

    // Input validation
    const missingFields = [];
    if (!businessName) missingFields.push('Business Name');
    if (!phone) missingFields.push('Phone Number');
    if (!address) missingFields.push('Complete Address');
    if (!product) missingFields.push('Product selection');
    if (!quantity) missingFields.push('Quantity');
    if (!frequency) missingFields.push('Required Frequency');
    if (!makingMethod) missingFields.push('Preferred Making Method');

    if (missingFields.length > 0) {
      return res.status(400).json({
        success: false,
        message: `Missing required fields: ${missingFields.join(', ')}`,
        errors: missingFields.map((f) => `${f} is required`),
      });
    }

    // Phone format basic sanitization
    const sanitizedPhone = phone.toString().replace(/[^0-9+]/g, '');
    if (sanitizedPhone.length < 10) {
      return res.status(400).json({
        success: false,
        message: 'Please provide a valid 10-digit phone number',
        errors: ['Invalid phone number format'],
      });
    }

    const numQuantity = Number(quantity);
    if (isNaN(numQuantity) || numQuantity <= 0) {
      return res.status(400).json({
        success: false,
        message: 'Quantity must be a positive number',
        errors: ['Quantity must be greater than zero'],
      });
    }

    const order = await BulkOrder.create({
      businessName: String(businessName).trim(),
      phone: sanitizedPhone,
      address: String(address).trim(),
      product: String(product).trim(),
      quantity: numQuantity,
      frequency,
      makingMethod,
      status: 'new',
    });

    res.status(201).json({
      success: true,
      message: 'Bulk enquiry submitted successfully',
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get all bulk order enquiries
// @route   GET /api/bulk-orders
// @access  Private (Admin)
const getBulkOrders = async (req, res, next) => {
  try {
    const { status } = req.query;
    const limit = Math.min(Math.max(parseInt(req.query.limit, 10) || 50, 1), 200);
    const page = Math.max(parseInt(req.query.page, 10) || 1, 1);
    const filter = {};

    if (status && status !== 'all') {
      filter.status = status;
    }

    const skip = (page - 1) * limit;
    const total = await BulkOrder.countDocuments(filter);
    const orders = await BulkOrder.find(filter)
      .sort({ createdAt: -1 })
      .skip(skip)
      .limit(limit);

    res.json({
      success: true,
      count: orders.length,
      total,
      data: orders,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Get bulk order enquiry by ID
// @route   GET /api/bulk-orders/:id
// @access  Private (Admin)
const getBulkOrderById = async (req, res, next) => {
  try {
    const order = await BulkOrder.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Bulk order enquiry not found',
        errors: ['Bulk order not found with specified ID'],
      });
    }

    res.json({
      success: true,
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Update bulk order status & notes
// @route   PATCH /api/bulk-orders/:id/status
// @access  Private (Admin)
const updateOrderStatus = async (req, res, next) => {
  try {
    const { status, notes } = req.body;
    const validStatuses = ['new', 'contacted', 'processing', 'completed', 'cancelled'];

    if (status && !validStatuses.includes(status)) {
      return res.status(400).json({
        success: false,
        message: `Invalid status. Must be one of: ${validStatuses.join(', ')}`,
        errors: ['Invalid status value'],
      });
    }

    const updateData = {};
    if (status) updateData.status = status;
    if (notes !== undefined) updateData.notes = notes;

    const order = await BulkOrder.findByIdAndUpdate(
      req.params.id,
      { $set: updateData },
      { new: true, runValidators: true }
    );

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Bulk order enquiry not found',
        errors: ['Bulk order not found with specified ID'],
      });
    }

    res.json({
      success: true,
      message: 'Bulk order status updated successfully',
      data: order,
    });
  } catch (error) {
    next(error);
  }
};

// @desc    Delete bulk order enquiry
// @route   DELETE /api/bulk-orders/:id
// @access  Private (Admin)
const deleteBulkOrder = async (req, res, next) => {
  try {
    const order = await BulkOrder.findById(req.params.id);

    if (!order) {
      return res.status(404).json({
        success: false,
        message: 'Bulk order enquiry not found',
        errors: ['Bulk order not found with specified ID'],
      });
    }

    await order.deleteOne();

    res.json({
      success: true,
      message: 'Bulk order enquiry removed successfully',
      data: {},
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  createBulkOrder,
  getBulkOrders,
  getBulkOrderById,
  updateOrderStatus,
  deleteBulkOrder,
};
