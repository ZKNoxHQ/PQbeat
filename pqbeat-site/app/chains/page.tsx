import { Link as LinkIcon, ExternalLink } from 'lucide-react';
import { StageBadge } from '@/components/StageBadge';
import { StatusIndicator } from '@/components/StatusIndicator';
import { chains } from '@/lib/data-chains';
import { STAGE_INFO } from '@/lib/types';

export const metadata = {
  title: 'L1/L2 Chains — PQBeat',
  description: 'Post-quantum readiness of L1 and L2 blockchain networks',
};

export default function ChainsPage() {
  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <LinkIcon className="w-6 h-6 text-pq-accent" />
        <h1 className="font-display text-3xl font-bold">L1/L2 Chains</h1>
      </div>

      {/* Stage Legend */}
      <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
        <h3 className="font-medium mb-4 text-pq-text-dim">Stage Definitions</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
          {Object.entries(STAGE_INFO).map(([stage, info]) => (
            <div key={stage} className="flex items-start gap-3">
              <StageBadge stage={parseInt(stage) as 0 | 1 | 2 | 3 | 4} size="sm" showLabel={false} />
              <div>
                <div className="font-medium text-sm">{info.label}</div>
                <div className="text-xs text-pq-text-dim">{info.description}</div>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Data Table */}
      <div className="bg-pq-surface rounded-xl border border-pq-border overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="border-b border-pq-border text-left text-sm text-pq-text-dim">
                <th className="px-6 py-4 font-medium">Chain</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium">Stage</th>
                <th className="px-6 py-4 font-medium">PQ Verifier</th>
                <th className="px-6 py-4 font-medium">Precompiles</th>
                <th className="px-6 py-4 font-medium">EIP-7701</th>
                <th className="px-6 py-4 font-medium">ZK Recovery</th>
                <th className="px-6 py-4 font-medium">PQ Consensus</th>
                <th className="px-6 py-4 font-medium">Notes</th>
                <th className="px-6 py-4 font-medium">Links</th>
              </tr>
            </thead>
            <tbody>
              {chains.map((chain) => (
                <tr key={chain.id} className="data-row border-b border-pq-border last:border-0">
                  <td className="px-6 py-4">
                    <span className="font-medium">{chain.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-2 py-1 rounded bg-pq-border font-mono">
                      {chain.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <StageBadge stage={chain.stage} size="sm" />
                  </td>
                  <td className="px-6 py-4">
                    <StatusIndicator status={chain.details.pq_verifier} />
                  </td>
                  <td className="px-6 py-4">
                    <StatusIndicator status={chain.details.precompiles} />
                  </td>
                  <td className="px-6 py-4">
                    <StatusIndicator status={chain.details.eip_7701} />
                  </td>
                  <td className="px-6 py-4">
                    <StatusIndicator status={chain.details.zk_recovery} />
                  </td>
                  <td className="px-6 py-4">
                    {chain.type === 'L2' ? (
                      <span className="text-pq-text-dim text-sm">N/A</span>
                    ) : (
                      <StatusIndicator status={chain.details.pq_consensus} />
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-pq-text-dim max-w-xs">
                    {chain.notes}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                      <a
                        href={chain.links.website}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-pq-text-dim hover:text-pq-accent transition-colors"
                        title="Website"
                      >
                        <ExternalLink className="w-4 h-4" />
                      </a>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stage Progression */}
      <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
        <h3 className="font-medium mb-4">Stage Progression Path</h3>
        <div className="font-mono text-sm text-pq-text-dim space-y-2">
          <p><span className="text-red-400">Stage 0 → 1</span>: Deploy PQ signature verifier as smart contract</p>
          <p><span className="text-orange-400">Stage 1 → 2</span>: Precompiles (EIP-8051/8052) + EIP-7701 implementation</p>
          <p><span className="text-yellow-400">Stage 2 → 3</span>: ZK-recovery circuits + governance-enabled freeze mechanism</p>
          <p><span className="text-green-400">Stage 3 → 4</span>: Consensus layer migration (BLS12-381 → PQ aggregatable signatures)</p>
        </div>
      </div>
    </div>
  );
}
