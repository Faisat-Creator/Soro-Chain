import { Router } from 'express';
import { BlockchainService } from './service';

export const blockchainRouter = Router();
const blockchain = new BlockchainService();

blockchainRouter.get('/chain', (req, res) => {
  res.json(blockchain.getChain());
});

blockchainRouter.post('/transaction', (req, res) => {
  const { from, to, amount } = req.body;
  const transaction = blockchain.createTransaction(from, to, amount);
  res.json(transaction);
});

blockchainRouter.post('/mine', (req, res) => {
  const block = blockchain.mineBlock();
  res.json(block);
});
