const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;
const DB_PATH = path.join(__dirname, 'db.json');

// Middleware
app.use(express.json());

// Helper: Read database
function readDB() {
  const data = fs.readFileSync(DB_PATH, 'utf8');
  return JSON.parse(data);
}

// Helper: Write database
function writeDB(data) {
  fs.writeFileSync(DB_PATH, JSON.stringify(data, null, 2));
}

// Helper: Get next ID for a collection
function getNextId(collection) {
  const db = readDB();
  const items = db[collection] || [];
  const maxId = items.reduce((max, item) => Math.max(max, item.id || 0), 0);
  return maxId + 1;
}

// Generic route handler for all resources (users, products, etc.)
const resources = ['users', 'products'];

resources.forEach((resource) => {
  const basePath = `/${resource}`;
  const idPath = `/${resource}/:id`;

  // GET /resource - List all
  app.get(basePath, (req, res) => {
    const db = readDB();
    const items = db[resource] || [];
    res.json(items);
  });

  // GET /resource/:id - Get single item
  app.get(idPath, (req, res) => {
    const db = readDB();
    const items = db[resource] || [];
    const id = parseInt(req.params.id);
    const item = items.find((i) => i.id === id);
    if (!item) return res.status(404).json({ error: 'Not found' });
    res.json(item);
  });

  // HEAD /resource - Same as GET but no body (metadata only)
  app.head(basePath, (req, res) => {
    const db = readDB();
    const items = db[resource] || [];
    res.set('X-Total-Count', items.length.toString());
    res.set('Content-Type', 'application/json');
    res.status(200).end();
  });

  // HEAD /resource/:id - Same as GET but no body
  app.head(idPath, (req, res) => {
    const db = readDB();
    const items = db[resource] || [];
    const id = parseInt(req.params.id);
    const item = items.find((i) => i.id === id);
    if (!item) return res.status(404).end();
    res.set('Content-Type', 'application/json');
    res.status(200).end();
  });

  // POST /resource - Create new
  app.post(basePath, (req, res) => {
    const db = readDB();
    if (!db[resource]) db[resource] = [];
    const newItem = { id: getNextId(resource), ...req.body };
    db[resource].push(newItem);
    writeDB(db);
    res.status(201).json(newItem);
  });

  // PUT /resource/:id - Full replace
  app.put(idPath, (req, res) => {
    const db = readDB();
    const items = db[resource] || [];
    const id = parseInt(req.params.id);
    const index = items.findIndex((i) => i.id === id);
    if (index === -1) return res.status(404).json({ error: 'Not found' });
    const updated = { id, ...req.body };
    db[resource][index] = updated;
    writeDB(db);
    res.json(updated);
  });

  // PATCH /resource/:id - Partial update
  app.patch(idPath, (req, res) => {
    const db = readDB();
    const items = db[resource] || [];
    const id = parseInt(req.params.id);
    const index = items.findIndex((i) => i.id === id);
    if (index === -1) return res.status(404).json({ error: 'Not found' });
    const updated = { ...items[index], ...req.body };
    db[resource][index] = updated;
    writeDB(db);
    res.json(updated);
  });

  // DELETE /resource/:id - Delete item
  app.delete(idPath, (req, res) => {
    const db = readDB();
    const items = db[resource] || [];
    const id = parseInt(req.params.id);
    const index = items.findIndex((i) => i.id === id);
    if (index === -1) return res.status(404).json({ error: 'Not found' });
    const deleted = db[resource].splice(index, 1)[0];
    writeDB(db);
    res.status(200).json(deleted);
  });

  // OPTIONS /resource - Return allowed methods (CORS preflight)
  app.options(basePath, (req, res) => {
    res.set('Allow', 'GET, POST, HEAD, OPTIONS');
    res.set('Access-Control-Allow-Methods', 'GET, POST, HEAD, OPTIONS');
    res.status(204).end();
  });

  app.options(idPath, (req, res) => {
    res.set('Allow', 'GET, PUT, PATCH, DELETE, HEAD, OPTIONS');
    res.set('Access-Control-Allow-Methods', 'GET, PUT, PATCH, DELETE, HEAD, OPTIONS');
    res.status(204).end();
  });
});

// Root endpoint - API info
app.get('/', (req, res) => {
  res.json({
    name: 'API For Testing',
    version: '1.0.0',
    description: 'Practice REST API with all HTTP methods',
    endpoints: {
      users: 'http://localhost:3000/users',
      products: 'http://localhost:3000/products',
    },
    methods: ['GET', 'POST', 'PUT', 'PATCH', 'DELETE', 'HEAD', 'OPTIONS'],
  });
});

// Health check
app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

// Start server
app.listen(PORT, () => {
  console.log(`\n  API For Testing - Practice REST API`);
  console.log(`  ====================================`);
  console.log(`  Server running at http://localhost:${PORT}`);
  console.log(`\n  Endpoints:`);
  console.log(`    GET    http://localhost:${PORT}/users`);
  console.log(`    GET    http://localhost:${PORT}/products`);
  console.log(`\n  All HTTP methods: GET, POST, PUT, PATCH, DELETE, HEAD, OPTIONS\n`);
});
