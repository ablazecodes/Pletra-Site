# PletraTech Marketing Website

Enterprise marketing website for **PletraTech** (`pletratech.com`), a certified Salesforce implementation partner founded in 2018 with delivery teams in the USA, Belgium, and India.

---

## Where to Replace Placeholders Before Launch

| Item | File Location | Notes |
| --- | --- | --- |
| **Client Logos (18 brands)** | `src/data/pletratechData.ts` (`CLIENT_LOGOS`) & `src/components/ProofBar.tsx` (`ClientLogoBadge`) | Currently rendered as clean typographic wordmarks for Bank of America, BD, Bunge, Cigna, Cloud Synapps, Connexink, DKS, Driscoll's, Gravity, IIO, KVP, Nutanix, Orange, Region of Peel, Sysco, Transfuneel, Viptela, and VMware. Replace with approved SVG brand marks. |
| **Case Studies** | `src/data/pletratechData.ts` (`CASE_STUDIES`) | Replace representative case studies and outcomes (`64% faster quote turnaround`, `38% lower Tier-1 ticket load`, `94% first-time fix compliance`) with client-approved project dossiers. |
| **Testimonials** | `src/data/pletratechData.ts` (`TESTIMONIALS`) | Representative quotes from Elena Vance and Hendrik Peeters are marked as placeholders; replace with signed-off client quotes, titles, and companies. |
| **Product Visuals** | `src/assets/images/` (`PRODUCTS` in `src/data/pletratechData.ts`) | Generated editorial renders for `Rise & Nest`, `Munchly`, `Coffers`, and `PletraTech AI Agents`, plus the Agentforce backdrop. Swap with product UI screenshots or brand photography if desired. |
| **Contact & Form Endpoint** | `server.ts` (`POST /api/contact`) & `src/components/DiscoveryCallSection.tsx` | Currently validates and logs submissions to a placeholder `/api/contact` Express route returning a reference ID. Connect to Salesforce Web-to-Lead, HubSpot, or an email relay before production. |
| **Contact Details & Social URLs** | `src/data/pletratechData.ts` (`CONTACT_OFFICES`, `SOCIAL_LINKS`) & `index.html` (JSON-LD) | Verify `info@pletratech.com`, regional phone lines (`+1 646-777-4977`, `+32 24033629`, `+91 9156025822`), and exact social profile URLs. |

---

## Claims & Numbers to Verify Before Launch

- **150+ projects completed** (`STATS` in `src/data/pletratechData.ts`) — confirm exact audited project count.
- **99% customer satisfaction** (`STATS`) — confirm measurement methodology (CSAT survey window / sample size).
- **100+ certified Salesforce experts** (`STATS`) — verify current active certified headcount across USA, Belgium, and India.
- **Case study percentages & timeframes** (`CASE_STUDIES`) — verify exact metrics and client permission to publish.
- **Canonical domain & OG image** (`index.html`) — add `og:image` URL pointing to your production domain (`https://pletratech.com/...`) and `<link rel="canonical">` once deployed.
