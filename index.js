import dotenv from 'dotenv';
import { connectDB } from './src/config/db.js';
import { app } from './app.js';

// Configure environment variables
dotenv.config();

const PORT = process.env.PORT || 8000;

// Connect to Database and then start server
connectDB()
  .then(() => {
    app.listen(PORT, () => {
      console.log(`Server is running at http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection failed!", err);
    process.exit(1);
  });