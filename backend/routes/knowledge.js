const express = require('express');
const router = express.Router();
const { KnowledgeArticle, User } = require('../models');
const { authenticate, authorize, optionalAuth } = require('../middleware/auth');
const { Op } = require('sequelize');

router.get('/', optionalAuth, async (req, res) => {
  try {
    const { category, search, tags, page = 1, limit = 20 } = req.query;
    const where = { status: 'published' };
    
    if (!req.user || req.user.role === 'customer') {
      where.visibility = 'public';
    }
    
    if (category) where.category = category;
    if (search) {
      where[Op.or] = [
        { title: { [Op.iLike]: `%${search}%` } },
        { content: { [Op.iLike]: `%${search}%` } },
        { summary: { [Op.iLike]: `%${search}%` } }
      ];
    }
    if (tags) {
      where.tags = { [Op.contains]: Array.isArray(tags) ? tags : [tags] };
    }

    const offset = (page - 1) * limit;
    
    const articles = await KnowledgeArticle.findAndCountAll({
      where,
      include: [{ model: User, as: 'author', attributes: ['id', 'firstName', 'lastName'] }],
      limit: parseInt(limit),
      offset,
      order: [['views', 'DESC'], ['helpful', 'DESC']]
    });

    res.json({
      articles: articles.rows,
      total: articles.count,
      page: parseInt(page),
      totalPages: Math.ceil(articles.count / limit)
    });
  } catch (error) {
    console.error('Error fetching articles:', error);
    res.status(500).json({ error: 'Failed to fetch articles' });
  }
});

router.get('/:id', optionalAuth, async (req, res) => {
  try {
    const article = await KnowledgeArticle.findByPk(req.params.id, {
      include: [{ model: User, as: 'author', attributes: ['id', 'firstName', 'lastName'] }]
    });

    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    if (article.status !== 'published' && (!req.user || req.user.role === 'customer')) {
      return res.status(403).json({ error: 'Access denied' });
    }

    await article.increment('views');
    res.json(article);
  } catch (error) {
    console.error('Error fetching article:', error);
    res.status(500).json({ error: 'Failed to fetch article' });
  }
});

router.post('/', authenticate, authorize('admin', 'manager', 'agent'), async (req, res) => {
  try {
    const article = await KnowledgeArticle.create({
      ...req.body,
      authorId: req.user.id
    });
    res.status(201).json(article);
  } catch (error) {
    console.error('Error creating article:', error);
    res.status(500).json({ error: 'Failed to create article' });
  }
});

router.put('/:id', authenticate, authorize('admin', 'manager', 'agent'), async (req, res) => {
  try {
    const article = await KnowledgeArticle.findByPk(req.params.id);
    
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    if (article.authorId !== req.user.id && req.user.role === 'agent') {
      return res.status(403).json({ error: 'Access denied' });
    }

    await article.update(req.body);
    res.json(article);
  } catch (error) {
    console.error('Error updating article:', error);
    res.status(500).json({ error: 'Failed to update article' });
  }
});

router.post('/:id/feedback', optionalAuth, async (req, res) => {
  try {
    const { helpful } = req.body;
    const article = await KnowledgeArticle.findByPk(req.params.id);
    
    if (!article) {
      return res.status(404).json({ error: 'Article not found' });
    }

    if (helpful) {
      await article.increment('helpful');
    } else {
      await article.increment('notHelpful');
    }

    res.json({ message: 'Feedback recorded' });
  } catch (error) {
    console.error('Error recording feedback:', error);
    res.status(500).json({ error: 'Failed to record feedback' });
  }
});

module.exports = router;