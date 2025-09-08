const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const KnowledgeArticle = sequelize.define('KnowledgeArticle', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  slug: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false
  },
  content: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  summary: {
    type: DataTypes.TEXT
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false
  },
  subcategory: {
    type: DataTypes.STRING
  },
  tags: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: []
  },
  authorId: {
    type: DataTypes.UUID,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  status: {
    type: DataTypes.ENUM('draft', 'published', 'archived', 'under_review'),
    defaultValue: 'draft'
  },
  visibility: {
    type: DataTypes.ENUM('public', 'internal', 'restricted'),
    defaultValue: 'public'
  },
  views: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  helpful: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  notHelpful: {
    type: DataTypes.INTEGER,
    defaultValue: 0
  },
  relatedArticles: {
    type: DataTypes.ARRAY(DataTypes.UUID),
    defaultValue: []
  },
  attachments: {
    type: DataTypes.JSONB,
    defaultValue: []
  },
  publishedAt: {
    type: DataTypes.DATE
  },
  lastReviewedAt: {
    type: DataTypes.DATE
  },
  metadata: {
    type: DataTypes.JSONB,
    defaultValue: {}
  }
}, {
  timestamps: true,
  indexes: [
    { fields: ['slug'] },
    { fields: ['category'] },
    { fields: ['status'] },
    { fields: ['tags'], using: 'gin' }
  ]
});

KnowledgeArticle.beforeCreate((article) => {
  if (!article.slug) {
    article.slug = article.title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/^-+|-+$/g, '');
  }
});

module.exports = KnowledgeArticle;