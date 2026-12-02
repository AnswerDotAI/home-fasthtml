const links = new Map([...document.querySelectorAll('.page-side nav:not(.categories-nav) a[href^="#"]')].map(a => [a.getAttribute('href').slice(1), a]));
const io = new IntersectionObserver(es => es.forEach(e => {
    if (!e.isIntersecting) return;
    links.forEach(a => a.removeAttribute('aria-current'));
    links.get(e.target.id).setAttribute('aria-current', 'location');
}), {rootMargin: '0px 0px -70% 0px'});
document.querySelectorAll('main :is(h1,h2,h3,h4,h5,h6)[id]').forEach(h => { if (links.has(h.id)) io.observe(h); });

document.addEventListener('click', e => {
    const b = e.target.closest('.vm-copy');
    if (!b) return;
    navigator.clipboard.writeText(b.parentElement.querySelector('code').textContent);
    b.textContent = 'Copied';
    setTimeout(() => b.textContent = 'Copy', 1200);
});

const compact = matchMedia('(width <= 72rem)');
const panels = document.querySelectorAll('.header-nav, .page-layout > details, .page-side > details');
const setNavigation = () => panels.forEach(panel => {
    if (!compact.matches || !panel.contains(document.activeElement)) panel.open = !compact.matches;
});
compact.addEventListener('change', setNavigation);
setNavigation();

// On wide screens the side panel folds to its heading while a margin note passes the height it takes up when open
const notes = document.querySelectorAll('.page-layout:not(.custom-layout) > main > .margin-group > .margin-notes');
const side = document.querySelector('.page-side'), sidePanel = side?.querySelector(':scope > details');
let openHeight = 0, noteUnder;
const yieldToNotes = () => {
    if (compact.matches) return;
    const box = side.getBoundingClientRect();
    if (sidePanel.open) openHeight = box.height;
    const under = [...notes].some(n => { const r = n.getBoundingClientRect(); return r.bottom > box.top && r.top < box.top + openHeight; });
    if (under !== noteUnder) sidePanel.open = !(noteUnder = under);
};
if (notes.length && sidePanel) {
    addEventListener('scroll', yieldToNotes, {passive: true});
    addEventListener('resize', yieldToNotes);
    compact.addEventListener('change', () => { noteUnder = undefined; yieldToNotes(); }); // after `setNavigation` reopens the panel
    yieldToNotes();
}

const filterCategories = () => {
    const raw = (location.hash || '').match(/^#category=(.*)$/);
    const cat = raw ? decodeURIComponent(raw[1]).trim().toLowerCase() : '';
    const cards = document.querySelectorAll('.listing-card');
    if (!cards.length) return;
    cards.forEach(c => {
        const cats = (c.dataset.categories || '').toLowerCase();
        const match = !cat || cats.includes('|' + cat + '|');
        c.style.display = match ? '' : 'none';
    });
    document.querySelectorAll('.categories-nav a').forEach(a => {
        const href = a.getAttribute('href') || '';
        const target = decodeURIComponent(href.replace(/^#category=/, '')).trim().toLowerCase();
        if (cat === target || (!cat && target === '')) a.setAttribute('aria-current', 'true');
        else a.removeAttribute('aria-current');
    });
};
window.addEventListener('hashchange', filterCategories);
filterCategories();

document.querySelectorAll('.panel-tabset').forEach(set => {
    const first = set.querySelector(':scope > :is(h1,h2,h3,h4,h5,h6)');
    if (!first) return;
    const headings = [...set.children].filter(el => el.tagName === first.tagName);
    const list = document.createElement('div');
    list.className = 'tab-buttons';
    first.before(list);
    const entries = headings.map((heading, i) => {
        const button = document.createElement('button');
        button.type = 'button';
        button.textContent = heading.textContent;
        const panel = document.createElement('div');
        panel.className = 'tab-panel';
        heading.classList.add('tab-title');
        heading.before(panel);
        panel.append(heading);
        while (panel.nextSibling && panel.nextSibling !== headings[i + 1]) panel.append(panel.nextSibling);
        list.append(button);
        return {button, panel};
    });
    const select = i => entries.forEach(({button, panel}, j) => {
        button.setAttribute('aria-pressed', i === j);
        panel.hidden = i !== j;
    });
    entries.forEach(({button}, i) => button.addEventListener('click', () => select(i)));
    select(0);
});

document.querySelectorAll('main[prose] h1[id], main[prose] h2[id], main[prose] h3[id], main[prose] h4[id]').forEach(h => {
    if (h.closest('details') || h.querySelector(':scope > a.h-anchor')) return;
    const a = document.createElement('a');
    a.className = 'h-anchor';
    a.href = '#' + h.id;
    a.setAttribute('aria-label', 'Link to this section');
    a.textContent = '#';
    h.appendChild(a);
});
