const express = require('express');
const { body } = require('express-validator');
const organizationController = require('../controllers/organization.controller');
const { authenticate } = require('../middleware/auth');
const { checkRole } = require('../middleware/rbac');

const router = express.Router();

// All routes require authentication
router.use(authenticate);

/**
 * @swagger
 * /api/organizations:
 *   get:
 *     summary: Get user's organizations
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 */
router.get('/', organizationController.getUserOrganizations);

/**
 * @swagger
 * /api/organizations:
 *   post:
 *     summary: Create a new organization
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 */
router.post(
  '/',
  [
    body('name').trim().notEmpty(),
    body('slug').trim().notEmpty().matches(/^[a-z0-9-]+$/),
  ],
  organizationController.createOrganization
);

/**
 * @swagger
 * /api/organizations/:id:
 *   get:
 *     summary: Get organization details
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 */
router.get('/:organizationId', organizationController.getOrganization);

/**
 * @swagger
 * /api/organizations/:id:
 *   put:
 *     summary: Update organization
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 */
router.put(
  '/:organizationId',
  checkRole(['OWNER', 'ADMIN']),
  [
    body('name').optional().trim().notEmpty(),
    body('description').optional().trim(),
    body('website').optional().isURL(),
  ],
  organizationController.updateOrganization
);

/**
 * @swagger
 * /api/organizations/:id:
 *   delete:
 *     summary: Delete organization
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 */
router.delete(
  '/:organizationId',
  checkRole(['OWNER']),
  organizationController.deleteOrganization
);

/**
 * @swagger
 * /api/organizations/:id/members:
 *   get:
 *     summary: Get organization members
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 */
router.get('/:organizationId/members', organizationController.getMembers);

/**
 * @swagger
 * /api/organizations/:id/invite:
 *   post:
 *     summary: Invite user to organization
 *     tags: [Organizations]
 *     security:
 *       - bearerAuth: []
 */
router.post(
  '/:organizationId/invite',
  checkRole(['OWNER', 'ADMIN']),
  [
    body('email').isEmail().normalizeEmail(),
    body('role').isIn(['ADMIN', 'MEMBER', 'VIEWER']),
  ],
  organizationController.inviteUser
);

module.exports = router;
