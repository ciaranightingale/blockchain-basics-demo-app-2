import { describe, it, expect } from 'vitest';
import {
  generatePrivateKey,
  getPublicKey,
  getCompressedPublicKey,
  getAddress,
  getEthereumAddress,
  signMessage,
  verifySignature,
  verifySignatureWithAddress,
  createEthereumTransaction,
  formatKey,
  isValidPrivateKey,
  isValidPublicKey,
  derivationPathForIndex,
  derivePrivateKey,
} from './crypto';

// Well-known secp256k1 test vector: the private key `1` yields the curve's
// generator point G as its public key, and a fixed, publicly documented address.
const PK_ONE = '0x0000000000000000000000000000000000000000000000000000000000000001';
const G_UNCOMPRESSED =
  '0x0479be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798' +
  '483ada7726a3c4655da4fbfc0e1108a8fd17b448a68554199c47d08ffb10d4b8';
const G_COMPRESSED =
  '0x0279be667ef9dcbbac55a06295ce870b07029bfcdb2dce28d959f2815b16f81798';
const PK_ONE_ADDRESS = '0x7E5F4552091A69125d5DfCb7b8C2659029395Bdf';

describe('generatePrivateKey', () => {
  it('returns a 0x-prefixed 32-byte hex key', () => {
    const key = generatePrivateKey();
    expect(key).toMatch(/^0x[0-9a-fA-F]{64}$/);
    expect(isValidPrivateKey(key)).toBe(true);
  });

  it('is non-deterministic across calls', () => {
    expect(generatePrivateKey()).not.toBe(generatePrivateKey());
  });
});

describe('public key derivation (known vector)', () => {
  it('derives the generator point for private key 1', () => {
    expect(getPublicKey(PK_ONE)).toBe(G_UNCOMPRESSED);
  });

  it('derives the compressed generator point for private key 1', () => {
    expect(getCompressedPublicKey(PK_ONE)).toBe(G_COMPRESSED);
  });
});

describe('address derivation (known vector)', () => {
  it('derives the documented address for private key 1', () => {
    expect(getEthereumAddress(getPublicKey(PK_ONE))).toBe(PK_ONE_ADDRESS);
  });

  it('getAddress and getEthereumAddress agree', () => {
    const pub = getPublicKey(PK_ONE);
    expect(getAddress(pub)).toBe(getEthereumAddress(pub));
  });
});

describe('sign / verify round-trip', () => {
  const privateKey = generatePrivateKey();
  const publicKey = getPublicKey(privateKey);
  const address = getEthereumAddress(publicKey);
  const message = 'gm, blockchain';
  const signature = signMessage(message, privateKey);

  it('verifies a valid signature against the signer address', () => {
    expect(verifySignatureWithAddress(message, signature, address)).toBe(true);
  });

  it('verifies a valid signature against the public key', () => {
    expect(verifySignature(message, signature, publicKey)).toBe(true);
  });

  it('rejects a tampered message', () => {
    expect(verifySignatureWithAddress(message + '!', signature, address)).toBe(false);
  });

  it('rejects a different signer address', () => {
    const otherAddress = getEthereumAddress(getPublicKey(generatePrivateKey()));
    expect(verifySignatureWithAddress(message, signature, otherAddress)).toBe(false);
  });

  it('returns false (does not throw) on a malformed signature', () => {
    expect(verifySignatureWithAddress(message, '0xdeadbeef', address)).toBe(false);
  });
});

describe('validation helpers', () => {
  it('isValidPrivateKey accepts a good key and rejects bad input', () => {
    expect(isValidPrivateKey(PK_ONE)).toBe(true);
    expect(isValidPrivateKey('0x123')).toBe(false);
    expect(isValidPrivateKey('not-a-key')).toBe(false);
    expect(isValidPrivateKey('')).toBe(false);
  });

  it('isValidPublicKey accepts compressed and uncompressed keys, rejects garbage', () => {
    expect(isValidPublicKey(G_COMPRESSED)).toBe(true);
    expect(isValidPublicKey(G_UNCOMPRESSED)).toBe(true);
    expect(isValidPublicKey('0x04abc')).toBe(false);
    expect(isValidPublicKey('nope')).toBe(false);
  });
});

describe('formatKey', () => {
  it('leaves short keys untouched', () => {
    expect(formatKey('0x1234', 20)).toBe('0x1234');
  });

  it('truncates long keys with an ellipsis', () => {
    const formatted = formatKey(PK_ONE, 10);
    expect(formatted).toBe('0x00000000...');
    expect(formatted.endsWith('...')).toBe(true);
  });
});

describe('HD key derivation (BIP44)', () => {
  // Widely-used deterministic test mnemonic (Anvil/Hardhat default account set).
  const MNEMONIC = 'test test test test test test test test test test test junk';
  const ACCOUNT_0_KEY =
    '0xac0974bec39a17e36ba4a6b4d238ff944bacb478cbed5efcae784d7bf4f2ff80';
  const ACCOUNT_0_ADDRESS = '0xf39Fd6e51aad88F6F4ce6aB8827279cffFb92266';
  const ACCOUNT_1_KEY =
    '0x59c6995e998f97a5a0044966f0945389dc9e86dae88c7a8412f4603b6b78690d';

  it('builds the correct BIP44 path for an index', () => {
    expect(derivationPathForIndex(0)).toBe("m/44'/60'/0'/0/0");
    expect(derivationPathForIndex(5)).toBe("m/44'/60'/0'/0/5");
  });

  it('derives the documented key for account 0', () => {
    expect(derivePrivateKey(MNEMONIC, 0)).toBe(ACCOUNT_0_KEY);
  });

  it('derives a different key per index', () => {
    expect(derivePrivateKey(MNEMONIC, 1)).toBe(ACCOUNT_1_KEY);
    expect(derivePrivateKey(MNEMONIC, 0)).not.toBe(derivePrivateKey(MNEMONIC, 1));
  });

  it('derived key 0 yields the documented address', () => {
    const address = getEthereumAddress(getPublicKey(derivePrivateKey(MNEMONIC, 0)));
    expect(address).toBe(ACCOUNT_0_ADDRESS);
  });
});

describe('createEthereumTransaction', () => {
  it('produces JSON with the expected fields', () => {
    const json = createEthereumTransaction('0xabc', '1.5', 3, '21000', '20');
    const tx = JSON.parse(json);
    expect(tx).toMatchObject({
      to: '0xabc',
      value: '1.5 ETH',
      nonce: 3,
      gasLimit: '21000',
      gasPrice: '20 Gwei',
    });
  });
});
