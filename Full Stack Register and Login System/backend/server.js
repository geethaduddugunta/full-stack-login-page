const express = require('express');
const cors = require('cors');
const db = require('./db');
const bcrypt = require('bcrypt');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.send('Server is running...');
});

// Register (no validations)
app.post('/register', async (req, res) => {
  const { name, email, mobile, password } = req.body;

  const hashedPassword = await bcrypt.hash(password, 10);

  const sql = 'INSERT INTO users (name, email, mobile, password) VALUES (?, ?, ?, ?)';

  db.query(sql, [name, email, mobile, hashedPassword], (err, result) => {
    res.json({ message: 'User registered successfully' });
  });
});

// Login (no validations)
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  const sql = 'SELECT * FROM users WHERE email = ?';

  db.query(sql, [email], async (err, result) => {
    const user = result[0];

    const isMatch = await bcrypt.compare(password, user.password);

    res.json({ message: 'Login successful', user });
  });
});

const PORT = 5000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});