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
    id: 'wintr',
    name: 'Wintr',
    type: 'software',
    stage: 1,
    chains: ['base', 'ethereum', 'arbitrum'],
    details: {
      pq_smart_account: true,
      pq_algorithms: ['WOTS+ over keccak256 (ERC-8553)'],
      bip39_pq_derivation: false,
    },
    notes:
      'Two-key vault: every move needs an ECDSA wallet key plus a one-time WOTS+ key from a 24-word phrase; ' +
      'big moves wait out a delay either key can cancel. ~110k gas per WOTS+ check, ~277k per vault action. ' +
      'Deployed and source-verified on Base plus Ethereum, Base, Arbitrum and Ink testnets; contracts independently ' +
      'reviewed (scoped), not yet production-approved.',
    links: {
      website: 'https://www.wintrvault.com',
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
