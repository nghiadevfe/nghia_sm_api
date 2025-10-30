import express from 'express';
import cors from 'cors';
import "dotenv/config";
import connectDB from './config/db.js';
import noteRoutes from './routes/noteRoutes.js';

const app = express();

// middleware
app.use(cors());
app.use(express.json());

// connect MongoDB
connectDB();

// routes
app.use('/api/notes', noteRoutes);

// root
app.get('/', (req, res) => res.send('API is running...'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server is running on port ${PORT}`);
});