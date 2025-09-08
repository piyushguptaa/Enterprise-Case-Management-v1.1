// Simple Case Management System Demo
// Run with: node run-demo.js
// No dependencies required - uses Node.js built-in modules

const http = require('http');
const url = require('url');
const fs = require('fs');
const path = require('path');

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

// HTML template
const htmlTemplate = `
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Case Management System</title>
    <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/react-router-dom@6/dist/umd/react-router-dom.development.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <style>
        * { box-sizing: border-box; margin: 0; padding: 0; }
        body { 
            font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; 
            background: #f5f5f5;
        }
        .container { max-width: 1200px; margin: 0 auto; padding: 20px; }
        .login-form { 
            max-width: 400px; margin: 100px auto; padding: 40px; 
            background: white; border-radius: 10px; box-shadow: 0 4px 20px rgba(0,0,0,0.1);
        }
        .form-group { margin-bottom: 20px; }
        .form-group label { display: block; margin-bottom: 8px; font-weight: 500; }
        .form-group input { 
            width: 100%; padding: 12px; border: 2px solid #e1e5e9; 
            border-radius: 6px; font-size: 16px; transition: border-color 0.3s;
        }
        .form-group input:focus { border-color: #007bff; outline: none; }
        .btn { 
            padding: 12px 24px; border: none; border-radius: 6px; 
            font-size: 16px; cursor: pointer; transition: all 0.3s;
        }
        .btn-primary { background: #007bff; color: white; width: 100%; }
        .btn-primary:hover { background: #0056b3; transform: translateY(-1px); }
        .dashboard { padding: 20px; }
        .header { 
            display: flex; justify-content: space-between; align-items: center; 
            margin-bottom: 30px; padding-bottom: 20px; border-bottom: 2px solid #e1e5e9;
        }
        .stats-grid { 
            display: grid; grid-template-columns: repeat(auto-fit, minmax(250px, 1fr)); 
            gap: 20px; margin-bottom: 30px; 
        }
        .stat-card { 
            background: white; padding: 30px; border-radius: 10px; 
            box-shadow: 0 2px 10px rgba(0,0,0,0.1); text-align: center; 
        }
        .stat-number { font-size: 3em; font-weight: bold; margin: 10px 0; }
        .actions-section { 
            background: white; padding: 30px; border-radius: 10px; 
            box-shadow: 0 2px 10px rgba(0,0,0,0.1);
        }
        .actions-grid { 
            display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); 
            gap: 15px; margin-top: 20px; 
        }
        .action-btn { 
            padding: 20px; border: none; border-radius: 8px; 
            color: white; font-size: 16px; cursor: pointer; transition: all 0.3s;
        }
        .action-btn:hover { transform: translateY(-2px); opacity: 0.9; }
        .demo-info { 
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); 
            color: white; padding: 20px; border-radius: 10px; margin-top: 30px; 
        }
    </style>
</head>
<body>
    <div id="root"></div>
    <script type="text/babel">
        const { BrowserRouter: Router, Routes, Route, Navigate } = ReactRouterDOM;
        const { useState, useEffect } = React;

        // Simple HTTP client
        const api = {
            async post(url, data) {
                const response = await fetch(url, {
                    method: 'POST',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(data)
                });
                return response.json();
            },
            async get(url) {
                const token = localStorage.getItem('token');
                const response = await fetch(url, {
                    headers: token ? { 'Authorization': \`Bearer \${token}\` } : {}
                });
                return response.json();
            }
        };

        function Login({ onLogin }) {
            const [email, setEmail] = useState('admin@example.com');
            const [password, setPassword] = useState('admin123');
            const [loading, setLoading] = useState(false);

            const handleSubmit = async (e) => {
                e.preventDefault();
                setLoading(true);
                try {
                    const result = await api.post('/api/auth/login', { email, password });
                    if (result.token) {
                        localStorage.setItem('token', result.token);
                        onLogin(result.user);
                    } else {
                        alert('Login failed: ' + (result.error || 'Unknown error'));
                    }
                } catch (error) {
                    alert('Login failed: Network error');
                } finally {
                    setLoading(false);
                }
            };

            return (
                <div className="login-form">
                    <h1 style={{textAlign: 'center', marginBottom: '30px', color: '#333'}}>
                        Case Management System
                    </h1>
                    <form onSubmit={handleSubmit}>
                        <div className="form-group">
                            <label>Email Address</label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                required
                            />
                        </div>
                        <div className="form-group">
                            <label>Password</label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                required
                            />
                        </div>
                        <button type="submit" disabled={loading} className="btn btn-primary">
                            {loading ? 'Signing in...' : 'Sign In'}
                        </button>
                    </form>
                    <div style={{marginTop: '20px', padding: '15px', background: '#e3f2fd', borderRadius: '6px'}}>
                        <strong>Demo Credentials:</strong><br/>
                        Email: admin@example.com<br/>
                        Password: admin123
                    </div>
                </div>
            );
        }

        function Dashboard({ user, onLogout }) {
            const [stats, setStats] = useState({ totalCases: 0, openCases: 0, resolvedCases: 0, resolutionRate: 0 });

            useEffect(() => {
                api.get('/api/analytics/dashboard')
                    .then(data => setStats(data.overview))
                    .catch(console.error);
            }, []);

            return (
                <div className="container">
                    <div className="header">
                        <h1>Dashboard</h1>
                        <div>
                            <span style={{marginRight: '15px'}}>
                                Welcome, {user?.firstName} {user?.lastName}!
                            </span>
                            <button 
                                onClick={onLogout} 
                                className="btn" 
                                style={{background: '#dc3545', color: 'white'}}
                            >
                                Logout
                            </button>
                        </div>
                    </div>

                    <div className="stats-grid">
                        <div className="stat-card">
                            <h3 style={{color: '#666'}}>Total Cases</h3>
                            <div className="stat-number" style={{color: '#007bff'}}>{stats.totalCases}</div>
                        </div>
                        <div className="stat-card">
                            <h3 style={{color: '#666'}}>Open Cases</h3>
                            <div className="stat-number" style={{color: '#ffc107'}}>{stats.openCases}</div>
                        </div>
                        <div className="stat-card">
                            <h3 style={{color: '#666'}}>Resolved</h3>
                            <div className="stat-number" style={{color: '#28a745'}}>{stats.resolvedCases}</div>
                        </div>
                        <div className="stat-card">
                            <h3 style={{color: '#666'}}>Success Rate</h3>
                            <div className="stat-number" style={{color: '#17a2b8'}}>{stats.resolutionRate}%</div>
                        </div>
                    </div>

                    <div className="actions-section">
                        <h2>Quick Actions</h2>
                        <div className="actions-grid">
                            <button className="action-btn" style={{background: '#007bff'}}>
                                📋 Create New Case
                            </button>
                            <button className="action-btn" style={{background: '#17a2b8'}}>
                                📁 View All Cases
                            </button>
                            <button className="action-btn" style={{background: '#28a745'}}>
                                📚 Knowledge Base
                            </button>
                            <button className="action-btn" style={{background: '#fd7e14'}}>
                                📊 Analytics & Reports
                            </button>
                            <button className="action-btn" style={{background: '#6f42c1'}}>
                                👥 Team Management
                            </button>
                            <button className="action-btn" style={{background: '#e83e8c'}}>
                                ⚙️ Workflow Automation
                            </button>
                        </div>
                    </div>

                    <div className="demo-info">
                        <h3>🎉 Enterprise Case Management System</h3>
                        <p style={{margin: '10px 0', opacity: '0.9'}}>
                            Complete solution with authentication, analytics, case management, 
                            knowledge base, team collaboration, and workflow automation.
                        </p>
                        <div style={{display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))', gap: '20px', marginTop: '15px'}}>
                            <div>
                                <h4>✅ Core Features</h4>
                                <ul style={{paddingLeft: '20px', opacity: '0.9'}}>
                                    <li>Multi-channel Case Management</li>
                                    <li>Real-time Analytics Dashboard</li>
                                    <li>Team Assignment & Collaboration</li>
                                    <li>SLA Tracking & Compliance</li>
                                </ul>
                            </div>
                            <div>
                                <h4>🚀 Advanced Capabilities</h4>
                                <ul style={{paddingLeft: '20px', opacity: '0.9'}}>
                                    <li>Knowledge Base & Self-Service</li>
                                    <li>Workflow Automation Engine</li>
                                    <li>Custom Fields & Reporting</li>
                                    <li>API Integration Ready</li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            );
        }

        function App() {
            const [user, setUser] = useState(null);
            const [loading, setLoading] = useState(true);

            useEffect(() => {
                const token = localStorage.getItem('token');
                if (token) {
                    api.get('/api/auth/me')
                        .then(data => setUser(data.user))
                        .catch(() => localStorage.removeItem('token'))
                        .finally(() => setLoading(false));
                } else {
                    setLoading(false);
                }
            }, []);

            if (loading) {
                return (
                    <div style={{display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh', fontSize: '18px'}}>
                        Loading Case Management System...
                    </div>
                );
            }

            return (
                <Router>
                    <Routes>
                        <Route
                            path="/login"
                            element={!user ? <Login onLogin={setUser} /> : <Navigate to="/" />}
                        />
                        <Route
                            path="/"
                            element={user ? <Dashboard user={user} onLogout={() => { localStorage.removeItem('token'); setUser(null); }} /> : <Navigate to="/login" />}
                        />
                    </Routes>
                </Router>
            );
        }

        ReactDOM.createRoot(document.getElementById('root')).render(<App />);
    </script>
</body>
</html>`;

// Server
const server = http.createServer((req, res) => {
    const parsedUrl = url.parse(req.url, true);
    const pathname = parsedUrl.pathname;
    
    // CORS headers
    res.setHeader('Access-Control-Allow-Origin', '*');
    res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
    res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
    
    if (req.method === 'OPTIONS') {
        res.writeHead(200);
        res.end();
        return;
    }
    
    // API Routes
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
    
    // Serve HTML for all other routes
    res.writeHead(200, { 'Content-Type': 'text/html' });
    res.end(htmlTemplate);
});

const PORT = 3001;
server.listen(PORT, () => {
    console.log(`
🚀 Case Management System Demo Running!

📱 Access the application: http://localhost:${PORT}
🔧 Health check: http://localhost:${PORT}/health

👤 Demo Login:
   Email: admin@example.com  
   Password: admin123

✅ Features:
   ✓ User Authentication
   ✓ Dashboard Analytics  
   ✓ Responsive Design
   ✓ Mock APIs Ready
   ✓ No Dependencies Required

🎯 This is a working demo of the full Case Management System
📚 See README.md for complete features and deployment options
    `);
});