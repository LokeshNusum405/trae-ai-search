/**
 * NeuralSearch — AI-Powered Search Engine
 * script.js  |  Built with TRAE  |  HackPrix Build Challenge
 */

// ── State ──
let allResults = [];
let currentFilter = 'all';
let currentQuery = '';

// ── DOM refs ──
const input = document.getElementById('searchInput');
const suggestBox = document.getElementById('suggestionsBox');

// ── Autocomplete suggestions ──
const SUGGESTIONS = [
  'Artificial Intelligence history', 'Machine learning algorithms',
  'Neural networks deep learning', 'Quantum computing breakthroughs',
  'Space exploration Mars missions', 'Climate change solutions',
  'Blockchain technology explained', 'CRISPR gene editing',
  'JavaScript frameworks 2024', 'Python programming language',
  'Black hole discovery', 'Electric vehicles future',
];

input.addEventListener('input', () => {
  const v = input.value.trim().toLowerCase();
  if (!v) { suggestBox.classList.remove('show'); return; }
  const hits = SUGGESTIONS.filter(s => s.toLowerCase().includes(v)).slice(0, 5);
  if (!hits.length) { suggestBox.classList.remove('show'); return; }
  suggestBox.innerHTML = hits.map(h => `
    <div class="suggestion-item" onclick="setAndSearch('${h}')">
      <span class="s-icon">🔍</span> ${h}
      <span class="s-type">suggested</span>
    </div>`).join('');
  suggestBox.classList.add('show');
});

input.addEventListener('keydown', e => { if (e.key === 'Enter') doSearch(); });

document.addEventListener('click', e => {
  if (!document.getElementById('searchBox').contains(e.target))
    suggestBox.classList.remove('show');
});

// ── Set query and trigger search ──
function setAndSearch(q) {
  input.value = q;
  suggestBox.classList.remove('show');
  doSearch();
}

// ── AI Intent analysis ──
function analyzeIntent(query) {
  const words = query.toLowerCase().split(/\s+/);
  const chips = [];

  const entityWords = ['ai','quantum','mars','earth','python','javascript','bitcoin','covid','nasa','google','tesla'];
  const intentMap = {
    'what': 'Definition', 'how': 'Process', 'why': 'Explanation',
    'best': 'Comparison', 'history': 'Timeline', 'future': 'Forecast'
  };

  words.forEach(w => {
    if (entityWords.some(e => w.includes(e)))
      chips.push({ label: w.charAt(0).toUpperCase() + w.slice(1), type: 'entity', icon: '🏷️' });
  });
  words.forEach(w => {
    if (intentMap[w]) chips.push({ label: intentMap[w], type: 'intent', icon: '🎯' });
  });

  if (words.some(w => ['space','planet','galaxy','orbit','nasa','rocket'].includes(w)))
    chips.push({ label: 'Space Science', type: 'topic', icon: '🚀' });
  if (words.some(w => ['ai','machine','neural','learning','model','llm'].includes(w)))
    chips.push({ label: 'Artificial Intelligence', type: 'topic', icon: '🤖' });
  if (words.some(w => ['code','program','software','developer','api'].includes(w)))
    chips.push({ label: 'Technology', type: 'topic', icon: '💻' });
  if (words.some(w => ['climate','earth','environment','carbon','green'].includes(w)))
    chips.push({ label: 'Environment', type: 'topic', icon: '🌍' });

  if (!chips.length) chips.push({ label: 'General Query', type: 'intent', icon: '🔍' });
  chips.push({ label: query.length > 20 ? 'Complex' : 'Simple', type: 'intent', icon: '📊' });
  return chips.slice(0, 6);
}

// ── Semantic relevance score ──
function scoreResult(title, snippet, query) {
  const q = query.toLowerCase();
  const words = q.split(/\s+/);
  let score = 50;
  const text = (title + ' ' + snippet).toLowerCase();
  words.forEach(w => {
    if (title.toLowerCase().includes(w)) score += 15;
    if (text.includes(w)) score += 5;
  });
  if (title.toLowerCase().includes(q)) score += 20;
  return Math.min(score + Math.floor(Math.random() * 10), 99);
}

// ── Guess content category ──
function guessCategory(title, snippet) {
  const t = (title + snippet).toLowerCase();
  if (/born|died|life|career|american|british|scientist|politician|artist/.test(t)) return 'person';
  if (/city|country|located|region|population|capital|geography/.test(t)) return 'place';
  if (/concept|theory|method|algorithm|technique|approach/.test(t)) return 'concept';
  return 'article';
}

// ── Keyword highlight ──
function highlight(text, query) {
  const words = query.split(/\s+/).filter(w => w.length > 2);
  let out = text;
  words.forEach(w => {
    const re = new RegExp(`(${w})`, 'gi');
    out = out.replace(re, `<mark>$1</mark>`);
  });
  return out;
}

// ── Related searches ──
function genRelated(query) {
  const prefixes = ['What is ', 'How does ', 'Why is ', 'Best examples of ', 'History of '];
  const base = query.split(' ').slice(0, 2).join(' ');
  return prefixes.map(p => p + base);
}

// ── Loading steps animation ──
function animateLoading() {
  const steps = [
    '🔍 Parsing query…',
    '🧠 Detecting intent & entities…',
    '🌐 Fetching knowledge base…',
    '⚡ Ranking by semantic relevance…',
    '✨ Preparing results…'
  ];
  const container = document.getElementById('loadingSteps');
  container.innerHTML = '';
  steps.forEach((s, i) => {
    const el = document.createElement('div');
    el.className = 'loading-step';
    el.textContent = s;
    el.style.animationDelay = `${i * 0.4}s`;
    container.appendChild(el);
  });
}

