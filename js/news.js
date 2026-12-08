document.querySelectorAll("[data-published]").forEach((element) => {
  const publishedValue = element.dataset.published;
  const publishedDate = new Date(publishedValue + "T00:00:00");

  if (Number.isNaN(publishedDate.getTime())) {
    return;
  }

  const today = new Date();
  const currentDate = new Date(
    today.getFullYear(),
    today.getMonth(),
    today.getDate()
  );

  const dayDifference = Math.floor(
    (currentDate - publishedDate) / 86400000
  );

  if (dayDifference <= 0) {
    element.textContent = "Today";
    return;
  }

  if (dayDifference === 1) {
    element.textContent = "Yesterday";
    return;
  }

  element.textContent = dayDifference + " days ago";
});

const subscribeForm = document.getElementById("subscribeForm");
const newsletterEmail = document.getElementById("newsletterEmail");
const newsletterExtra = document.getElementById("newsletterExtra");
const newsletterButton = document.getElementById("newsletterButton");
const formMessage = document.getElementById("formMessage");
const focusEmailLinks = document.querySelectorAll("[data-focus-email='true']");

function hideNewsletterMessage() {
  if (!formMessage) {
    return;
  }

  formMessage.textContent = "";
  formMessage.style.display = "none";
}

function showNewsletterMessage(message) {
  if (!formMessage) {
    return;
  }

  formMessage.style.display = "block";
  formMessage.textContent = message;
}

hideNewsletterMessage();

focusEmailLinks.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.preventDefault();

    const signupSection = document.getElementById("signup");

    if (signupSection) {
      signupSection.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    window.setTimeout(() => {
      newsletterEmail.focus({ preventScroll: true });
    }, 250);
  });
});

subscribeForm.addEventListener("submit", async (event) => {
  event.preventDefault();

  const email = newsletterEmail.value.trim();

  if (!email) {
    showNewsletterMessage("Please enter your email address.");
    newsletterButton.textContent = "Join Betlands News";
    return;
  }

  newsletterButton.disabled = true;
  hideNewsletterMessage();

  try {
    const response = await fetch("../subscribe.php", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        email: email,
        bl_hp_9f3k: newsletterExtra.value
      })
    });

    const result = await response.json();

    if (!response.ok || !result.success) {
      throw new Error(result.message || "Something went wrong.");
    }

    newsletterEmail.value = "";
    newsletterButton.textContent = "Welcome to Betlands!";
    newsletterButton.disabled = false;
  } catch (error) {
    newsletterButton.disabled = false;
    newsletterButton.textContent = "Join Betlands News";
    showNewsletterMessage(error.message || "Unable to subscribe right now. Please try again shortly.");
  }
});

/* ---------------------------
  INLINE BULLETIN READER
--------------------------- */

