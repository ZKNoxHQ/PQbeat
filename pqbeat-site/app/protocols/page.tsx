import { FileCode, ExternalLink, AlertTriangle } from 'lucide-react';
import { StageBadge } from '@/components/StageBadge';
import { StatusIndicator } from '@/components/StatusIndicator';
import { protocols } from '@/lib/data-protocols';
import { PROTOCOL_STAGE_INFO } from '@/lib/types';

export const metadata = {
  title: 'Protocols — PQBeat',
  description: 'Post-quantum readiness of DeFi protocols and smart contracts',
};

export default function ProtocolsPage() {
  const criticalProtocols = protocols.filter(p => p.risk_level === 'critical');
  const totalGovernanceTVL = criticalProtocols.reduce((acc, p) => {
    const match = p.tvl_governance?.match(/\$(\d+)/);
    return acc + (match ? parseInt(match[1]) : 0);
  }, 0);

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <FileCode className="w-6 h-6 text-pq-accent" />
        <h1 className="font-display text-3xl font-bold">Protocols</h1>
      </div>

      {/* Risk Alert */}
      <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6">
        <div className="flex items-start gap-4">
          <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
          <div>
            <h3 className="font-semibold text-red-400 mb-2">Governance Exposure Risk</h3>
            <p className="text-pq-text-dim text-sm">
              <strong className="text-pq-text">{criticalProtocols.length} protocols</strong> with 
              <strong className="text-pq-text"> ~${totalGovernanceTVL}B+</strong> in governance-controlled assets 
              are vulnerable to quantum attacks on ECDSA multisigs. A quantum attacker compromising 
              governance could potentially drain or manipulate these funds.
            </p>
          </div>
        </div>
      </div>

      {/* Stage Legend */}
      <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
        <h3 className="font-medium mb-4 text-pq-text-dim">Stage Definitions for Protocols</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {Object.entries(PROTOCOL_STAGE_INFO).map(([stage, info]) => (
            <div key={stage} className="flex items-start gap-3">
              <StageBadge stage={parseInt(stage) as 0 | 1 | 2} type="protocol" size="sm" showLabel={false} />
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
                <th className="px-6 py-4 font-medium">Protocol</th>
                <th className="px-6 py-4 font-medium">Chain</th>
                <th className="px-6 py-4 font-medium">Stage</th>
                <th className="px-6 py-4 font-medium">4337/7702</th>
                <th className="px-6 py-4 font-medium">ERC-1271</th>
                <th className="px-6 py-4 font-medium">Governance</th>
                <th className="px-6 py-4 font-medium">Gov. TVL</th>
                <th className="px-6 py-4 font-medium">Risk</th>
                <th className="px-6 py-4 font-medium">Notes</th>
                <th className="px-6 py-4 font-medium">Links</th>
              </tr>
            </thead>
            <tbody>
              {protocols.map((protocol) => (
                <tr key={protocol.id} className="data-row border-b border-pq-border last:border-0">
                  <td className="px-6 py-4">
                    <span className="font-medium">{protocol.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-2 py-1 rounded bg-pq-border font-mono capitalize">
                      {protocol.chain}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <StageBadge stage={protocol.stage} type="protocol" size="sm" />
                  </td>
                  <td className="px-6 py-4">
                    <StatusIndicator status={protocol.details.supports_4337 || protocol.details.supports_7702} />
                  </td>
                  <td className="px-6 py-4">
                    <StatusIndicator status={protocol.details.erc_1271} />
                  </td>
                  <td className="px-6 py-4">
                    {protocol.details.immutable ? (
                      <span className="text-xs px-2 py-1 rounded bg-green-500/10 text-green-400 font-mono">
                        Immutable
                      </span>
                    ) : protocol.details.governance_pq ? (
                      <span className="text-xs px-2 py-1 rounded bg-green-500/10 text-green-400 font-mono">
                        PQ
                      </span>
                    ) : (
                      <span className="text-xs px-2 py-1 rounded bg-red-500/10 text-red-400 font-mono">
                        ECDSA
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm font-mono">
                    {protocol.tvl_governance || <span className="text-pq-text-dim">—</span>}
                  </td>
                  <td className="px-6 py-4">
                    {protocol.risk_level ? (
                      <span className={`text-sm font-semibold risk-${protocol.risk_level}`}>
                        {protocol.risk_level.toUpperCase()}
                      </span>
                    ) : (
                      <span className="text-pq-text-dim">—</span>
                    )}
                  </td>
                  <td className="px-6 py-4 text-sm text-pq-text-dim max-w-xs">
                    {protocol.notes}
                  </td>
                  <td className="px-6 py-4">
                    <a
                      href={protocol.links.website}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pq-text-dim hover:text-pq-accent transition-colors"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Stage Requirements */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
          <h3 className="font-medium mb-4 text-orange-400">Stage 1 Requirements</h3>
          <ul className="space-y-2 text-sm text-pq-text-dim">
            <li className="flex items-start gap-2">
              <span className="text-green-400">✓</span>
              <span>No <code className="text-pq-accent">tx.origin == msg.sender</code> checks <span className="text-pq-text-dim">(4337 blocker)</span></span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400">✓</span>
              <span>No <code className="text-pq-accent">extcodesize() == 0</code> checks <span className="text-pq-text-dim">(7702 blocker — e.g. permit())</span></span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400">✓</span>
              ERC-1271 support (if signatures required)
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400">✓</span>
              4337/7702 wallets can interact
            </li>
          </ul>
        </div>

        <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
          <h3 className="font-medium mb-4 text-yellow-400">Stage 2 Requirements</h3>
          <ul className="space-y-2 text-sm text-pq-text-dim">
            <li className="flex items-start gap-2">
              <span className="text-green-400">✓</span>
              All Stage 1 requirements
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400">✓</span>
              Governance uses PQ-secured accounts
            </li>
            <li className="flex items-start gap-2">
              <span className="text-pq-text-dim">OR</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-green-400">✓</span>
              Protocol is fully immutable (no admin keys)
            </li>
          </ul>
        </div>
      </div>

      {/* Reminder */}
      <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
        <p className="text-pq-text-dim italic">
          <strong className="text-pq-text">Reminder:</strong> A protocol&apos;s stage cannot exceed the stage of the chain it is deployed on.
          Most DeFi protocols are permissionless (Stage 1 by default), but their governance remains ECDSA-vulnerable.
        </p>
      </div>
    </div>
  );
}
