const express = require('express');
const router = express.Router();
const {
  createCustomer,
  getCustomers,
  getCustomer,
  updateCustomer,
  deleteCustomer,
} = require('../controllers/customerController');
const { protect } = require('../middleware/auth');
const { customerRules, updateCustomerRules } = require('../validators/customerValidators');

router.get('/', protect, getCustomers);
router.post('/', protect, ...customerRules, createCustomer);

router.get('/:id', protect, getCustomer);
router.put('/:id', protect, ...updateCustomerRules, updateCustomer);
router.delete('/:id', protect, deleteCustomer);

module.exports = router;
