import express from 'express';
import cors from 'cors';

const app = express();

// --- Middlewares ---
app.use(cors({
  origin: '*' // Allow all origins for simplicity
}));

app.use(express.json({ limit: '16kb' })); //
app.use(express.urlencoded({ extended: true, limit: '16kb' }));

// --- Routes ---
import router from './src/routes/index.js';

// API routes
// http://localhost:8000/api/v1/categories
app.use("/api/v1", router);

// --- Basic Error Handler ---
app.use((err, req, res, next) => {
  console.error(err.stack);
  res.status(err.statusCode || 500).json({
    success: false,
    message: err.message || 'Internal Server Error',
  });
});

export { app };