import { WalletData } from './types';

export const wallets: WalletData[] = [
  {
    id: 'zknox-kohaku',
    name: 'Kohaku',
    type: 'software',
    stage: 1,
    chains: ['ethereum'],
    details: {
      pq_smart_account: true,
      pq_algorithms: ['ML-DSA (Dilithium)', 'Falcon'],
      bip39_pq_derivation: true,
    },
    notes: 'First PQ smart account wallet',
    links: {
      website: 'https://zknox.com',
    },
  },
  {
    id: 'zknox-kohaku-hw',
    name: 'Kohaku HW',
    type: 'hardware',
    stage: 1,
    chains: ['ethereum'],
    details: {
      pq_smart_account: true,
      pq_algorithms: ['ML-DSA (Dilithium)'],
      bip39_pq_derivation: true,
    },
    notes: 'First hardware wallet with ML-DSA support',
    links: {
      website: 'https://zknox.com',
    },
  },
  {
    id: 'pq1',
    name: 'PQ1',
    type: 'hardware',
    stage: 1,
    chains: ['EVM'],
    details: {
      pq_smart_account: true,
      pq_algorithms: ['SPHINCS+ (C10)'],
      bip39_pq_derivation: true,
    },
    notes:
      'Air-gapped hardware signer; ERC-4337 v0.6 smart account signing only with ' +
      'SPHINCS+C10, no ECDSA fallback. Open-source firmware and contracts, ' +
      'reproducible builds (github.com/EthereumPhone/PQ1). Ships Q4 2026.',
    links: {
      website: 'https://freedomfactory.io',
    },
  },
  {
    id: 'ledger',
    name: 'Ledger',
    type: 'hardware',
    stage: 0,
    chains: [],
    details: {
      pq_smart_account: false,
      pq_algorithms: [],
      bip39_pq_derivation: false,
    },
    notes: 'No PQ support announced',
    links: {
      website: 'https://ledger.com',
    },
  },
  {
    id: 'trezor',
    name: 'Trezor',
    type: 'hardware',
    stage: 0,
    chains: [],
    details: {
      pq_smart_account: false,
      pq_algorithms: [],
      bip39_pq_derivation: false,
    },
    notes: 'Software updates verification only is PQ',
    links: {
      website: 'https://trezor.io',
    },
  },
  {
    id: 'metamask',
    name: 'MetaMask',
    type: 'software',
    stage: 0,
    chains: [],
    details: {
      pq_smart_account: false,
      pq_algorithms: [],
      bip39_pq_derivation: false,
    },
    notes: 'EOA-only, no PQ support',
    links: {
      website: 'https://metamask.io',
    },
  },
  {
    id: 'safe',
    name: 'Safe',
    type: 'software',
    stage: 0,
    chains: [],
    details: {
      pq_smart_account: false,
      pq_algorithms: [],
      bip39_pq_derivation: false,
    },
    notes: 'ECDSA signers only',
    links: {
      website: 'https://safe.global',
    },
  },
  {
    id: 'rabby',
    name: 'Rabby',
    type: 'software',
    stage: 0,
    chains: [],
    details: {
      pq_smart_account: false,
      pq_algorithms: [],
      bip39_pq_derivation: false,
    },
    notes: 'No PQ support',
    links: {
      website: 'https://rabby.io',
    },
  },
  {
    id: 'rainbow',
    name: 'Rainbow',
    type: 'software',
    stage: 0,
    chains: [],
    details: {
      pq_smart_account: false,
      pq_algorithms: [],
      bip39_pq_derivation: false,
    },
    notes: 'No PQ support',
    links: {
      website: 'https://rainbow.me',
    },
  },
];
