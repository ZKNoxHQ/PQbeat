import { Shield } from 'lucide-react';

export function Footer() {
  return (
    <footer className="border-t border-pq-border mt-16">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <Shield className="w-5 h-5 text-pq-accent" />
            <span className="font-display font-semibold">
              PQ<span className="text-pq-accent">Beat</span>
            </span>
            <span className="text-pq-text-dim text-sm">
              — Because &quot;we&apos;re working on it&quot; isn&apos;t quantum-resistant.
            </span>
          </div>
          
          <div className="flex items-center gap-6 text-sm text-pq-text-dim">
            <a
              href="https://zknox.io"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pq-accent transition-colors"
            >
              Built by ZKNOX
            </a>
            <a
              href="https://github.com/zknox/pqbeat"
              target="_blank"
              rel="noopener noreferrer"
              className="hover:text-pq-accent transition-colors"
            >
              Contribute
            </a>
            <a
              href="/methodology"
              className="hover:text-pq-accent transition-colors"
            >
              Methodology
            </a>
          </div>
        </div>
        
        <div className="mt-6 pt-6 border-t border-pq-border text-center text-xs text-pq-text-dim">
          <p>
            Data updated manually. Only deployed, verifiable on-chain state is considered.
            <br />
            No roadmaps. No promises. Only code.
          </p>
        </div>
      </div>
    </footer>
  );
}
