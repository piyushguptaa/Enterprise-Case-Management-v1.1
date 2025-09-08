const express = require('express');
const router = express.Router();
const { body, query, validationResult } = require('express-validator');
const { Case, User, Team, Comment } = require('../models');
const { authenticate, authorize } = require('../middleware/auth');
const { Op } = require('sequelize');

router.get('/', authenticate, async (req, res) => {
  try {
    const {
      status,
      priority,
      assignedTo,
      customer,
      category,
      search,
      page = 1,
      limit = 20,
      sortBy = 'createdAt',
      sortOrder = 'DESC'
    } = req.query;

    const where = {};
    
    if (req.user.role === 'customer') {
      where.customerId = req.user.id;
    } else if (req.user.role === 'agent') {
      where[Op.or] = [
        { assignedToId: req.user.id },
        { '$assignedTeam.members.id$': req.user.id }
      ];
    }

    if (status) where.status = status;
    if (priority) where.priority = priority;
    if (assignedTo) where.assignedToId = assignedTo;
    if (customer) where.customerId = customer;
    if (category) where.category = category;
    
    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { description: { [Op.iLike]: `%${search}%` } },
        { caseNumber: { [Op.iLike]: `%${search}%` } }
      ];
    }

    const offset = (page - 1) * limit;

    const cases = await Case.findAndCountAll({
      where,
      include: [
        { model: User, as: 'assignedTo', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: User, as: 'customer', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: Team, as: 'assignedTeam', attributes: ['id', 'name'] }
      ],
      limit: parseInt(limit),
      offset,
      order: [[sortBy, sortOrder]]
    });

    res.json({
      cases: cases.rows,
      total: cases.count,
      page: parseInt(page),
      totalPages: Math.ceil(cases.count / limit)
    });
  } catch (error) {
    console.error('Error fetching cases:', error);
    res.status(500).json({ error: 'Failed to fetch cases' });
  }
});

router.get('/:id', authenticate, async (req, res) => {
  try {
    const caseItem = await Case.findByPk(req.params.id, {
      include: [
        { model: User, as: 'assignedTo', attributes: ['id', 'firstName', 'lastName', 'email', 'avatar'] },
        { model: User, as: 'customer', attributes: ['id', 'firstName', 'lastName', 'email', 'phone'] },
        { model: User, as: 'createdBy', attributes: ['id', 'firstName', 'lastName'] },
        { model: Team, as: 'assignedTeam', attributes: ['id', 'name', 'department'] },
        {
          model: Comment,
          include: [{ model: User, attributes: ['id', 'firstName', 'lastName', 'avatar'] }],
          order: [['createdAt', 'DESC']]
        }
      ]
    });

    if (!caseItem) {
      return res.status(404).json({ error: 'Case not found' });
    }

    if (req.user.role === 'customer' && caseItem.customerId !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    res.json(caseItem);
  } catch (error) {
    console.error('Error fetching case:', error);
    res.status(500).json({ error: 'Failed to fetch case' });
  }
});

router.post('/', authenticate, [
  body('title').notEmpty().trim(),
  body('description').notEmpty().trim(),
  body('category').notEmpty(),
  body('priority').optional().isIn(['low', 'medium', 'high', 'urgent', 'critical']),
  body('channel').optional().isIn(['email', 'phone', 'chat', 'social', 'web', 'mobile', 'in_person'])
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const caseData = {
      ...req.body,
      createdById: req.user.id,
      customerId: req.user.role === 'customer' ? req.user.id : req.body.customerId
    };

    const newCase = await Case.create(caseData);
    
    const caseWithDetails = await Case.findByPk(newCase.id, {
      include: [
        { model: User, as: 'assignedTo', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: User, as: 'customer', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: User, as: 'createdBy', attributes: ['id', 'firstName', 'lastName'] }
      ]
    });

    res.status(201).json(caseWithDetails);
  } catch (error) {
    console.error('Error creating case:', error);
    res.status(500).json({ error: 'Failed to create case' });
  }
});

