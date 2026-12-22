// column3/17.html - Commands page
(function () {

    // Switch between the tabs
    $('#commandTabs a').on('click', function (event) {
        event.preventDefault();
        $(this).tab('show');
    });

    // Show how many commands each tab has, counted from its table rows
    // (group heading rows are not commands, so they are left out)
    $('.command-count').each(function () {
        var paneId = $(this).data('count-for');
        $(this).text($('#' + paneId + ' tbody tr').not('.command-group').length);
    });

    // Each tab has its own search box: hide the rows that match neither
    // the command nor its explanation, and hide a group heading when
    // none of the rows under it match
    $('.command-search').on('input', function () {
        var paneId = $(this).data('search-for');
        var query = $(this).val().trim().toLowerCase();
        var visible = 0;
        var groupRow = null;
        var groupVisible = 0;

        function finishGroup() {
            if (groupRow) {
                groupRow.toggle(groupVisible > 0);
            }
        }

        $('#' + paneId + ' tbody tr').each(function () {
            var row = $(this);

            if (row.hasClass('command-group')) {
                finishGroup();
                groupRow = row;
                groupVisible = 0;
                return;
            }

            var match = row.text().toLowerCase().indexOf(query) !== -1;
            row.toggle(match);
            if (match) {
                visible++;
                groupVisible++;
            }
        });
        finishGroup();

        $('[data-empty-for="' + paneId + '"]').prop('hidden', visible > 0);
    });

    // Scroll-to-top button: appears after scrolling down 300px
    var scrollTopButton = document.getElementById('scroll-top');

    function toggleScrollTop() {
        scrollTopButton.hidden = window.scrollY < 300;
    }

    scrollTopButton.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });
    window.addEventListener('scroll', toggleScrollTop, { passive: true });
    toggleScrollTop();

})();
