CREATE TABLE IF NOT EXISTS projects (
  id SERIAL PRIMARY KEY,
  title VARCHAR(120) NOT NULL,
  description TEXT NOT NULL,
  tags TEXT[] NOT NULL DEFAULT '{}',
  url TEXT,
  featured BOOLEAN NOT NULL DEFAULT FALSE,
  accent VARCHAR(20) NOT NULL DEFAULT 'coral'
);

CREATE TABLE IF NOT EXISTS messages (
  id SERIAL PRIMARY KEY,
  name VARCHAR(120) NOT NULL,
  email VARCHAR(255) NOT NULL,
  message TEXT NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT NOW()
);

INSERT INTO projects (title, description, tags, url, featured, accent)
VALUES
  ('Field Notes', 'A calm, searchable research journal for turning messy observations into useful patterns.', ARRAY['Product design', 'React', 'Research'], '#', TRUE, 'coral'),
  ('Orbit Finance', 'A personal finance dashboard that makes the monthly picture feel clear, not intimidating.', ARRAY['UX strategy', 'TypeScript', 'Data viz'], '#', TRUE, 'ochre'),
  ('Local Loops', 'A discovery tool for independent places, built around human recommendations instead of rankings.', ARRAY['Brand identity', 'Node.js', 'Community'], '#', FALSE, 'teal')
ON CONFLICT DO NOTHING;
