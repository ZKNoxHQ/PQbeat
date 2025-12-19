// Types for PQBeat data models

export type Stage = 0 | 1 | 2 | 3 | 4;

export interface ChainData {
  id: string;
  name: string;
  type: 'L1' | 'L2';
  stage: Stage;
  details: {
    pq_verifier: boolean;
    precompiles: boolean;
    eip_7701: boolean;
    zk_recovery: boolean;
    pq_consensus: boolean;
  };
  notes: string;
  links: {
    website: string;
    explorer?: string;
  };
}

export interface WalletData {
  id: string;
  name: string;
  type: 'software' | 'hardware';
  stage: Stage;
  chains: string[];
  details: {
    pq_smart_account: boolean;
    pq_algorithms: string[];
    bip39_pq_derivation: boolean;
  };
  notes?: string;
  links: {
    website: string;
  };
}

export interface ProtocolData {
  id: string;
  name: string;
  chain: string;
  stage: 0 | 1 | 2;
  details: {
    supports_4337: boolean;
    supports_7702: boolean;
    erc_1271: boolean;
    governance_pq: boolean | null; // null = immutable
    immutable: boolean;
  };
  tvl_governance?: string;
  risk_level?: 'critical' | 'high' | 'medium' | 'low';
  notes?: string;
  links: {
    website: string;
    docs?: string;
  };
}

// Stage metadata
export const STAGE_INFO: Record<Stage, { label: string; color: string; description: string }> = {
  0: {
    label: 'Stage 0',
    color: 'stage-0',
    description: 'No PQ capability deployed',
  },
  1: {
    label: 'Stage 1',
    color: 'stage-1',
    description: 'PQ accounts usable (4337/7702)',
  },
  2: {
    label: 'Stage 2',
    color: 'stage-2',
    description: 'Native PQ accounts (7701 + precompiles)',
  },
  3: {
    label: 'Stage 3',
    color: 'stage-3',
    description: 'Migration path operational',
  },
  4: {
    label: 'Stage 4',
    color: 'stage-4',
    description: 'Post-Quantum Consensus Layer',
  },
};

export const PROTOCOL_STAGE_INFO: Record<0 | 1 | 2, { label: string; color: string; description: string }> = {
  0: {
    label: 'Stage 0',
    color: 'stage-0',
    description: 'No smart wallet support',
  },
  1: {
    label: 'Stage 1',
    color: 'stage-1',
    description: 'Accepts 4337/7702 wallets',
  },
  2: {
    label: 'Stage 2',
    color: 'stage-2',
    description: 'Governance PQ or immutable',
  },
};
