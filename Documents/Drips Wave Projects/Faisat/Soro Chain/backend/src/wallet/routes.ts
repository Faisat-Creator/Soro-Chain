import { Router } from 'express';
import { WalletService } from './service';

export const walletRouter = Router();
const walletService = new WalletService();

walletRouter.post('/create', (req, res) => {
  const wallet = walletService.createWallet();
  res.json(wallet);
});

walletRouter.get('/:address/balance', (req, res) => {
  const balance = walletService.getBalance(req.params.address);
  res.json({ address: req.params.address, balance });
});

walletRouter.get('/:address/transactions', (req, res) => {
  const transactions = walletService.getTransactions(req.params.address);
  res.json({ address: req.params.address, transactions });
});
