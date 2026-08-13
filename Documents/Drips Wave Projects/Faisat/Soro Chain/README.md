# Soro Chain

Accessible blockchain platform for managing digital assets and interacting with on-chain applications.

## Overview

Soro Chain simplifies blockchain interactions for everyday users by providing:
- Wallet integration
- Account and balance management
- Transaction history
- Secure asset transfers
- Blockchain explorer functionality

## Project Structure

```
soro-chain/
├── frontend/          # Next.js web application
├── backend/           # Express API server
├── contracts/         # Soroban smart contracts
└── README.md
```

## Quick Start

### Backend

```bash
cd backend
npm install
cp .env.example .env
npm run dev
```

### Frontend

```bash
cd frontend
npm install
cp .env.local.example .env.local
npm run dev
```

### Contracts

```bash
cd contracts
# See contracts/README.md for setup
```

## API Endpoints

- `GET /api/accounts/:address` - Get account details
- `GET /api/accounts/:address/balances` - Get account balances
- `GET /api/transactions/:hash` - Get transaction details
- `POST /api/transactions/submit` - Submit a transaction
- `GET /api/network/status` - Get network status

## Architecture

```
User/Developer
    ↓
Frontend (Next.js)
    ↓
Backend API (Express)
    ↓
Blockchain Service (Stellar SDK)
    ↓
Stellar Network + Smart Contracts
```

## Technology Stack

- **Frontend**: Next.js, React, TypeScript
- **Backend**: Node.js, TypeScript, Express
- **Blockchain**: Stellar Network, Soroban
- **Smart Contracts**: Rust (Soroban)

## License

MIT
