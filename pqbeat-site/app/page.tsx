import Link from 'next/link';
import { Shield, Link as LinkIcon, Wallet, FileCode, ArrowRight, AlertTriangle } from 'lucide-react';
import { StageBadge } from '@/components/StageBadge';
import { StatusIndicator } from '@/components/StatusIndicator';
import { chains } from '@/lib/data-chains';
import { wallets } from '@/lib/data-wallets';
import { protocols } from '@/lib/data-protocols';

export default function Home() {
  // Get top items for preview
  const topChains = chains.slice(0, 5);
  const topWallets = wallets.slice(0, 5);
  const topProtocols = protocols.slice(0, 5);
  
  // Stats
  const chainsAtStage0 = chains.filter(c => c.stage === 0).length;
  const walletsWithPQ = wallets.filter(w => w.stage > 0).length;
  const protocolsAtRisk = protocols.filter(p => p.risk_level === 'critical').length;

  return (
    <div className="space-y-16">
      {/* Hero Section */}
      <section className="relative py-16 quantum-glow">
        <div className="text-center space-y-6">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-pq-surface border border-pq-border text-sm text-pq-text-dim">
            <span className="w-2 h-2 rounded-full bg-pq-accent animate-pulse" />
            Tracking Post-Quantum Readiness
          </div>
          
          <h1 className="font-display text-5xl md:text-6xl font-bold tracking-tight">
            PQ<span className="text-pq-accent">Beat</span>
          </h1>
          
          <p className="text-xl text-pq-text-dim max-w-2xl mx-auto">
            Monitoring the post-quantum cryptography readiness of the Ethereum ecosystem.
            <br />
            <span className="text-pq-accent font-semibold">Tracking deployed capabilities across chains, wallets, and protocols.</span>
          </p>

          <div className="flex flex-wrap justify-center gap-4 pt-4">
            <Link
              href="/chains"
              className="inline-flex items-center gap-2 px-6 py-3 bg-pq-accent text-white rounded-lg font-medium hover:bg-pq-accent-dim transition-colors"
            >
              Explore Chains
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/methodology"
              className="inline-flex items-center gap-2 px-6 py-3 bg-pq-surface border border-pq-border rounded-lg font-medium hover:border-pq-accent transition-colors"
            >
              Methodology
            </Link>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card-hover bg-pq-surface rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-red-500/10">
              <AlertTriangle className="w-6 h-6 text-red-400" />
            </div>
            <div>
              <div className="text-3xl font-display font-bold">{chainsAtStage0}/{chains.length}</div>
              <div className="text-pq-text-dim text-sm">Chains at Stage 0</div>
            </div>
          </div>
        </div>
        
        <div className="card-hover bg-pq-surface rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-green-500/10">
              <Wallet className="w-6 h-6 text-green-400" />
            </div>
            <div>
              <div className="text-3xl font-display font-bold">{walletsWithPQ}</div>
              <div className="text-pq-text-dim text-sm">Wallets with PQ Support</div>
            </div>
          </div>
        </div>
        
        <div className="card-hover bg-pq-surface rounded-xl p-6">
          <div className="flex items-center gap-4">
            <div className="p-3 rounded-lg bg-orange-500/10">
              <FileCode className="w-6 h-6 text-orange-400" />
            </div>
            <div>
              <div className="text-3xl font-display font-bold">{protocolsAtRisk}</div>
              <div className="text-pq-text-dim text-sm">Protocols at Critical Risk</div>
            </div>
          </div>
        </div>
      </section>

      {/* Chains Preview */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <LinkIcon className="w-5 h-5 text-pq-accent" />
            <h2 className="font-display text-2xl font-semibold">L1/L2 Chains</h2>
          </div>
          <Link href="/chains" className="text-pq-accent hover:underline text-sm flex items-center gap-1">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="bg-pq-surface rounded-xl border border-pq-border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-pq-border text-left text-sm text-pq-text-dim">
                <th className="px-6 py-4 font-medium">Chain</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium">Stage</th>
                <th className="px-6 py-4 font-medium hidden md:table-cell">PQ Verifier</th>
                <th className="px-6 py-4 font-medium hidden md:table-cell">Precompiles</th>
                <th className="px-6 py-4 font-medium hidden lg:table-cell">Notes</th>
              </tr>
            </thead>
            <tbody>
              {topChains.map((chain) => (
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
                  <td className="px-6 py-4 hidden md:table-cell">
                    <StatusIndicator status={chain.details.pq_verifier} />
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <StatusIndicator status={chain.details.precompiles} />
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell text-sm text-pq-text-dim">
                    {chain.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* Wallets Preview */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <Wallet className="w-5 h-5 text-pq-accent" />
            <h2 className="font-display text-2xl font-semibold">Wallets</h2>
          </div>
          <Link href="/wallets" className="text-pq-accent hover:underline text-sm flex items-center gap-1">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="bg-pq-surface rounded-xl border border-pq-border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-pq-border text-left text-sm text-pq-text-dim">
                <th className="px-6 py-4 font-medium">Wallet</th>
                <th className="px-6 py-4 font-medium">Type</th>
                <th className="px-6 py-4 font-medium">Stage</th>
                <th className="px-6 py-4 font-medium hidden md:table-cell">PQ Account</th>
                <th className="px-6 py-4 font-medium hidden md:table-cell">BIP39 PQ</th>
                <th className="px-6 py-4 font-medium hidden lg:table-cell">Algorithms</th>
              </tr>
            </thead>
            <tbody>
              {topWallets.map((wallet) => (
                <tr key={wallet.id} className="data-row border-b border-pq-border last:border-0">
                  <td className="px-6 py-4">
                    <span className="font-medium">{wallet.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-2 py-1 rounded bg-pq-border font-mono capitalize">
                      {wallet.type}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <StageBadge stage={wallet.stage} size="sm" />
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <StatusIndicator status={wallet.details.pq_smart_account} />
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <StatusIndicator status={wallet.details.bip39_pq_derivation} />
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell text-sm text-pq-text-dim font-mono">
                    {wallet.details.pq_algorithms.length > 0 
                      ? wallet.details.pq_algorithms.join(', ')
                      : '—'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <p className="mt-3 text-sm text-pq-text-dim italic">
          Reminder: a wallet&apos;s stage cannot exceed the stage of the chain it operates on.
        </p>
      </section>

      {/* Protocols Preview */}
      <section>
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-3">
            <FileCode className="w-5 h-5 text-pq-accent" />
            <h2 className="font-display text-2xl font-semibold">Protocols</h2>
          </div>
          <Link href="/protocols" className="text-pq-accent hover:underline text-sm flex items-center gap-1">
            View all <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
        
        <div className="bg-pq-surface rounded-xl border border-pq-border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-pq-border text-left text-sm text-pq-text-dim">
                <th className="px-6 py-4 font-medium">Protocol</th>
                <th className="px-6 py-4 font-medium">Stage</th>
                <th className="px-6 py-4 font-medium hidden md:table-cell">4337/7702</th>
                <th className="px-6 py-4 font-medium hidden md:table-cell">Governance</th>
                <th className="px-6 py-4 font-medium hidden lg:table-cell">Risk</th>
                <th className="px-6 py-4 font-medium hidden lg:table-cell">Notes</th>
              </tr>
            </thead>
            <tbody>
              {topProtocols.map((protocol) => (
                <tr key={protocol.id} className="data-row border-b border-pq-border last:border-0">
                  <td className="px-6 py-4">
                    <span className="font-medium">{protocol.name}</span>
                  </td>
                  <td className="px-6 py-4">
                    <StageBadge stage={protocol.stage} type="protocol" size="sm" />
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    <StatusIndicator status={protocol.details.supports_4337} />
                  </td>
                  <td className="px-6 py-4 hidden md:table-cell">
                    {protocol.details.immutable ? (
                      <span className="text-xs px-2 py-1 rounded bg-green-500/10 text-green-400 font-mono">
                        Immutable
                      </span>
                    ) : (
                      <StatusIndicator status={protocol.details.governance_pq} />
                    )}
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell">
                    {protocol.risk_level && (
                      <span className={`text-sm font-medium risk-${protocol.risk_level}`}>
                        {protocol.risk_level.toUpperCase()}
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4 hidden lg:table-cell text-sm text-pq-text-dim">
                    {protocol.notes}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        
        <p className="mt-3 text-sm text-pq-text-dim italic">
          Reminder: a protocol&apos;s stage cannot exceed the stage of the chain it is deployed on.
        </p>
      </section>

      {/* CTA Section */}
      <section className="bg-pq-surface rounded-xl border border-pq-border p-8 text-center">
        <h2 className="font-display text-2xl font-semibold mb-4">
          Want to contribute?
        </h2>
        <p className="text-pq-text-dim mb-6 max-w-xl mx-auto">
          PQBeat is open source. Help us track the post-quantum readiness of more projects
          by submitting data via GitHub.
        </p>
        <a
          href="https://github.com/ZKNoxHQ/PQbeat"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-2 px-6 py-3 bg-pq-accent text-white rounded-lg font-medium hover:bg-pq-accent-dim transition-colors"
        >
          Contribute on GitHub
          <ArrowRight className="w-4 h-4" />
        </a>
      </section>
    </div>
  );
}
