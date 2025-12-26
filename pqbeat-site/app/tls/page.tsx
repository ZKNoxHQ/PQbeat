'use client';

import { useState, useEffect } from 'react';
import { Shield, Lock, AlertTriangle, CheckCircle, XCircle, ExternalLink, Clock, Eye, Server } from 'lucide-react';

// Sites to check - all Cloudflare-backed DeFi
const cloudflareDefiSites = [
  { name: 'Morpho', url: 'https://morpho.org', category: 'Lending' },
  { name: 'Aave', url: 'https://aave.com', category: 'Lending' },
  { name: 'Uniswap', url: 'https://uniswap.org', category: 'DEX' },
];

type BrowserInfo = {
  name: string;
  version: string;
  supportsMLKEM: boolean | 'unknown';
  details: string;
};

function detectBrowser(): BrowserInfo {
  const ua = navigator.userAgent;
  
  // Chrome detection
  const chromeMatch = ua.match(/Chrome\/(\d+)/);
  if (chromeMatch && !ua.includes('Edg')) {
    const version = parseInt(chromeMatch[1]);
    return {
      name: 'Chrome',
      version: chromeMatch[1],
      supportsMLKEM: version >= 131,
      details: version >= 131 
        ? 'ML-KEM enabled by default since Chrome 131' 
        : 'Upgrade to Chrome 131+ for ML-KEM support'
    };
  }
  
  // Edge detection
  const edgeMatch = ua.match(/Edg\/(\d+)/);
  if (edgeMatch) {
    const version = parseInt(edgeMatch[1]);
    return {
      name: 'Edge',
      version: edgeMatch[1],
      supportsMLKEM: version >= 131,
      details: version >= 131 
        ? 'ML-KEM enabled by default' 
        : 'Upgrade to Edge 131+ for ML-KEM support'
    };
  }
  
  // Firefox detection
  const firefoxMatch = ua.match(/Firefox\/(\d+)/);
  if (firefoxMatch) {
    const version = parseInt(firefoxMatch[1]);
    return {
      name: 'Firefox',
      version: firefoxMatch[1],
      supportsMLKEM: version >= 135,
      details: version >= 135 
        ? 'ML-KEM supported (check about:config → security.tls.enable_kyber)' 
        : 'Upgrade to Firefox 135+ for ML-KEM support'
    };
  }
  
  // Safari detection
  const safariMatch = ua.match(/Version\/(\d+).*Safari/);
  if (safariMatch) {
    const version = parseInt(safariMatch[1]);
    return {
      name: 'Safari',
      version: safariMatch[1],
      supportsMLKEM: version >= 18,
      details: version >= 18 
        ? 'ML-KEM supported in Safari 18+ (macOS/iOS 26+)' 
        : 'Waiting for Safari 18 / macOS 26 for ML-KEM support'
    };
  }
  
  return {
    name: 'Unknown',
    version: 'N/A',
    supportsMLKEM: 'unknown',
    details: 'Cannot determine ML-KEM support for this browser'
  };
}

