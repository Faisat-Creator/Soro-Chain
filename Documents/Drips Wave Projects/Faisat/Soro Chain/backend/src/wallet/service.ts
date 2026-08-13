import crypto from 'crypto';

export interface Wallet {
  address: string;
  publicKey: string;
  privateKey: string;
}

export class WalletService {
  createWallet(): Wallet {
    const keyPair = crypto.generateKeyPairSync('rsa', {
      modulusLength: 2048,
      publicKeyEncoding: { type: 'spki', format: 'pem' },
      privateKeyEncoding: { type: 'pkcs8', format: 'pem' }
    });

    const address = crypto.createHash('sha256')
      .update(keyPair.publicKey)
      .digest('hex')
      .substring(0, 40);

    return {
      address: `0x${address}`,
      publicKey: keyPair.publicKey,
      privateKey: keyPair.privateKey
    };
  }

  getBalance(address: string): number {
    return 0;
  }

  getTransactions(address: string): any[] {
    return [];
  }
}
