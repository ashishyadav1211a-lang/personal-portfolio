const fs = require('fs/promises');
const path = require('path');
const { Pool } = require('pg');

const localFile = path.join(__dirname, 'data', 'projects.json');
const pool = process.env.DATABASE_URL
  ? new Pool({ connectionString: process.env.DATABASE_URL, ssl: process.env.NODE_ENV === 'production' ? { rejectUnauthorized: false } : false })
  : null;

async function getProjects() {
  if (pool) {
    const { rows } = await pool.query('SELECT id, title, description, tags, url, featured, accent FROM projects ORDER BY featured DESC, id DESC');
    return rows;
  }
  const contents = await fs.readFile(localFile, 'utf8');
  return JSON.parse(contents);
}

async function createMessage({ name, email, message }) {
  if (pool) {
    await pool.query('INSERT INTO messages (name, email, message) VALUES ($1, $2, $3)', [name, email, message]);
    return;
  }
  const messagesFile = path.join(__dirname, 'data', 'messages.json');
  let messages = [];
  try {
    messages = JSON.parse(await fs.readFile(messagesFile, 'utf8'));
  } catch {
    // The local file is created on first contact submission.
  }
  messages.push({ name, email, message, createdAt: new Date().toISOString() });
  await fs.writeFile(messagesFile, JSON.stringify(messages, null, 2));
}

module.exports = { getProjects, createMessage };
