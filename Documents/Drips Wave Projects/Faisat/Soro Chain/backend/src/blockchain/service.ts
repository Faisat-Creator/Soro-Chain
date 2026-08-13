import * as StellarSdk from 'stellar-sdk';

const HORIZON_URL = process.env.HORIZON_URL || 'https://horizon-testnet.stellar.org';
const server = new StellarSdk.Horizon.Server(HORIZON_URL);

export class BlockchainService {
  async getAccount(address: string) {
    try {
      const account = await server.loadAccount(address);
      return {
        id: account.id,
        sequence: account.sequence,
        subentryCount: account.subentry_count,
        balances: account.balances
      };
    } catch (error) {
      throw new Error(`Account not found: ${address}`);
    }
  }

  async getBalances(address: string) {
    const account = await this.getAccount(address);
    return account.balances;
  }

  async getTransaction(hash: string) {
    try {
      const transaction = await server.transactions().transaction(hash).call();
      return {
        hash: transaction.hash,
        ledger: transaction.ledger_attr,
        createdAt: transaction.created_at,
        sourceAccount: transaction.source_account,
        successful: transaction.successful,
        operationCount: transaction.operation_count
      };
    } catch (error) {
      throw new Error(`Transaction not found: ${hash}`);
    }
  }

  async submitTransaction(transactionXDR: string) {
    try {
      const transaction = StellarSdk.TransactionBuilder.fromXDR(
        transactionXDR,
        StellarSdk.Networks.TESTNET
      );
      const result = await server.submitTransaction(transaction as any);
      return {
        hash: result.hash,
        successful: result.successful,
        ledger: result.ledger
      };
    } catch (error: any) {
      throw new Error(`Transaction submission failed: ${error.message}`);
    }
  }

  async getNetworkStatus() {
    try {
      const ledger = await server.ledgers().order('desc').limit(1).call();
      const record = ledger.records[0];
      return {
        network: process.env.STELLAR_NETWORK || 'testnet',
        latestLedger: record.sequence,
        latestLedgerCloseTime: record.closed_at
      };
    } catch (error) {
      throw new Error('Failed to fetch network status');
    }
  }
}

export const blockchainService = new BlockchainService();
