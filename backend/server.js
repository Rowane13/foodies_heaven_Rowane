const express = require('express');
const cors = require('cors');
const mysql = require('mysql2/promise');
const path = require('path');
const session = require('express-session');
const bcrypt = require('bcrypt');

const app = express();
const port = 8080;

// CORS
app.use(cors({
    origin: "http://localhost:8080",
    credentials: true
}));

app.use(express.json());

// SESSION
app.use(session({
    secret: 'foodies-secret',
    resave: false,
    saveUninitialized: false,
    cookie: {
        httpOnly: true,
        secure: false,
        sameSite: 'lax'
    }
}));

// STATIC
app.use(express.static(path.join(__dirname, '../frontend')));

// =========================
// DB
// =========================
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root',
    password: 'Rowane13',
    database: 'foodies_heaven'
});

// AUTH
function requireAuth(req, res, next) {
    if (!req.session.user) {
        return res.status(401).json({ error: 'Unauthorized' });
    }
    next();
}

// SESSION CHECK
app.get('/api/me', (req, res) => {
    if (!req.session.user) return res.status(401).json({ error: 'Not logged in' });
    res.json(req.session.user);
});

// REGISTER
app.post('/api/register', async (req, res) => {
    const { username, password } = req.body;

    const [existing] = await pool.query(
        'SELECT id FROM users WHERE username = ?',
        [username]
    );

    if (existing.length) {
        return res.status(400).json({ error: 'User exists' });
    }

    const hash = await bcrypt.hash(password, 10);

    await pool.query(
        'INSERT INTO users (username, password_hash) VALUES (?, ?)',
        [username, hash]
    );

    res.json({ message: 'User created' });
});

// LOGIN
app.post('/api/login', async (req, res) => {
    const { username, password } = req.body;

    const [rows] = await pool.query(
        'SELECT * FROM users WHERE username = ?',
        [username]
    );

    if (!rows.length) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    const user = rows[0];
    const match = await bcrypt.compare(password, user.password_hash);

    if (!match) {
        return res.status(401).json({ error: 'Invalid credentials' });
    }

    req.session.user = { id: user.id, username: user.username };

    res.json({ message: 'Logged in' });
});

// LOGOUT
app.post('/api/logout', (req, res) => {
    req.session.destroy(() => res.json({ message: 'Logged out' }));
});

// MERCHANTS
app.get('/api/merchants', async (req, res) => {
    const [rows] = await pool.query('SELECT * FROM merchants');
    res.json(rows);
});

app.get('/api/merchants/:id', async (req, res) => {
    const { id } = req.params;

    const [merchant] = await pool.query(
        'SELECT * FROM merchants WHERE id = ?',
        [id]
    );

    if (!merchant.length) return res.status(404).send('Not found');

    const [menu] = await pool.query(
        'SELECT * FROM menu_items WHERE merchant_id = ?',
        [id]
    );

    res.json({ ...merchant[0], menu });
});

// CART PREVIEW
app.post('/api/cart/preview', requireAuth, async (req, res) => {
    const { cart } = req.body;

    const ids = cart.map(i => i.id);

    const [rows] = await pool.query(
        'SELECT id, price FROM menu_items WHERE id IN (?)',
        [ids]
    );

    const priceMap = {};
    rows.forEach(r => priceMap[r.id] = parseFloat(r.price));

    const total = cart.reduce((sum, item) => {
        return sum + priceMap[item.id] * item.quantity;
    }, 0);

    res.json({ total });
});

// PLACE ORDER
app.post('/api/orders', requireAuth, async (req, res) => {
    const { cart } = req.body;
    const userId = req.session.user.id;

    const conn = await pool.getConnection();

    try {
        await conn.beginTransaction();

        const ids = cart.map(i => i.id);

        const [rows] = await conn.query(
            'SELECT id, price FROM menu_items WHERE id IN (?)',
            [ids]
        );

        const priceMap = {};
        rows.forEach(r => priceMap[r.id] = parseFloat(r.price));

        const total = cart.reduce((sum, item) => {
            return sum + priceMap[item.id] * item.quantity;
        }, 0);

        const [order] = await conn.query(
            'INSERT INTO orders (user_id, total_price, status) VALUES (?, ?, ?)',
            [userId, total, 'Pending']
        );

        const orderId = order.insertId;

        const values = cart.map(i => [orderId, i.id, i.quantity]);

        await conn.query(
            'INSERT INTO cart (order_id, menu_item_id, quantity) VALUES ?',
            [values]
        );

        await conn.commit();

        res.json({ id: orderId });

    } catch (err) {
        await conn.rollback();
        console.error(err);
        res.status(500).send('Error');
    } finally {
        conn.release();
    }
});

// ORDER HISTORY (FIXED)
app.get('/api/orders/me', requireAuth, async (req, res) => {
    const userId = req.session.user.id;

    const [rows] = await pool.query(`
        SELECT 
            o.id,
            o.total_price,
            mi.id AS item_id,
            mi.name,
            mi.price,
            c.quantity
        FROM orders o
        JOIN cart c ON o.id = c.order_id
        JOIN menu_items mi ON c.menu_item_id = mi.id
        WHERE o.user_id = ?
        ORDER BY o.id DESC
    `, [userId]);

    const orders = {};

    rows.forEach(r => {
        if (!orders[r.id]) {
            orders[r.id] = {
                id: r.id,
                total_price: r.total_price,
                items: []
            };
        }

        orders[r.id].items.push({
            id: r.item_id,
            name: r.name,
            price: r.price,
            quantity: r.quantity
        });
    });

    res.json(Object.values(orders));
});

// =========================
app.listen(port, () => {
    console.log(`Running on http://localhost:${port}`);
});