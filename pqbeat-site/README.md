# PQBeat — Post-Quantum Readiness Tracker

Monitoring the post-quantum cryptography readiness of the Ethereum ecosystem.

## Overview

PQBeat tracks the PQ preparedness of:
- **L1/L2 Chains** (Stages 0-4)
- **Wallets** (Stages 0-N, inheriting from chains)
- **Protocols** (Stages 0-2)

## Stage Definitions

### Chains

| Stage | Criteria |
|-------|----------|
| 0 | No PQ capability deployed |
| 1 | PQ accounts usable (ERC-4337/EIP-7702 + PQ sig contract) |
| 2 | Native PQ accounts (EIP-7701 + precompiles) |
| 3 | Migration path operational (ZK-recovery + freeze) |
| 4 | Post-Quantum Consensus Layer |

### Wallets

| Stage | Criteria |
|-------|----------|
| 0 | No PQ support |
| 1 | PQ smart account on Stage 1 chain |
| 2+ | + BIP32/39 compliant PQ derivation |

### Protocols

| Stage | Criteria |
|-------|----------|
| 0 | No smart wallet support |
| 1 | Accepts 4337/7702 wallets |
| 2 | Governance PQ or immutable |

## Development

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Build static site
npm run build

# Static files are generated in the `out/` directory
# Serve locally with any static server:
npx serve out
```

## Deployment

The site is fully static. After `npm run build`, upload the `out/` directory to any static hosting:
- GitHub Pages
- Vercel
- Netlify
- IPFS
- Any web server

## Project Structure

```
pqbeat/
├── app/                    # Next.js app router pages
│   ├── chains/
│   ├── wallets/
│   ├── protocols/
│   ├── roadmap/
│   └── methodology/
├── components/             # React components
├── lib/                    # Data and utilities
│   ├── types.ts
│   ├── data-chains.ts
│   ├── data-wallets.ts
│   └── data-protocols.ts
└── out/                    # Static build output (after npm run build)
```

## Contributing

1. Fork the repository
2. Add/update data in `lib/data-*.ts`
3. Submit a PR with evidence of deployment

## License

MIT

---

Built by [ZKNOX](https://zknox.io) — Post-Quantum Cryptography for Ethereum
