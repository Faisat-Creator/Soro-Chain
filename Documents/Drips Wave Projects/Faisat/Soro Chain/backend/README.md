# Soro Chain Backend

Express API server for Soro Chain blockchain platform.

## Setup

```bash
npm install
cp .env.example .env
npm run dev
```

## API Endpoints

- `GET /api/accounts/:address` - Get account details
- `GET /api/accounts/:address/balances` - Get account balances
- `GET /api/transactions/:hash` - Get transaction details
- `POST /api/transactions/submit` - Submit a transaction
- `GET /api/network/status` - Get network status

## Environment Variables

```
PORT=3000
NODE_ENV=development
STELLAR_NETWORK=testnet
HORIZON_URL=https://horizon-testnet.stellar.org
```
