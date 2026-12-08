const chapters = [
  ['01-overview.js', 'Welcome to BET'],
  ['02-race-gameplay.js', 'Gameplay Deep Dive'],
  ['03-tokenomics.js', 'Tokenomics'],
  ['04-presale-settlement.js', 'Presale and the Settlement Race'],
  ['05-fortune-nfts.js', 'Fortune and NFTs'],
  ['06-architecture-placeholder.js', 'Contract and Data Architecture'],
  ['07-ai-engine.js', 'The AI Production Engine'],
  ['08-peer-to-peer-games.js', 'Peer-to-Peer Games']
];

const article = document.getElementById('article');
const status = document.getElementById('status');
const page = (new URLSearchParams(location.search).get('page') || chapters[0][0]).replace(/\.md$/, '.js');
const chapterIndex = chapters.findIndex(([file]) => file === page);

function chapterLink([file, title]) {
  const link = document.createElement('a');
  link.href = `./reader.html?page=${encodeURIComponent(file)}`;
  link.textContent = title;
  return link;
}

chapters.forEach((chapter, index) => {
  const item = document.createElement('li');
  const link = chapterLink(chapter);
  link.textContent = `${index + 1}. ${chapter[1]}`;
  if (index === chapterIndex) link.setAttribute('aria-current', 'page');
  item.append(link);
  document.getElementById('chapters').append(item);
});

function scrollToSection() {
  try {
    const target = document.getElementById(decodeURIComponent(location.hash.slice(1)));
    if (target && article.contains(target)) target.scrollIntoView();
  } catch {
    // A malformed URL fragment should not prevent reading the document.
  }
}

function addNavigation() {
  const usedIds = new Set(Array.from(document.querySelectorAll('[id]'), node => node.id));
  article.querySelectorAll('h1, h2, h3, h4, h5, h6').forEach(heading => {
    const slug = heading.textContent.toLowerCase().trim()
      .replace(/[^\p{L}\p{N}_\s-]/gu, '').replace(/\s/g, '-') || 'section';
    let id = slug;
    let suffix = 1;
    while (usedIds.has(id)) id = `${slug}-${suffix++}`;
    usedIds.add(id);
    heading.id = id;
    if (!heading.matches('h2, h3')) return;
    const item = document.createElement('li');
    if (heading.matches('h3')) item.className = 'nested';
    const link = document.createElement('a');
    link.href = `#${encodeURIComponent(id)}`;
    link.textContent = heading.textContent;
    item.append(link);
    document.getElementById('toc').append(item);
  });
  document.getElementById('contents').hidden = !document.getElementById('toc').children.length;

  article.querySelectorAll('a[href]').forEach(link => {
    const url = new URL(link.getAttribute('href'), new URL(page, location.href));
    const chapter = chapters.find(([file]) => new URL(file, location.href).pathname === url.pathname);
    if (url.origin === location.origin && chapter) {
      link.href = `${chapterLink(chapter).href}${url.hash}`;
    }
  });

  const pagination = document.getElementById('pagination');
  for (const [index, rel, label] of [
    [chapterIndex - 1, 'prev', '← Previous chapter'],
    [chapterIndex + 1, 'next', 'Next chapter →']
  ]) {
    if (!chapters[index]) continue;
    const link = chapterLink(chapters[index]);
    link.rel = rel;
    const caption = document.createElement('small');
    caption.textContent = label;
    link.prepend(caption);
    pagination.append(link);
  }
  pagination.hidden = false;
}

function renderFlows() {
  // Custom flow diagrams: fenced "flow" code blocks are rendered as a chain of
  // labeled step cards built from plain HTML/CSS, so text is always readable.
  // Syntax (one directive per line):
  //   title: Diagram heading
  //   Step name :: short description of what happens at this step
  //   loop: caption shown on a return arrow back to the first step
  const blocks = Array.from(article.querySelectorAll('pre > code.language-flow'));
  for (const block of blocks) {
    const figure = document.createElement('figure');
    figure.className = 'flow';
    const list = document.createElement('ol');
    list.className = 'flow-steps';
    let loopCaption = null;
    for (const rawLine of block.textContent.split('\n')) {
      const line = rawLine.trim();
      if (!line) continue;
      if (line.startsWith('title:')) {
        const caption = document.createElement('figcaption');
        caption.textContent = line.slice(6).trim();
        figure.append(caption);
        continue;
      }
      if (line.startsWith('loop:')) {
        loopCaption = line.slice(5).trim();
        continue;
      }
      const [name, detail] = line.split('::').map(part => part.trim());
      const item = document.createElement('li');
      const title = document.createElement('strong');
      title.textContent = name;
      item.append(title);
      if (detail) {
        const description = document.createElement('span');
        description.textContent = detail;
        item.append(description);
      }
      list.append(item);
    }
    figure.append(list);
    if (loopCaption) {
      const loop = document.createElement('p');
      loop.className = 'flow-loop';
      loop.textContent = `↺ ${loopCaption}`;
      figure.append(loop);
    }
    block.parentElement.replaceWith(figure);
  }
}

async function loadDocument() {
  if (chapterIndex < 0) {
    status.textContent = 'Document not found. Choose a chapter from the navigation.';
    document.getElementById('source').hidden = true;
    return;
  }
  document.getElementById('source').href = `./${page}`;
  document.title = `${chapters[chapterIndex][1]} — BET Documentation`;
  try {
    const markdown = await new Promise((resolve, reject) => {
      const script = document.createElement('script');
      script.src = `./${page}`;
      script.onload = () => resolve(window.content);
      script.onerror = () => reject(new Error('Document script could not load'));
      document.head.append(script);
    });
    if (typeof markdown !== 'string') throw new Error('Document content missing');
    const [{ marked }, { default: purify }] = await Promise.all([
      import('https://cdn.jsdelivr.net/npm/marked@18.0.14/lib/marked.esm.js'),
      import('https://cdn.jsdelivr.net/npm/dompurify@3.4.16/dist/purify.es.mjs')
    ]);
    article.replaceChildren(purify.sanitize(marked.parse(markdown), {
      USE_PROFILES: { html: true },
      SANITIZE_NAMED_PROPS: true,
      RETURN_DOM_FRAGMENT: true
    }));
    addNavigation();
    renderFlows();
    status.hidden = true;
    scrollToSection();
  } catch {
    status.hidden = false;
    if (typeof window.content === 'string') {
      const source = document.createElement('pre');
      source.textContent = window.content;
      source.style.whiteSpace = 'pre-wrap';
      article.replaceChildren(source);
      status.textContent = 'Formatted view requires an internet connection. Showing the document text instead.';
    } else {
      status.textContent = 'Unable to load this document. Reload or use the document source link above.';
    }
  }
}

window.addEventListener('hashchange', scrollToSection);
loadDocument();
