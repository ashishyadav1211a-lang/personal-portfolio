require('dotenv').config();

const express = require('express');
const path = require('path');
const { getProjects, createMessage } = require('./db');

const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/health', (_req, res) => {
  res.json({ status: 'ok', service: 'portfolio-api' });
});

app.get('/api/projects', async (_req, res) => {
  try {
    res.json(await getProjects());
  } catch (error) {
    console.error('Unable to load projects:', error);
    res.status(500).json({ error: 'Unable to load projects right now.' });
  }
});

app.post('/api/contact', async (req, res) => {
  const { name, email, message } = req.body || {};
  if (!name || !email || !message) {
    return res.status(400).json({ error: 'Name, email, and message are required.' });
  }
  try {
    await createMessage({ name, email, message });
    res.status(201).json({ message: 'Thanks. Your message has been sent.' });
  } catch (error) {
    console.error('Unable to save message:', error);
    res.status(500).json({ error: 'Unable to send your message right now.' });
  }
});

app.get('*', (_req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

if (require.main === module) {
  app.listen(port, () => console.log(`Portfolio running at http://localhost:${port}`));
}

module.exports = app;
