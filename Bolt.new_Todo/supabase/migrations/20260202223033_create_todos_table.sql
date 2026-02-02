/*
  # Create todos table

  1. New Tables
    - `todos`
      - `id` (uuid, primary key) - Unique identifier for each todo
      - `title` (text, not null) - Title of the todo item
      - `content` (text) - Detailed description of the todo
      - `due_date` (date) - Due date for the todo
      - `completed` (boolean, default false) - Completion status
      - `created_at` (timestamptz, default now()) - Creation timestamp
      
  2. Security
    - Enable RLS on `todos` table
    - Add policy for public access (select, insert, update, delete)
    
  Note: This implementation allows public access for simplicity.
  In a production app with authentication, you would restrict access
  to authenticated users and their own todos.
*/

CREATE TABLE IF NOT EXISTS todos (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  content text DEFAULT '',
  due_date date,
  completed boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE todos ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Public can view todos"
  ON todos
  FOR SELECT
  TO anon
  USING (true);

CREATE POLICY "Public can insert todos"
  ON todos
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Public can update todos"
  ON todos
  FOR UPDATE
  TO anon
  USING (true)
  WITH CHECK (true);

CREATE POLICY "Public can delete todos"
  ON todos
  FOR DELETE
  TO anon
  USING (true);