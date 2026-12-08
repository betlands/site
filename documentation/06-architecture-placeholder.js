window.content = `# Contract and Data Architecture — Trust Where It Counts, Speed Where It Matters

> This chapter describes the intended architecture in plain language for players, supporters, and technical reviewers. Formal contract specifications and audits are separate deliverables that follow funding.

A game like BET has to answer an engineering question that most games never face: *which parts of the world need to be provable, and which parts just need to be fast?* Money, land titles, and prize raffles must be verifiable by anyone — nobody should have to take the developers' word for who owns what or who won what. But moment-to-moment gameplay — a swing of a pickaxe, a market haggle — needs to be instant, cheap, and flexible.

BET's answer is a hybrid: **a Merkle-committed game world with modular smart contracts for everything that touches real value.**

## The Merkle Backbone

At the server level, BET uses a commit-based, failure-resistant, additive database (in the spirit of hyperbee) whose defining feature is that it can produce **Merkle hashes** of its state. In practice this means the game server keeps custody of fast-moving gameplay, but continuously publishes cryptographic fingerprints of that state which players can check their own data against.

Players still trust the server for gameplay — as in any online game — but they can *validate* what's being recorded about them. This matters most exactly where the design applies it:

- **NFT raffles** are intended to use pick-and-reveal against Merkle-committed fortune data, published in bulk at checkpoints. Verifiable input records and an unbiased drawing protocol are separate requirements.
- **Settler and land title records** — anything tied to sales profits — get the strictest treatment: those Merkle publications should be slashable or heavily redundant, so users can always reconstruct the full ledger of who is gaining land titles.
- **Game-state checkpoints** capture the wider world (items, coins, building shares). These aren't financially enforced at launch — a mild discrepancy between mirroring servers is tolerable — but the server can sign commitments so a player knows their progress won't be silently dropped from a checkpoint.

The quiet superpower of this approach: if any in-game asset *becomes* financially relevant later — guild-stamped coins, shares in village buildings — its state can be **extracted from the checkpoints into a smart contract and traded**, without redesigning the game. The world is built to graduate pieces of itself onto the chain as they earn it.

## Publishing a 690×690 World On-Chain

The map is real data: on the order of 200–500k initial data points. Each land record packs into roughly **74 bits** — terrain (4), zone (4), x and y (10 each), resources present (8), resource tiers (24), spawn rate (4), permits (10) — a size chosen so publication is actually feasible.

Two publication strategies were analyzed. Publishing the packed data linearly on-chain costs on the order of 2–3 billion gas — achievable for well under $100 on Polygon, run as hundreds of automated transactions, with x/y lookups resolving chunk positions and buyers registering their own lookup tables for convenient access. The alternative publishes only a **Merkle root**, with users extracting and proving their own land data — tidier structs, lower publication cost, slightly more work per user. Network choice shapes the decision: on Ethereum mainnet only an L2 (zkSync) or the Merkle design is viable; **Polygon is the leading choice**, likely with initial data or a Merkle root that users expand.

One trust principle carries through land sales either way: the minting side should **not** attach extra rules to how owners may sell — no surprise constraints on the secondary market. The contract's job is subdivisions, unifications, settler registration, and honest bookkeeping; game events can arrive in batches by Merkle. Timing of the T3–T8 data publication (early or by launch) is acknowledged openly as a trust decision, resolved by publishing before launch.

## Modular Contracts, Isolated Risk

Rather than one monolithic contract holding everything, BET proposes separate modules to limit shared custody and risk. Their permissions and integrations still require review:

\`\`\`flow
title: The contract family and what each piece holds
Land & Commitment Layer :: Packed map data or Merkle roots; subdivisions, unifications, settler registration
Treasury :: Multisig-controlled custody of dollar-denominated funding across 3–4 rounds, with lock mechanisms
Land Staking :: Lands generate tokens — non-dilutable, schedule-stretched rewards with active registration
Token Staking :: Tokens stake for the game-sales share; airdroppable rewards users claim during staking rounds
NFT Contracts :: Prizes live on entirely separate contracts, extracted from their own Merkle, isolated by design
Game-State Checkpoints :: Server-signed world snapshots — extractable to chain if states become financially relevant
\`\`\`

A few deliberate touches within that family:

- **Two staking contracts, because two different things are staked.** Lands make tokens; tokens stake for profits. The land-generation contract stretches non-dilutable rewards over time; the token-staking treasury is designed so anything can be airdropped into it and users choose what to take each round — with a small float of AMM or Lido-style positions keeping participation attractive.
- **A visible discount variable** in the sale contract, so early-round buyers can prove the advantage they hold over later rounds.
- **Peer-to-peer betting has a separate settlement boundary.** The proposed casino games and signed-state settlement belong in separate contracts, not the land or funding contract. Separation reduces shared risk; it is not proof that an integration is safe. The Peer-to-Peer Games chapter lists the rules needed before these modules can accept stakes.

## Governance: Deliberately Boring

The design's stated posture is to keep the minter's hands off the controls: as few developer-controlled variables as possible, from day one. Where governance is needed, it may pass to landowners, token stakers, or both. Future expansion (new maps, new modules) would ship as separate contracts with **opt-in migration** — users choose to move; nothing moves them.

## What This Buys You

For a player, the goal is inspectable land records, published raffle inputs and rule-based settlement. For a supporter, it is visibility into custody, reward schedules and the powers that remain with administrators. These are implementation requirements, not a claim that every described module is deployed or audited.

## What the Current Land Contract Actually Provides

The repository's land contract contains an immutable land-data Merkle root, reveal functions, ownership records, subdivision and unification, sale rounds and transfer permissions. Source code is not evidence of deployment or an audit; deployed addresses and review status must be published separately.

**Ownership lookup has two separate records.** An append-only registry remembers wallets that have ever acquired land. Each wallet also has an indexed list of its current plot hashes, maintained through purchases, assignments, transfers, subdivision, unification and reclamation. Removing a plot uses swap-and-pop, so list positions are not permanent parcel identifiers; the plot hash remains the identifier. The reverse lookup stores the index plus one, with zero meaning absent. Reclamation checks expected plot hashes alongside indices, and each index refers to the list after any earlier removals in that batch.

The contract contains **optional funding escrow for initial sales**. Opted-in initial-sale purchases accrue a refund balance while the funding threshold remains unmet. The threshold is 25% of the presale cap. Opt-in is rejected once that goal has been reached; subsequent non-opted-in initial purchases pay the minter directly. An opted-in purchase that crosses the threshold still escrows its entire payment. Once the goal is reached, refunds are disabled and the minter may withdraw the escrow. That withdrawal releases the escrow-based transfer restrictions and retires outstanding refund liabilities without iterating through every wallet. Integrations should read activeRefundBalance for the unreleased balance: raw refundBalance entries may remain as historical values after withdrawal, but cannot be refunded or settled again.

**Escrow restricts transfers, not subdivision resales.** A wallet with an outstanding, unreleased refund balance cannot give land away or approve an external transfer contract, but can subdivide and sell listed children. A resale settles up to its price from the seller's remaining refund balance, crediting that amount to the minter. The minter can pull these settled credits even before the funding goal is reached, without withdrawing other users' refundable escrow. Buying one's own listed parcel skips the purchase-payment transfer and delists the parcel, but still settles any applicable refund debt into minter credit. Resale buyers do not acquire a refund balance. Once a wallet has approved an external transfer contract, it can never opt into funding escrow, even after cancelling that approval.

**Failed funding freezes the campaign.** The deadline begins at 365 days and may be extended once by 182 days, only while the deadline has not expired and the goal remains unmet. The minter can instead release everyone early by expiring the deadline. Expiry below the goal stops claims, transfers, assignments, subdivision, unification and new transfer approvals. Refunds and reclamation remain available; successful funding is not subsequently frozen by the old deadline.

**Refunds invalidate all of a wallet's current land.** The user, minter or assigner can trigger an eligible refund, always paying the user. Before expiry, the minter must first authorize that user's early refund; after failure, that authorization is unnecessary. An early-refund offer covers current escrow: adding a new escrow payment or settling the balance to zero clears the offer. Refunding clears the remaining refund balance, consumes the early-refund authorization, reduces recorded funding by the returned amount, and marks the user's current holdings as opted out. This forfeits all current holdings, including gifts and land bought without escrow—not just the land that originally generated the refund balance. A wallet cannot repeatedly refund the same balance.

An opted-out wallet cannot receive land, sell or transfer its remaining parcels, approve transfers, subdivide or unify. The minter can reclaim selected entries from its current holdings list in separate transactions, clearing ownership and transfer approvals and returning each parcel to ownerless initial-sale status. The opt-out flag clears only when no holdings remain. Reclamation does not reopen a failed campaign. Migration must reconcile refunds and reclaimed ownership against its chosen snapshot; an old title must not become claimable again merely because reclamation later clears its former owner's opt-out flag.

**Land-trade escrow is a different boundary.** An owner can approve a contract to handle a pending land transfer. Cancellation revokes the approval before calling that contract's unlock function, and reentrancy protection prevents callbacks from changing land state during the operation. A failed unlock reverts cancellation. The receiving contract must supply its own payment, release, cancellation and recovery rules; users must still trust the contracts they approve.

## Where Trust Still Remains

The minter can advance sale rounds, change administrative roles and exercise the funding powers above. An assigner allocates eligible assignable land and can trigger eligible user refunds; a data assigner updates supplemental plot data. The contract does not require those role addresses to be multisigs, even though multisig custody is part of the intended operating design. Recorded funding measures initial-sale payments, not independently verified outside investment; multisig operation does not make wash trading detectable, and the contract does not prohibit minter purchases.

Calling the entire system **governance-free** would therefore be inaccurate. A specific future escrow can aim for settlement under fixed rules without discretionary arbitration, but its upgrade powers, dependencies and exit conditions must be documented before making that claim.

Merkle membership proves that a record belongs to committed data. It does not prove that server inputs were truthful, that omitted records never existed, that a drawing was unbiased, or that the full dataset will remain available. Land proofs, fortune snapshots and broader game checkpoints need separate publication and verification instructions. Randomness, withheld reveals, data availability and player recovery are additional protocol requirements.

Trust where it counts. Speed where it matters. And a paper trail for everything in between.
`;
