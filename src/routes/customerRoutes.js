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

router.use(protect);

router.route('/').get(getCustomers).post(customerRules, createCustomer);

router
  .route('/:id')
  .get(getCustomer)
  .put(updateCustomerRules, updateCustomer)
  .delete(deleteCustomer);

module.exports = router;