router.put('/:id', authenticate, async (req, res) => {
  try {
    const caseItem = await Case.findByPk(req.params.id);
    
    if (!caseItem) {
      return res.status(404).json({ error: 'Case not found' });
    }

    if (req.user.role === 'customer' && caseItem.customerId !== req.user.id) {
      return res.status(403).json({ error: 'Access denied' });
    }

    const allowedUpdates = [
      'title', 'description', 'status', 'priority', 'category',
      'subcategory', 'assignedToId', 'assignedTeamId', 'dueDate',
      'tags', 'customFields', 'internalNotes', 'resolution'
    ];

    const updates = {};
    allowedUpdates.forEach(field => {
      if (req.body[field] !== undefined) {
        updates[field] = req.body[field];
      }
    });

    if (updates.status === 'resolved' && !caseItem.resolvedAt) {
      updates.resolvedAt = new Date();
    } else if (updates.status === 'closed' && !caseItem.closedAt) {
      updates.closedAt = new Date();
    }

    await caseItem.update(updates);

    const updatedCase = await Case.findByPk(req.params.id, {
      include: [
        { model: User, as: 'assignedTo', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: User, as: 'customer', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: Team, as: 'assignedTeam', attributes: ['id', 'name'] }
      ]
    });

    res.json(updatedCase);
  } catch (error) {
    console.error('Error updating case:', error);
    res.status(500).json({ error: 'Failed to update case' });
  }
});

router.delete('/:id', authenticate, authorize('admin', 'manager'), async (req, res) => {
  try {
    const caseItem = await Case.findByPk(req.params.id);
    
    if (!caseItem) {
      return res.status(404).json({ error: 'Case not found' });
    }

    await caseItem.destroy();
    res.json({ message: 'Case deleted successfully' });
  } catch (error) {
    console.error('Error deleting case:', error);
    res.status(500).json({ error: 'Failed to delete case' });
  }
});

router.post('/:id/comments', authenticate, [
  body('content').notEmpty().trim(),
  body('type').optional().isIn(['comment', 'note', 'resolution', 'escalation']),
  body('isInternal').optional().isBoolean()
], async (req, res) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const caseItem = await Case.findByPk(req.params.id);
    
    if (!caseItem) {
      return res.status(404).json({ error: 'Case not found' });
    }

    const comment = await Comment.create({
      caseId: req.params.id,
      userId: req.user.id,
      content: req.body.content,
      type: req.body.type || 'comment',
      isInternal: req.body.isInternal || false,
      attachments: req.body.attachments || [],
      mentions: req.body.mentions || []
    });

    const commentWithUser = await Comment.findByPk(comment.id, {
      include: [{ model: User, attributes: ['id', 'firstName', 'lastName', 'avatar'] }]
    });

    if (!caseItem.firstResponseAt && req.user.role !== 'customer') {
      await caseItem.update({ firstResponseAt: new Date() });
    }

    res.status(201).json(commentWithUser);
  } catch (error) {
    console.error('Error adding comment:', error);
    res.status(500).json({ error: 'Failed to add comment' });
  }
});

router.post('/:id/assign', authenticate, authorize('admin', 'manager', 'agent'), [
  body('assigneeId').optional().isUUID(),
  body('teamId').optional().isUUID()
], async (req, res) => {
  try {
    const caseItem = await Case.findByPk(req.params.id);
    
    if (!caseItem) {
      return res.status(404).json({ error: 'Case not found' });
    }

    const updates = {};
    if (req.body.assigneeId) updates.assignedToId = req.body.assigneeId;
    if (req.body.teamId) updates.assignedTeamId = req.body.teamId;

    await caseItem.update(updates);

    const updatedCase = await Case.findByPk(req.params.id, {
      include: [
        { model: User, as: 'assignedTo', attributes: ['id', 'firstName', 'lastName', 'email'] },
        { model: Team, as: 'assignedTeam', attributes: ['id', 'name'] }
      ]
    });

    res.json(updatedCase);
  } catch (error) {
    console.error('Error assigning case:', error);
    res.status(500).json({ error: 'Failed to assign case' });
  }
});

router.post('/bulk-update', authenticate, authorize('admin', 'manager'), [
  body('caseIds').isArray(),
  body('updates').isObject()
], async (req, res) => {
  try {
    const { caseIds, updates } = req.body;
    
    const allowedUpdates = ['status', 'priority', 'assignedToId', 'assignedTeamId', 'tags'];
    const filteredUpdates = {};
    
    allowedUpdates.forEach(field => {
      if (updates[field] !== undefined) {
        filteredUpdates[field] = updates[field];
      }
    });

    await Case.update(filteredUpdates, {
      where: { id: { [Op.in]: caseIds } }
    });

    res.json({ message: `${caseIds.length} cases updated successfully` });
  } catch (error) {
    console.error('Error bulk updating cases:', error);
    res.status(500).json({ error: 'Failed to bulk update cases' });
  }
});

module.exports = router;