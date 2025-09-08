-- Create case_management database if not exists
SELECT 'CREATE DATABASE case_management'
WHERE NOT EXISTS (SELECT FROM pg_database WHERE datname = 'case_management');

-- Connect to case_management database
\c case_management;

-- Create extensions
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";
CREATE EXTENSION IF NOT EXISTS "pg_trgm";

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_cases_status ON "Cases" (status);
CREATE INDEX IF NOT EXISTS idx_cases_priority ON "Cases" (priority);
CREATE INDEX IF NOT EXISTS idx_cases_created_at ON "Cases" ("createdAt");
CREATE INDEX IF NOT EXISTS idx_cases_assigned_to ON "Cases" ("assignedToId");
CREATE INDEX IF NOT EXISTS idx_cases_customer ON "Cases" ("customerId");

CREATE INDEX IF NOT EXISTS idx_comments_case ON "Comments" ("caseId");
CREATE INDEX IF NOT EXISTS idx_comments_user ON "Comments" ("userId");

CREATE INDEX IF NOT EXISTS idx_knowledge_status ON "KnowledgeArticles" (status);
CREATE INDEX IF NOT EXISTS idx_knowledge_category ON "KnowledgeArticles" (category);

-- Create full-text search indexes
CREATE INDEX IF NOT EXISTS idx_cases_search ON "Cases" 
USING gin(to_tsvector('english', title || ' ' || description));

CREATE INDEX IF NOT EXISTS idx_knowledge_search ON "KnowledgeArticles" 
USING gin(to_tsvector('english', title || ' ' || content || ' ' || COALESCE(summary, '')));

-- Insert default admin user (password: admin123)
INSERT INTO "Users" (
    id,
    email,
    password,
    "firstName",
    "lastName",
    role,
    "isActive",
    "createdAt",
    "updatedAt"
) VALUES (
    uuid_generate_v4(),
    'admin@example.com',
    '$2a$10$YourHashedPasswordHere', -- This should be properly hashed
    'System',
    'Admin',
    'admin',
    true,
    NOW(),
    NOW()
) ON CONFLICT (email) DO NOTHING;

-- Insert sample categories
INSERT INTO "Teams" (
    id,
    name,
    description,
    department,
    "isActive",
    "createdAt",
    "updatedAt"
) VALUES 
    (uuid_generate_v4(), 'Support Team', 'Customer support team', 'Support', true, NOW(), NOW()),
    (uuid_generate_v4(), 'Technical Team', 'Technical support team', 'IT', true, NOW(), NOW()),
    (uuid_generate_v4(), 'Sales Team', 'Sales support team', 'Sales', true, NOW(), NOW())
ON CONFLICT DO NOTHING;