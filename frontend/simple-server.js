const express = require('express');
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3001;

// Serve static files
app.use(express.static(path.join(__dirname, 'public')));

// API endpoint to get frontend code
app.get('/api/frontend-code', (req, res) => {
  const appJs = fs.readFileSync(path.join(__dirname, 'src', 'App.js'), 'utf8');
  const appCss = fs.readFileSync(path.join(__dirname, 'src', 'App.css'), 'utf8');
  
  res.json({
    appJs,
    appCss
  });
});

// Serve the main page
app.get('*', (req, res) => {
  res.send(`
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Case Management System</title>
    <script src="https://unpkg.com/react@18/umd/react.development.js"></script>
    <script src="https://unpkg.com/react-dom@18/umd/react-dom.development.js"></script>
    <script src="https://unpkg.com/react-router-dom@6/dist/umd/react-router-dom.development.js"></script>
    <script src="https://unpkg.com/axios@0.27.2/dist/axios.min.js"></script>
    <script src="https://unpkg.com/@babel/standalone/babel.min.js"></script>
    <style>
        .App {
          min-height: 100vh;
          background-color: #f8f9fa;
        }

        body {
          margin: 0;
          font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', 'Oxygen',
            'Ubuntu', 'Cantarell', 'Fira Sans', 'Droid Sans', 'Helvetica Neue',
            sans-serif;
          -webkit-font-smoothing: antialiased;
          -moz-osx-font-smoothing: grayscale;
        }

        * {
          box-sizing: border-box;
        }

        button {
          cursor: pointer;
          transition: all 0.2s ease;
        }

        button:hover {
          opacity: 0.9;
          transform: translateY(-1px);
        }

        button:disabled {
          cursor: not-allowed;
          opacity: 0.6;
        }

        input {
          box-sizing: border-box;
        }
    </style>
</head>
<body>
    <div id="root"></div>
    
    <script type="text/babel">
        const { BrowserRouter: Router, Routes, Route, Navigate } = ReactRouterDOM;
        const { useState, useEffect } = React;
        
        // Simple components
        function Login({ onLogin }) {
          const [email, setEmail] = useState('admin@example.com');
          const [password, setPassword] = useState('admin123');
          const [loading, setLoading] = useState(false);

          const handleSubmit = async (e) => {
            e.preventDefault();
            setLoading(true);
            
            try {
              const response = await axios.post('http://localhost:5000/api/auth/login', {
                email,
                password
              });
              
              if (response.data.token) {
                localStorage.setItem('token', response.data.token);
                axios.defaults.headers.common['Authorization'] = \`Bearer \${response.data.token}\`;
                onLogin(response.data.user);
                alert('Login successful!');
              }
            } catch (error) {
              alert('Login failed: ' + (error.response?.data?.error || 'Network error'));
            } finally {
              setLoading(false);
            }
          };

          return (
            React.createElement('div', {
              style: { maxWidth: '400px', margin: '100px auto', padding: '20px', border: '1px solid #ddd', borderRadius: '8px' }
            },
              React.createElement('h1', null, 'Case Management System'),
              React.createElement('form', { onSubmit: handleSubmit },
                React.createElement('div', { style: { marginBottom: '15px' } },
                  React.createElement('label', null, 'Email:'),
                  React.createElement('input', {
                    type: 'email',
                    value: email,
                    onChange: (e) => setEmail(e.target.value),
                    style: { width: '100%', padding: '8px', marginTop: '5px' },
                    required: true
                  })
                ),
                React.createElement('div', { style: { marginBottom: '15px' } },
                  React.createElement('label', null, 'Password:'),
                  React.createElement('input', {
                    type: 'password',
                    value: password,
                    onChange: (e) => setPassword(e.target.value),
                    style: { width: '100%', padding: '8px', marginTop: '5px' },
                    required: true
                  })
                ),
                React.createElement('button', {
                  type: 'submit',
                  disabled: loading,
                  style: { 
                    width: '100%', 
                    padding: '10px', 
                    backgroundColor: '#007bff', 
                    color: 'white', 
                    border: 'none', 
                    borderRadius: '4px',
                    cursor: loading ? 'not-allowed' : 'pointer'
                  }
                }, loading ? 'Logging in...' : 'Login')
              )
            )
          );
        }

        function Dashboard({ user, onLogout }) {
          const [stats, setStats] = useState({
            totalCases: 0,
            openCases: 0,
            resolvedCases: 0
          });

          useEffect(() => {
            fetchStats();
          }, []);

          const fetchStats = async () => {
            try {
              const response = await axios.get('http://localhost:5000/api/analytics/dashboard');
              setStats(response.data.overview);
            } catch (error) {
              console.error('Error fetching stats:', error);
            }
          };

          return (
            React.createElement('div', { style: { padding: '20px' } },
              React.createElement('div', { 
                style: { display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }
              },
                React.createElement('h1', null, 'Dashboard'),
                React.createElement('div', null,
                  \`Welcome, \${user?.firstName} \${user?.lastName}!\`,
                  React.createElement('button', {
                    onClick: onLogout,
                    style: { marginLeft: '10px', padding: '5px 10px', backgroundColor: '#dc3545', color: 'white', border: 'none', borderRadius: '4px' }
                  }, 'Logout')
                )
              ),

              React.createElement('div', { 
                style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px', marginBottom: '30px' }
              },
                React.createElement('div', { style: { padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' } },
                  React.createElement('h3', null, 'Total Cases'),
                  React.createElement('div', { style: { fontSize: '2em', fontWeight: 'bold', color: '#007bff' } }, stats.totalCases)
                ),
                React.createElement('div', { style: { padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' } },
                  React.createElement('h3', null, 'Open Cases'),
                  React.createElement('div', { style: { fontSize: '2em', fontWeight: 'bold', color: '#ffc107' } }, stats.openCases)
                ),
                React.createElement('div', { style: { padding: '20px', backgroundColor: '#f8f9fa', borderRadius: '8px', textAlign: 'center' } },
                  React.createElement('h3', null, 'Resolved Cases'),
                  React.createElement('div', { style: { fontSize: '2em', fontWeight: 'bold', color: '#28a745' } }, stats.resolvedCases)
                )
              ),

              React.createElement('div', { 
                style: { backgroundColor: '#ffffff', border: '1px solid #ddd', borderRadius: '8px', padding: '20px' }
              },
                React.createElement('h2', null, 'Quick Actions'),
                React.createElement('div', { 
                  style: { display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '15px' }
                },
                  React.createElement('button', { 
                    style: { padding: '15px', backgroundColor: '#007bff', color: 'white', border: 'none', borderRadius: '4px' }
                  }, 'Create New Case'),
                  React.createElement('button', { 
                    style: { padding: '15px', backgroundColor: '#17a2b8', color: 'white', border: 'none', borderRadius: '4px' }
                  }, 'View All Cases'),
                  React.createElement('button', { 
                    style: { padding: '15px', backgroundColor: '#28a745', color: 'white', border: 'none', borderRadius: '4px' }
                  }, 'Knowledge Base'),
                  React.createElement('button', { 
                    style: { padding: '15px', backgroundColor: '#6c757d', color: 'white', border: 'none', borderRadius: '4px' }
                  }, 'Analytics')
                )
              )
            )
          );
        }

        function App() {
          const [user, setUser] = useState(null);
          const [loading, setLoading] = useState(true);

          useEffect(() => {
            checkAuthStatus();
          }, []);

          const checkAuthStatus = async () => {
            const token = localStorage.getItem('token');
            if (token) {
              axios.defaults.headers.common['Authorization'] = \`Bearer \${token}\`;
              try {
                const response = await axios.get('http://localhost:5000/api/auth/me');
                setUser(response.data.user);
              } catch (error) {
                console.error('Auth check failed:', error);
                localStorage.removeItem('token');
                delete axios.defaults.headers.common['Authorization'];
              }
            }
            setLoading(false);
          };

          const handleLogin = (userData) => {
            setUser(userData);
          };

          const handleLogout = () => {
            localStorage.removeItem('token');
            delete axios.defaults.headers.common['Authorization'];
            setUser(null);
          };

          if (loading) {
            return (
              React.createElement('div', { 
                style: { display: 'flex', justifyContent: 'center', alignItems: 'center', height: '100vh' }
              }, 'Loading...')
            );
          }

          return (
            React.createElement(Router, null,
              React.createElement('div', { className: 'App' },
                React.createElement(Routes, null,
                  React.createElement(Route, {
                    path: '/login',
                    element: !user ? React.createElement(Login, { onLogin: handleLogin }) : React.createElement(Navigate, { to: '/' })
                  }),
                  React.createElement(Route, {
                    path: '/',
                    element: user ? React.createElement(Dashboard, { user, onLogout: handleLogout }) : React.createElement(Navigate, { to: '/login' })
                  })
                )
              )
            )
          );
        }

        const root = ReactDOM.createRoot(document.getElementById('root'));
        root.render(React.createElement(App));
    </script>
</body>
</html>
  `);
});

app.listen(PORT, () => {
  console.log(\`Frontend server running on http://localhost:\${PORT}\`);
});