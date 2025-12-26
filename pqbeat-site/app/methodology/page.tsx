import { BookOpen, ExternalLink } from 'lucide-react';
import { StageBadge } from '@/components/StageBadge';

export const metadata = {
  title: 'Methodology — PQBeat',
  description: 'How PQBeat evaluates post-quantum readiness',
};

export default function MethodologyPage() {
  return (
    <div className="space-y-12 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-3">
        <BookOpen className="w-6 h-6 text-pq-accent" />
        <h1 className="font-display text-3xl font-bold">Methodology</h1>
      </div>

      {/* Introduction */}
      <section className="prose prose-invert max-w-none">
        <p className="text-lg text-pq-text-dim">
          PQBeat evaluates the post-quantum preparedness of the Ethereum ecosystem.
          Evaluations are based on <strong className="text-pq-accent">deployed, verifiable on-chain capabilities</strong>.
        </p>
      </section>

      {/* Core Principles */}
      <section>
        <h2 className="font-display text-2xl font-semibold mb-6">Core Principles</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
            <h3 className="font-semibold mb-2 text-pq-accent">Deployed Code</h3>
            <p className="text-sm text-pq-text-dim">
              All evaluations based on deployed, verifiable on-chain state.
              Code must be audited and usable in production.
            </p>
          </div>
          <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
            <h3 className="font-semibold mb-2 text-pq-accent">Verifiable State</h3>
            <p className="text-sm text-pq-text-dim">
              Stages reflect current deployment status.
              Future plans are tracked separately in the Roadmap section.
            </p>
          </div>
          <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
            <h3 className="font-semibold mb-2 text-pq-accent">Conservative Rating</h3>
            <p className="text-sm text-pq-text-dim">
              When in doubt, the lower stage applies.
              Better to underestimate than create false confidence.
            </p>
          </div>
          <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
            <h3 className="font-semibold mb-2 text-pq-accent">Continuous Updates</h3>
            <p className="text-sm text-pq-text-dim">
              Re-evaluated as deployments occur.
              Community contributions welcome via GitHub.
            </p>
          </div>
        </div>
      </section>

      {/* L1/L2 Chains */}
      <section>
        <h2 className="font-display text-2xl font-semibold mb-6">L1/L2 Chain Stages</h2>
        <div className="bg-pq-surface rounded-xl border border-pq-border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-pq-border text-left">
                <th className="px-6 py-4 font-medium">Stage</th>
                <th className="px-6 py-4 font-medium">Criteria</th>
                <th className="px-6 py-4 font-medium">Technical Requirements</th>
              </tr>
            </thead>
            <tbody className="text-sm">
              <tr className="border-b border-pq-border">
                <td className="px-6 py-4"><StageBadge stage={0} size="sm" /></td>
                <td className="px-6 py-4">No PQ capability deployed</td>
                <td className="px-6 py-4 text-pq-text-dim font-mono">ECDSA only</td>
              </tr>
              <tr className="border-b border-pq-border">
                <td className="px-6 py-4"><StageBadge stage={1} size="sm" /></td>
                <td className="px-6 py-4">PQ accounts usable in production</td>
                <td className="px-6 py-4 text-pq-text-dim font-mono">ERC-4337 / EIP-7702 + PQ sig verification (smart contract)</td>
              </tr>
              <tr className="border-b border-pq-border">
                <td className="px-6 py-4"><StageBadge stage={2} size="sm" /></td>
                <td className="px-6 py-4">Native PQ accounts in production</td>
                <td className="px-6 py-4 text-pq-text-dim font-mono">EIP-7701 + precompiles (ML-DSA/Falcon/XMSS/...)</td>
              </tr>
              <tr className="border-b border-pq-border">
                <td className="px-6 py-4"><StageBadge stage={3} size="sm" /></td>
                <td className="px-6 py-4">Migration path operational</td>
                <td className="px-6 py-4 text-pq-text-dim font-mono">ZK-recovery + freeze mechanism</td>
              </tr>
              <tr>
                <td className="px-6 py-4"><StageBadge stage={4} size="sm" /></td>
                <td className="px-6 py-4">Post-Quantum Consensus Layer</td>
                <td className="px-6 py-4 text-pq-text-dim font-mono">Previous + BLS replaced by PQ aggregatable signatures</td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Wallets */}
      <section>
        <h2 className="font-display text-2xl font-semibold mb-6">Wallet Stages</h2>
        <div className="bg-pq-surface rounded-xl border border-pq-border p-6 space-y-4">
          <p className="text-pq-text-dim">
            Wallets inherit the stage of the highest-stage chain they support with PQ smart accounts.
          </p>
          <div className="space-y-3">
            <div className="flex items-start gap-4">
              <StageBadge stage={0} size="sm" />
              <span className="text-sm">No PQ support</span>
            </div>
            <div className="flex items-start gap-4">
              <StageBadge stage={1} size="sm" />
              <span className="text-sm">PQ smart account supported on a Stage 1 chain</span>
            </div>
            <div className="flex items-start gap-4">
              <StageBadge stage={2} size="sm" />
              <span className="text-sm">PQ smart account on Stage 2 chain + BIP32/39 compliant PQ key derivation</span>
            </div>
          </div>
          <div className="mt-4 p-4 bg-pq-border/50 rounded-lg">
            <p className="text-sm text-pq-text-dim italic">
              <strong>Important:</strong> A wallet&apos;s stage cannot exceed the stage of the chain it operates on.
            </p>
          </div>
        </div>
      </section>

      {/* Protocols */}
      <section>
        <h2 className="font-display text-2xl font-semibold mb-6">Protocol Stages</h2>
        <div className="bg-pq-surface rounded-xl border border-pq-border p-6 space-y-4">
          <div className="space-y-3">
            <div className="flex items-start gap-4">
              <StageBadge stage={0} type="protocol" size="sm" />
              <div>
                <span className="text-sm font-medium">No smart wallet support</span>
                <p className="text-xs text-pq-text-dim mt-1">
                  EOA-gated via tx.origin checks, or ECDSA-only signers
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <StageBadge stage={1} type="protocol" size="sm" />
              <div>
                <span className="text-sm font-medium">Accepts 4337/7702 wallets</span>
                <p className="text-xs text-pq-text-dim mt-1">
                  No EOA restrictions, ERC-1271 support
                </p>
              </div>
            </div>
            <div className="flex items-start gap-4">
              <StageBadge stage={2} type="protocol" size="sm" />
              <div>
                <span className="text-sm font-medium">Governance PQ or immutable</span>
                <p className="text-xs text-pq-text-dim mt-1">
                  Governance uses PQ accounts, OR protocol has no admin keys
                </p>
              </div>
            </div>
          </div>
          <div className="mt-4 p-4 bg-pq-border/50 rounded-lg">
            <p className="text-sm text-pq-text-dim italic">
              <strong>Important:</strong> A protocol&apos;s stage cannot exceed the stage of the chain it is deployed on.
            </p>
          </div>
        </div>
      </section>

      {/* Evaluation Criteria */}
      <section>
        <h2 className="font-display text-2xl font-semibold mb-6">Evaluation Criteria</h2>
        
        <div className="space-y-6">
          <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
            <h3 className="font-medium mb-4 text-pq-accent">L1/L2 Chains</h3>
            <ul className="space-y-2 text-sm text-pq-text-dim">
              <li><strong className="text-pq-text">PQ Signature Verifier:</strong> Smart contract or precompile for ML-DSA, Falcon, XMSS, or SPHINCS+</li>
              <li><strong className="text-pq-text">EIP-7701 Support:</strong> Native account abstraction with PQ signature support</li>
              <li><strong className="text-pq-text">Precompiles Deployed:</strong> EIP-8051 (ML-DSA) and/or EIP-8052 (Falcon) active</li>
              <li><strong className="text-pq-text">ZK-Recovery:</strong> Circuit deployed for seed-based account recovery post-freeze</li>
              <li><strong className="text-pq-text">Freeze Mechanism:</strong> Governance-activated freeze of legacy ECDSA EOAs</li>
              <li><strong className="text-pq-text">PQ Consensus:</strong> Validator signatures use post-quantum scheme</li>
            </ul>
          </div>

          <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
            <h3 className="font-medium mb-4 text-pq-accent">Wallets</h3>
            <ul className="space-y-2 text-sm text-pq-text-dim">
              <li><strong className="text-pq-text">PQ Key Generation:</strong> Can derive PQ keypairs (ML-DSA, Falcon, etc.)</li>
              <li><strong className="text-pq-text">PQ Smart Account:</strong> Can deploy and manage PQ-secured smart accounts</li>
              <li><strong className="text-pq-text">PQ Signing:</strong> Can sign transactions with PQ signatures</li>
              <li><strong className="text-pq-text">BIP32/39 PQ Derivation:</strong> Stage 2+ requirement</li>
              <li><strong className="text-pq-text">Recovery Witness:</strong> Can generate witness for ZK-recovery (Stage 3+)</li>
            </ul>
          </div>

          <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
            <h3 className="font-medium mb-4 text-pq-accent">Protocols</h3>
            <ul className="space-y-2 text-sm text-pq-text-dim">
              <li><strong className="text-pq-text">No 4337 Gates:</strong> No tx.origin == msg.sender restrictions (blocks bundler-based 4337)</li>
              <li><strong className="text-pq-text">No 7702 Gates:</strong> No extcodesize() == 0 checks (e.g. permit() on some ERC-20s fails for 7702 accounts)</li>
              <li><strong className="text-pq-text">ERC-1271 Support:</strong> Accepts smart contract signatures where required</li>
              <li><strong className="text-pq-text">Smart Wallet Tested:</strong> Confirmed working with 4337/7702 wallets</li>
              <li><strong className="text-pq-text">Governance PQ:</strong> Admin/governance keys are PQ-secured</li>
              <li><strong className="text-pq-text">Immutable:</strong> No upgrade mechanism (automatic Stage 2 for governance)</li>
            </ul>
          </div>
        </div>
      </section>

      {/* Resources */}
      <section>
        <h2 className="font-display text-2xl font-semibold mb-6">Resources</h2>
        <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
          <ul className="space-y-3 text-sm">
            {[
              { name: 'EIP-8051: ML-DSA Precompile', url: 'https://eips.ethereum.org/EIPS/eip-8051' },
              { name: 'EIP-8052: Falcon Precompile', url: 'https://eips.ethereum.org/EIPS/eip-8052' },
              { name: 'EIP-7701: Native Account Abstraction', url: 'https://eips.ethereum.org/EIPS/eip-7701' },
              { name: 'ERC-4337: Account Abstraction', url: 'https://eips.ethereum.org/EIPS/eip-4337' },
              { name: 'EIP-7702: EOA Code Delegation', url: 'https://eips.ethereum.org/EIPS/eip-7702' },
              { name: 'ERC-1271: Standard Signature Validation', url: 'https://eips.ethereum.org/EIPS/eip-1271' },
              { name: 'Vitalik: How to hard-fork to save most users', url: 'https://ethresear.ch/t/how-to-hard-fork-to-save-most-users/18901' },
            ].map((link) => (
              <li key={link.url}>
                <a
                  href={link.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 text-pq-accent hover:underline"
                >
                  <ExternalLink className="w-4 h-4" />
                  {link.name}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Tagline */}
      <section className="text-center py-8">
        <p className="font-display text-xl text-pq-text-dim italic">
          Tracking the path to quantum-resistant Ethereum.
        </p>
      </section>
    </div>
  );
}
