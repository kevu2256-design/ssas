const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('.'));

// Data files
const DATA_DIR = './data';
const SCRIPTS_FILE = path.join(DATA_DIR, 'scripts.json');
const USERS_FILE = path.join(DATA_DIR, 'users.json');
const PURCHASES_FILE = path.join(DATA_DIR, 'purchases.json');
const OFFERS_FILE = path.join(DATA_DIR, 'offers.json');

// Create data directory if it doesn't exist
if (!fs.existsSync(DATA_DIR)) {
    fs.mkdirSync(DATA_DIR);
}

// Initialize data files
function initFile(filePath, defaultData = []) {
    if (!fs.existsSync(filePath)) {
        fs.writeFileSync(filePath, JSON.stringify(defaultData, null, 2));
    }
}

initFile(SCRIPTS_FILE);
initFile(USERS_FILE, [{
    id: 'admin',
    username: 'zdkte',
    password: 'zdkte2',
    email: 'admin@scriptyhub.com',
    isAdmin: true,
    verified: true,
    joinDate: new Date().toISOString()
}]);
initFile(PURCHASES_FILE);
initFile(OFFERS_FILE);

// Helper functions
function readData(filePath) {
    return JSON.parse(fs.readFileSync(filePath, 'utf8'));
}

function writeData(filePath, data) {
    fs.writeFileSync(filePath, JSON.stringify(data, null, 2));
}

// API Routes
app.get('/api/scripts', (req, res) => {
    const scripts = readData(SCRIPTS_FILE);
    res.json(scripts);
});

app.post('/api/scripts', (req, res) => {
    const scripts = readData(SCRIPTS_FILE);
    const newScript = { ...req.body, id: Date.now().toString() };
    scripts.push(newScript);
    writeData(SCRIPTS_FILE, scripts);
    res.json(newScript);
});

app.get('/api/users', (req, res) => {
    const users = readData(USERS_FILE);
    res.json(users);
});

app.post('/api/users', (req, res) => {
    const users = readData(USERS_FILE);
    const newUser = { ...req.body, id: Date.now().toString() };
    users.push(newUser);
    writeData(USERS_FILE, users);
    res.json(newUser);
});

app.put('/api/users/:id', (req, res) => {
    const users = readData(USERS_FILE);
    const index = users.findIndex(u => u.id === req.params.id);
    if (index !== -1) {
        users[index] = { ...users[index], ...req.body };
        writeData(USERS_FILE, users);
        res.json(users[index]);
    } else {
        res.status(404).json({ error: 'User not found' });
    }
});

app.delete('/api/users/:id', (req, res) => {
    const users = readData(USERS_FILE);
    const filtered = users.filter(u => u.id !== req.params.id);
    writeData(USERS_FILE, filtered);
    res.json({ success: true });
});

app.get('/api/purchases', (req, res) => {
    const purchases = readData(PURCHASES_FILE);
    res.json(purchases);
});

app.post('/api/purchases', (req, res) => {
    const purchases = readData(PURCHASES_FILE);
    const newPurchase = { ...req.body, id: Date.now().toString() };
    purchases.push(newPurchase);
    writeData(PURCHASES_FILE, purchases);
    res.json(newPurchase);
});

app.get('/api/offers', (req, res) => {
    const offers = readData(OFFERS_FILE);
    res.json(offers);
});

app.post('/api/offers', (req, res) => {
    const offers = readData(OFFERS_FILE);
    const newOffer = { ...req.body, id: Date.now().toString() };
    offers.push(newOffer);
    writeData(OFFERS_FILE, offers);
    res.json(newOffer);
});

app.put('/api/offers/:id', (req, res) => {
    const offers = readData(OFFERS_FILE);
    const index = offers.findIndex(o => o.id === req.params.id);
    if (index !== -1) {
        offers[index] = { ...offers[index], ...req.body };
        writeData(OFFERS_FILE, offers);
        res.json(offers[index]);
    } else {
        res.status(404).json({ error: 'Offer not found' });
    }
});

app.delete('/api/scripts/:id', (req, res) => {
    const scripts = readData(SCRIPTS_FILE);
    const filtered = scripts.filter(s => s.id !== req.params.id);
    writeData(SCRIPTS_FILE, filtered);
    res.json({ success: true });
});

app.listen(PORT, () => {
    console.log(`Scripty Hub Server running on http://localhost:${PORT}`);
});