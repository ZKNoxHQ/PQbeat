import { Wallet, ExternalLink } from 'lucide-react';
import { StageBadge } from '@/components/StageBadge';
import { StatusIndicator } from '@/components/StatusIndicator';
import { wallets } from '@/lib/data-wallets';

export const metadata = {
  title: 'Wallets — PQBeat',
  description: 'Post-quantum readiness of cryptocurrency wallets',
};

export default function WalletsPage() {
  const hardwareWallets = wallets.filter(w => w.type === 'hardware');
  const softwareWallets = wallets.filter(w => w.type === 'software');

  return (
    <div className="space-y-8">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Wallet className="w-6 h-6 text-pq-accent" />
        <h1 className="font-display text-3xl font-bold">Wallets</h1>
      </div>

      {/* Stage Legend */}
      <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
        <h3 className="font-medium mb-4 text-pq-text-dim">Stage Definitions for Wallets</h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="flex items-start gap-3">
            <StageBadge stage={0} size="sm" showLabel={false} />
            <div>
              <div className="font-medium text-sm">Stage 0</div>
              <div className="text-xs text-pq-text-dim">No PQ support</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <StageBadge stage={1} size="sm" showLabel={false} />
            <div>
              <div className="font-medium text-sm">Stage 1</div>
              <div className="text-xs text-pq-text-dim">PQ smart account on Stage 1 chain</div>
            </div>
          </div>
          <div className="flex items-start gap-3">
            <StageBadge stage={2} size="sm" showLabel={false} />
            <div>
              <div className="font-medium text-sm">Stage 2+</div>
              <div className="text-xs text-pq-text-dim">+ BIP32/39 compliant PQ derivation</div>
            </div>
          </div>
        </div>
      </div>

      {/* Hardware Wallets */}
      <div>
        <h2 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
          <span className="text-pq-accent">⬡</span> Hardware Wallets
        </h2>
        <div className="bg-pq-surface rounded-xl border border-pq-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-pq-border text-left text-sm text-pq-text-dim">
                  <th className="px-6 py-4 font-medium">Wallet</th>
                  <th className="px-6 py-4 font-medium">Stage</th>
                  <th className="px-6 py-4 font-medium">PQ Smart Account</th>
                  <th className="px-6 py-4 font-medium">BIP39 PQ Derivation</th>
                  <th className="px-6 py-4 font-medium">Algorithms</th>
                  <th className="px-6 py-4 font-medium">Chains</th>
                  <th className="px-6 py-4 font-medium">Notes</th>
                  <th className="px-6 py-4 font-medium">Links</th>
                </tr>
              </thead>
              <tbody>
                {hardwareWallets.map((wallet) => (
                  <tr key={wallet.id} className="data-row border-b border-pq-border last:border-0">
                    <td className="px-6 py-4">
                      <span className="font-medium">{wallet.name}</span>
                    </td>
                    <td className="px-6 py-4">
                      <StageBadge stage={wallet.stage} size="sm" />
                    </td>
                    <td className="px-6 py-4">
                      <StatusIndicator status={wallet.details.pq_smart_account} />
                    </td>
                    <td className="px-6 py-4">
                      <StatusIndicator status={wallet.details.bip39_pq_derivation} />
                    </td>
                    <td className="px-6 py-4 text-sm font-mono">
                      {wallet.details.pq_algorithms.length > 0 
                        ? wallet.details.pq_algorithms.join(', ')
                        : <span className="text-pq-text-dim">—</span>}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {wallet.chains.length > 0 
                        ? wallet.chains.join(', ')
                        : <span className="text-pq-text-dim">—</span>}
                    </td>
                    <td className="px-6 py-4 text-sm text-pq-text-dim">
                      {wallet.notes}
                    </td>
                    <td className="px-6 py-4">
                      <a
                        href={wallet.links.website}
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
      </div>

      {/* Software Wallets */}
      <div>
        <h2 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
          <span className="text-pq-accent">◇</span> Software Wallets
        </h2>
        <div className="bg-pq-surface rounded-xl border border-pq-border overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead>
                <tr className="border-b border-pq-border text-left text-sm text-pq-text-dim">
                  <th className="px-6 py-4 font-medium">Wallet</th>
                  <th className="px-6 py-4 font-medium">Stage</th>
                  <th className="px-6 py-4 font-medium">PQ Smart Account</th>
                  <th className="px-6 py-4 font-medium">BIP39 PQ Derivation</th>
                  <th className="px-6 py-4 font-medium">Algorithms</th>
                  <th className="px-6 py-4 font-medium">Chains</th>
                  <th className="px-6 py-4 font-medium">Notes</th>
                  <th className="px-6 py-4 font-medium">Links</th>
                </tr>
              </thead>
              <tbody>
                {softwareWallets.map((wallet) => (
                  <tr key={wallet.id} className="data-row border-b border-pq-border last:border-0">
                    <td className="px-6 py-4">
                      <span className="font-medium">{wallet.name}</span>
                    </td>
                    <td className="px-6 py-4">
                      <StageBadge stage={wallet.stage} size="sm" />
                    </td>
                    <td className="px-6 py-4">
                      <StatusIndicator status={wallet.details.pq_smart_account} />
                    </td>
                    <td className="px-6 py-4">
                      <StatusIndicator status={wallet.details.bip39_pq_derivation} />
                    </td>
                    <td className="px-6 py-4 text-sm font-mono">
                      {wallet.details.pq_algorithms.length > 0 
                        ? wallet.details.pq_algorithms.join(', ')
                        : <span className="text-pq-text-dim">—</span>}
                    </td>
                    <td className="px-6 py-4 text-sm">
                      {wallet.chains.length > 0 
                        ? wallet.chains.join(', ')
                        : <span className="text-pq-text-dim">—</span>}
                    </td>
                    <td className="px-6 py-4 text-sm text-pq-text-dim">
                      {wallet.notes}
                    </td>
                    <td className="px-6 py-4">
                      <a
                        href={wallet.links.website}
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
      </div>

      {/* Reminder */}
      <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
        <p className="text-pq-text-dim italic">
          <strong className="text-pq-text">Reminder:</strong> A wallet&apos;s stage cannot exceed the stage of the chain it operates on.
          Stage 2+ requires BIP32/39 compliant PQ key derivation per the upcoming ZKNOX ERC standard.
        </p>
      </div>
    </div>
  );
}
