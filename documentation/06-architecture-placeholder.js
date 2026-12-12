window.content = `# Contract and Data Architecture — Trust Where It Counts, Speed Where It Matters

> This chapter describes the intended architecture in plain language for players, supporters, and technical reviewers. Formal contract specifications and audits are separate deliverables that follow funding.

A game like BET has to answer an engineering question that most games never face: *which parts of the world need to be provable, and which parts just need to be fast?* Money, land titles, and prize raffles must be verifiable by anyone — nobody should have to take the developers' word for who owns what or who won what. But moment-to-moment gameplay — a swing of a pickaxe, a market haggle — needs to be instant, cheap, and flexible.

BET's answer is a hybrid: **a Merkle-committed game world with modular smart contracts for everything that touches real value.**

## The Merkle Backbone

At the server level, BET uses a commit-based, failure-resistant, additive database (in the spirit of hyperbee) whose defining feature is that it can produce **Merkle hashes** of its state. In practice this means the game server keeps custody of fast-moving gameplay, but continuously publishes cryptographic fingerprints of that state which players can check their own data against.

Players still trust the server for gameplay — as in any online game — but they can *validate* what's being recorded about them. This matters most in the following areas:

- **NFT raffles** are intended to use pick-and-reveal against Merkle-committed fortune data, published in bulk at checkpoints. Verifiable input records and an unbiased drawing protocol are separate requirements.
- **Settler and land title records** — anything tied to sales profits — get the strictest treatment: those Merkle publications should be slashable or heavily redundant, so users can always reconstruct the full ledger of who is gaining land titles.
- **Game-state checkpoints** capture the wider world (items, coins, building shares). These aren't financially enforced at launch — a mild discrepancy between mirroring servers is tolerable — but the server can sign commitments so a player knows their progress won't be silently dropped from a checkpoint.

The quiet superpower of this approach: if any in-game asset *becomes* financially relevant later — guild-stamped coins, shares in village buildings — its state can be **extracted from the checkpoints into a smart contract and traded**, without redesigning the game. The world is built to graduate pieces of itself onto the chain as they earn it.

## Publishing a 690×690 World On-Chain

The map is real data: on the order of 200–500k initial data points. Each land record packs into roughly **74 bits** — terrain (4), zone (4), x and y (10 each), resources present (8), resource tiers (24), spawn rate (4), permits (10) — a size chosen so publication is actually feasible.

Two publication strategies were analyzed. Publishing the packed data linearly on-chain costs on the order of 2–3 billion gas — achievable for well under $100 on Polygon, run as hundreds of automated transactions, with x/y lookups resolving chunk positions and buyers registering their own lookup tables for convenient access. The alternative publishes only a **Merkle root**, with users extracting and proving their own land data — tidier structs, lower publication cost, slightly more work per user. Network choice shapes the decision: on Ethereum mainnet only an L2 (zkSync) or the Merkle design is viable; **Polygon is the leading choice**, likely with initial data or a Merkle root that users expand.

One trust principle carries through land sales either way: the minting side should **not** attach extra rules to how owners may sell — no surprise constraints on the secondary market. The contract's job is subdivisions, unifications, settler registration, and honest bookkeeping; game events can arrive in batches by Merkle. Timing of the T3–T8 data publication (early or by launch) is acknowledged openly as a development decision, resolved by publishing before launch.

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

The contract establishes ownership, supports subdivision and unification, and defines when land can be sold, transferred, refunded or reclaimed. The most important restrictions depend on whether a wallet has outstanding funding escrow and whether the funding campaign succeeds.

**Optional escrow until funds are raised.** During initial sales, buyers can opt into funding escrow. Payments made this way are refundable while the campaign remains below its funding threshold of 25% of the presale cap. Once the threshold is reached, new purchases can no longer opt in, and the minter can withdraw the accumulated escrow.

A wallet with an outstanding, unreleased refund balance cannot give land away or approve an external transfer contract. However, it can still subdivide land and sell the resulting listed parcels. When one of those parcels is resold, the contract uses the seller's remaining refund balance to settle up to the debt, crediting that amount to the minter. This gives advantages to users who want to buy directly from the initial raise if they choose to escrow funds. Resale buyers do not inherit the seller's escrow which aids in early development.

**Successful funding releases the escrow.** Once the minimum funding threshold is reached and the minter withdraws the escrow, the project has successfully started the development cycle. The benefit is that the users can secure their investment ensuring the project is properly funded.

**Failed funding freezes the campaign.** The campaign has an initial 365-day deadline, which can be extended once by 182 days while the deadline is still active and the goal remains unmet. The minter can also end the campaign early by expiring the deadline, making refunds available for eligible funds held in escrow. This does not apply to users who paid to support development by opting out of escrow as those investments are non-refundable. If the campaign expires below its funding goal, claims, transfers, assignments, subdivisions, unifications and new transfer approvals stop. The developers and community can then discuss how to restructure the project. Refunds and reclamation remain possible at any time for escrowed users if funding goals were not met in time. If the funding threshold is reached before the deadline, the minter can withdraw the accumulated escrow and proceed with development.

**Refunding means forfeiting all current land.** An eligible wallet can receive an early refund of their escrow provided the minter offers it. The minter is not obligated to offer an early refund, but may choose to do so in exceptional circumstances. The option would only be available while the escrow is still active before the campaign has finished. Any user who accepts a refund is automatically "opted-out".

An opted-out wallet cannot receive land, sell or transfer its remaining parcels, approve transfers, subdivide or unify until the minter releases them from foreclosure. Once a refund is accepted, the minter can reclaim the user's remaining land and return it to ownerless initial-sale status, making it available for purchase again.

**External land-trading contracts carry their own risks and benefits.** Owners can approve an external contract to handle a pending land transfer. Approval gives that contract control over the transfer process, and cancelling the approval requires its unlock function to succeed. The land contract provides safeguards against reentrant calls, but it does not guarantee that an external trading contract will handle payments, releases, cancellations or recovery fairly. Owners should only approve contracts they trust.

**Modular design once the games begin.** The contract also contains administrative powers that pertain to other smart contracts. An assigner can allocate eligible land, while a data assigner can update supplemental plot information. As development progresses, these contracts will handle land assignments when players use in-game resources to claim land for their settlers.

## Where Trust Still Remains

The minter can advance sale rounds, change administrative roles and exercise the funding powers above. The minter contract is initially intended to be a multisignature contract which may add more features over time.

In game resources go beyond the scope of what a blockchain can typically record. Therefore, users must trust that the nodes properly handle the movement of resources and settlers. Merkle membership proves that a record belongs to committed data. It does not prove that server inputs were truthful, that omitted records never existed, or that the full dataset will remain available. Land proofs, fortune snapshots and broader game checkpoints need separate publication and verification instructions.

Pick-and-reveal schemes can be used for the fortune system to allow users to independently verify raffle outcomes. This may also apply to random events which can append to the merkle game state. This means any peer to peer gambling battles or mini-games can use these techniques without trusting a third party. The result is verifiable outcomes where they matter, fast gameplay where it counts, and a Merkle record of activity in between.
`;
