const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Case = sequelize.define('Case', {
  id: {
    type: DataTypes.UUID,
    defaultValue: DataTypes.UUIDV4,
    primaryKey: true
  },
  caseNumber: {
    type: DataTypes.STRING,
    unique: true,
    allowNull: false
  },
  title: {
    type: DataTypes.STRING,
    allowNull: false
  },
  description: {
    type: DataTypes.TEXT,
    allowNull: false
  },
  status: {
    type: DataTypes.ENUM('new', 'open', 'in_progress', 'pending', 'resolved', 'closed', 'escalated'),
    defaultValue: 'new'
  },
  priority: {
    type: DataTypes.ENUM('low', 'medium', 'high', 'urgent', 'critical'),
    defaultValue: 'medium'
  },
  category: {
    type: DataTypes.STRING,
    allowNull: false
  },
  subcategory: {
    type: DataTypes.STRING
  },
  channel: {
    type: DataTypes.ENUM('email', 'phone', 'chat', 'social', 'web', 'mobile', 'in_person'),
    defaultValue: 'web'
  },
  assignedToId: {
    type: DataTypes.UUID,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  assignedTeamId: {
    type: DataTypes.UUID,
    references: {
      model: 'Teams',
      key: 'id'
    }
  },
  customerId: {
    type: DataTypes.UUID,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  createdById: {
    type: DataTypes.UUID,
    references: {
      model: 'Users',
      key: 'id'
    }
  },
  dueDate: {
    type: DataTypes.DATE
  },
  resolvedAt: {
    type: DataTypes.DATE
  },
  closedAt: {
    type: DataTypes.DATE
  },
  firstResponseAt: {
    type: DataTypes.DATE
  },
  slaDeadline: {
    type: DataTypes.DATE
  },
  tags: {
    type: DataTypes.ARRAY(DataTypes.STRING),
    defaultValue: []
  },
  attachments: {
    type: DataTypes.JSONB,
    defaultValue: []
  },
  customFields: {
    type: DataTypes.JSONB,
    defaultValue: {}
  },
  internalNotes: {
    type: DataTypes.TEXT
  },
  resolution: {
    type: DataTypes.TEXT
  },
  satisfaction: {
    type: DataTypes.INTEGER,
    validate: {
      min: 1,
      max: 5
    }
  },
  metadata: {
    type: DataTypes.JSONB,
    defaultValue: {}
  }
}, {
  timestamps: true,
  indexes: [
    { fields: ['status'] },
    { fields: ['priority'] },
    { fields: ['assignedToId'] },
    { fields: ['customerId'] },
    { fields: ['createdAt'] },
    { fields: ['caseNumber'] }
  ]
});

Case.beforeCreate(async (caseInstance) => {
  const count = await Case.count();
  caseInstance.caseNumber = `CASE-${String(count + 1).padStart(6, '0')}`;
});

module.exports = Case;