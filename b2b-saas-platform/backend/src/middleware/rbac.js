const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const checkRole = (allowedRoles) => {
  return async (req, res, next) => {
    try {
      const { organizationId } = req.params;
      const userId = req.user.id;

      if (!organizationId) {
        return res.status(400).json({ error: 'Organization ID is required' });
      }

      const membership = await prisma.membership.findUnique({
        where: {
          userId_organizationId: {
            userId,
            organizationId,
          },
        },
      });

      if (!membership) {
        return res.status(403).json({ error: 'Access denied: Not a member of this organization' });
      }

      if (!allowedRoles.includes(membership.role)) {
        return res.status(403).json({ error: 'Access denied: Insufficient permissions' });
      }

      req.membership = membership;
      next();
    } catch (error) {
      next(error);
    }
  };
};

module.exports = { checkRole };
