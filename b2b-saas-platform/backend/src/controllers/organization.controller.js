const { validationResult } = require('express-validator');
const { PrismaClient } = require('@prisma/client');

const prisma = new PrismaClient();

const getUserOrganizations = async (req, res, next) => {
  try {
    const userId = req.user.id;

    const memberships = await prisma.membership.findMany({
      where: { userId, isActive: true },
      include: {
        organization: {
          include: {
            _count: {
              select: { memberships: true },
            },
            subscriptions: {
              take: 1,
              orderBy: { createdAt: 'desc' },
            },
          },
        },
      },
    });

    const organizations = memberships.map(m => ({
      id: m.organization.id,
      name: m.organization.name,
      slug: m.organization.slug,
      logo: m.organization.logo,
      description: m.organization.description,
      role: m.role,
      memberCount: m.organization._count.memberships,
      subscription: m.organization.subscriptions[0] || null,
    }));

    res.json({ organizations });
  } catch (error) {
    next(error);
  }
};

const createOrganization = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { name, slug, description, website } = req.body;
    const userId = req.user.id;

    // Create organization with owner membership
    const organization = await prisma.organization.create({
      data: {
        name,
        slug,
        description,
        website,
        ownerId: userId,
        memberships: {
          create: {
            userId,
            role: 'OWNER',
            joinedAt: new Date(),
          },
        },
        subscriptions: {
          create: {
            plan: 'FREE',
            status: 'TRIAL',
            trialEndsAt: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000), // 14 days
          },
        },
      },
      include: {
        memberships: true,
        subscriptions: true,
      },
    });

    res.status(201).json({
      message: 'Organization created successfully',
      organization,
    });
  } catch (error) {
    next(error);
  }
};

const getOrganization = async (req, res, next) => {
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

    const organization = await prisma.organization.findUnique({
      where: { id: organizationId },
      include: {
        _count: {
          select: { memberships: true },
        },
        subscriptions: {
          take: 1,
          orderBy: { createdAt: 'desc' },
        },
      },
    });

    if (!organization) {
      return res.status(404).json({ error: 'Organization not found' });
    }

    res.json({
      organization: {
        ...organization,
        userRole: membership.role,
      },
    });
  } catch (error) {
    next(error);
  }
};

const updateOrganization = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { organizationId } = req.params;
    const { name, description, website, logo } = req.body;

    const organization = await prisma.organization.update({
      where: { id: organizationId },
      data: {
        ...(name && { name }),
        ...(description !== undefined && { description }),
        ...(website && { website }),
        ...(logo !== undefined && { logo }),
      },
    });

    res.json({
      message: 'Organization updated successfully',
      organization,
    });
  } catch (error) {
    next(error);
  }
};

const deleteOrganization = async (req, res, next) => {
  try {
    const { organizationId } = req.params;

    await prisma.organization.delete({
      where: { id: organizationId },
    });

    res.json({ message: 'Organization deleted successfully' });
  } catch (error) {
    next(error);
  }
};

const getMembers = async (req, res, next) => {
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

    const members = await prisma.membership.findMany({
      where: { organizationId, isActive: true },
      include: {
        user: {
          select: {
            id: true,
            email: true,
            firstName: true,
            lastName: true,
            avatar: true,
          },
        },
      },
      orderBy: { joinedAt: 'asc' },
    });

    res.json({
      members: members.map(m => ({
        id: m.id,
        role: m.role,
        joinedAt: m.joinedAt,
        user: m.user,
      })),
    });
  } catch (error) {
    next(error);
  }
};

const inviteUser = async (req, res, next) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { organizationId } = req.params;
    const { email, role } = req.body;

    // Find user by email
    let user = await prisma.user.findUnique({
      where: { email },
    });

    if (!user) {
      return res.status(404).json({ error: 'User not found. User must register first.' });
    }

    // Check if user is already a member
    const existingMembership = await prisma.membership.findUnique({
      where: {
        userId_organizationId: {
          userId: user.id,
          organizationId,
        },
      },
    });

    if (existingMembership) {
      return res.status(400).json({ error: 'User is already a member' });
    }

    // Create membership
    const membership = await prisma.membership.create({
      data: {
        userId: user.id,
        organizationId,
        role,
        joinedAt: new Date(),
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

    res.status(201).json({
      message: 'User invited successfully',
      membership,
    });
  } catch (error) {
    next(error);
  }
};

module.exports = {
  getUserOrganizations,
  createOrganization,
  getOrganization,
  updateOrganization,
  deleteOrganization,
  getMembers,
  inviteUser,
};
