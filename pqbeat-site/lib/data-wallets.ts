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
    id: 'glaux',
    name: 'Glaux',
    type: 'software',
    stage: 1,
    chains: ['ethereum', 'arbitrum', 'base'],
    details: {
      pq_smart_account: true,
      pq_algorithms: ['SLH-DSA-SHA2-128s (FIPS 205)', 'Falcon-512 (opt-in)', 'P2SPX-C-GL8-128s STARK (experimental)'],
      bip39_pq_derivation: false,
    },
    notes:
      'Open-source ERC-4337/ERC-7579 smart account with dormant SLH-DSA-SHA2-128s reserve ' +
      '(2,058 B pure-Solidity verifier, MIT), optional Falcon-512 session module, and transparent ' +
      'Rust/Solidity STARK batch prover (pq-stark-prover). Testnet deployments live on Sepolia, ' +
      'Arbitrum Sepolia, and Base Sepolia; unaudited.',
    links: {
      website: 'https://github.com/glaux-eth/glaux',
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
