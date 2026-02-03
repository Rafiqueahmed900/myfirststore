
const Return = require('../models/Return');

// @desc    Create a new return request
// @route   POST /api/returns
const createReturn = async (req, res) => {
  try {
    const { orderId, userId, userName, productName, reason, condition, images } = req.body;
    
    const returnRequest = new Return({
      orderId,
      userId,
      userName,
      productName,
      reason,
      condition,
      images
    });

    const createdReturn = await returnRequest.save();
    res.status(201).json(createdReturn);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all returns (Admin)
// @route   GET /api/returns
const getReturns = async (req, res) => {
  try {
    const returns = await Return.find({}).sort({ createdAt: -1 });
    res.json(returns);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update return status (Admin)
// @route   PUT /api/returns/:id
const updateReturnStatus = async (req, res) => {
  try {
    const { status, refundAmount, adminNotes } = req.body;
    const returnRequest = await Return.findById(req.params.id);

    if (returnRequest) {
      returnRequest.status = status || returnRequest.status;
      if (refundAmount) returnRequest.refundAmount = refundAmount;
      if (adminNotes) returnRequest.adminNotes = adminNotes;

      const updatedReturn = await returnRequest.save();
      res.json(updatedReturn);
    } else {
      res.status(404).json({ message: 'Return request not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { createReturn, getReturns, updateReturnStatus };
