document.querySelectorAll('tbody tr').forEach(function (row) {
	var link = row.querySelector('a[href]');
	var iconCell = row.querySelector('th:first-child');
	if (!link || !iconCell || !link.href) return;

	var icon = document.createElement('img');
	var domain = new URL(link.href).hostname;
	icon.className = 'site-icon';
	icon.alt = '';
	icon.loading = 'lazy';
	icon.referrerPolicy = 'no-referrer';
	icon.src = 'https://icons.duckduckgo.com/ip3/' + domain + '.ico';
	icon.onerror = function () { icon.style.visibility = 'hidden'; };
	iconCell.appendChild(icon);
});

(function () {
	var input = document.getElementById('search');
	var noResults = document.getElementById('no-results');
	var rows = document.querySelectorAll('tbody tr');

	function filter() {
		var query = input.value.trim().toLowerCase();
		var found = 0;
		rows.forEach(function (row) {
			var link = row.querySelector('a');
			if (!link) {
				row.hidden = !!query;
				return;
			}
			var text = link.textContent + ' ' + link.hostname;
			var match = !query || text.toLowerCase().indexOf(query) !== -1;
			row.hidden = !match;
			if (match) found++;
		});
		noResults.hidden = found > 0;
	}

	input.addEventListener('input', filter);
	filter();
})();

(function () {
	var current = null;
	document.querySelectorAll('tbody tr').forEach(function (row) {
		if (row.classList.contains('section-row')) {
			current = { count: 0, badge: document.createElement('span') };
			current.badge.className = 'section-count';
			row.querySelector('th').appendChild(current.badge);
		} else if (current && row.querySelector('a[href]')) {
			current.count++;
		}
		if (current) current.badge.textContent = current.count;
	});
})();

(function () {
	var button = document.getElementById('scroll-top');
	if (!button) return;

	function toggle() {
		button.hidden = window.scrollY < 300;
	}

	button.addEventListener('click', function () {
		window.scrollTo({ top: 0, behavior: 'smooth' });
	});
	window.addEventListener('scroll', toggle, { passive: true });
	toggle();
})();
