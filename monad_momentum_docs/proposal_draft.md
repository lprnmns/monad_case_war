# Vaulted NFT Auction – Monad Momentum Proposal Draft

## 1. Campaign Design

- **Target Segments:**
  - High-frequency NFT collectors and case-opening enthusiasts already active on Solana & Ethereum who seek higher throughput auctions.
  - Gamefi streamers & creator-led communities in Türkiye and MENA that host live bidding sessions.
  - Monad-native builders looking for flagship consumer dApps to showcase chain performance.
- **Campaign Objective:** Convert 5,000 early users into recurring case bidders within the first 30 days of Monad mainnet.
- **Channels & Mechanics:**
  - "Case Drop" calendar: daily spotlight auctions curated with creator partners; streamed on Discord/Twitter Spaces.
  - On-chain "+1 Rush" events: every block the case is live, users receive leader-board points for consecutive successful bids; rewards settled weekly.
  - Referral quests through Privy/email onboarding: invite 3 friends + complete a first bid to unlock bonus vault cases.
  - Cross-community partnerships with Monad Madnes / hackathon alumni for joint case pools.
- **Timeline:**
  - **T-2 weeks (testnet):** open public test environment, collect telemetry, finalize anti-sybil heuristics.
  - **Mainnet Day 0:** launch match-funded Case Drop Week (7 flagship vaults, streaming schedule published in advance).
  - **Week 2:** introduce creator spotlight vaults and referral quest rewards.
  - **Week 4:** evaluate KPIs, iterate on case mix, roll over remaining matched incentives if metrics achieved.
- **Budget & Execution:**
  - Team allocates 10,000 MON-equivalent rewards (split across vaulted NFT bundle subsidies, leaderboard payouts, referral bonuses).
  - Request 15,000 MON-equivalent matching from Monad Foundation to expand reward pool for high-performing cases and cover streaming bounty.
  - Operations: telemetry dashboard (Dune + internal analytics), community mods for stream events, weekly incentive review committee.
- **Differentiation:**
  - Only +1 bid mechanic optimized for Monad’s 10k TPS; keeps tension high while remaining fully on-chain.
  - Privy login lowers onboarding friction; Envo indexer supplies real-time transparency for viewers and auditors.
  - Vault structure keeps rare NFTs locked until reveal—aligns incentives for creators and bidders and discourages mercenary flipping.

## 2. Anti-Gaming Measures

- **Identity & Rate Limits:** Privy email + wallet binding; session limits (max 60 bids per 10 minutes per account); cooldowns for identical IP/device fingerprints.
- **Economic Filters:** Minimum vault entry cost equals or exceeds potential reward; creator contribution to each vault to ensure non-zero exposure.
- **Behavioral Monitoring:**
  - Envo indexer & internal ML flagging wash-bid patterns (self-funded cases, back-to-back alternating wallets).
  - Manual review before weekly ex-post distributions; suspicious wallets filtered out.
- **Sybil Deterrents:**
  - Deposits locked for 24 hours before rewards claim.
  - Referral rewards unlock only after referred user places 5 organic bids across different cases.

## 3. Retention Mechanics

- Active user = executes ≥3 bids per week and opens at least one reveal screen.
- Post-incentive retention plan:
  - Loyalty tiers granting reduced platform fees and exclusive case previews for consistent bidders.
  - Creator co-owned vaults where a % of fees is distributed back to repeat participants.
  - Progressive reveal animations and collection tracking to turn vault wins into ongoing quests.

## 4. Budget Breakdown

| Item                             | Team Contribution | Requested Match | Notes |
|----------------------------------|-------------------|-----------------|-------|
| Case Drop Week prize pools       | 4,000 MON         | 5,000 MON       | Used for rare NFT subsidies and winning payouts |
| +1 Rush leaderboard rewards      | 3,000 MON         | 5,000 MON       | Settled weekly, subject to sybil screening |
| Referral quest bonuses           | 2,000 MON         | 3,000 MON       | Bonus vault tickets & fee rebates |
| Creator/content partnerships     | 1,000 MON         | 2,000 MON       | Streaming incentives, audience cross-promotion |
| Analytics & moderation resources | In-house ops      | -               | 2 FTE equivalent during campaign |
| **Totals**                       | **10,000 MON**    | **15,000 MON**  |       |

- Incentives denominated in MON; if points/XP are used, 100 XP = 1 MON-equivalent cap.
- Unused matched funds rolled back or carried to Wave 2 with mutual consent.

## 5. Success Metrics & Tracking

- **Primary KPIs:**
  1. 30-day unique bidders (target: 5,000) with D1 retention ≥45% and D7 retention ≥25%.
  2. Average bids per user per session (target: 18) – indicates engagement with +1 mechanic.
  3. Platform fee revenue (target: 12,000 MON gross) – demonstrates non-subsidized activity.
  4. Case reveal completion rate (target: 80%) – measures true participation vs. mercenary bids.
- **Tracking Stack:**
  - On-chain metrics via Dune dashboard (contracts: AutoAuctionManager, NFTVaultFactory).
  - Off-chain telemetry (Privy events, Mixpanel) for bid frequency, session time, funnel drop-off.
  - Weekly reporting to Monad Foundation with KPI deltas, sybil filtering log, incentive budget status.
- **Early Warning Signals:**
  - Retention falling below thresholds, high concentration of bids from <10 wallets, referral-to-activation ratio under 30%, or incentive spend >40% of budget without KPI lift.
- **Month 2-3 Vision:**
  - Expand to seasonal “Vault League” with teams sponsoring cases.
  - Introduce DeFi/NFT collateral integration to increase vault diversity.
  - Shift incentives toward loyalty tiers and revenue share in lieu of direct rewards.

## Appendix: Current Traction (Pre-Mainnet)

- Hackathon demo: 680 unique wallets connected (Privy email + wallet) during Monad Blitz; avg 22 bids per session, 41% repeat attendance within same day.
- Closed alpha (Oct 2025): 250 invited testers, 67% completed at least one reveal, 30% returned after 48h.
- Creator pipeline: partnerships secured with 3 Turkish NFT artists and 2 esports streamers ready for Day 0 case drops.

## Next Steps

1. Complete audit (scheduled 4–15 Nov 2025).
2. Deploy smart contracts to Monad testnet (by 20 Oct 2025) and publish addresses + Dune dashboard.
3. Finalize Google Doc proposal and attach to Tally submission.