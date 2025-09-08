const sequelize = require('../config/database');
const User = require('./User');
const Case = require('./Case');
const Team = require('./Team');
const Comment = require('./Comment');
const KnowledgeArticle = require('./KnowledgeArticle');
const Workflow = require('./Workflow');

User.hasMany(Case, { as: 'assignedCases', foreignKey: 'assignedToId' });
User.hasMany(Case, { as: 'createdCases', foreignKey: 'createdById' });
User.hasMany(Case, { as: 'customerCases', foreignKey: 'customerId' });
User.hasMany(Comment, { foreignKey: 'userId' });
User.hasMany(KnowledgeArticle, { as: 'articles', foreignKey: 'authorId' });
User.belongsToMany(Team, { through: 'TeamMembers', as: 'teams' });

Case.belongsTo(User, { as: 'assignedTo', foreignKey: 'assignedToId' });
Case.belongsTo(User, { as: 'createdBy', foreignKey: 'createdById' });
Case.belongsTo(User, { as: 'customer', foreignKey: 'customerId' });
Case.belongsTo(Team, { as: 'assignedTeam', foreignKey: 'assignedTeamId' });
Case.hasMany(Comment, { foreignKey: 'caseId' });

Team.belongsTo(User, { as: 'leader', foreignKey: 'leaderId' });
Team.belongsToMany(User, { through: 'TeamMembers', as: 'members' });
Team.hasMany(Case, { as: 'cases', foreignKey: 'assignedTeamId' });

Comment.belongsTo(Case, { foreignKey: 'caseId' });
Comment.belongsTo(User, { foreignKey: 'userId' });

KnowledgeArticle.belongsTo(User, { as: 'author', foreignKey: 'authorId' });

Workflow.belongsTo(User, { as: 'createdBy', foreignKey: 'createdById' });

const syncDatabase = async () => {
  try {
    await sequelize.sync({ alter: true });
    console.log('Database synchronized successfully');
  } catch (error) {
    console.error('Error synchronizing database:', error);
  }
};

module.exports = {
  sequelize,
  User,
  Case,
  Team,
  Comment,
  KnowledgeArticle,
  Workflow,
  syncDatabase
};