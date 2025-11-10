const express = require('express');
const morgan = require('morgan');
const coursesRoutes = require('./routes/courses.routes');
const errorHandler = require('./middlewares/errorHandler');

const app = express();
app.use(express.json());
app.use(morgan('dev'));

// Root
app.get('/', (req, res) => {
  res.json({ status: 'ok', message: 'Welcome to Courses API' });
});

// Resource utama
app.use('/api/courses', coursesRoutes);

// Discoverability endpoint
app.get('/api/info', (req, res) => {
  res.json({
    service: "UTS WSE - Courses API",
    author: "230104040121 - Ghefira Nur Fatima",
    version: "1.0.0",
    endpoints: [
      "GET /api/courses",
      "GET /api/courses/:id",
      "POST /api/courses",
      "PUT /api/courses/:id",
      "DELETE /api/courses/:id",
      "GET /api/info",
      "GET /api/courses/crash"
    ]
  });
});

// 🔹 Simulasi Error (untuk uji errorHandler)
app.get('/api/courses/crash', (req, res) => {
  throw new Error("Simulated Server Error");
});

// 🔹 Centralized Error Handler (harus paling bawah)
app.use(errorHandler);

const PORT = 3000;
app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));
