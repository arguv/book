(function () {
    var btn = document.getElementById('toTop');
    if (!btn) return;
    function toggle() { btn.classList.toggle('show', window.pageYOffset > 400); }
    window.addEventListener('scroll', toggle, { passive: true });
    btn.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });
    toggle();
})();
