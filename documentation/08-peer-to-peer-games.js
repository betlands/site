window.content = `# Peer-to-Peer Games — Compete With Players, Verify the Rules

> This chapter describes the planned gaming system, not a deployed casino. Game rules, supported assets, fees, eligibility and settlement contracts must be published and reviewed before wagering opens.

BET's villages are places to trade, find work and compete. The proposed casino extends that competition to player-versus-player games and tables where players compete to run the house. Dice, blackjack and two-party poker variants are among the design's candidates. Card collecting and battling are possible extensions, dependent on development and funding.

## Who Plays, Who Pays

Players would enter a game under agreed rules, with an identified opponent or player-run house. Before committing a stake, each participant should be able to see the asset at risk, possible payouts, fees and settlement conditions. Running the house carries liabilities as well as opportunities; it is not a guaranteed income stream.

Winnings come from the game's agreed stakes. They are not land-staking distributions, and the entire betting volume is not project revenue. Any platform fees included in the game-sales pool must be specified separately in the final economic rules.

Betting is optional. Gathering, crafting, quests, trading and RPG progression do not require wagering. Real-value games require published age and regional eligibility rules and responsible-gaming safeguards before access is offered.

## Commit First, Reveal Later

The design proposes pick-and-reveal mechanisms: choices or randomness inputs are committed before they are revealed, so a participant cannot simply change an input after seeing the other side's choice.

That is a starting point, not a complete fairness proof. Each game's specification must explain the source of randomness, the order of commitments and reveals, and what happens if someone refuses to reveal an unfavorable result. Deadlines, forfeits or another explicit recovery mechanism must prevent one participant from holding the other's funds indefinitely.

Merkle trees serve a different purpose. They prove that a record was included in a committed dataset. They do not, by themselves, prove that a shuffle was unbiased or that the server recorded a truthful result.

## Settlement Without a Referee's Discretion

For supported games, the intended approach combines signed game states with contract-enforced settlement. Players can agree on updates off-chain, while a settlement contract checks the evidence when funds move.

Before describing an escrow as trustless or governance-free, its implementation must answer:

- Who holds the stakes, and can anyone move them outside the published rules?
- How are signatures tied to one game, network and sequence of moves so old messages cannot be replayed?
- What evidence wins a dispute, and how long can the other player challenge it?
- What happens after a disconnect, stale state, missing reveal or abandoned game?
- Can either player recover funds without the website or operator remaining online?
- Are there administrator, upgrade or emergency powers, and exactly what can they change?

The existing land contract exposes approval and transfer hooks for an external contract. Those hooks are not an implementation of this gaming escrow. Funding escrow, land-trade escrow and game-stake escrow need separate rules and reviews.

## Cards, NFTs and the Reason to Build

The planned collectible ecosystem gives different players reasons to value different prizes: a mount for an explorer, a stealth tool for a settler, an exclusive quest for an adventurer. Card battles would add another use for supported collectibles; not every NFT is automatically a playable card.

Fortune connects these rewards to construction. Eligible buildings and improvements, including interiors, increase a player's weight in recurring prize drawings. More weight means a greater share of the drawing's chances, not a guaranteed prize. Trading a won NFT also requires a willing buyer.

Keep the reward systems distinct:

- **Gameplay and trade:** in-game resources, goods, currency and progression.
- **Land and token staking:** scheduled token generation and the proposed game-sales distributions.
- **Building and fortune:** weighted chances in NFT drawings.
- **Peer-to-peer games:** outcomes and payouts governed by the specific game's rules.

Fortune does not improve your odds at every casino table. Any prize that changes a game's mechanics must have a disclosed effect accepted under that game's rules.

## What Must Be Published Before Launch

Each supported game needs its own rulebook, fee schedule, eligibility policy, contract addresses, verification instructions and review status. The project must distinguish playable previews from real-value games and planned modules from deployed contracts.

That is the useful promise: understand what you are risking, know how the result is decided, and be able to check how settlement follows the rules.
`;
