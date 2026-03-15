const express = require('express');
const userController = require('../controllers/user.controller');
const { authenticate } = require('../middleware/auth');
const { checkRole } = require('../middleware/rbac');

const router = express.Router();

router.use(authenticate);

router.get('/:organizationId', userController.getUsers);
router.put('/:organizationId/:userId', checkRole(['OWNER', 'ADMIN']), userController.updateUser);
router.delete('/:organizationId/:userId', checkRole(['OWNER', 'ADMIN']), userController.removeUser);

module.exports = router;
