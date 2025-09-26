-- Supabase Database Setup for THE NET Training Platform
-- Run this SQL in your Supabase SQL Editor

-- Create users table to store user information from welcome form
CREATE TABLE IF NOT EXISTS users (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    phone VARCHAR(50) NOT NULL,
    language VARCHAR(10) DEFAULT 'en',
    source VARCHAR(50) DEFAULT 'welcome_form',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create user_interactions table to track user behavior
CREATE TABLE IF NOT EXISTS user_interactions (
    id UUID DEFAULT gen_random_uuid() PRIMARY KEY,
    user_name VARCHAR(255),
    user_phone VARCHAR(50),
    action VARCHAR(100) NOT NULL,
    details JSONB,
    language VARCHAR(10) DEFAULT 'en',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
);

-- Create indexes for better performance
CREATE INDEX IF NOT EXISTS idx_users_phone ON users(phone);
CREATE INDEX IF NOT EXISTS idx_users_created_at ON users(created_at);
CREATE INDEX IF NOT EXISTS idx_interactions_action ON user_interactions(action);
CREATE INDEX IF NOT EXISTS idx_interactions_created_at ON user_interactions(created_at);
CREATE INDEX IF NOT EXISTS idx_interactions_user_phone ON user_interactions(user_phone);

-- Enable Row Level Security (RLS)
ALTER TABLE users ENABLE ROW LEVEL SECURITY;
ALTER TABLE user_interactions ENABLE ROW LEVEL SECURITY;

-- Create policies to allow public access (since this is a public website)
-- You can modify these policies later for more security if needed

-- Policy for users table - allow insert and select
CREATE POLICY "Allow public insert on users" ON users
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public select on users" ON users
    FOR SELECT USING (true);

-- Policy for user_interactions table - allow insert and select
CREATE POLICY "Allow public insert on user_interactions" ON user_interactions
    FOR INSERT WITH CHECK (true);

CREATE POLICY "Allow public select on user_interactions" ON user_interactions
    FOR SELECT USING (true);

-- Optional: Create a view for analytics (you can query this for insights)
CREATE OR REPLACE VIEW user_analytics AS
SELECT 
    DATE(created_at) as date,
    COUNT(*) as new_users,
    COUNT(CASE WHEN language = 'en' THEN 1 END) as english_users,
    COUNT(CASE WHEN language = 'fr' THEN 1 END) as french_users
FROM users 
GROUP BY DATE(created_at)
ORDER BY date DESC;

-- Optional: Create a view for interaction analytics
CREATE OR REPLACE VIEW interaction_analytics AS
SELECT 
    action,
    COUNT(*) as count,
    DATE(created_at) as date
FROM user_interactions 
GROUP BY action, DATE(created_at)
ORDER BY date DESC, count DESC;

-- Insert some sample data (optional - remove if you don't want sample data)
-- INSERT INTO users (name, phone, language, source) VALUES 
-- ('John Doe', '+237123456789', 'en', 'welcome_form'),
-- ('Marie Dupont', '+237987654321', 'fr', 'welcome_form');