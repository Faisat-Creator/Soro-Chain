import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import { accountRoutes } from './routes/accounts';
import { transactionRoutes } from './routes/transactions';
import { networkRoutes } from './routes/network';

dotenv.config();

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// Routes
app.use('/api/accounts', accountRoutes);
app.use('/api/transactions', transactionRoutes);
app.use('/api/network', networkRoutes);

app.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

app.listen(PORT, () => {
  console.log(`Soro Chain API running on port ${PORT}`);
  console.log(`Network: ${process.env.STELLAR_NETWORK || 'testnet'}`);
});
