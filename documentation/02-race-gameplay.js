window.content = `# Gameplay Deep Dive — A Living World Economy

This chapter walks through the game the way a player experiences it: the land under your feet, the resources you harvest, the villages you trade in, the roads you travel, the fights you pick, and the fortunes you build. Every system described here comes directly from the game design, and every system exists for a reason — usually to keep the world's economy alive and its players needed.

## Resources: Scarce, Fair, and Always Moving

Everything in BET begins with the land. Every square of the map can produce resources, and every resource belongs to one of eight families that run all the way from tier 1 to tier 8:

**Wood · Water · Farming · Mining/Minerals · Stone · Gathering · Animals · Rare**

What makes BET's resources different is that they are *always limited in total supply*, no matter how abundant they look. Harvest a square and it enters a cooldown before it can produce again. Spend or consume a resource anywhere in the world and it joins a global replenishment queue, waiting to respawn somewhere on the map.

Where does it respawn? That's decided by dice. Each square has a star rating — a spawn rate — modeled on double-D6 dice rolls, in the spirit of Catan. Squares with generous ratings win the roll more often. This means land quality genuinely matters, land value can be reasoned about, and the whole replenishment system stays transparent and fair.

The system also breathes with the player base. The more resources players forage, the faster cooldowns turn over — a busy world is a generous world. And if the game becomes so successful that demand overwhelms the map, supply caps can be temporarily raised, calculated from what a player genuinely needs for a full playthrough (free players costed to tier 3, paid players to tier 8). Any temporary increase is recorded as a *respawn debt*, repaid from future map expansions. Scarcity is never quietly inflated away.

One thoughtful touch for playability: tier-1 resources in the same family are often interchangeable. A T1 palm and a T1 pine usually do the same job. Players get a world that feels rich and varied; the economy stays easy to reason about.

\`\`\`flow
title: The closed resource loop that keeps the economy alive
Harvest :: A player gathers from a square; the square begins its cooldown
Craft & Use :: Resources become items, potions, buildings, repairs, and settler purchases
Spend or Perish :: Consumption, repair costs, decay, and thieves remove goods from circulation
Replenishment Queue :: Everything spent waits to respawn somewhere on the map
Dice Roll :: Catan-style rolls pick the lucky square, weighted by its spawn rating
loop: Spent resources return to the land — nothing inflates, nothing rots in a vault
\`\`\`

## Crafting, Repair, and the War on Hoarding

Almost every item in BET must be crafted, and crafting is the engine of the economy. Higher-tier recipes commonly call for materials from the tiers below them, so a tier-6 smith is a customer of tier-1 lumberjacks whether she knows them or not. Demand flows down the whole ladder, keeping early land valuable forever.

Just as important: nothing lasts. Every item carries a timer or condition number that tracks its decay (consumables), condition (equipment), or *vulnerability* (stored commodities). Items need repair — and repair materials go back into the replenishment queue. Food spoils. And goods left idle too long become visible to **thieves**: real players with a trained skill for spotting "expired" stockpiles. The longer your gold sits untouched, the easier it is to steal undetected.

This sounds harsh until you see what it does: it makes spending rational, storage a strategy rather than a default, and trade constant. Warehouses full of dead inventory — the disease that kills MMO economies — simply cannot exist here.

The design also anticipates a subtle balance problem: if tier-8 crafting demanded huge fixed amounts of every lower tier, early landowners could form choke-hold monopolies. Two levers keep this in check — successful high-tier settlements gradually raise the supply caps of lower-tier lands, and recipes are tuned around what an *average player's entire career* (through tier 8 and all main quests) should actually cost. Should anyone try to sabotage gameplay by cornering and freezing a key resource, negligent land is subject to looting and squatting mechanics.

## Skills, Schools, and Growing a Character

Progression in BET is twofold. Your **profession skills** — mining, farming, gathering, crafting — level up through use and study, but advancing requires visiting a school and consuming real resources: books must be written, training must be paid for, and even the materials to craft skill books come from the world economy. Learning is a market.

Your **combat build** grows in parallel: allocate dexterity, intelligence, strength, vitality, and wisdom, with points feeding skill trees. And for ease of learning, *everything* in the game follows the same eight-tier logic — resources, items, monsters, buildings, and leveling all advance T1 through T8 together, so you always know roughly where you stand.

## Jobs: The Connective Tissue

Landowners post jobs at their city, and those jobs appear on the bulletin boards of every guild hall in every village, sortable by distance, price, and more. Need twenty bundles of tier-2 timber hauled across the map? Post it. Want to earn coin before you own anything? Take it. NPCs and server-run bots are available for hire too — always at a premium over human labor — so the game is fully playable solo, but humans always outcompete the bots on price. Work is never scarce, and effort always has a buyer.

## Villages: The Beating Hearts of the Map

Resources can only be sold or bartered at a village — a deliberate rule that turns villages into genuine economic centers and makes travel and logistics real professions. The map placement software spaces villages strategically along the road network, staffed initially with NPCs and improving over time as players invest in them.

A well-developed village offers:

- **Guild hall** — jobs, quests, gossip, and a compass pointing you toward work
- **Bank** — personal storage with upgradeable slots
- **Warehouse** — the village's own goods storage
- **Market** — open barter and sales in copper, silver, and gold
- **Blacksmith & Alchemy lab** — crafting, enchanting, potion-making (two of up to fifteen or more workshop types)
- **School** — learn skills and spells; contribute books to the library
- **Trading floor** — trade guild-stamped coins and buy shares in village buildings
- **Casino** — peer-to-peer gambling where players themselves compete to run the house
- **PvP arena** — spar against players and NPCs for experience
- **Port** — the logistics lifeline to other islands
- **Houses** — city construction uses a clever "relative view" so housing inside a village is unlimited

Guilds and villages take a cut of sales, which funds their own inventories, quest rewards, and job payouts. Players can even purchase and personally run village marketplaces — and depending on funding, may sometimes play as NPCs themselves for the fun of it.

## Private Land: Your Own Operation

Outside the villages, deeded land is where players build their empires. Depending on permits, private land supports granaries, farms, mining camps, docks, workshops, houses (which determine how many workers you can hire — and yes, improving the interior counts), roads and bridges, defensive barracks, and even walls on the largest holdings.

Two things make private construction deeply worthwhile. First, landowners post their own jobs — hiring players to gather and haul to the village, taking a commission on the flow. Second, and central to BET's reward design: **every building and every improvement increases your fortune score**, your standing odds in the recurring NFT raffles described in the Fortune chapter. On small residential plots, players are encouraged to build *inward* — furnishing and upgrading interiors for fortune — keeping the map beautiful while the rewards keep flowing.

## Guilds, Rebels, and the Political Map

Six great guild headquarters anchor the civilized world — three in tier 1, two in tier 2, one in tier 3. These are showpiece cities of roughly 225 plots (15×15, often irregular in shape), the places most likely to boast ports, casinos, and colosseums. Around them spread smaller villages of 3×3 to 5×5 plots with most, but not all, of the amenities.

Then there are the others. **Unaffiliated "rebel" villages** — elves, dwarves, pirates, vampires, vikings, scholars, cults, explorers, knights — sit off the road network entirely (no roads lead to them; you must find them). They accept any coin without smelting fees, and they offer special quests designed to stir discord in the great guilds, with rewards that include powerful NFTs. Take those quests and you're playing with fire: get detected and your reputation with the major guilds suffers. The developers may even seed discord quests deliberately to rebalance power on the map. Geopolitics here is not a backdrop — it's a game you can play.

## Permits and Zoning: Why No Two Plots Are Equal

Land in BET carries real, differentiated rights. Subdivisions come in multiples of three — 27×27, 9×9, 3×3, and 1×1 — and each carries zoning across four categories: **A**gricultural, **R**esidential, **C**ommercial, and **I**ndustrial, each in three grades.

- **27×27** plots automatically earn a road permission and village eligibility; touch water on ten squares and a port permission is added.
- **9×9** plots are granted R3, I3, and C3.
- **3×3** plots get R2 and I3 — plus C3 if within 12 pixels of a city (so shops cluster near towns instead of littering the wilderness).
- **1×1** plots get R1, I1 where usable resources exist, and C1 within 5 pixels of a city.
- Agricultural grades attach wherever a subdivision touches farming land.

Subdivided land can even be *reunited* under one owner into a new permit. The lesson for buyers: price is only half of land strategy. Rights are the other half.

## Roads and Travel: Distance That Means Something

Roads are charted by algorithm along the path of least resistance — avoiding dense resources, mountain obstructions, and natural barriers — and only the largest landholdings qualify for roads leading to them, decided once when village centers are fixed. A delightful side effect: because roads favor low-fertility ground, owners of "bad" land often watch its value rise when a road runs through it.

Roads grant a tiered walking-speed bonus (5% at T1 scaling down to 3% at T8 — up to 30% total) and are somewhat safer to travel — though roads that stay too safe for too long will attract spawning mobs. Villages and landowners can post road-building quests, and smaller plots may lay modest dirt roads.

Travel itself is calibrated to feel like a journey without becoming a chore: villages sit roughly 7–10 minutes' walk apart with obstacles considered. Quests generally return goods to the issuing city, and villages hand cargo down the line so logistics players can carry it further — long-haul transport is a genuine career. Later improvements bring boats, horses, and prize-awarded waypoints. To increase the games excitement and to reduce reliance on bots, moving items far away should be a logistics puzzle as opposed to a repetitive task. City bound caravans and boats will bulk transfer most of the goods which creates the rich gameplay of allegiance, logistics and diplomacy. Initially towns communicate via scouts and carrier pidgeons. The game launches as a 2.5D overhead world, with graphical ambitions scaling with funding.

## Stamped Coins and the Trading Floor

BET's currency has geography. When copper, silver, or gold is spent with a guild, the guild smelts and stamps it with their mark. Stamped coins differ in taxes, crafting bonuses, discounts, redemption guarantees, and smelting costs — so *where* your money has been matters. All towns share one unified orderbook at the trading houses, where players trade coin against coin and arbitrage the differences; when there are no bids, smelting fees apply. Cities manage their own coin allegiance like little central banks — buying their stamp back when supply runs low, holding tranches when it runs high.

Alongside the coins, the trading floor lists **shares in village buildings**, purchasable with in-game coin and paying dividends from guild and village profits. It's a stock market inside the game, denominated entirely in game currency.

## PvP, Karma, and Consequences

BET does not fence players in with PvP toggles. It uses something better: memory.

Attack whoever you want — but cities remember betrayal. Fight against your own guild or its neighbors and you risk being banned from spawning there for a long time, with penalties escalating the more cities you betray. Your reputation decays back to neutral slowly — and remember, your gear is decaying while you wait. Rebel villages will usually take anyone regardless of karma, but preferred spawn treatment goes to those who don't sow discord. Push it to the limit and you're deposited on **Alcatraz Island**, and the only way back into the game is to escape it.

The world offers tools for the peaceful, too: defensive outposts that rain arrows and spells on bandits (protection may favor toll-payers, letting safe routes emerge as a service), and special protective items granting temporary immunity from trolling. Monsters are placed strategically and occasionally *escape* their zones to flood high-traffic areas — ensuring no one wins BET through mindless repetition. The intent throughout: every consequence feels natural, never like a forced rule. It's a true free-for-all with a conscience.

## Public Land, Quest Land, and Crowds

Unsold land is not dead land. It's the wild — more chaotic, unminable (you're too busy fighting), and lootable in PvP. Some of it converts permanently into **quest land** devoted to creative events and leveling.

Behind the scenes, an elegant crowd system keeps mass play fun: players see only a limited number of competing parties at once, big events split into parallel instances sized to the crowd, and spawning favors placing you near other humans (karma permitting) to keep the world social. Resources, however, are *never* instanced — they're genuinely scarce and first-come — with one courtesy: a resource about to run out appears unavailable to everyone but the player already working it. Some quests spawn only for their assigned player or party, making certain adventures truly yours.

Dungeons round out the exploration layer: some placed in advance, others discovered during digs — a flexible system that allows secret areas, later additions, and strategic placement that draws players into underused corners of the map.

## Combat: Fast, Skillful, Expressive

Combat aims well beyond slash-and-bash. The design pairs WSADQZXC-style keys with mouse clicks: key presses precede or combine with clicks to produce directional strikes, guided high or low shots with a bow, parries, blocks, dodges, ducks, jumps — even fencing exchanges. The scroll wheel swaps primary and secondary skills mid-fight. The same timing-and-input expressiveness extends to spellcasting, hand-to-hand, and even mining and foraging technique. The format stays simple and fast-paced, but mastery is real and visible.

## The Settlement Race: Where Everything Converges

Everything above funnels into BET's signature drama, described fully in the Presale and Settlement chapter: landowners spend in-game resources on settlers, muster escorts (or attempt stealth — perhaps in a disguise, from a cheap mustache-and-nose up to expensive near-perfect player mimicry), and run deeds through monster-guarded, pirate-infested territory to claim the high-tier frontier — and with it, greater weight in the game's sales distribution.

\`\`\`flow
title: How daily gameplay becomes economic power
Gather & Craft :: Work the land, take jobs, craft goods, trade at the villages
Accumulate :: Convert effort into resources — the only currency that buys settlers
Mount the Expedition :: Hire escorts or go stealth; plan the route through hostile ground
Claim the Deed :: Survey the perimeter, then carry the deed back to a city alive
Rise :: New land means more token weight, more building, more fortune, more sales share
loop: Stronger position funds bigger expeditions — the race compounds
\`\`\`

## Why Money Keeps Moving

Finally, a design summary worth appreciating: BET is honest about needing spending sinks, and it has made all of them fun. Fires for cooking, potions and consumables, item crafting across all eight tiers, repairs, structure upgrades, settler purchases, guild coin discounts, natural disasters that damage buildings (and, for the truly fortunate, NFTs that can steer the weather), thieves punishing idle wealth, gambling, PvP loot, and the endless call of fortune-raising construction. Leaderboards track it all.

Every coin spent is another player's income. That is the whole game, and it is why it works.
`;