export default function TLSPage() {
  const [browserInfo, setBrowserInfo] = useState<BrowserInfo | null>(null);
  const [checkingConnection, setCheckingConnection] = useState(false);
  const [connectionResult, setConnectionResult] = useState<'success' | 'error' | null>(null);

  useEffect(() => {
    setBrowserInfo(detectBrowser());
  }, []);

  const checkQuantumSafeConnection = async () => {
    setCheckingConnection(true);
    setConnectionResult(null);
    
    try {
      // We make a request to a Cloudflare-backed site
      // If the browser supports ML-KEM and the site supports it, the connection will use PQ
      const response = await fetch('https://cloudflare.com/cdn-cgi/trace', {
        mode: 'cors',
        cache: 'no-store'
      });
      
      if (response.ok) {
        setConnectionResult('success');
      } else {
        setConnectionResult('error');
      }
    } catch {
      setConnectionResult('error');
    }
    
    setCheckingConnection(false);
  };

  return (
    <div className="space-y-12 max-w-4xl">
      {/* Header */}
      <div className="flex items-center gap-3">
        <Lock className="w-6 h-6 text-pq-accent" />
        <h1 className="font-display text-3xl font-bold">TLS &amp; Browser Security</h1>
      </div>

      {/* Browser Check Section */}
      <section className="bg-pq-surface rounded-xl border border-pq-border p-6">
        <h2 className="font-display text-xl font-semibold mb-4 flex items-center gap-2">
          <Shield className="w-5 h-5 text-pq-accent" />
          Your Browser&apos;s ML-KEM Support
        </h2>
        
        {browserInfo ? (
          <div className="space-y-4">
            <div className="flex items-center gap-4">
              <div className={`p-3 rounded-full ${
                browserInfo.supportsMLKEM === true 
                  ? 'bg-green-500/20' 
                  : browserInfo.supportsMLKEM === false 
                    ? 'bg-red-500/20' 
                    : 'bg-yellow-500/20'
              }`}>
                {browserInfo.supportsMLKEM === true ? (
                  <CheckCircle className="w-8 h-8 text-green-400" />
                ) : browserInfo.supportsMLKEM === false ? (
                  <XCircle className="w-8 h-8 text-red-400" />
                ) : (
                  <AlertTriangle className="w-8 h-8 text-yellow-400" />
                )}
              </div>
              <div>
                <div className="text-lg font-semibold">
                  {browserInfo.name} {browserInfo.version}
                </div>
                <div className={`text-sm ${
                  browserInfo.supportsMLKEM === true 
                    ? 'text-green-400' 
                    : browserInfo.supportsMLKEM === false 
                      ? 'text-red-400' 
                      : 'text-yellow-400'
                }`}>
                  {browserInfo.supportsMLKEM === true 
                    ? '✓ ML-KEM (X25519MLKEM768) Supported' 
                    : browserInfo.supportsMLKEM === false 
                      ? '✗ ML-KEM Not Supported' 
                      : '? Unknown Support'}
                </div>
              </div>
            </div>
            
            <p className="text-pq-text-dim text-sm">{browserInfo.details}</p>
            
            <div className="pt-4 border-t border-pq-border">
              <button
                onClick={checkQuantumSafeConnection}
                disabled={checkingConnection}
                className="px-4 py-2 bg-pq-accent text-white rounded-lg font-medium hover:bg-pq-accent-dim transition-colors disabled:opacity-50"
              >
                {checkingConnection ? 'Testing...' : 'Test Connection to Cloudflare'}
              </button>
              
              {connectionResult && (
                <div className={`mt-3 text-sm ${connectionResult === 'success' ? 'text-green-400' : 'text-red-400'}`}>
                  {connectionResult === 'success' 
                    ? '✓ Connection successful. If your browser supports ML-KEM, the TLS handshake used post-quantum key exchange.' 
                    : '✗ Connection failed'}
                </div>
              )}
              
              <p className="text-xs text-pq-text-dim mt-2">
                To verify ML-KEM is being used: Open DevTools → Security tab → Check for &quot;X25519MLKEM768&quot;
              </p>
            </div>
          </div>
        ) : (
          <div className="animate-pulse">Loading browser information...</div>
        )}
      </section>

      {/* Harvest Now, Decrypt Later Section */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Eye className="w-5 h-5 text-red-400" />
          <h2 className="font-display text-2xl font-semibold">Harvest Now, Decrypt Later</h2>
        </div>
        
        <div className="bg-red-500/10 border border-red-500/30 rounded-xl p-6 mb-6">
          <div className="flex items-start gap-4">
            <AlertTriangle className="w-6 h-6 text-red-400 flex-shrink-0 mt-0.5" />
            <div>
              <h3 className="font-semibold text-red-400 mb-2">The Silent Threat</h3>
              <p className="text-pq-text-dim text-sm">
                Adversaries with sufficient resources are <strong className="text-pq-text">already recording encrypted traffic today</strong>. 
                Once cryptographically relevant quantum computers (CRQCs) become available, they will decrypt 
                this stored data using Shor&apos;s algorithm to break ECDH/RSA key exchanges.
              </p>
            </div>
          </div>
        </div>

        <div className="bg-pq-surface rounded-xl border border-pq-border p-6 space-y-6">
          <div>
            <h3 className="font-medium text-pq-accent mb-3">How the Attack Works</h3>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div className="p-4 bg-pq-border/50 rounded-lg text-center">
                <Clock className="w-8 h-8 text-yellow-400 mx-auto mb-2" />
                <div className="font-semibold text-sm">Today</div>
                <div className="text-xs text-pq-text-dim mt-1">
                  Adversary records encrypted TLS traffic between you and DeFi protocols
                </div>
              </div>
              <div className="p-4 bg-pq-border/50 rounded-lg text-center">
                <Server className="w-8 h-8 text-orange-400 mx-auto mb-2" />
                <div className="font-semibold text-sm">Storage</div>
                <div className="text-xs text-pq-text-dim mt-1">
                  Encrypted data is stored, waiting for quantum computers
                </div>
              </div>
              <div className="p-4 bg-pq-border/50 rounded-lg text-center">
                <AlertTriangle className="w-8 h-8 text-red-400 mx-auto mb-2" />
                <div className="font-semibold text-sm">Future</div>
                <div className="text-xs text-pq-text-dim mt-1">
                  CRQC decrypts session keys, exposes all historical data
                </div>
              </div>
            </div>
          </div>

          <div>
            <h3 className="font-medium text-pq-accent mb-3">What Data Is at Risk?</h3>
            <ul className="space-y-2 text-sm text-pq-text-dim">
              <li className="flex items-start gap-2">
                <span className="text-red-400">•</span>
                <span><strong className="text-pq-text">API keys and authentication tokens</strong> transmitted over TLS</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400">•</span>
                <span><strong className="text-pq-text">Transaction details</strong> before they hit the blockchain (MEV opportunity)</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400">•</span>
                <span><strong className="text-pq-text">Private RPC communications</strong> with node providers</span>
              </li>
              <li className="flex items-start gap-2">
                <span className="text-red-400">•</span>
                <span><strong className="text-pq-text">Session data</strong> linking wallet addresses to IP addresses and identities</span>
              </li>
            </ul>
          </div>

          <div>
            <h3 className="font-medium text-pq-accent mb-3">The Solution: ML-KEM Hybrid TLS</h3>
            <p className="text-sm text-pq-text-dim mb-3">
              ML-KEM (FIPS 203), combined with classical X25519 in a hybrid scheme (X25519MLKEM768), 
              provides <strong className="text-pq-text">forward secrecy against quantum attacks</strong>. 
              Even if quantum computers break X25519 in the future, ML-KEM protects the session key.
            </p>
            <div className="p-4 bg-green-500/10 border border-green-500/30 rounded-lg">
              <div className="flex items-center gap-2 text-green-400 font-medium text-sm">
                <CheckCircle className="w-4 h-4" />
                Connections using X25519MLKEM768 are protected from harvest-now-decrypt-later attacks
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* DeFi Sites with ML-KEM */}
      <section>
        <div className="flex items-center gap-3 mb-6">
          <Server className="w-5 h-5 text-pq-accent" />
          <h2 className="font-display text-2xl font-semibold">DeFi Protocols with ML-KEM TLS</h2>
        </div>

        <p className="text-pq-text-dim mb-6">
          The following DeFi protocols serve their frontends via <strong className="text-pq-text">Cloudflare</strong>, 
          which has supported post-quantum TLS (X25519MLKEM768) since October 2022. 
          If your browser supports ML-KEM, connections to these sites are quantum-safe.
        </p>

        <div className="bg-pq-surface rounded-xl border border-pq-border overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-pq-border text-left text-sm text-pq-text-dim">
                <th className="px-6 py-4 font-medium">Protocol</th>
                <th className="px-6 py-4 font-medium">Category</th>
                <th className="px-6 py-4 font-medium">TLS Status</th>
                <th className="px-6 py-4 font-medium">Link</th>
              </tr>
            </thead>
            <tbody>
              {cloudflareDefiSites.map((site) => (
                <tr key={site.name} className="border-b border-pq-border last:border-0">
                  <td className="px-6 py-4 font-medium">{site.name}</td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-2 py-1 rounded bg-pq-border font-mono">
                      {site.category}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <span className="text-xs px-2 py-1 rounded bg-green-500/10 text-green-400 font-mono">
                      ML-KEM via Cloudflare
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <a
                      href={site.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-pq-accent hover:underline flex items-center gap-1"
                    >
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div className="mt-4 p-4 bg-pq-border/50 rounded-lg">
          <p className="text-sm text-pq-text-dim">
            <strong className="text-pq-text">Note:</strong> ML-KEM TLS protects data <em>in transit</em> only. 
            It does not protect on-chain transactions, which require post-quantum signatures (see our{' '}
            <a href="/methodology" className="text-pq-accent hover:underline">Methodology</a> for chain-level PQ readiness).
          </p>
        </div>
      </section>

      {/* Resources */}
      <section>
        <h2 className="font-display text-xl font-semibold mb-4">Resources</h2>
        <div className="bg-pq-surface rounded-xl border border-pq-border p-6">
          <ul className="space-y-3 text-sm">
            {[
              { name: 'Cloudflare: Post-Quantum Cryptography', url: 'https://developers.cloudflare.com/ssl/post-quantum-cryptography/' },
              { name: 'NIST FIPS 203: ML-KEM Standard', url: 'https://csrc.nist.gov/pubs/fips/203/final' },
              { name: 'Is It Quantum Safe? (Test your connection)', url: 'https://isitquantumsafe.info/' },
              { name: 'Cloudflare: State of Post-Quantum Internet', url: 'https://blog.cloudflare.com/pq-2024/' },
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
    </div>
  );
}
