// Progressive enhancements for the MCP guide. Content and links also work without JS.
(function () {
    'use strict';

    const toc = document.querySelector('.mcp-toc');
    if (toc) toc.open = !window.matchMedia('(max-width: 1040px)').matches;

    const links = Array.from(document.querySelectorAll('.mcp-toc a'));
    const topButton = document.querySelector('.mcp-top');
    if (topButton) {
        topButton.addEventListener('click', () => {
            const title = document.querySelector('h1');
            if (title) {
                title.setAttribute('tabindex', '-1');
                title.focus({ preventScroll: true });
            }
            window.scrollTo({ top: 0 });
        });
    }
    function updateCurrent() {
        if (topButton) topButton.hidden = window.scrollY < 400;
        let current = links[0];
        for (const link of links) {
            const target = document.getElementById(link.hash.slice(1));
            if (target && target.getBoundingClientRect().top <= 120) current = link;
        }
        links.forEach(link => {
            if (link === current) link.setAttribute('aria-current', 'location');
            else link.removeAttribute('aria-current');
        });
    }
    let scheduled = false;
    window.addEventListener('scroll', () => {
        if (scheduled) return;
        scheduled = true;
        window.requestAnimationFrame(() => {
            updateCurrent();
            scheduled = false;
        });
    }, { passive: true });
    window.addEventListener('resize', updateCurrent);
    updateCurrent();

    document.querySelectorAll('.mcp-content table').forEach(table => {
        const wrapper = document.createElement('div');
        wrapper.className = 'mcp-table-wrap';
        wrapper.tabIndex = 0;
        wrapper.setAttribute('role', 'region');
        const section = table.closest('.mcp-section');
        const heading = section && section.querySelector('h2');
        if (heading) wrapper.setAttribute('aria-labelledby', heading.id);
        table.before(wrapper);
        wrapper.appendChild(table);
        if (!table.classList.contains('mcp-interview-table')) {
            const hint = document.createElement('p');
            hint.className = 'mcp-table-hint';
            hint.textContent = 'Scroll horizontally to compare the columns.';
            wrapper.after(hint);
        }
    });

    const status = document.createElement('p');
    status.className = 'mcp-visually-hidden';
    status.setAttribute('role', 'status');
    document.body.appendChild(status);

    document.querySelectorAll('.mcp-content pre').forEach((pre, index) => {
        const code = pre.querySelector('code');
        if (!code) return;
        const language = Array.from(code.classList).find(name => name.startsWith('language-'));
        const labels = { bash: 'Terminal', python: 'Python', json: 'JSON' };
        const label = labels[language && language.slice(9)] || 'Code';
        const wrapper = document.createElement('div');
        wrapper.className = 'mcp-code';
        const bar = document.createElement('div');
        bar.className = 'mcp-code-bar';
        const title = document.createElement('span');
        title.textContent = label;
        bar.appendChild(title);
        if (navigator.clipboard && navigator.clipboard.writeText) {
            const button = document.createElement('button');
            button.type = 'button';
            button.className = 'mcp-copy';
            button.textContent = 'Copy';
            button.setAttribute('aria-label', `Copy ${label} example ${index + 1}`);
            button.addEventListener('click', async () => {
                try {
                    await navigator.clipboard.writeText(code.textContent.trim());
                    button.textContent = 'Copied';
                    status.textContent = `${label} example ${index + 1} copied.`;
                } catch (_) {
                    button.textContent = 'Select code';
                    status.textContent = 'Copy is unavailable. Select the code and copy it manually.';
                }
            });
            bar.appendChild(button);
        }
        pre.before(wrapper);
        wrapper.append(bar, pre);
    });
})();
