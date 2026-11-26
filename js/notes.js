// Notes live in data/sections.json: append { "t": "Title", "h": "path.html" } to a section.
fetch('./data/sections.json')
	.then(r => r.json())
	.then(init)
	.catch(err => { console.error(err); document.getElementById('empty').textContent = 'Failed to load notes. If you opened this file directly, serve it over http (python3 -m http.server).'; document.getElementById('empty').hidden = false; });

function init(SECTIONS) {

const root = document.getElementById('sections');
const nav = document.getElementById('sections-nav');
const empty = document.getElementById('empty');
const search = document.getElementById('search');

function el(tag, attrs, text) {
	const e = document.createElement(tag);
	Object.entries(attrs || {}).forEach(([k, v]) => e.setAttribute(k, v));
	if (text) e.textContent = text;
	return e;
}

const rendered = SECTIONS.map(s => {
	const sec = el('section', { id: s.id, class: 'mb-4' });
	sec.appendChild(el('h2', { class: 'h5 section-title' }, s.title));
	const grid = el('div', { class: 'note-grid' });
	const links = s.items.map(i => {
		const a = el('a', { class: 'note-link', href: './' + i.h }, i.t);
		grid.appendChild(a);
		return a;
	});
	sec.appendChild(grid);
	root.appendChild(sec);
	nav.appendChild(el('a', { class: 'btn btn-sm btn-light border', href: '#' + s.id }, s.title));
	return { sec, links };
});

document.getElementById('count').textContent = SECTIONS.reduce((n, s) => n + s.items.length, 0);

search.addEventListener('input', () => {
	const q = search.value.trim().toLowerCase();
	let shown = 0;
	rendered.forEach(({ sec, links }) => {
		let any = false;
		links.forEach(a => {
			const hit = !q || a.textContent.toLowerCase().includes(q);
			a.hidden = !hit;
			any = any || hit;
			if (hit) shown++;
		});
		sec.hidden = !any;
	});
	empty.hidden = shown > 0;
});
}
