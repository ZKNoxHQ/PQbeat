import { Map, ExternalLink, Clock, Zap, Shield, Cpu } from 'lucide-react';

export const metadata = {
  title: 'Roadmap — PQBeat',
  description: 'Post-quantum roadmap: Ethereum CL efforts and identified PQ projects',
};

// Ethereum CL Efforts data
const ethereumCLEfforts = [
  {
    id: 'eip-8051',
    name: 'EIP-8051: ML-DSA Precompile',
    status: 'draft',
    description: 'Precompile for ML-DSA (Dilithium) signature verification',
    links: {
      eip: 'https://eips.ethereum.org/EIPS/eip-8051',
    },
  },
  {
    id: 'eip-8052',
    name: 'EIP-8052: Falcon Precompile',
    status: 'draft',
    description: 'Precompile for Falcon signature verification',
    links: {
      eip: 'https://eips.ethereum.org/EIPS/eip-8052',
    },
  },
  {
    id: 'eip-7701',
    name: 'EIP-7701: Native Account Abstraction',
    status: 'draft',
    description: 'Native AA enabling custom signature validation at protocol level',
    links: {
      eip: 'https://eips.ethereum.org/EIPS/eip-7701',
    },
  },
  {
    id: 'kohaku-pq-account',
    name: 'Kohaku PQ Account',
    status: 'research',
    description: 'ERC4337 PQ Account',
    links: {},
  },
  {
    id: 'falzkon',
    name: 'FALZKON',
    status: 'research',
    description: 'ZK-Friendly PQ signature scheme',
    links: {
      github: 'https://github.com/ZKNoxHQ/falzkon',
    },
  },
  {
    id: 'pq-consensus',
    name: 'Post-Quantum Consensus Layer',
    status: 'research',
    description: 'Replacing BLS12-381 with PQ-secure aggregatable signatures (folding approach)',
    links: {
      ethresearch: 'https://ethresear.ch/t/post-quantum-signature-aggregation-a-folding-approach/23639',
    },
  },
  {
    id: 'zk-recovery',
    name: 'ZK Recovery Mechanism',
    status: 'research',
    description: 'ZK circuits for seed-based account recovery post-freeze',
    links: {
      ethresearch: 'https://ethresear.ch/t/how-to-hard-fork-to-save-most-users/18901',
    },
  },
];

// Identified PQ Projects data
const pqProjects = [
  {
    id: 'zknox',
    name: 'ZKNOX',
    category: 'Smart Accounts',
    description: 'Post-quantum smart accounts with ML-DSA and Falcon signature support',
    status: 'active',
    features: ['ML-DSA (Dilithium)', 'Falcon', 'ERC-4337', 'BIP39 PQ Derivation'],
    links: {
      website: 'https://zknox.com',
      github: 'https://github.com/ZKNoxHQ',
    },
  },
  {
    id: 'ethereum-foundation-pq',
    name: 'Ethereum Foundation PQ Research',
    category: 'Research',
    description: 'Research initiatives on post-quantum cryptography for Ethereum',
    status: 'active',
    features: ['Consensus Layer', 'Signature Schemes', 'Migration Strategies'],
    links: {
      website: 'https://ethereum.org',
    },
  },
  {
    id: 'nist-pqc',
    name: 'NIST PQC Standards',
    category: 'Standards',
    description: 'NIST standardized post-quantum cryptographic algorithms',
    status: 'finalized',
    features: ['ML-DSA (FIPS 204)', 'ML-KEM (FIPS 203)', 'SLH-DSA (FIPS 205)'],
    links: {
      website: 'https://csrc.nist.gov/projects/post-quantum-cryptography',
    },
  },
];

const statusColors: Record<string, string> = {
  draft: 'bg-yellow-500/20 text-yellow-400 border-yellow-500/30',
  research: 'bg-blue-500/20 text-blue-400 border-blue-500/30',
  active: 'bg-green-500/20 text-green-400 border-green-500/30',
  finalized: 'bg-cyan-500/20 text-cyan-400 border-cyan-500/30',
  planned: 'bg-purple-500/20 text-purple-400 border-purple-500/30',
};

