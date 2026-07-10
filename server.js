const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

const campaigns = [
  { id: 1, name: 'Perf Max DZ - Shoes', country: 'DZ', budget: 4500, roas: 5.1, cpa: 12.8, status: 'winner' },
  { id: 2, name: 'Search FR - Brand', country: 'FR', budget: 7000, roas: 3.4, cpa: 21.2, status: 'testing' },
  { id: 3, name: 'PMAX MA - Accessories', country: 'MA', budget: 2200, roas: 2.1, cpa: 33.1, status: 'fail' }
];

app.get('/api/health', (_, res) => res.json({ ok: true }));
app.get('/api/campaigns', (_, res) => res.json(campaigns));

app.post('/api/experiments', (req, res) => {
  res.status(201).json({ message: 'Experiment saved', data: req.body });
});

app.get('/api/search', (req, res) => {
  res.json({ query: req.query.q || '', results: campaigns });
});

app.post('/api/auth/login', (req, res) => {
  res.json({ token: 'demo-jwt-token', user: { email: req.body.email || 'demo@local' } });
});

app.listen(3000, () => console.log('API running on http://localhost:3000'));