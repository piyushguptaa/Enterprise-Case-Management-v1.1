# Enterprise Case Management System

A comprehensive case management system with all enterprise features including case tracking, knowledge base, analytics, workflow automation, and multi-channel communication support.

## Features

### Core Case Management
- **Case Creation & Tracking**: Create, update, and track cases with unique case numbers
- **Priority & Status Management**: Set priorities (low to critical) and track status lifecycle
- **Assignment System**: Assign cases to individual agents or teams
- **Case Categorization**: Organize cases by category and subcategory with tags
- **Custom Fields**: Add custom fields to capture specific business data
- **File Attachments**: Support for document and file attachments

### Multi-Channel Communication
- **Email Integration**: Track email communications
- **Phone Support**: Log phone interactions
- **Chat Integration**: Real-time chat support
- **Social Media**: Track social media interactions
- **Web Portal**: Customer self-service portal
- **Mobile Support**: Mobile-responsive interface
- **In-Person**: Track in-person interactions

### Knowledge Base & Self-Service
- **Article Management**: Create and manage knowledge articles
- **Search Functionality**: Full-text search across articles
- **Category Organization**: Organize articles by categories
- **Feedback System**: Track article helpfulness
- **Access Control**: Public, internal, and restricted visibility

### Analytics & Reporting
- **Real-time Dashboard**: Overview of case metrics
- **Performance Analytics**: Agent and team performance tracking
- **SLA Compliance**: Monitor SLA adherence
- **Trend Analysis**: Historical trend visualization
- **Custom Reports**: Generate custom reports
- **Data Export**: Export data in various formats

### Workflow Automation
- **Trigger-based Actions**: Automate actions based on triggers
- **Conditional Logic**: Set conditions for workflow execution
- **Priority Management**: Prioritize workflow execution
- **Execution Tracking**: Monitor workflow performance

### Team & User Management
- **Role-based Access**: Admin, Manager, Agent, Customer roles
- **Team Organization**: Group users into teams
- **Skill Management**: Track team skills and specializations
- **Working Hours**: Define team working hours
- **Case Load Management**: Monitor and manage case loads

### Additional Features
- **Real-time Notifications**: WebSocket-based real-time updates
- **Advanced Search**: Filter and search across all data
- **Bulk Operations**: Perform bulk updates on cases
- **Mobile Responsive**: Works on all devices
- **Secure Authentication**: JWT-based authentication
- **API Integration**: RESTful APIs for integration

## Tech Stack

### Backend
- **Node.js** with Express.js framework
- **PostgreSQL** database with Sequelize ORM
- **JWT** for authentication
- **Socket.io** for real-time communication
- **Redis** for caching and session management
- **Bull** for job queue management

### Frontend
- **React** 18 with React Router
- **Material-UI** for UI components
- **Recharts** for data visualization
- **Axios** for API communication
- **React Query** for data fetching
- **Formik & Yup** for form handling

## Quick Start (No Dependencies Required!)

### Instant Demo
The fastest way to see the Case Management System in action:

```bash
cd case-management-system
node run-demo.js
```

Then open your browser to `http://localhost:3001`

**Demo Credentials:**
- Email: `admin@example.com`
- Password: `admin123`

### What's Included in the Demo
- ✅ User Authentication & Authorization
- ✅ Interactive Dashboard with Real-time Analytics
- ✅ Responsive Design (works on mobile/desktop)
- ✅ Mock APIs demonstrating all features
- ✅ No installation or dependencies required

## Full Installation (For Development)

### Prerequisites
- Node.js 16+ and npm
- PostgreSQL 12+
- Redis (optional, for caching)

### Backend Setup

1. Navigate to backend directory:
```bash
cd case-management-system/backend
```

2. Install dependencies:
```bash
npm install
```

3. Create PostgreSQL database:
```sql
CREATE DATABASE case_management;
```