export default function RoadmapPage() {
  return (
    <div className="space-y-12">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Map className="w-6 h-6 text-pq-accent" />
        <h1 className="font-display text-3xl font-bold">Roadmap</h1>
      </div>

      {/* Introduction */}
      <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
        <p className="text-pq-text-dim">
          This page tracks ongoing efforts and identified projects working towards post-quantum 
          security for the Ethereum ecosystem. While PQBeat stages reflect <strong className="text-pq-text">deployed capabilities</strong>, 
          this roadmap provides visibility into what&apos;s being developed.
        </p>
      </div>

      {/* Ethereum CL Efforts */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Cpu className="w-5 h-5 text-pq-accent" />
          <h2 className="font-display text-2xl font-semibold">Ethereum Protocol Efforts</h2>
        </div>

        <div className="space-y-4">
          {ethereumCLEfforts.map((effort) => (
            <div
              key={effort.id}
              className="bg-pq-surface rounded-xl border border-pq-border p-6 card-hover"
            >
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                <div className="flex-1">
                  <div className="flex items-center gap-3 mb-2">
                    <h3 className="font-semibold text-lg">{effort.name}</h3>
                    <span
                      className={`text-xs px-2 py-1 rounded-full border font-mono ${statusColors[effort.status]}`}
                    >
                      {effort.status.toUpperCase()}
                    </span>
                  </div>
                  <p className="text-pq-text-dim text-sm">{effort.description}</p>
                </div>
                <div className="flex items-center gap-3">
                  {effort.links.eip && (
                    <a
                      href={effort.links.eip}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-pq-accent hover:underline"
                    >
                      <ExternalLink className="w-4 h-4" />
                      EIP
                    </a>
                  )}
                  {effort.links.ethresearch && (
                    <a
                      href={effort.links.ethresearch}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-pq-accent hover:underline"
                    >
                      <ExternalLink className="w-4 h-4" />
                      Research
                    </a>
                  )}
                  {effort.links.github && (
                    <a
                      href={effort.links.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-2 text-sm text-pq-accent hover:underline"
                    >
                      <ExternalLink className="w-4 h-4" />
                      GitHub
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Stage Progression Timeline */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Clock className="w-5 h-5 text-pq-accent" />
          <h2 className="font-display text-2xl font-semibold">Stage Progression Dependencies</h2>
        </div>

        <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
          <div className="space-y-6">
            <div className="flex items-start gap-4">
              <div className="w-24 flex-shrink-0">
                <span className="text-xs px-2 py-1 rounded-full bg-red-500/20 text-red-400 border border-red-500/30 font-mono">
                  Stage 0→1
                </span>
              </div>
              <div>
                <p className="font-medium">PQ Signature Verifier Contract</p>
                <p className="text-sm text-pq-text-dim">
                  Deploy ML-DSA or Falcon verifier as smart contract. Expensive but functional.
                  <span className="text-green-400 ml-2">→ ZKNOX in progress</span>
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-24 flex-shrink-0">
                <span className="text-xs px-2 py-1 rounded-full bg-orange-500/20 text-orange-400 border border-orange-500/30 font-mono">
                  Stage 1→2
                </span>
              </div>
              <div>
                <p className="font-medium">Precompiles + Native AA</p>
                <p className="text-sm text-pq-text-dim">
                  Requires EIP-8051/8052 (precompiles) + EIP-7701 (native AA) to be included in a hard fork.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-24 flex-shrink-0">
                <span className="text-xs px-2 py-1 rounded-full bg-yellow-500/20 text-yellow-400 border border-yellow-500/30 font-mono">
                  Stage 2→3
                </span>
              </div>
              <div>
                <p className="font-medium">ZK-Recovery + Freeze Mechanism</p>
                <p className="text-sm text-pq-text-dim">
                  Deploy ZK circuits for seed-based recovery. Governance mechanism to freeze legacy EOAs.
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="w-24 flex-shrink-0">
                <span className="text-xs px-2 py-1 rounded-full bg-green-500/20 text-green-400 border border-green-500/30 font-mono">
                  Stage 3→4
                </span>
              </div>
              <div>
                <p className="font-medium">Post-Quantum Consensus Layer</p>
                <p className="text-sm text-pq-text-dim">
                  Replace BLS12-381 with PQ aggregatable signatures. Requires validator migration.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Identified PQ Projects */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Zap className="w-5 h-5 text-pq-accent" />
          <h2 className="font-display text-2xl font-semibold">Identified PQ Projects</h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {pqProjects.map((project) => (
            <div
              key={project.id}
              className="bg-pq-surface rounded-xl border border-pq-border p-6 card-hover"
            >
              <div className="flex items-start justify-between mb-3">
                <div>
                  <h3 className="font-semibold text-lg">{project.name}</h3>
                  <span className="text-xs text-pq-text-dim">{project.category}</span>
                </div>
                <span
                  className={`text-xs px-2 py-1 rounded-full border font-mono ${statusColors[project.status]}`}
                >
                  {project.status.toUpperCase()}
                </span>
              </div>
              
              <p className="text-pq-text-dim text-sm mb-4">{project.description}</p>
              
              <div className="flex flex-wrap gap-2 mb-4">
                {project.features.map((feature) => (
                  <span
                    key={feature}
                    className="text-xs px-2 py-1 rounded bg-pq-border text-pq-text-dim font-mono"
                  >
                    {feature}
                  </span>
                ))}
              </div>
              
              <div className="flex items-center gap-4">
                {project.links.website && (
                  <a
                    href={project.links.website}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-pq-accent hover:underline"
                  >
                    <ExternalLink className="w-3 h-3" />
                    Website
                  </a>
                )}
                {project.links.github && (
                  <a
                    href={project.links.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1 text-sm text-pq-accent hover:underline"
                  >
                    <ExternalLink className="w-3 h-3" />
                    GitHub
                  </a>
                )}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Call to Action */}
      <section className="bg-pq-surface rounded-xl border border-pq-border p-8 text-center">
        <Shield className="w-10 h-10 text-pq-accent mx-auto mb-4" />
        <h2 className="font-display text-xl font-semibold mb-4">
          Know a PQ project we should track?
        </h2>
        <p className="text-pq-text-dim mb-6 max-w-xl mx-auto">
          Help us build a comprehensive view of post-quantum efforts in the Ethereum ecosystem.
          Submit projects via GitHub.
        </p>
        <a
          href="https://github.com/ZKNoxHQ/PQbeat"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-pq-accent text-white rounded-lg font-medium hover:bg-pq-accent-dim transition-colors"
        >
          Submit a Project
          <ExternalLink className="w-4 h-4" />
        </a>
      </section>
    </div>
  );
}