const BULLETIN_CONTENT = {
  "welcome": {
    title: "Welcome to BetLands",
    titleClass: "is-welcome-title",
        body: `
      <p>For more than three (3) years, we've been building toward one idea: a world you can actually own a piece of, without needing a small fortune to get in the door.</p>

      <p>BetLands is a browser-based MMORPG where land isn't just scenery &mdash; it's the foundation of everything you build, craft, and gather. And unlike the last wave of land trading games that priced ownership out of reach for everyday players, we're opening the map with parcels starting at just $15, with genuinely limited supply.</p>

      <p>The land sale itself will also unfold differently. We begin with the largest parcels, giving early owners the ability to subdivide them into smaller plots before the next phase of the sale opens. This gives ownership a role in how the map gradually takes shape instead of releasing every parcel at once.</p>

      <h4>A world built on land, not hype</h4>

      <p>Every BetLands parcel is a real plot in a game world, and a working part of the game's economy. Land is where resources get gathered and put to use &mdash; where paper gets pressed for spellbooks, where lumber becomes part of a much deeper crafting system, and where the game's skill trees actually come alive.</p>

      <p>And progression doesn't make earlier lands obsolete. Higher-tier crafting is designed to keep requiring resources from the tiers that came before it, meaning a T1 resource can still play an important role in a T8 economy. As the world expands, earlier lands remain part of the supply chain instead of simply being left behind.</p>

      <p>Land ownership also comes with a role in shaping the world around you: landowners can post quests, inviting free-to-play adventurers onto their turf to gather resources, transport, craft, and earn their own rewards in the process. It's a living economy, not just a static deed.</p>

      <h4>Land sale &mdash; Simple funding model</h4>

      <p>We're funding BetLands through land sales rather than a separate premium currency system. That keeps the launch plan straightforward and lets us focus on building the game first. The goal is a living world where rewards come from playing, not from speculation.</p>

      <h4>Free to play, grow with the world</h4>

      <p>You can play BetLands entirely free unless you would rather compete for high tiered land&mdash; this gives full access to the core world, crafting systems and skill progression. After that, you can continue playing for free, while a small subscription unlocks the next islands, higher-tier content and new zones as the world expands. Those new islands come with something more than stronger resources and tougher enemies: they come with land that hasn't been claimed yet.</p>

      <p>And reaching those new islands comes with a race of its own. Before players can claim T4 through T8 land, they must earn enough through the game to acquire a settler and unlock access to those territories. The first players to arrive get the first choice among available parcels, turning expansion into a genuine competition for the best locations while preventing higher-tier land from becoming simply another pay-to-win shortcut.</p>

      <p>Higher tiers are worth the climb. These lands unlock resources and encounters you won't find anywhere else &mdash; rare tools and technology that boost gathering speed and carry capacity, tougher monsters that push your leveling further and faster, and unique rewards tied to what you build and discover there. It's a new layer of gameplay, not just new scenery.</p>

      <h4>Built for browsers</h4>

      <p>BetLands is designed to stay fast and playable in a browser tab, with simple systems for land, crafting, gathering and combat.</p>

      <h4>Built lean, built smart</h4>

      <p>We're building BetLands lean, with a heavy assist from AI tooling &mdash; including AI-assisted systems handling resource balancing and game logic alongside our own development work. It keeps development efficient, reduces unnecessary costs and allows us to concentrate on what matters most: building a richer, more responsive and more ambitious game world for a new generation of players.</p>

      <h4>What's next</h4>

      <p>Lands and the core MMORPG are just the start. Down the road, we're exploring guild systems, new zones, raids and a strategy card game that will push the BetLands universe beyond the map itself.</p>

      <h4>Join us early</h4>

      <p>Secure your stake before the borders are drawn. We are opening land sales in strict, limited rounds. By getting in early, you aren't just buying property &mdash; you are claiming your foundational territory in a world shaped entirely by the players, establishing a permanent anchor that generates enduring game resources production as the living landscape grows around it.</p>

      <p>Welcome to BetLands. Let's build it together.</p>
    ` 
  },
  "roadmap": {
    
    title: "Betlands Roadmap",
    meta: "How the world gets built",
    body: `
      <ul>
        <li><strong>Phase 1 &mdash; Build the Community.</strong> Expand marketing, grow the BetLands community and introduce Betlands world to our players and future landowners ahead of the sale.</li>
        <li><strong>Phase 2 &mdash; Map upload on the website </strong> BetLands map is mostly done. Land boundaries, prices, resources production output, villages and key locations are set and all is needed is further reviews to ensure that the map is properly balanced</li>
        <li><strong>Phase 3 &mdash; Accounts &amp; Game Services.</strong> Launch player accounts, land records and the game systems required to securely support online land purchases and ownership.</li>
        <li><strong>Phase 3-4 &mdash; Land Sale.</strong> The first rounds finance development and set the world map before the rest of the economy comes alive.</li>
        <li><strong>Phase 3-4 &mdash; Demo version.</strong> We will ship a demo so players can feel the game before the full launch cycle is complete.</li>
        <li><strong>Phase 5 &mdash; Expanded Progression Systems.</strong> Add new rewards, progression layers and world events for landowners and players alike.</li>
      </ul>
      
    `
  },
  "patch-notes": {
    
    title: "Patch Notes",
    meta: "Website, map and economy tuning",
    body: `
      <h4>Website build</h4>
      <ul>
        <li><strong>Website structure updated.</strong> We worked on building the site so the news, homepage and bulletin flow feel clearer and easier to follow.</li>
        <li><strong>Mobile layout fixed.</strong> The news page now includes proper bulletin controls on mobile, please report any bugs</li>
      </ul>

      <h4>Map &amp; balance</h4>
      <ul>
        <li><strong>Map balancing reviewed.</strong> We worked on the map so land placement, subdivisions and progression stay balanced as the world expands.</li>
        <li><strong>Land and resource pricing tuned.</strong> Prices are being shaped so land values and resource output stay consistent with the economy.</li>
        <li><strong>Game balance improved.</strong> The economy, land tiers and resource flow are currently being adjusted.</li>
      </ul>

      <h4>Ongoing work</h4>
      <ul>
        <li><strong>Marketing preparation.</strong> Building the community and getting BetLands ready for launch.</li>
        <li><strong>Account creation.</strong> Setting up player accounts and the systems needed for ownership and progression.</li>
        <li><strong>Map upload.</strong> Finalizing the world map so land placement, prices and resource output stay balanced.</li>
        <li><strong>Land sale.</strong> Preparing the first rounds of land sales for the world.</li>
        <li><strong>Game demo.</strong> Getting the playable demo ready so players can test the game early.</li>
      </ul>

    `
  },
  "land-sale": {
    eyebrow: "Featured Sale",
    title: "Land Sale — Be Ready",
    meta: "Why lands matters first",
    body: `
      <p>The land sale is where the BetLands world begins.</p>
<ul>    
        <li><strong>A 690 × 690 map :</strong> The BetLands map spans 690 × 690 plots (Map Coming soon)</li>        
        <li><strong>10,000,000 USD :</strong> with approximately 10,000,000 USD in total land sales</li>
        <li><strong>Lands Subdivisions : </strong> Early owners who divide larger parcels help fund Betlands while participating into new sales opportunities</li>
        <li><strong>Biggest parcels goes first : </strong> The first rounds will offer the largest parcels, letting early owners have the first picks and bring those smaller parcels back to the market.</li>
        <li><strong>Lands becomes available in phases : </strong> Each phase will give early owners time to market their subdivided parcels before the next phase of the sale begins.</li>
        <li><strong>Land production :</strong> Each land will also produce game resources, helping power the Betlands world</li>
              </ul>
    `
  },
  "free-to-play": {
    eyebrow: "Featured Gameplay",
    title: "Free-to-Play MMORPG (Coming Soon)",
    meta: "Enter for free. Build your own path.",
    body: `
      <h4>Enter for free. Build your own path.</h4>

      <p>BetLands is designed so you don't need land to matter in the world. Start as a free player, explore the map, gather resources, carry valuable goods between towns, take jobs posted by landowners, craft equipment, hunt monsters, discover dungeons and compete for rewards. Landowners themselves help create work for other players by posting gathering and delivery jobs throughout the world.</p>

      <h4>No classes, build your own way</h4>

      <p>There are no predetermined character classes deciding who you have to become. Develop the stats and professions you want, meet the requirements for the equipment you want to wield, and shape your character around the way you actually play. Combat progression is built around attributes such as strength, dexterity, intelligence, vitality, wisdom and fortune while gathering, crafting, construction and all other professions level independently.</p>

      <h4>Choose your role in the world</h4>

      <p>Become a miner, lumberjack, craftsman, farmer, fisherman, pirate, merchant, transporter, warrior &mdash; or mix them together. Join guilds, take quests, fight bosses, explore hidden dungeons and compete for rare drops, gear and other in-game rewards as the world grows alongside the land owners. The further you push your character, the more ways you discover to play, compete and help transform the world around you.</p>

      <h4>Game screenshots and videos</h4>
      <p>We will soon provide detailed screenshots and videos from the game, showing the gameplay and the world map.</p>
    `
  }
};

