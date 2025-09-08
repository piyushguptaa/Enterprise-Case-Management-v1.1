// Professional CRM Case Management System
// Apollo.io inspired clean business interface

const http = require('http');
const url = require('url');

// Mock data
const mockUser = {
  id: '1',
  email: 'admin@example.com',
  firstName: 'Admin',
  lastName: 'User',
  role: 'admin'
};

const mockStats = {
  overview: {
    totalCases: 25,
    openCases: 8,
    resolvedCases: 17,
    avgResolutionTime: 24,
    resolutionRate: 68
  }
};

// Clean professional HTML template inspired by Apollo.io
const htmlTemplate = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Case Management - CRM Dashboard</title>
    <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&display=swap" rel="stylesheet">
    <style>
        * {
            margin: 0;
            padding: 0;
            box-sizing: border-box;
        }
        
        body {
            font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
            background: linear-gradient(135deg, #f8fafc 0%, #f1f5f9 100%);
            color: #1e293b;
            line-height: 1.6;
            -webkit-font-smoothing: antialiased;
        }
        
        /* Login Page */
        .login-container {
            min-height: 100vh;
            display: flex;
            align-items: center;
            justify-content: center;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            padding: 20px;
            position: relative;
        }
        
        .login-container::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: 
                radial-gradient(circle at 20% 20%, rgba(255, 255, 255, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 80% 80%, rgba(255, 255, 255, 0.1) 0%, transparent 50%);
        }
        
        .login-card {
            background: rgba(255, 255, 255, 0.95);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 20px;
            padding: 48px;
            box-shadow: 
                0 20px 25px -5px rgba(0, 0, 0, 0.1),
                0 10px 10px -5px rgba(0, 0, 0, 0.04);
            width: 100%;
            max-width: 420px;
            position: relative;
            z-index: 1;
        }
        
        .login-header {
            text-center;
            margin-bottom: 32px;
        }
        
        .login-title {
            font-size: 32px;
            font-weight: 800;
            background: linear-gradient(135deg, #667eea, #764ba2);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin-bottom: 8px;
            text-align: center;
        }
        
        .login-subtitle {
            color: #64748b;
            font-size: 16px;
            text-align: center;
        }
        
        .form-group {
            margin-bottom: 20px;
        }
        
        .form-label {
            display: block;
            font-weight: 500;
            color: #374151;
            margin-bottom: 6px;
            font-size: 14px;
        }
        
        .form-input {
            width: 100%;
            padding: 14px 18px;
            border: 2px solid #e2e8f0;
            border-radius: 12px;
            font-size: 16px;
            transition: all 0.3s ease;
            background: rgba(248, 250, 252, 0.8);
            backdrop-filter: blur(10px);
        }
        
        .form-input:focus {
            outline: none;
            border-color: #667eea;
            background: white;
            box-shadow: 
                0 0 0 4px rgba(102, 126, 234, 0.1),
                0 4px 6px -1px rgba(0, 0, 0, 0.1);
            transform: translateY(-1px);
        }
        
        .btn {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding: 12px 24px;
            border: none;
            border-radius: 8px;
            font-size: 16px;
            font-weight: 500;
            cursor: pointer;
            transition: all 0.2s;
            text-decoration: none;
        }
        
        .btn-primary {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            width: 100%;
            box-shadow: 0 4px 6px -1px rgba(102, 126, 234, 0.4);
        }
        
        .btn-primary:hover {
            background: linear-gradient(135deg, #5a6fd8 0%, #6a4190 100%);
            box-shadow: 0 8px 15px -3px rgba(102, 126, 234, 0.4);
            transform: translateY(-2px);
        }
        
        .btn-primary:disabled {
            background-color: #9ca3af;
            cursor: not-allowed;
        }
        
        .demo-info {
            margin-top: 24px;
            padding: 16px;
            background-color: #f1f5f9;
            border-radius: 8px;
            text-align: center;
            font-size: 14px;
            color: #64748b;
        }
        
        /* Main App Layout */
        .app-container {
            display: flex;
            height: 100vh;
        }
        
        /* Sidebar */
        .sidebar {
            width: 320px;
            background: linear-gradient(180deg, #1e293b 0%, #334155 100%);
            box-shadow: 4px 0 15px rgba(0, 0, 0, 0.1);
            flex-shrink: 0;
            overflow-y: auto;
            position: relative;
        }
        
        .sidebar::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: 
                radial-gradient(circle at 30% 20%, rgba(102, 126, 234, 0.1) 0%, transparent 50%),
                radial-gradient(circle at 70% 80%, rgba(118, 75, 162, 0.1) 0%, transparent 50%);
        }
        
        .sidebar-header {
            padding: 32px 28px 24px;
            border-bottom: 1px solid rgba(255, 255, 255, 0.1);
            position: relative;
            z-index: 1;
        }
        
        .logo {
            font-size: 24px;
            font-weight: 800;
            background: linear-gradient(135deg, #fff 0%, #e2e8f0 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .logo-subtitle {
            font-size: 14px;
            color: rgba(255, 255, 255, 0.7);
            margin-top: 4px;
        }
        
        .sidebar-nav {
            padding: 24px 0;
            position: relative;
            z-index: 1;
        }
        
        .nav-section {
            margin-bottom: 40px;
        }
        
        .nav-section-title {
            padding: 0 28px 12px;
            font-size: 11px;
            font-weight: 700;
            color: rgba(255, 255, 255, 0.5);
            text-transform: uppercase;
            letter-spacing: 0.1em;
        }
        
        .nav-item {
            display: flex;
            align-items: center;
            padding: 14px 28px;
            margin: 0 16px 8px;
            color: rgba(255, 255, 255, 0.8);
            text-decoration: none;
            font-size: 14px;
            font-weight: 500;
            transition: all 0.3s ease;
            border: none;
            background: none;
            width: calc(100% - 32px);
            text-align: left;
            cursor: pointer;
            border-radius: 12px;
            position: relative;
        }
        
        .nav-item::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(135deg, rgba(255, 255, 255, 0.1), rgba(255, 255, 255, 0.05));
            border-radius: 12px;
            opacity: 0;
            transition: opacity 0.3s ease;
        }
        
        .nav-item:hover::before {
            opacity: 1;
        }
        
        .nav-item:hover {
            color: white;
            transform: translateX(4px);
        }
        
        .nav-item.active {
            background: linear-gradient(135deg, rgba(102, 126, 234, 0.2), rgba(118, 75, 162, 0.2));
            color: white;
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
        }
        
        .nav-item.active::before {
            opacity: 1;
        }
        
        .nav-icon {
            width: 20px;
            height: 20px;
            margin-right: 12px;
            font-size: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
        }
        
        /* Main Content */
        .main-content {
            flex: 1;
            display: flex;
            flex-direction: column;
            overflow: hidden;
        }
        
        /* Top Header */
        .top-header {
            background-color: white;
            border-bottom: 1px solid #e2e8f0;
            padding: 16px 32px;
            display: flex;
            align-items: center;
            justify-content: space-between;
        }
        
        .page-title {
            font-size: 24px;
            font-weight: 700;
            color: #1e293b;
        }
        
        .header-actions {
            display: flex;
            align-items: center;
            gap: 16px;
        }
        
        .user-info {
            display: flex;
            align-items: center;
            gap: 12px;
        }
        
        .user-name {
            font-size: 14px;
            font-weight: 500;
            color: #374151;
        }
        
        .btn-secondary {
            background-color: #f8fafc;
            color: #374151;
            border: 1px solid #d1d5db;
        }
        
        .btn-secondary:hover {
            background-color: #f1f5f9;
        }
        
        /* Content Area */
        .content-area {
            flex: 1;
            padding: 40px;
            overflow-y: auto;
            background: 
                radial-gradient(circle at 10% 20%, rgba(102, 126, 234, 0.05) 0%, transparent 50%),
                radial-gradient(circle at 90% 80%, rgba(118, 75, 162, 0.05) 0%, transparent 50%);
        }
        
        /* Dashboard Stats */
        .stats-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
            gap: 24px;
            margin-bottom: 32px;
        }
        
        .stat-card {
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 20px;
            padding: 32px;
            transition: all 0.4s ease;
            position: relative;
            overflow: hidden;
        }
        
        .stat-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            height: 4px;
            background: linear-gradient(135deg, #667eea, #764ba2);
        }
        
        .stat-card:hover {
            transform: translateY(-8px);
            box-shadow: 
                0 20px 25px -5px rgba(0, 0, 0, 0.1),
                0 10px 10px -5px rgba(0, 0, 0, 0.04);
            background: rgba(255, 255, 255, 0.95);
        }
        
        .stat-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 16px;
        }
        
        .stat-title {
            font-size: 14px;
            font-weight: 500;
            color: #64748b;
            text-transform: uppercase;
            letter-spacing: 0.025em;
        }
        
        .stat-icon {
            width: 60px;
            height: 60px;
            border-radius: 16px;
            display: flex;
            align-items: center;
            justify-content: center;
            font-size: 24px;
            box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
        }
        
        .stat-value {
            font-size: 48px;
            font-weight: 800;
            background: linear-gradient(135deg, #667eea, #764ba2);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            margin-bottom: 12px;
            line-height: 1;
        }
        
        .stat-change {
            font-size: 14px;
            font-weight: 500;
        }
        
        .stat-change.positive {
            color: #059669;
        }
        
        .stat-change.negative {
            color: #dc2626;
        }
        
        .stat-change.neutral {
            color: #64748b;
        }
        
        /* Quick Actions */
        .actions-section {
            background: rgba(255, 255, 255, 0.8);
            backdrop-filter: blur(20px);
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 24px;
            padding: 40px;
            margin-bottom: 32px;
            box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);
        }
        
        .section-header {
            margin-bottom: 20px;
        }
        
        .section-title {
            font-size: 24px;
            font-weight: 700;
            background: linear-gradient(135deg, #1e293b, #475569);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
        }
        
        .actions-grid {
            display: grid;
            grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
            gap: 16px;
        }
        
        .action-card {
            padding: 32px 24px;
            background: rgba(255, 255, 255, 0.6);
            backdrop-filter: blur(10px);
            border: 2px solid rgba(102, 126, 234, 0.1);
            border-radius: 20px;
            text-align: center;
            cursor: pointer;
            transition: all 0.4s ease;
            text-decoration: none;
            color: inherit;
            position: relative;
            overflow: hidden;
        }
        
        .action-card::before {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(135deg, rgba(102, 126, 234, 0.1), rgba(118, 75, 162, 0.1));
            opacity: 0;
            transition: opacity 0.4s ease;
        }
        
        .action-card:hover::before {
            opacity: 1;
        }
        
        .action-card:hover {
            transform: translateY(-8px);
            border-color: rgba(102, 126, 234, 0.3);
            box-shadow: 
                0 20px 25px -5px rgba(102, 126, 234, 0.25),
                0 10px 10px -5px rgba(102, 126, 234, 0.04);
            background: rgba(255, 255, 255, 0.9);
        }
        
        .action-icon {
            font-size: 32px;
            margin-bottom: 12px;
            display: block;
        }
        
        .action-title {
            font-size: 14px;
            font-weight: 500;
            color: #374151;
        }
        
        /* Modal */
        .modal {
            position: fixed;
            top: 0;
            left: 0;
            width: 100%;
            height: 100%;
            background: rgba(0, 0, 0, 0.5);
            display: flex;
            align-items: center;
            justify-content: center;
            z-index: 1000;
        }
        
        .modal-content {
            background: white;
            border-radius: 12px;
            padding: 32px;
            max-width: 600px;
            width: 90%;
            max-height: 80vh;
            overflow-y: auto;
            box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
        }
        
        .modal-header {
            display: flex;
            align-items: center;
            justify-content: space-between;
            margin-bottom: 24px;
        }
        
        .modal-title {
            font-size: 20px;
            font-weight: 600;
            color: #1e293b;
        }
        
        .close-btn {
            width: 32px;
            height: 32px;
            border: none;
            background: none;
            cursor: pointer;
            color: #64748b;
            font-size: 20px;
            display: flex;
            align-items: center;
            justify-content: center;
            border-radius: 6px;
        }
        
        .close-btn:hover {
            background-color: #f1f5f9;
            color: #374151;
        }
        
        .modal-body {
            color: #64748b;
            line-height: 1.6;
        }
        
        /* Form Elements in Modal */
        .modal .form-group {
            margin-bottom: 20px;
        }
        
        .modal textarea.form-input {
            resize: vertical;
            min-height: 100px;
        }
        
        .modal select.form-input {
            cursor: pointer;
        }
        
        /* Notification */
        .notification {
            position: fixed;
            top: 20px;
            right: 20px;
            background: white;
            border: 1px solid #e2e8f0;
            border-radius: 8px;
            padding: 16px;
            box-shadow: 0 10px 15px -3px rgba(0, 0, 0, 0.1);
            z-index: 1001;
            min-width: 300px;
        }
        
        .notification.success {
            border-left: 4px solid #059669;
        }
        
        .notification.error {
            border-left: 4px solid #dc2626;
        }
        
        .notification.info {
            border-left: 4px solid #2563eb;
        }
        
        .notification-title {
            font-weight: 500;
            margin-bottom: 4px;
        }
        
        .notification-message {
            font-size: 14px;
            color: #64748b;
        }
        
        /* Utility Classes */
        .hidden {
            display: none !important;
        }
        
        /* Responsive */
        @media (max-width: 768px) {
            .app-container {
                flex-direction: column;
            }
            
            .sidebar {
                width: 100%;
                height: auto;
                border-right: none;
                border-bottom: 1px solid #e2e8f0;
            }
            
            .content-area {
                padding: 20px;
            }
            
            .stats-grid {
                grid-template-columns: 1fr;
            }
            
            .actions-grid {
                grid-template-columns: 1fr;
            }
        }
    </style>
</head>
<body>
    <div id="app">
        <!-- Login Page -->
        <div id="loginPage" class="login-container">
            <div class="login-card">
                <div class="login-header">
                    <h1 class="login-title">Case Management</h1>
                    <p class="login-subtitle">Sign in to your CRM dashboard</p>
                </div>
                <form id="loginForm">
                    <div class="form-group">
                        <label class="form-label">Email</label>
                        <input type="email" class="form-input" id="email" value="admin@example.com" placeholder="Enter your email" required>
                    </div>
                    <div class="form-group">
                        <label class="form-label">Password</label>
                        <input type="password" class="form-input" id="password" value="admin123" placeholder="Enter your password" required>
                    </div>
                    <button type="submit" class="btn btn-primary" id="loginBtn">
                        Sign In
                    </button>
                </form>
                <div class="demo-info">
                    <strong>Demo Account</strong><br>
                    Email: admin@example.com<br>
                    Password: admin123
                </div>
            </div>
        </div>

        <!-- Main Application -->
        <div id="mainApp" class="app-container hidden">
            <!-- Sidebar -->
            <aside class="sidebar">
                <div class="sidebar-header">
                    <div class="logo">CaseFlow</div>
                    <div class="logo-subtitle">Case Management CRM</div>
                </div>
                
                <nav class="sidebar-nav">
                    <div class="nav-section">
                        <div class="nav-section-title">Dashboard</div>
                        <button class="nav-item active" onclick="showDashboard()">
                            <span class="nav-icon">📊</span>
                            Overview
                        </button>
                        <button class="nav-item" onclick="showAnalyticsModal()">
                            <span class="nav-icon">📈</span>
                            Analytics
                        </button>
                        <button class="nav-item" onclick="showReportsModal()">
                            <span class="nav-icon">📋</span>
                            Reports
                        </button>
                        <button class="nav-item" onclick="showPerformanceModal()">
                            <span class="nav-icon">🎯</span>
                            Performance
                        </button>
                    </div>
                    
                    <div class="nav-section">
                        <div class="nav-section-title">Case Management</div>
                        <button class="nav-item" onclick="showCreateCaseModal()">
                            <span class="nav-icon">➕</span>
                            Create Case
                        </button>
                        <button class="nav-item" onclick="showAllCasesModal()">
                            <span class="nav-icon">📋</span>
                            All Cases
                        </button>
                        <button class="nav-item" onclick="showEscalationsModal()">
                            <span class="nav-icon">⚡</span>
                            Escalations
                        </button>
                        <button class="nav-item" onclick="showCaseStatusModal()">
                            <span class="nav-icon">📊</span>
                            Case Status
                        </button>
                        <button class="nav-item" onclick="showAssignmentModal()">
                            <span class="nav-icon">👤</span>
                            Assignments
                        </button>
                    </div>
                    
                    <div class="nav-section">
                        <div class="nav-section-title">Customer Support</div>
                        <button class="nav-item" onclick="showCustomersModal()">
                            <span class="nav-icon">👥</span>
                            Customers
                        </button>
                        <button class="nav-item" onclick="showContactHistoryModal()">
                            <span class="nav-icon">📞</span>
                            Contact History
                        </button>
                        <button class="nav-item" onclick="showFeedbackModal()">
                            <span class="nav-icon">⭐</span>
                            Feedback
                        </button>
                        <button class="nav-item" onclick="showSatisfactionModal()">
                            <span class="nav-icon">😊</span>
                            Satisfaction
                        </button>
                    </div>
                    
                    <div class="nav-section">
                        <div class="nav-section-title">Knowledge & Resources</div>
                        <button class="nav-item" onclick="showKnowledgeBaseModal()">
                            <span class="nav-icon">📚</span>
                            Knowledge Base
                        </button>
                        <button class="nav-item" onclick="showFAQModal()">
                            <span class="nav-icon">❓</span>
                            FAQ Management
                        </button>
                        <button class="nav-item" onclick="showDocumentsModal()">
                            <span class="nav-icon">📄</span>
                            Documents
                        </button>
                        <button class="nav-item" onclick="showTemplatesModal()">
                            <span class="nav-icon">📝</span>
                            Templates
                        </button>
                    </div>
                    
                    <div class="nav-section">
                        <div class="nav-section-title">Team & Workflow</div>
                        <button class="nav-item" onclick="showTeamModal()">
                            <span class="nav-icon">👥</span>
                            Team Management
                        </button>
                        <button class="nav-item" onclick="showSkillsModal()">
                            <span class="nav-icon">🎓</span>
                            Skills & Training
                        </button>
                        <button class="nav-item" onclick="showWorkflowModal()">
                            <span class="nav-icon">⚙️</span>
                            Workflow Rules
                        </button>
                        <button class="nav-item" onclick="showAutomationModal()">
                            <span class="nav-icon">🤖</span>
                            Automation
                        </button>
                        <button class="nav-item" onclick="showSchedulingModal()">
                            <span class="nav-icon">📅</span>
                            Scheduling
                        </button>
                    </div>
                    
                    <div class="nav-section">
                        <div class="nav-section-title">Quality & Compliance</div>
                        <button class="nav-item" onclick="showSLAModal()">
                            <span class="nav-icon">⏱️</span>
                            SLA Tracking
                        </button>
                        <button class="nav-item" onclick="showQualityModal()">
                            <span class="nav-icon">✅</span>
                            Quality Assurance
                        </button>
                        <button class="nav-item" onclick="showComplianceModal()">
                            <span class="nav-icon">🔒</span>
                            Compliance
                        </button>
                        <button class="nav-item" onclick="showAuditModal()">
                            <span class="nav-icon">📊</span>
                            Audit Trails
                        </button>
                    </div>
                    
                    <div class="nav-section">
                        <div class="nav-section-title">Communication</div>
                        <button class="nav-item" onclick="showEmailModal()">
                            <span class="nav-icon">📧</span>
                            Email Integration
                        </button>
                        <button class="nav-item" onclick="showChatModal()">
                            <span class="nav-icon">💬</span>
                            Live Chat
                        </button>
                        <button class="nav-item" onclick="showSocialModal()">
                            <span class="nav-icon">📱</span>
                            Social Media
                        </button>
                        <button class="nav-item" onclick="showNotificationsModal()">
                            <span class="nav-icon">🔔</span>
                            Notifications
                        </button>
                    </div>
                    
                    <div class="nav-section">
                        <div class="nav-section-title">Administration</div>
                        <button class="nav-item" onclick="showUserManagementModal()">
                            <span class="nav-icon">👤</span>
                            User Management
                        </button>
                        <button class="nav-item" onclick="showPermissionsModal()">
                            <span class="nav-icon">🔐</span>
                            Permissions
                        </button>
                        <button class="nav-item" onclick="showSystemConfigModal()">
                            <span class="nav-icon">⚙️</span>
                            System Config
                        </button>
                        <button class="nav-item" onclick="showIntegrationsModal()">
                            <span class="nav-icon">🔗</span>
                            Integrations
                        </button>
                        <button class="nav-item" onclick="showBackupModal()">
                            <span class="nav-icon">💾</span>
                            Backup & Security
                        </button>
                    </div>
                </nav>
            </aside>

            <!-- Main Content -->
            <main class="main-content">
                <!-- Top Header -->
                <header class="top-header">
                    <h1 class="page-title" id="pageTitle">Dashboard Overview</h1>
                    <div class="header-actions">
                        <div class="user-info">
                            <span class="user-name" id="welcomeText">Admin User</span>
                            <button class="btn btn-secondary" id="logoutBtn">Sign Out</button>
                        </div>
                    </div>
                </header>

                <!-- Content Area -->
                <div class="content-area">
                    <!-- Dashboard Content -->
                    <div id="dashboardContent">
                        <!-- Stats Cards -->
                        <div class="stats-grid">
                            <div class="stat-card">
                                <div class="stat-header">
                                    <div class="stat-title">Total Cases</div>
                                    <div class="stat-icon" style="background-color: #eff6ff; color: #2563eb;">📊</div>
                                </div>
                                <div class="stat-value" id="totalCases">25</div>
                                <div class="stat-change positive">↗ 12% increase</div>
                            </div>
                            
                            <div class="stat-card">
                                <div class="stat-header">
                                    <div class="stat-title">Open Cases</div>
                                    <div class="stat-icon" style="background-color: #fef3c7; color: #d97706;">⏳</div>
                                </div>
                                <div class="stat-value" id="openCases">8</div>
                                <div class="stat-change neutral">3 new today</div>
                            </div>
                            
                            <div class="stat-card">
                                <div class="stat-header">
                                    <div class="stat-title">Resolved</div>
                                    <div class="stat-icon" style="background-color: #dcfce7; color: #16a34a;">✅</div>
                                </div>
                                <div class="stat-value" id="resolvedCases">17</div>
                                <div class="stat-change positive">↗ 5 this week</div>
                            </div>
                            
                            <div class="stat-card">
                                <div class="stat-header">
                                    <div class="stat-title">Success Rate</div>
                                    <div class="stat-icon" style="background-color: #f0f9ff; color: #0284c7;">🎯</div>
                                </div>
                                <div class="stat-value" id="resolutionRate">68%</div>
                                <div class="stat-change positive">↗ +2% this month</div>
                            </div>
                        </div>

                        <!-- Quick Actions -->
                        <div class="actions-section">
                            <div class="section-header">
                                <h2 class="section-title">Quick Actions</h2>
                            </div>
                            <div class="actions-grid">
                                <button class="action-card" onclick="showCreateCaseModal()">
                                    <span class="action-icon">➕</span>
                                    <div class="action-title">Create New Case</div>
                                </button>
                                
                                <button class="action-card" onclick="showNotification('Case search coming soon', 'info')">
                                    <span class="action-icon">🔍</span>
                                    <div class="action-title">Search Cases</div>
                                </button>
                                
                                <button class="action-card" onclick="showEscalationsModal()">
                                    <span class="action-icon">⚡</span>
                                    <div class="action-title">View Escalations</div>
                                </button>
                                
                                <button class="action-card" onclick="showSLAModal()">
                                    <span class="action-icon">⏱️</span>
                                    <div class="action-title">SLA Dashboard</div>
                                </button>
                                
                                <button class="action-card" onclick="showNotification('Reports coming soon', 'info')">
                                    <span class="action-icon">📊</span>
                                    <div class="action-title">Generate Report</div>
                                </button>
                                
                                <button class="action-card" onclick="showNotification('Settings coming soon', 'info')">
                                    <span class="action-icon">⚙️</span>
                                    <div class="action-title">Settings</div>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </main>
        </div>
    </div>

    <script>
        let currentUser = null;

        // Check for existing session
        const token = localStorage.getItem('token');
        if (token) {
            fetch('/api/auth/me', {
                headers: { 'Authorization': 'Bearer ' + token }
            })
            .then(response => response.json())
            .then(data => {
                if (data.user) {
                    currentUser = data.user;
                    showMainApp();
                    loadStats();
                } else {
                    localStorage.removeItem('token');
                }
            })
            .catch(() => {
                localStorage.removeItem('token');
            });
        }

        // Login form handler
        document.getElementById('loginForm').addEventListener('submit', async function(e) {
            e.preventDefault();
            const email = document.getElementById('email').value;
            const password = document.getElementById('password').value;
            const loginBtn = document.getElementById('loginBtn');
            
            loginBtn.textContent = 'Signing in...';
            loginBtn.disabled = true;

            try {
                const response = await fetch('/api/auth/login', {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify({ email, password })
                });
                
                const result = await response.json();
                
                if (result.token) {
                    localStorage.setItem('token', result.token);
                    currentUser = result.user;
                    showMainApp();
                    loadStats();
                } else {
                    showNotification('Login failed: ' + (result.error || 'Unknown error'), 'error');
                }
            } catch (error) {
                showNotification('Login failed: Network error', 'error');
            } finally {
                loginBtn.textContent = 'Sign In';
                loginBtn.disabled = false;
            }
        });

        // Logout handler
        document.getElementById('logoutBtn').addEventListener('click', function() {
            localStorage.removeItem('token');
            currentUser = null;
            showLogin();
        });

        // Show/hide pages
        function showLogin() {
            document.getElementById('loginPage').classList.remove('hidden');
            document.getElementById('mainApp').classList.add('hidden');
        }

        function showMainApp() {
            document.getElementById('loginPage').classList.add('hidden');
            document.getElementById('mainApp').classList.remove('hidden');
            if (currentUser) {
                document.getElementById('welcomeText').textContent = 
                    currentUser.firstName + ' ' + currentUser.lastName;
            }
        }

        function showDashboard() {
            document.getElementById('pageTitle').textContent = 'Dashboard Overview';
            document.getElementById('dashboardContent').classList.remove('hidden');
            
            // Update active nav
            document.querySelectorAll('.nav-item').forEach(item => item.classList.remove('active'));
            event.target.classList.add('active');
        }

        // Load dashboard stats
        async function loadStats() {
            try {
                const response = await fetch('/api/analytics/dashboard');
                const data = await response.json();
                const stats = data.overview;
                
                document.getElementById('totalCases').textContent = stats.totalCases;
                document.getElementById('openCases').textContent = stats.openCases;
                document.getElementById('resolvedCases').textContent = stats.resolvedCases;
                document.getElementById('resolutionRate').textContent = stats.resolutionRate + '%';
            } catch (error) {
                console.error('Failed to load stats:', error);
            }
        }

        // Modal functions
        function showCreateCaseModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">Create New Case</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<form>' +
                '<div class="form-group">' +
                '<label class="form-label">Customer Email</label>' +
                '<input type="email" class="form-input" placeholder="customer@example.com" required>' +
                '</div>' +
                '<div class="form-group">' +
                '<label class="form-label">Subject</label>' +
                '<input type="text" class="form-input" placeholder="Brief description of the issue" required>' +
                '</div>' +
                '<div class="form-group">' +
                '<label class="form-label">Priority</label>' +
                '<select class="form-input">' +
                '<option value="low">Low</option>' +
                '<option value="medium">Medium</option>' +
                '<option value="high">High</option>' +
                '<option value="critical">Critical</option>' +
                '</select>' +
                '</div>' +
                '<div class="form-group">' +
                '<label class="form-label">Category</label>' +
                '<select class="form-input">' +
                '<option value="technical">Technical Support</option>' +
                '<option value="billing">Billing</option>' +
                '<option value="general">General Inquiry</option>' +
                '<option value="complaint">Complaint</option>' +
                '</select>' +
                '</div>' +
                '<div class="form-group">' +
                '<label class="form-label">Description</label>' +
                '<textarea class="form-input" placeholder="Detailed description of the case" required></textarea>' +
                '</div>' +
                '<div style="display: flex; gap: 12px; justify-content: flex-end;">' +
                '<button type="button" class="btn btn-secondary" onclick="this.closest(\\'.modal\\').remove()">Cancel</button>' +
                '<button type="button" class="btn btn-primary" onclick="createCase(this)">Create Case</button>' +
                '</div>' +
                '</form>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        function createCase(button) {
            button.textContent = 'Creating...';
            button.disabled = true;
            
            setTimeout(() => {
                button.closest('.modal').remove();
                showNotification('Case created successfully!', 'success');
                // Optionally reload stats here
            }, 1000);
        }

        function showEscalationsModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">Case Escalations</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<div style="margin-bottom: 24px;">' +
                '<h3 style="color: #dc2626; margin-bottom: 16px;">High Priority Escalations</h3>' +
                '<div style="border: 1px solid #fecaca; background: #fef2f2; padding: 20px; border-radius: 8px; margin-bottom: 16px;">' +
                '<div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">' +
                '<h4 style="color: #dc2626; margin: 0;">System Outage - Case #2024-001</h4>' +
                '<span style="background: #dc2626; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px;">CRITICAL</span>' +
                '</div>' +
                '<p style="margin-bottom: 8px;">Multiple customers reporting complete service unavailability</p>' +
                '<p style="font-size: 14px; color: #64748b;">Escalated 2 hours ago • Assigned to: Technical Team</p>' +
                '</div>' +
                '<div style="border: 1px solid #fed7aa; background: #fff7ed; padding: 20px; border-radius: 8px;">' +
                '<div style="display: flex; justify-content: space-between; align-items: start; margin-bottom: 8px;">' +
                '<h4 style="color: #ea580c; margin: 0;">Payment Processing - Case #2024-002</h4>' +
                '<span style="background: #ea580c; color: white; padding: 4px 8px; border-radius: 4px; font-size: 12px;">HIGH</span>' +
                '</div>' +
                '<p style="margin-bottom: 8px;">Customer unable to process payment for premium subscription</p>' +
                '<p style="font-size: 14px; color: #64748b;">Escalated 45 minutes ago • Assigned to: Billing Team</p>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        function showSLAModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">SLA Dashboard</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<div class="stats-grid" style="margin-bottom: 24px;">' +
                '<div class="stat-card">' +
                '<div class="stat-header">' +
                '<div class="stat-title">On Track</div>' +
                '<div class="stat-icon" style="background-color: #dcfce7; color: #16a34a;">✅</div>' +
                '</div>' +
                '<div class="stat-value">18</div>' +
                '<div class="stat-change positive">Meeting SLA requirements</div>' +
                '</div>' +
                '<div class="stat-card">' +
                '<div class="stat-header">' +
                '<div class="stat-title">At Risk</div>' +
                '<div class="stat-icon" style="background-color: #fef3c7; color: #d97706;">⚠️</div>' +
                '</div>' +
                '<div class="stat-value">5</div>' +
                '<div class="stat-change neutral">Approaching deadline</div>' +
                '</div>' +
                '<div class="stat-card">' +
                '<div class="stat-header">' +
                '<div class="stat-title">Breached</div>' +
                '<div class="stat-icon" style="background-color: #fecaca; color: #dc2626;">❌</div>' +
                '</div>' +
                '<div class="stat-value">2</div>' +
                '<div class="stat-change negative">Past SLA deadline</div>' +
                '</div>' +
                '</div>' +
                '<div>' +
                '<h3 style="margin-bottom: 16px;">Recent SLA Breaches</h3>' +
                '<div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px;">' +
                '<h4 style="margin-bottom: 8px;">Case #2024-003: Email Configuration Issue</h4>' +
                '<p style="color: #dc2626; font-size: 14px;">Breached by 4 hours • Response SLA: 24 hours</p>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        // Additional modal functions for expanded sidebar
        function showAnalyticsModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">Analytics Dashboard</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<div class="stats-grid" style="margin-bottom: 24px;">' +
                '<div class="stat-card">' +
                '<div class="stat-header">' +
                '<div class="stat-title">Average Resolution Time</div>' +
                '<div class="stat-icon" style="background-color: #eff6ff; color: #2563eb;">⏱️</div>' +
                '</div>' +
                '<div class="stat-value">18.5h</div>' +
                '<div class="stat-change positive">↗ Improved by 12%</div>' +
                '</div>' +
                '<div class="stat-card">' +
                '<div class="stat-header">' +
                '<div class="stat-title">Customer Satisfaction</div>' +
                '<div class="stat-icon" style="background-color: #dcfce7; color: #16a34a;">⭐</div>' +
                '</div>' +
                '<div class="stat-value">4.8/5</div>' +
                '<div class="stat-change positive">↗ +0.3 this month</div>' +
                '</div>' +
                '</div>' +
                '<h3>Trending Insights</h3>' +
                '<p>Email support tickets have increased by 25% this week. Consider expanding the FAQ section.</p>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        function showReportsModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">Reports & Exports</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<div class="actions-grid">' +
                '<button class="action-card" onclick="showNotification(\\'Weekly report generated\\', \\'success\\')">' +
                '<span class="action-icon">📊</span>' +
                '<div class="action-title">Weekly Summary</div>' +
                '</button>' +
                '<button class="action-card" onclick="showNotification(\\'Monthly report exported\\', \\'success\\')">' +
                '<span class="action-icon">📈</span>' +
                '<div class="action-title">Monthly Analytics</div>' +
                '</button>' +
                '<button class="action-card" onclick="showNotification(\\'Team performance report ready\\', \\'success\\')">' +
                '<span class="action-icon">👥</span>' +
                '<div class="action-title">Team Performance</div>' +
                '</button>' +
                '<button class="action-card" onclick="showNotification(\\'Custom report builder opened\\', \\'info\\')">' +
                '<span class="action-icon">🔧</span>' +
                '<div class="action-title">Custom Report</div>' +
                '</button>' +
                '</div>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        function showPerformanceModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">Performance Metrics</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<div class="stats-grid" style="margin-bottom: 24px;">' +
                '<div class="stat-card">' +
                '<div class="stat-header">' +
                '<div class="stat-title">First Response Time</div>' +
                '<div class="stat-icon" style="background-color: #fef3c7; color: #d97706;">⚡</div>' +
                '</div>' +
                '<div class="stat-value">2.3h</div>' +
                '<div class="stat-change positive">↗ 15% faster</div>' +
                '</div>' +
                '<div class="stat-card">' +
                '<div class="stat-header">' +
                '<div class="stat-title">Agent Productivity</div>' +
                '<div class="stat-icon" style="background-color: #dcfce7; color: #16a34a;">📈</div>' +
                '</div>' +
                '<div class="stat-value">94%</div>' +
                '<div class="stat-change positive">↗ Above target</div>' +
                '</div>' +
                '</div>' +
                '<h3>Top Performing Agents</h3>' +
                '<div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px;">' +
                '<p><strong>Sarah Chen</strong> - 98% satisfaction rate</p>' +
                '<p><strong>Mike Rodriguez</strong> - 1.8h avg response time</p>' +
                '</div>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        function showAllCasesModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">All Cases</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<div style="display: flex; gap: 10px; margin-bottom: 20px;">' +
                '<input type="text" placeholder="Search cases..." style="flex: 1; padding: 8px; border: 1px solid #e2e8f0; border-radius: 4px;">' +
                '<select style="padding: 8px; border: 1px solid #e2e8f0; border-radius: 4px;">' +
                '<option>All Status</option><option>Open</option><option>In Progress</option><option>Resolved</option>' +
                '</select>' +
                '</div>' +
                '<div class="cases-list">' +
                '<div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-bottom: 12px;">' +
                '<div style="display: flex; justify-content: between; align-items: center;">' +
                '<h4>Case #2024-001: Login Issues</h4>' +
                '<span style="background: #fef3c7; color: #d97706; padding: 4px 8px; border-radius: 4px; font-size: 12px;">IN PROGRESS</span>' +
                '</div>' +
                '<p style="color: #64748b; margin: 8px 0;">Customer unable to access dashboard</p>' +
                '<p style="font-size: 12px; color: #9ca3af;">Assigned to: John Doe • Priority: High</p>' +
                '</div>' +
                '<div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-bottom: 12px;">' +
                '<div style="display: flex; justify-content: between; align-items: center;">' +
                '<h4>Case #2024-002: Billing Question</h4>' +
                '<span style="background: #dcfce7; color: #16a34a; padding: 4px 8px; border-radius: 4px; font-size: 12px;">RESOLVED</span>' +
                '</div>' +
                '<p style="color: #64748b; margin: 8px 0;">Invoice discrepancy resolved</p>' +
                '<p style="font-size: 12px; color: #9ca3af;">Assigned to: Sarah Chen • Priority: Medium</p>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        function showCaseStatusModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">Case Status Overview</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<div class="stats-grid">' +
                '<div class="stat-card">' +
                '<div class="stat-title">New</div>' +
                '<div class="stat-value">3</div>' +
                '</div>' +
                '<div class="stat-card">' +
                '<div class="stat-title">In Progress</div>' +
                '<div class="stat-value">8</div>' +
                '</div>' +
                '<div class="stat-card">' +
                '<div class="stat-title">Pending</div>' +
                '<div class="stat-value">2</div>' +
                '</div>' +
                '<div class="stat-card">' +
                '<div class="stat-title">Resolved</div>' +
                '<div class="stat-value">17</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        function showAssignmentModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">Case Assignments</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<h3>Agent Workload</h3>' +
                '<div style="margin: 16px 0;">' +
                '<div style="display: flex; justify-content: space-between; padding: 12px; border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 8px;">' +
                '<span><strong>John Doe</strong></span><span>5 cases</span>' +
                '</div>' +
                '<div style="display: flex; justify-content: space-between; padding: 12px; border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 8px;">' +
                '<span><strong>Sarah Chen</strong></span><span>3 cases</span>' +
                '</div>' +
                '<div style="display: flex; justify-content: space-between; padding: 12px; border: 1px solid #e2e8f0; border-radius: 8px;">' +
                '<span><strong>Mike Rodriguez</strong></span><span>2 cases</span>' +
                '</div>' +
                '</div>' +
                '<button class="btn btn-primary" onclick="showNotification(\\'Auto-assignment enabled\\', \\'success\\')">Enable Auto-Assignment</button>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        function showCustomersModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">Customer Management</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<div style="display: flex; gap: 10px; margin-bottom: 20px;">' +
                '<input type="text" placeholder="Search customers..." style="flex: 1; padding: 8px; border: 1px solid #e2e8f0; border-radius: 4px;">' +
                '<button class="btn btn-primary">Add Customer</button>' +
                '</div>' +
                '<div class="customer-list">' +
                '<div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-bottom: 12px;">' +
                '<h4>Acme Corporation</h4>' +
                '<p style="color: #64748b;">contact@acme.com • 5 active cases</p>' +
                '</div>' +
                '<div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-bottom: 12px;">' +
                '<h4>TechStart Inc.</h4>' +
                '<p style="color: #64748b;">support@techstart.io • 2 active cases</p>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        function showContactHistoryModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">Contact History</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<div class="contact-timeline">' +
                '<div style="border-left: 3px solid #2563eb; padding-left: 16px; margin-bottom: 20px;">' +
                '<h4>📧 Email - Today 2:30 PM</h4>' +
                '<p>Follow-up on billing inquiry</p>' +
                '</div>' +
                '<div style="border-left: 3px solid #16a34a; padding-left: 16px; margin-bottom: 20px;">' +
                '<h4>📞 Phone Call - Yesterday 4:15 PM</h4>' +
                '<p>Technical support session - Issue resolved</p>' +
                '</div>' +
                '<div style="border-left: 3px solid #d97706; padding-left: 16px;">' +
                '<h4>💬 Live Chat - 2 days ago</h4>' +
                '<p>Initial contact about login problems</p>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        function showFeedbackModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">Customer Feedback</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<div class="feedback-summary" style="margin-bottom: 24px;">' +
                '<div class="stats-grid">' +
                '<div class="stat-card">' +
                '<div class="stat-title">Average Rating</div>' +
                '<div class="stat-value">4.8/5</div>' +
                '</div>' +
                '<div class="stat-card">' +
                '<div class="stat-title">Total Reviews</div>' +
                '<div class="stat-value">156</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '<h3>Recent Feedback</h3>' +
                '<div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-bottom: 12px;">' +
                '<div style="display: flex; align-items: center; margin-bottom: 8px;">' +
                '<span style="color: #fbbf24;">⭐⭐⭐⭐⭐</span>' +
                '<span style="margin-left: 8px; font-weight: 500;">Sarah Chen handled my case perfectly!</span>' +
                '</div>' +
                '<p style="color: #64748b; font-size: 14px;">Quick response and very helpful solution.</p>' +
                '</div>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        function showSatisfactionModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">Satisfaction Metrics</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<div class="stats-grid">' +
                '<div class="stat-card">' +
                '<div class="stat-title">CSAT Score</div>' +
                '<div class="stat-value">96%</div>' +
                '<div class="stat-change positive">↗ +3% this month</div>' +
                '</div>' +
                '<div class="stat-card">' +
                '<div class="stat-title">NPS Score</div>' +
                '<div class="stat-value">72</div>' +
                '<div class="stat-change positive">↗ Excellent</div>' +
                '</div>' +
                '</div>' +
                '<h3>Satisfaction Trends</h3>' +
                '<p>Customer satisfaction has improved significantly with the new response time targets.</p>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        function showKnowledgeBaseModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">Knowledge Base</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<div style="display: flex; gap: 10px; margin-bottom: 20px;">' +
                '<input type="text" placeholder="Search articles..." style="flex: 1; padding: 8px; border: 1px solid #e2e8f0; border-radius: 4px;">' +
                '<button class="btn btn-primary">New Article</button>' +
                '</div>' +
                '<div class="article-categories">' +
                '<h3>Popular Articles</h3>' +
                '<div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-bottom: 12px;">' +
                '<h4>How to Reset Your Password</h4>' +
                '<p style="color: #64748b;">Step-by-step guide for password recovery</p>' +
                '<span style="font-size: 12px; color: #9ca3af;">Viewed 245 times</span>' +
                '</div>' +
                '<div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px;">' +
                '<h4>Billing and Payment FAQ</h4>' +
                '<p style="color: #64748b;">Common questions about billing</p>' +
                '<span style="font-size: 12px; color: #9ca3af;">Viewed 189 times</span>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        function showFAQModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">FAQ Management</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<button class="btn btn-primary" style="margin-bottom: 20px;">Add New FAQ</button>' +
                '<div class="faq-list">' +
                '<div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-bottom: 12px;">' +
                '<h4>Q: How do I update my account information?</h4>' +
                '<p style="color: #64748b; margin: 8px 0;">A: Navigate to Settings > Account > Edit Profile</p>' +
                '<div style="display: flex; gap: 8px;">' +
                '<button style="background: #e2e8f0; border: none; padding: 4px 8px; border-radius: 4px; font-size: 12px;">Edit</button>' +
                '<button style="background: #fecaca; border: none; padding: 4px 8px; border-radius: 4px; font-size: 12px;">Delete</button>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        function showDocumentsModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">Document Library</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<div style="display: flex; gap: 10px; margin-bottom: 20px;">' +
                '<input type="file" style="flex: 1; padding: 8px; border: 1px solid #e2e8f0; border-radius: 4px;">' +
                '<button class="btn btn-primary">Upload</button>' +
                '</div>' +
                '<div class="document-list">' +
                '<div style="display: flex; align-items: center; padding: 12px; border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 8px;">' +
                '<span style="margin-right: 12px;">📄</span>' +
                '<div style="flex: 1;">' +
                '<h4>User Manual v2.1.pdf</h4>' +
                '<p style="color: #64748b; font-size: 12px;">Uploaded 2 days ago • 2.3 MB</p>' +
                '</div>' +
                '<button style="background: #e2e8f0; border: none; padding: 4px 8px; border-radius: 4px; font-size: 12px;">Download</button>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        function showTemplatesModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">Email Templates</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<button class="btn btn-primary" style="margin-bottom: 20px;">Create Template</button>' +
                '<div class="template-list">' +
                '<div style="border: 1px solid #e2e8f0; border-radius: 8px; padding: 16px; margin-bottom: 12px;">' +
                '<h4>Welcome Email</h4>' +
                '<p style="color: #64748b;">Standard welcome message for new customers</p>' +
                '<div style="display: flex; gap: 8px; margin-top: 8px;">' +
                '<button style="background: #e2e8f0; border: none; padding: 4px 8px; border-radius: 4px; font-size: 12px;">Edit</button>' +
                '<button style="background: #2563eb; color: white; border: none; padding: 4px 8px; border-radius: 4px; font-size: 12px;">Use</button>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        function showTeamModal() {
            const modal = document.createElement('div');
            modal.className = 'modal';
            modal.innerHTML = 
                '<div class="modal-content">' +
                '<div class="modal-header">' +
                '<h2 class="modal-title">Team Management</h2>' +
                '<button class="close-btn" onclick="this.closest(\\'.modal\\').remove()">&times;</button>' +
                '</div>' +
                '<div class="modal-body">' +
                '<div class="team-overview">' +
                '<div class="stats-grid" style="margin-bottom: 24px;">' +
                '<div class="stat-card">' +
                '<div class="stat-title">Active Agents</div>' +
                '<div class="stat-value">12</div>' +
                '</div>' +
                '<div class="stat-card">' +
                '<div class="stat-title">Online Now</div>' +
                '<div class="stat-value">8</div>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '<h3>Team Members</h3>' +
                '<div class="team-list">' +
                '<div style="display: flex; align-items: center; padding: 12px; border: 1px solid #e2e8f0; border-radius: 8px; margin-bottom: 8px;">' +
                '<div style="width: 40px; height: 40px; background: #2563eb; border-radius: 50%; display: flex; align-items: center; justify-content: center; color: white; margin-right: 12px;">JD</div>' +
                '<div style="flex: 1;">' +
                '<h4>John Doe</h4>' +
                '<p style="color: #64748b; font-size: 12px;">Senior Support Agent • 5 active cases</p>' +
                '</div>' +
                '<span style="background: #dcfce7; color: #16a34a; padding: 4px 8px; border-radius: 12px; font-size: 12px;">Online</span>' +
                '</div>' +
                '</div>' +
                '</div>' +
                '</div>';
            document.body.appendChild(modal);
        }

        function showSkillsModal() {
            showNotification('Skills & Training module coming soon', 'info');
        }

        function showWorkflowModal() {
            showNotification('Workflow Rules configuration coming soon', 'info');
        }

        function showAutomationModal() {
            showNotification('Automation engine coming soon', 'info');
        }

        function showSchedulingModal() {
            showNotification('Team scheduling module coming soon', 'info');
        }

        function showQualityModal() {
            showNotification('Quality Assurance module coming soon', 'info');
        }

        function showComplianceModal() {
            showNotification('Compliance tracking coming soon', 'info');
        }

        function showAuditModal() {
            showNotification('Audit trails coming soon', 'info');
        }

        function showEmailModal() {
            showNotification('Email integration coming soon', 'info');
        }

        function showChatModal() {
            showNotification('Live chat module coming soon', 'info');
        }

        function showSocialModal() {
            showNotification('Social media integration coming soon', 'info');
        }

        function showNotificationsModal() {
            showNotification('Notification settings coming soon', 'info');
        }

        function showUserManagementModal() {
            showNotification('User management coming soon', 'info');
        }

        function showPermissionsModal() {
            showNotification('Permissions management coming soon', 'info');
        }

        function showSystemConfigModal() {
            showNotification('System configuration coming soon', 'info');
        }

        function showIntegrationsModal() {
            showNotification('Third-party integrations coming soon', 'info');
        }

        function showBackupModal() {
            showNotification('Backup & security settings coming soon', 'info');
        }

        // Notification system
        function showNotification(message, type) {
            type = type || 'info';
            const notification = document.createElement('div');
            notification.className = 'notification ' + type;
            
            const title = type === 'success' ? 'Success' : type === 'error' ? 'Error' : 'Info';
            
            notification.innerHTML = 
                '<div class="notification-title">' + title + '</div>' +
                '<div class="notification-message">' + message + '</div>';
            
            document.body.appendChild(notification);
            
            setTimeout(() => {
                notification.remove();
            }, 3000);
        }

        // Initialize app
        if (!currentUser) {
            showLogin();
        }
    </script>
