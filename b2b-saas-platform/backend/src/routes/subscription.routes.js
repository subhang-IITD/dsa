const express = require('express');
const { body } = require('express-validator');
const subscriptionController = require('../controllers/subscription.controller');
const { authenticate } = require('../middleware/auth');
const { checkRole } = require('../middleware/rbac');

const router = express.Router();

router.use(authenticate);

router.get('/:organizationId', subscriptionController.getSubscription);
router.post(
  '/:organizationId',
  checkRole(['OWNER', 'ADMIN']),
  [body('plan').isIn(['FREE', 'STARTER', 'PROFESSIONAL', 'ENTERPRISE'])],
  subscriptionController.createSubscription
);
router.put(
  '/:organizationId/:subscriptionId',
  checkRole(['OWNER', 'ADMIN']),
  subscriptionController.updateSubscription
);
router.post(
  '/:organizationId/:subscriptionId/cancel',
  checkRole(['OWNER', 'ADMIN']),
  subscriptionController.cancelSubscription
);

module.exports = router;