const bulletinTriggers = document.querySelectorAll("[data-bulletin-trigger='true']");
const heroBulletinReader = document.getElementById("heroBulletinReader");
const heroBulletinReaderImage = document.getElementById("heroBulletinReaderImage");
const heroBulletinReaderEyebrow = document.getElementById("heroBulletinReaderEyebrow");
const heroBulletinReaderTitle = document.getElementById("heroBulletinReaderTitle");
const heroBulletinReaderMeta = document.getElementById("heroBulletinReaderMeta");
const heroBulletinReaderBody = document.getElementById("heroBulletinReaderBody");
const heroBulletinReaderClose = document.getElementById("heroBulletinReaderClose");
const feedGrid = document.querySelector(".feed-grid");
const sideStack = document.querySelector(".side-stack");
let openBulletinCard = null;
let openHeroTrigger = null;
let openHeroGrid = null;
let openHeroSidebarParent = null;
let openHeroSidebarNextSibling = null;

function openBulletin(key, triggerElement) {
  const content = BULLETIN_CONTENT[key];
  const triggerCard = triggerElement?.closest(".news-card, .bulletin-trigger");
  const targetCard = triggerElement?.closest(".news-card") || triggerCard || document.querySelector(`.news-card[data-bulletin="${key}"]`);

  if (!targetCard || !content) {
    return;
  }

  if (openBulletinCard === targetCard) {
    closeBulletin();
    return;
  }

  if (openBulletinCard) {
    closeBulletin();
  }

  const isHeroBulletin = targetCard.classList.contains("bulletin-trigger") || targetCard.classList.contains("feature-panel") || targetCard.classList.contains("feature-panel--tall");
  const expander = isHeroBulletin ? heroBulletinReader : targetCard.querySelector(".news-card-expander");
  const expanderEyebrow = isHeroBulletin ? heroBulletinReaderEyebrow : targetCard.querySelector(".news-card-expander-eyebrow");
  const expanderTitle = isHeroBulletin ? heroBulletinReaderTitle : targetCard.querySelector(".news-card-expander-title");
  const expanderMeta = isHeroBulletin ? heroBulletinReaderMeta : targetCard.querySelector(".news-card-expander-meta");
  const expanderBody = isHeroBulletin ? heroBulletinReaderBody : targetCard.querySelector(".news-card-expander-body");
  const expanderToggle = targetCard.querySelector(".news-card-body .news-card-toggle");

  if (!expander || !expanderEyebrow || !expanderTitle || !expanderMeta || !expanderBody) {
    return;
  }

  expanderEyebrow.textContent = content.eyebrow;
  expanderTitle.textContent = content.title;
  expanderTitle.classList.toggle("is-welcome-title", content.titleClass === "is-welcome-title");
  expanderMeta.textContent = content.meta;
  expanderBody.innerHTML = content.body;

  if (isHeroBulletin && heroBulletinReaderImage) {
    const previewImage = targetCard.querySelector("img");

    if (previewImage) {
      heroBulletinReaderImage.src = previewImage.getAttribute("src");
      heroBulletinReaderImage.alt = previewImage.getAttribute("alt") || "BetLands bulletin preview";
    }
  }

  expander.hidden = false;
  targetCard.classList.add("is-expanded");
  targetCard.setAttribute("aria-expanded", "true");
  if (isHeroBulletin && heroBulletinReader) {
    const heroGrid = targetCard.closest(".hero-grid");
    const heroCopy = heroGrid?.querySelector(".hero-copy");
    const heroAside = heroGrid?.querySelector(".hero-aside");

    heroBulletinReader.hidden = false;
    heroBulletinReader.classList.add("is-open");
    if (heroGrid) {
      heroGrid.classList.add("is-feature-open");
    }
    if (feedGrid) {
      feedGrid.classList.add("has-expanded-bulletin");
    }
    if (heroGrid && heroCopy && heroAside && sideStack) {
      if (!openHeroSidebarParent) {
        openHeroSidebarParent = sideStack.parentElement;
        openHeroSidebarNextSibling = sideStack.nextSibling;
      }

      sideStack.style.visibility = "hidden";
      heroGrid.appendChild(sideStack);
      openHeroGrid = heroGrid;

      setTimeout(() => {
        if (!openHeroGrid || !openHeroGrid.classList.contains("is-feature-open")) {
          return;
        }

        const heroAsideHeight = Math.ceil(heroAside.getBoundingClientRect().height || 0);
        const sideStackHeight = Math.ceil(sideStack.getBoundingClientRect().height || 0);
        const rowHeight = Math.max(heroAsideHeight, sideStackHeight, 0);

        heroGrid.style.setProperty("--hero-open-row-height", `${rowHeight}px`);
        sideStack.style.visibility = "visible";
      }, 0);
    }
    openHeroTrigger = targetCard;
    openHeroTrigger.classList.add("is-hidden-while-open");
    openHeroTrigger.hidden = true;
    openHeroTrigger.style.display = "none";
    openHeroTrigger.setAttribute("aria-hidden", "true");
  } else if (feedGrid) {
    feedGrid.classList.add("has-expanded-bulletin");
  }

  if (expanderToggle) {
    expanderToggle.hidden = true;
    expanderToggle.setAttribute("aria-hidden", "true");
  }

  openBulletinCard = targetCard;

  if (window.matchMedia("(max-width: 760px)").matches) {
    window.setTimeout(() => {
      targetCard.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 0);
  }
}

function closeBulletin() {
  if (!openBulletinCard) {
    return;
  }

  const isHeroBulletin = openBulletinCard.classList.contains("bulletin-trigger") || openBulletinCard.classList.contains("feature-panel") || openBulletinCard.classList.contains("feature-panel--tall");
  const expander = isHeroBulletin ? heroBulletinReader : openBulletinCard.querySelector(".news-card-expander");

  if (expander) {
    expander.hidden = true;
    expander.classList.remove("is-open");
  }

  const toggleButton = openBulletinCard.querySelector(".news-card-body .news-card-toggle");

  if (toggleButton) {
    toggleButton.hidden = false;
    toggleButton.removeAttribute("aria-hidden");
  }

  openBulletinCard.classList.remove("is-expanded");
  openBulletinCard.removeAttribute("aria-expanded");
  if (isHeroBulletin && heroBulletinReader) {
    heroBulletinReader.classList.remove("is-open");
    if (openHeroGrid) {
      openHeroGrid.classList.remove("is-feature-open");
      openHeroGrid.style.removeProperty("--hero-open-row-height");
      openHeroGrid = null;
    }
    if (sideStack && openHeroSidebarParent) {
      sideStack.style.visibility = "visible";
      openHeroSidebarParent.insertBefore(sideStack, openHeroSidebarNextSibling);
      openHeroSidebarParent = null;
      openHeroSidebarNextSibling = null;
    }
    if (openHeroTrigger) {
      openHeroTrigger.classList.remove("is-hidden-while-open");
      openHeroTrigger.hidden = false;
      openHeroTrigger.style.display = "";
      openHeroTrigger.removeAttribute("aria-hidden");
      openHeroTrigger = null;
    }
    if (feedGrid) {
      feedGrid.classList.remove("has-expanded-bulletin");
    }
  } else if (feedGrid) {
    feedGrid.classList.remove("has-expanded-bulletin");
  }

  openBulletinCard = null;
}

bulletinTriggers.forEach((element) => {
  element.addEventListener("click", () => {
    const triggerCard = element.closest(".news-card, .feature-panel, .feature-panel--tall");

    if (openBulletinCard && openBulletinCard === triggerCard) {
      closeBulletin();
      return;
    }

    openBulletin(element.dataset.bulletin, element);
  });
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && openBulletinCard) {
    closeBulletin();
  }
});

if (heroBulletinReaderClose) {
  heroBulletinReaderClose.addEventListener("click", closeBulletin);
}
