// Readability helpers for note view pages.
(function () {
	const container = document.querySelector('body > .container');
	const page = container && container.querySelector(':scope > .row');
	if (!page) return;

	function el(tag, attrs, text) {
		const e = document.createElement(tag);
		Object.entries(attrs || {}).forEach(([k, v]) => e.setAttribute(k, v));
		if (text) e.textContent = text;
		return e;
	}

	// Strip the HTML source indentation from code blocks
	page.querySelectorAll('pre').forEach(pre => {
		if (pre.querySelector('svg')) { pre.classList.add('view-diagram'); return; }
		if (pre.querySelector('div')) return;
		const lines = pre.textContent.split('\n').filter(l => l.trim());
		if (!lines.length) { pre.classList.add('view-empty'); return; }
		const indent = Math.min(...lines.map(l => l.match(/^[ \t]*/)[0].length));

		const walker = document.createTreeWalker(pre, NodeFilter.SHOW_TEXT);
		const nodes = [];
		while (walker.nextNode()) nodes.push(walker.currentNode);

		let toStrip = indent;
		nodes.forEach(node => {
			let out = '';
			for (const ch of node.data) {
				if (toStrip && (ch === ' ' || ch === '\t')) { toStrip--; continue; }
				toStrip = ch === '\n' ? indent : 0;
				out += ch;
			}
			node.data = out;
		});
		if (nodes.length) {
			nodes[0].data = nodes[0].data.replace(/^(\s*\n)+/, '');
			nodes[nodes.length - 1].data = nodes[nodes.length - 1].data.trimEnd();
		}
	});

	// Hide blocks that have no content
	page.querySelectorAll('blockquote, code').forEach(b => {
		if (!b.textContent.trim() && !b.querySelector('img, svg')) b.classList.add('view-empty');
	});

	// Let the chart scale down on narrow screens
	page.querySelectorAll('svg[width][height]:not([viewBox])').forEach(svg => {
		svg.setAttribute('viewBox', '0 0 ' + parseFloat(svg.getAttribute('width')) + ' ' + parseFloat(svg.getAttribute('height')));
	});

	// Use the page heading as the tab title
	const h1 = page.querySelector('h1');
	if (h1 && (!document.title || document.title === 'Book')) {
		document.title = h1.textContent.trim().replace(/\s+/g, ' ') + ' | Book';
	}

	if (!container.querySelector('.site-home-link, .view-back')) {
		container.insertBefore(el('a', { class: 'view-back', href: '../index.html' }, '← All notes'), page);
	}

	// Contents list for longer pages
	const headings = [...page.querySelectorAll('h2')].filter(h => h.textContent.trim());
	if (headings.length >= 3) {
		const toc = el('details', { class: 'view-toc', open: '' });
		toc.appendChild(el('summary', {}, 'Contents'));
		const list = el('ul');
		headings.forEach((h, i) => {
			if (!h.id) h.id = 'section-' + (i + 1);
			const li = el('li');
			li.appendChild(el('a', { href: '#' + h.id }, h.textContent.trim()));
			list.appendChild(li);
		});
		toc.appendChild(list);
		const title = h1 && [...page.children].find(c => c.contains(h1));
		page.insertBefore(toc, title ? title.nextSibling : page.firstChild);
	}

	// Back-to-top button
	const top = el('button', { type: 'button', class: 'view-top', 'aria-label': 'Back to top', hidden: '' }, '↑');
	top.addEventListener('click', () => window.scrollTo({ top: 0 }));
	document.body.appendChild(top);
	addEventListener('scroll', () => { top.hidden = scrollY < 500; }, { passive: true });
})();