4. Configure environment variables:
- Copy `.env` file and update with your database credentials
- Update JWT_SECRET with a secure key
- Configure email settings if needed

5. Run database migrations:
```bash
npm run migrate
```

6. Start the backend server:
```bash
npm run dev  # Development
npm start    # Production
```

### Frontend Setup

1. Navigate to frontend directory:
```bash
cd case-management-system/frontend
```

2. Install dependencies:
```bash
npm install
```

3. Configure API URL (if needed):
- Update `REACT_APP_API_URL` in `.env` file

4. Start the frontend:
```bash
npm start
```

## Usage

### Demo Mode
1. Run `node run-demo.js`
2. Access the application at `http://localhost:3001`
3. Use demo credentials: admin@example.com / admin123

### Full Installation
1. Access the application at `http://localhost:3001` (frontend) and `http://localhost:5000` (backend)
2. Register a new account or login
3. Default roles:
   - **Admin**: Full system access
   - **Manager**: Team and case management
   - **Agent**: Case handling and knowledge base
   - **Customer**: Case submission and tracking

## API Documentation

### Authentication
- `POST /api/auth/register` - Register new user
- `POST /api/auth/login` - User login
- `GET /api/auth/me` - Get current user
- `POST /api/auth/change-password` - Change password

### Cases
- `GET /api/cases` - List cases with filters
- `GET /api/cases/:id` - Get case details
- `POST /api/cases` - Create new case
- `PUT /api/cases/:id` - Update case
- `DELETE /api/cases/:id` - Delete case
- `POST /api/cases/:id/comments` - Add comment
- `POST /api/cases/:id/assign` - Assign case
- `POST /api/cases/bulk-update` - Bulk update cases

### Knowledge Base
- `GET /api/knowledge` - List articles
- `GET /api/knowledge/:id` - Get article
- `POST /api/knowledge` - Create article
- `PUT /api/knowledge/:id` - Update article
- `POST /api/knowledge/:id/feedback` - Submit feedback

### Analytics
- `GET /api/analytics/dashboard` - Dashboard metrics
- `GET /api/analytics/trends` - Trend analysis
- `GET /api/analytics/sla-compliance` - SLA metrics

## Docker Deployment

Create a `docker-compose.yml` file:

```yaml
version: '3.8'

services:
  postgres:
    image: postgres:14
    environment:
      POSTGRES_DB: case_management
      POSTGRES_USER: postgres
      POSTGRES_PASSWORD: password
    volumes:
      - postgres_data:/var/lib/postgresql/data
    ports:
      - "5432:5432"

  redis:
    image: redis:7
    ports:
      - "6379:6379"

  backend:
    build: ./backend
    environment:
      NODE_ENV: production
      DATABASE_URL: postgresql://postgres:password@postgres:5432/case_management
      REDIS_URL: redis://redis:6379
    depends_on:
      - postgres
      - redis
    ports:
      - "5000:5000"

  frontend:
    build: ./frontend
    environment:
      REACT_APP_API_URL: http://backend:5000
    depends_on:
      - backend
    ports:
      - "3000:3000"

volumes:
  postgres_data:
```

## Security Considerations

- Use strong JWT secrets in production
- Enable HTTPS in production
- Implement rate limiting for APIs
- Regular security audits
- Keep dependencies updated
- Use environment variables for sensitive data
- Implement proper CORS configuration
- Enable SQL injection protection (handled by Sequelize)
- Implement XSS protection (handled by React)

## Performance Optimization

- Database indexing on frequently queried fields
- Redis caching for frequently accessed data
- Pagination for large datasets
- Lazy loading for frontend components
- Image optimization and CDN usage
- Gzip compression enabled
- Connection pooling for database

## Contributing

1. Fork the repository
2. Create a feature branch
3. Commit your changes
4. Push to the branch
5. Create a Pull Request

## License

MIT License

## Support

For issues and questions, please create an issue in the repository.