// ── Category icons ──
function catIcon(cat) {
  return { person: '👤', place: '📍', concept: '💡', article: '📄' }[cat] || '📄';
}

// ── Filter by category ──
function setFilter(f, btn) {
  currentFilter = f;
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  btn.classList.add('active');
  renderResults();
}

// ── Render result cards ──
function renderResults() {
  const grid = document.getElementById('resultsGrid');
  const filtered = currentFilter === 'all'
    ? allResults
    : allResults.filter(r => r.category === currentFilter);

  if (!filtered.length) {
    grid.innerHTML = '';
    document.getElementById('emptyState').classList.add('show');
    return;
  }
  document.getElementById('emptyState').classList.remove('show');

  grid.innerHTML = filtered.map((r, i) => {
    const relClass = r.score >= 80 ? 'rel-high' : r.score >= 60 ? 'rel-med' : 'rel-low';
    return `
      <div class="result-card" style="animation-delay:${i * 0.07}s" onclick="openResult('${encodeURIComponent(r.url)}')">
        <div class="card-top">
          <div class="card-source">
            <div class="source-dot">W</div>
            wikipedia.org
          </div>
          <span class="relevance-badge ${relClass}">${r.score}% match</span>
        </div>
        <div class="card-title">${highlight(r.title, currentQuery)}</div>
        <div class="card-snippet">${highlight(r.snippet, currentQuery)}</div>
        <div class="card-footer">
          <span class="card-tag">${catIcon(r.category)} ${r.category}</span>
          <span class="card-tag">🌐 Open Source</span>
          <div class="relevance-bar-wrap">
            Relevance
            <div class="relevance-bar">
              <div class="relevance-fill" style="width:${r.score}%"></div>
            </div>
          </div>
        </div>
      </div>`;
  }).join('');
}

// ── Open result in new tab ──
function openResult(url) {
  window.open(decodeURIComponent(url), '_blank');
}

// ── Main search function ──
async function doSearch() {
  const q = input.value.trim();
  if (!q) return;
  currentQuery = q;
  currentFilter = 'all';
  suggestBox.classList.remove('show');

  // Dim hero but keep it interactive for re-searching
  const hero = document.getElementById('heroSection');
  hero.style.transition = 'opacity 0.4s, transform 0.4s';
  hero.style.opacity = '0.75';
  hero.style.transform = 'scale(0.99)';
  hero.style.pointerEvents = 'auto';

  // Reset UI panels
  ['statsBar','intentPanel','filterTabs','knowledgeCard','relatedSection','emptyState'].forEach(id => {
    document.getElementById(id).classList.remove('show');
  });
  document.getElementById('resultsGrid').innerHTML = '';
  document.querySelectorAll('.filter-tab').forEach(t => t.classList.remove('active'));
  document.querySelector('.filter-tab').classList.add('active');

  // Show loading
  document.getElementById('loadingArea').classList.add('show');
  animateLoading();

  const t0 = Date.now();

  try {
    const url = `https://en.wikipedia.org/w/api.php?action=query&list=search&srsearch=${encodeURIComponent(q)}&srlimit=10&srprop=snippet|titlesnippet&format=json&origin=*`;
    const res = await fetch(url);
    const data = await res.json();
    const hits = (data.query && data.query.search) || [];

    const elapsed = Date.now() - t0;

    // Mark loading done
    document.querySelectorAll('.loading-step').forEach(el => el.classList.add('done'));
    await new Promise(r => setTimeout(r, 600));
    document.getElementById('loadingArea').classList.remove('show');

    if (!hits.length) {
      document.getElementById('emptyState').classList.add('show');
      return;
    }

    // Build and score results
    allResults = hits.map(h => {
      const clean = h.snippet.replace(/<[^>]+>/g, '');
      return {
        title: h.title,
        snippet: clean,
        score: scoreResult(h.title, clean, q),
        category: guessCategory(h.title, clean),
        url: `https://en.wikipedia.org/wiki/${encodeURIComponent(h.title.replace(/ /g, '_'))}`
      };
    }).sort((a, b) => b.score - a.score);

    const avgRel = Math.round(allResults.reduce((s, r) => s + r.score, 0) / allResults.length);

    // Stats bar
    document.getElementById('statTime').textContent = elapsed;
    document.getElementById('statCount').textContent = allResults.length;
    document.getElementById('statRelevance').textContent = avgRel;
    document.getElementById('statsBar').classList.add('show');

    // AI intent panel
    const chips = analyzeIntent(q);
    document.getElementById('intentGrid').innerHTML = chips.map(c =>
      `<span class="intent-chip chip-${c.type}">${c.icon} ${c.label}</span>`
    ).join('');
    document.getElementById('intentPanel').classList.add('show');

    // Filter tabs
    document.getElementById('filterTabs').classList.add('show');

    // AI Knowledge card — top result
    if (allResults[0]) {
      document.getElementById('kcIcon').textContent = catIcon(allResults[0].category);
      document.getElementById('kcTitle').textContent = allResults[0].title;
      document.getElementById('kcText').textContent = allResults[0].snippet;
      document.getElementById('knowledgeCard').classList.add('show');
    }

    // Render result cards
    renderResults();

    // Related searches
    const related = genRelated(q);
    document.getElementById('relatedGrid').innerHTML = related.map(r =>
      `<span class="related-chip" onclick="setAndSearch('${r}')">🔗 ${r}</span>`
    ).join('');
    document.getElementById('relatedSection').classList.add('show');

  } catch (err) {
    document.getElementById('loadingArea').classList.remove('show');
    document.getElementById('resultsGrid').innerHTML = `
      <div style="text-align:center;padding:60px;color:var(--muted);">
        ⚠️ Search failed. Check your connection and try again.
      </div>`;
  }
}
