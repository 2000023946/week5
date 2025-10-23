// server.js or index.js
import dotenv from 'dotenv';
import path from 'path';
import express from 'express';
import cors from 'cors';
import appFile from './app.js'; // your existing app
const {cardController, moveController } = appFile
dotenv.config({ path: path.resolve(process.cwd(), '.env') });

const PORT = process.env.PORT || 5001;
const app = express();
// Enable CORS for all origins (or restrict to your frontend)
app.use(cors());

// Enable JSON body parsing
app.use(express.json());


// Default routes
app.get('/cards', (req, res, next) => cardController.getAll(req, res, next));
app.post('/cards', (req, res, next) => {
  console.log("Incoming body:", req.body); // should log {name, hp, type, moves}
  cardController.create(req, res, next);
});
app.get('/cards/:id', (req, res, next) => cardController.get(req, res, next));
app.put('/cards/:id', (req, res, next) => cardController.update(req, res, next));
app.delete('/cards/:id', (req, res, next) => cardController.delete(req, res, next));

app.post('/move', (req, res, next) => moveController.create(req, res, next));
app.get('/move', (req, res, next) => moveController.get(req, res, next));
app.put('/move', (req, res, next) => moveController.update(req, res, next));
app.delete('/move', (req, res, next) => moveController.delete(req, res, next));


app.listen(PORT, () => {
  console.log(`API server running on http://localhost:${PORT}`);
});