</body>
</html>`;

// Server code remains the same
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    
    if (pathname === '/api/auth/login' && req.method === 'POST') {
        let body = '';
        req.on('data', chunk => { body += chunk.toString(); });
        req.on('end', () => {
            const { email, password } = JSON.parse(body);
            if (email === 'admin@example.com' && password === 'admin123') {
                res.writeHead(200, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({
                    message: 'Login successful',
                    user: mockUser,
                    token: 'demo-token-12345'
                }));
            } else {
                res.writeHead(401, { 'Content-Type': 'application/json' });
                res.end(JSON.stringify({ error: 'Invalid credentials' }));
            }
        });
        return;
    }
    
    if (pathname === '/api/auth/me' && req.method === 'GET') {
        const authHeader = req.headers.authorization;
        if (authHeader && authHeader.includes('Bearer')) {
            res.writeHead(200, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ user: mockUser }));
        } else {
            res.writeHead(401, { 'Content-Type': 'application/json' });
            res.end(JSON.stringify({ error: 'Unauthorized' }));
        }
        return;
    }
    
    if (pathname === '/api/analytics/dashboard' && req.method === 'GET') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify(mockStats));
        return;
    }
    
    if (pathname === '/health') {
        res.writeHead(200, { 'Content-Type': 'application/json' });
        res.end(JSON.stringify({ status: 'OK', timestamp: new Date().toISOString() }));
        return;
    }
    
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(htmlTemplate);
});

const PORT = 3001;
server.listen(PORT, () => {
    console.log(`
🚀 Professional CRM Case Management System

📱 Access: http://localhost:${PORT}
🔧 Health: http://localhost:${PORT}/health

👤 Demo Login:
   Email: admin@example.com  
   Password: admin123

✨ Features:
   ✓ Clean Apollo.io inspired design
   ✓ Professional CRM interface
   ✓ Organized sidebar navigation
   ✓ Dashboard with key metrics
   ✓ Create Case functionality
   ✓ Escalations management
   ✓ SLA tracking dashboard
   ✓ Modern notification system
   ✓ Responsive design

🎨 Design:
   ✓ Clean white interface
   ✓ Professional typography
   ✓ Subtle shadows and borders
   ✓ Business-focused color scheme
   ✓ Apollo.io style layout

🎯 Professional Case Management CRM
    `);
});