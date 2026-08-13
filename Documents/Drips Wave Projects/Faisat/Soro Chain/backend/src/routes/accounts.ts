import { Router } from 'express';
import { blockchainService } from '../blockchain/service';

export const accountRoutes = Router();

accountRoutes.get('/:address', async (req, res) => {
  try {
    const account = await blockchainService.getAccount(req.params.address);
    res.json(account);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
});

accountRoutes.get('/:address/balances', async (req, res) => {
  try {
    const balances = await blockchainService.getBalances(req.params.address);
    res.json(balances);
  } catch (error: any) {
    res.status(404).json({ error: error.message });
  }
});
