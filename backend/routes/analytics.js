const express = require('express');
const router = express.Router();
const { Case, User, Team, Comment } = require('../models');
const { authenticate, authorize } = require('../middleware/auth');
const { Op } = require('sequelize');
const sequelize = require('../config/database');

router.get('/dashboard', authenticate, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;
    const where = {};
    
    if (startDate && endDate) {
      where.createdAt = {
        [Op.between]: [new Date(startDate), new Date(endDate)]
      };
    }

    const [
      totalCases,
      openCases,
      resolvedCases,
      avgResolutionTime,
      casesByStatus,
      casesByPriority,
      casesByCategory,
      topAgents
    ] = await Promise.all([
      Case.count({ where }),
      Case.count({ where: { ...where, status: ['new', 'open', 'in_progress'] } }),
      Case.count({ where: { ...where, status: 'resolved' } }),
      Case.findOne({
        where: { ...where, resolvedAt: { [Op.not]: null } },
        attributes: [
          [sequelize.fn('AVG', 
            sequelize.literal("EXTRACT(EPOCH FROM (\"resolvedAt\" - \"createdAt\"))/3600")
          ), 'avgHours']
        ],
        raw: true
      }),
      Case.findAll({
        where,
        attributes: ['status', [sequelize.fn('COUNT', '*'), 'count']],
        group: ['status'],
        raw: true
      }),
      Case.findAll({
        where,
        attributes: ['priority', [sequelize.fn('COUNT', '*'), 'count']],
        group: ['priority'],
        raw: true
      }),
      Case.findAll({
        where,
        attributes: ['category', [sequelize.fn('COUNT', '*'), 'count']],
        group: ['category'],
        raw: true
      }),
      Case.findAll({
        where: { ...where, assignedToId: { [Op.not]: null } },
        attributes: [
          'assignedToId',
          [sequelize.fn('COUNT', '*'), 'caseCount']
        ],
        include: [{
          model: User,
          as: 'assignedTo',
          attributes: ['firstName', 'lastName']
        }],
        group: ['assignedToId', 'assignedTo.id', 'assignedTo.firstName', 'assignedTo.lastName'],
        order: [[sequelize.fn('COUNT', '*'), 'DESC']],
        limit: 10,
        raw: false
      })
    ]);

    res.json({
      overview: {
        totalCases,
        openCases,
        resolvedCases,
        avgResolutionTime: avgResolutionTime?.avgHours || 0,
        resolutionRate: totalCases > 0 ? (resolvedCases / totalCases * 100).toFixed(1) : 0
      },
      distributions: {
        byStatus: casesByStatus,
        byPriority: casesByPriority,
        byCategory: casesByCategory
      },
      performance: {
        topAgents
      }
    });
  } catch (error) {
    console.error('Error fetching analytics:', error);
    res.status(500).json({ error: 'Failed to fetch analytics' });
  }
});

router.get('/trends', authenticate, authorize('admin', 'manager'), async (req, res) => {
  try {
    const { period = '7d' } = req.query;
    const dateRanges = {
      '7d': 7,
      '30d': 30,
      '90d': 90
    };
    
    const days = dateRanges[period] || 7;
    const startDate = new Date();
    startDate.setDate(startDate.getDate() - days);

    const trends = await Case.findAll({
      where: {
        createdAt: { [Op.gte]: startDate }
      },
      attributes: [
        [sequelize.fn('DATE', sequelize.col('createdAt')), 'date'],
        [sequelize.fn('COUNT', '*'), 'count']
      ],
      group: [sequelize.fn('DATE', sequelize.col('createdAt'))],
      order: [[sequelize.fn('DATE', sequelize.col('createdAt')), 'ASC']],
      raw: true
    });

    res.json(trends);
  } catch (error) {
    console.error('Error fetching trends:', error);
    res.status(500).json({ error: 'Failed to fetch trends' });
  }
});

router.get('/sla-compliance', authenticate, authorize('admin', 'manager'), async (req, res) => {
  try {
    const [totalWithSLA, metSLA, breachedSLA] = await Promise.all([
      Case.count({ where: { slaDeadline: { [Op.not]: null } } }),
      Case.count({
        where: {
          slaDeadline: { [Op.not]: null },
          [Op.or]: [
            { resolvedAt: { [Op.lte]: sequelize.col('slaDeadline') } },
            { resolvedAt: null, slaDeadline: { [Op.gt]: new Date() } }
          ]
        }
      }),
      Case.count({
        where: {
          slaDeadline: { [Op.not]: null },
          [Op.or]: [
            { resolvedAt: { [Op.gt]: sequelize.col('slaDeadline') } },
            { resolvedAt: null, slaDeadline: { [Op.lte]: new Date() } }
          ]
        }
      })
    ]);

    res.json({
      totalWithSLA,
      metSLA,
      breachedSLA,
      complianceRate: totalWithSLA > 0 ? (metSLA / totalWithSLA * 100).toFixed(1) : 100
    });
  } catch (error) {
    console.error('Error fetching SLA compliance:', error);
    res.status(500).json({ error: 'Failed to fetch SLA compliance' });
  }
});

module.exports = router;