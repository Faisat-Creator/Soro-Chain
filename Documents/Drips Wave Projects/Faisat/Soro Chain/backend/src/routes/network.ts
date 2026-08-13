import { Router } from 'express';
import { blockchainService } from '../blockchain/service';

export const networkRoutes = Router();

networkRoutes.get('/status', async (req, res) => {
  try {
    const status = await blockchainService.getNetworkStatus();
    res.json(status);
  } catch (error: any) {
    res.status(500).json({ error: error.message });
  }
});
