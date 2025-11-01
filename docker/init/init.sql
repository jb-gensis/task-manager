-- Create the database (if not already created by Docker)
-- Note: Docker's POSTGRES_DB environment variable usually handles this automatically.

-- Ensure the UUID extension is available
CREATE EXTENSION IF NOT EXISTS "uuid-ossp";

-- Switch to the main app database
\c taskdb;

-- Create tasks table if it doesn't exist
CREATE TABLE IF NOT EXISTS tasks (
  id UUID PRIMARY KEY DEFAULT uuid_generate_v4(),
  title VARCHAR(255) NOT NULL,
  completed BOOLEAN DEFAULT false,
  created_at TIMESTAMP DEFAULT NOW()
);

-- Insert a sample row (for testing)
INSERT INTO tasks (title, completed)
VALUES ('Initial sample task', false)
ON CONFLICT DO NOTHING;
