import express, { Request, Response } from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { initDb } from './db';
import documentRoutes from './routes/documents';

dotenv.config();

// Initialize database
initDb();

const app = express();
const port = process.env.PORT || 3001;

app.use(cors());
app.use(express.json({ limit: '50mb' }));
app.use(express.urlencoded({ limit: '50mb', extended: true }));

// Routes
app.use('/api/documents', documentRoutes);

// Hello endpoint
app.get('/api/hello', (req: Request, res: Response) => {
  res.json({ message: 'Hello from Papyr API!' });
});

/**
 * Legacy Placeholder for AI Document Processing
 * Redirecting to new architecture
 */
app.post('/api/process', (req: Request, res: Response) => {
  res.status(410).json({ error: 'This endpoint is deprecated. Use /api/documents/upload and /api/documents/process/:id instead.' });
});

app.listen(port, () => {
  console.log(`Server is running at http://0.0.0.0:${port}`);
});
