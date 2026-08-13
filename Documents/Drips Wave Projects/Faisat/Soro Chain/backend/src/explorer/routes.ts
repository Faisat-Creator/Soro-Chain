import { Router } from 'express';
import { ExplorerService } from './service';

export const explorerRouter = Router();
const explorer = new ExplorerService();

explorerRouter.get('/blocks', (req, res) => {
  const blocks = explorer.getRecentBlocks();
  res.json({ blocks });
});

explorerRouter.get('/block/:index', (req, res) => {
  const block = explorer.getBlock(parseInt(req.params.index));
  res.json(block);
});

explorerRouter.get('/transaction/:id', (req, res) => {
  const transaction = explorer.getTransaction(req.params.id);
  res.json(transaction);
});
