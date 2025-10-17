const express = require('express');
const app = express();
const bodyParser = require('body-parser');
const cors = require('cors');
const AuthRouter = require('./Routes/AuthRouter');
const ProductRouter = require('./Routes/ProductRouter');
const ExpenseRouter = require('./Routes/ExpenseRouter');
const ensureAuthenticated = require('./Middlewares/Auth');
const mongoose = require('mongoose');


require('dotenv').config();
require('./Models/db');
const PORT = process.env.PORT || 8080;

app.get('/ping', (req, res) => {
    res.send('PONG');
});

app.get('/api/health', async (req, res) => {
  const states = ['Disconnected', 'Connected', 'Connecting', 'Disconnecting'];
  try {
    const state = mongoose.connection.readyState;
    res.status(200).json({ status: states[state], code: state });
  } catch (err) {
    res.status(500).json({
      error: 'MongoDB Health Check Failed',
      details: err.message,
    });
  }
});
// app.get('/api/health', async (req, res) => {
//   try {
//     const state = mongoose.connection.readyState;

//     if (state === 1) {
//       res.status(200).json({ status: '✅ MongoDB Connected' });
//     } else if (state === 2) {
//       res.status(503).json({ status: '⏳ MongoDB Connecting...' });
//     } else {
//       res.status(500).json({ status: '❌ MongoDB Not Connected', state });
//     }
//   } catch (err) {
//     res.status(500).json({ error: 'MongoDB Health Check Failed', details: err.message });
//   }
// });


app.use(bodyParser.json());
app.use(cors());
app.use('/auth', AuthRouter);
app.use('/products', ProductRouter);
app.use('/expenses', ensureAuthenticated, ExpenseRouter)


app.listen(PORT, () => {
    console.log(`Server is running on ${PORT}`)

})





