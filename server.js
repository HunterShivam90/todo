require('dotenv').config();
const express = require('express');

const todoRoutes = require('./src/routes/todoRoutes');

const cookieParser = require('cookie-parser');


const app = require('./src/app');
const connectDB = require('./src/config/db');
const authRoutes = require('./src/routes/authRoutes');

app.use(express.json());
app.use(cookieParser());


console.log("hello")

app.use('/api/auth', authRoutes);
app.use('/user', todoRoutes);
app.get('/healthz', (req, res) => {
  res.status(200).json({ status: 'ok' });
});

connectDB()
  .then(() => {
    app.listen(process.env.PORT, () => {
      console.log(`Server running on http://localhost:${process.env.PORT}`);
    });
  })
  .catch((err) => {
    console.error('DB connection failed:', err.message);
    process.exit(1);
  });





