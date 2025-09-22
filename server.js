const express = require('express');
const path = require('path');
const mongoose = require('mongoose');
const session = require('express-session');
const MongoStore = require('connect-mongo');
const bcrypt = require('bcryptjs');

const Product = require('./models/product');
const User = require('./models/user');

const app = express();
const PORT = 3000;

const dbURI = 'mongodb+srv://mystoreuser:rakeshkeshri@cluster0.uxuyx8z.mongodb.net/MyStoreDB?retryWrites=true&w=majority&appName=Cluster0';

mongoose.connect(dbURI)
  .then(() => {
    console.log('Connected to MongoDB Atlas!');
    app.listen(PORT, () => {
      console.log(`Server is running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => console.log('Database connection error:', err));

// --- Middleware ---
app.use(express.json());
app.use(session({
    secret: 'my super secret key for the store',
    resave: false,
    saveUninitialized: false,
    store: MongoStore.create({ mongoUrl: dbURI })
}));

// --- हमारा गार्ड (Authentication Middleware) ---
const requireAuth = (req, res, next) => {
    if (req.session.userId) {
        next();
    } else {
        res.redirect('/login.html');
    }
};

// --- सुरक्षित पेज रूट्स ---
app.get('/admin.html', requireAuth, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'admin.html'));
});
app.get('/edit-product.html', requireAuth, (req, res) => {
    res.sendFile(path.join(__dirname, 'public', 'edit-product.html'));
});

// --- पब्लिक फाइल्स ---
app.use(express.static(path.join(__dirname, 'public')));

// --- API Routes ---

// AUTH
app.post('/api/auth/register', async (req, res) => {
    const { email, password } = req.body;
    try {
        const existingUser = await User.findOne({ email: email });
        if (existingUser) { return res.status(400).json({ error: 'User with this email already exists.' }); }
        const user = new User({ email, password });
        await user.save();
        res.status(201).json({ message: 'User registered successfully!' });
    } catch (error) { res.status(500).json({ error: 'Server error during registration.' }); }
});

app.post('/api/auth/login', async (req, res) => {
    const { email, password } = req.body;
    try {
        const user = await User.findOne({ email: email });
        if (!user) { return res.status(400).json({ error: 'Invalid credentials.' }); }
        const isMatch = await bcrypt.compare(password, user.password);
        if (!isMatch) { return res.status(400).json({ error: 'Invalid credentials.' }); }
        req.session.userId = user._id;
        res.status(200).json({ message: 'Logged in successfully!' });
    } catch (error) { res.status(500).json({ error: 'Server error during login.' }); }
});

// PRODUCTS (Public)
app.get('/api/products', (req, res) => {
    Product.find().then(products => res.json(products)).catch(err => console.log(err));
});
app.get('/api/products/:id', (req, res) => {
    Product.findById(req.params.id).then(product => res.json(product)).catch(err => console.log(err));
});

// PRODUCTS (Protected)
app.post('/api/products', requireAuth, (req, res) => {
    const product = new Product(req.body);
    product.save().then(result => res.status(201).json(result)).catch(err => console.log(err));
});
app.put('/api/products/:id', requireAuth, (req, res) => {
    Product.findByIdAndUpdate(req.params.id, req.body, { new: true }).then(result => res.json(result)).catch(err => console.log(err));
});
app.delete('/api/products/:id', requireAuth, (req, res) => {
    Product.findByIdAndDelete(req.params.id).then(() => res.json({ message: 'Product deleted' })).catch(err => console.log(err));
});