const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const getUsers = async (req, res, next) => {
  try {
    const { organizationId } = req.params;
    const userId = req.user.id;

    // Check if user is a member
    const membership = await prisma.membership.findUnique({
      where: {
        userId_organizationId: {
          userId,
          organizationId,
        },
      },
    });

    if (!membership) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const users = await prisma.membership.findMany({
      where: { organizationId, isActive: true },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            avatar: true,
            isActive: true,
          },
        },
      },
    });

    res.json({
      users: users.map(m => ({
        ...m.user,
        role: m.role,
        joinedAt: m.joinedAt,
      })),
    });
  } catch (error) {
    next(error);
  }
};

const updateUser = async (req, res, next) => {
  try {
    const { organizationId, userId } = req.params;
    const { role } = req.body;

    const membership = await prisma.membership.update({
      where: {
        userId_organizationId: {
          userId,
          organizationId,
        },
      },
      data: {
        ...(role && { role }),
      },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
          },
        },
      },
    });

    res.json({
      message: 'User updated successfully',
      membership,
    });
  } catch (error) {
    next(error);
  }
};

const removeUser = async (req, res, next) => {
  try {
    const { organizationId, userId } = req.params;

    // Prevent removing the owner
    const organization = await prisma.organization.findUnique({
      where: { id: organizationId },
      select: { ownerId: true },
    });

    if (organization.ownerId === userId) {
      return res.status(400).json({ error: 'Cannot remove organization owner' });
    }

    await prisma.membership.delete({
      where: {
        userId_organizationId: {
          userId,
          organizationId,
        },
      },
    });

    res.json({ message: 'User removed successfully' });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUsers,
  updateUser,
  removeUser,
};
