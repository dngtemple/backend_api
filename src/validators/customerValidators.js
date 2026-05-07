const { body } = require('express-validator');

const customerRules = [
  body('fullName').trim().notEmpty().withMessage('Full name is required'),
  body('phoneNumber').trim().notEmpty().withMessage('Phone number is required'),
  body('email').isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('country').trim().notEmpty().withMessage('Country is required'),
  body('status')
    .optional()
    .isIn(['new', 'contacted', 'offer_sent', 'closed'])
    .withMessage('Status must be one of: new, contacted, offer_sent, closed'),
  body('notes').optional().trim(),
];

const updateCustomerRules = [
  body('fullName').optional().trim().notEmpty().withMessage('Full name cannot be empty'),
  body('phoneNumber').optional().trim().notEmpty().withMessage('Phone number cannot be empty'),
  body('email').optional().isEmail().withMessage('Valid email is required').normalizeEmail(),
  body('country').optional().trim().notEmpty().withMessage('Country cannot be empty'),
  body('status')
    .optional()
    .isIn(['new', 'contacted', 'offer_sent', 'closed'])
    .withMessage('Status must be one of: new, contacted, offer_sent, closed'),
  body('notes').optional().trim(),
];

module.exports = { customerRules, updateCustomerRules };
