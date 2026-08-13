# Soro Chain Frontend

Next.js web application for Soro Chain blockchain platform.

## Setup

```bash
npm install
cp .env.local.example .env.local
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to view the application.

## Features

- Wallet connection (Freighter)
- Account balance display
- Transaction history
- Asset transfers

## Environment Variables

```
NEXT_PUBLIC_API_URL=http://localhost:3000/api
NEXT_PUBLIC_STELLAR_NETWORK=testnet
NEXT_PUBLIC_HORIZON_URL=https://horizon-testnet.stellar.org
```
