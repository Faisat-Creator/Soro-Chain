import { Router } from 'express';
import { blockchainService } from '../blockchain/service';

export const transactionRoutes = Router();

transactionRoutes.get('/:hash', async (req, res) => {
  try {
    const transaction = await blockchainService.getTransaction(req.params.hash);
    res.json(transaction);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
});

transactionRoutes.post('/submit', async (req, res) => {
  try {
    const { transactionXDR } = req.body;
    if (!transactionXDR) {
      return res.status(400).json({ error: 'transactionXDR is required' });
    }
    const result = await blockchainService.submitTransaction(transactionXDR);
    res.json(result);
  } catch (error: any) {
    res.status(400).json({ error: error.message });
  }
});
