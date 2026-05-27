(function () {
    var THEME_KEY = 'expense-tracker-theme';

    function applyTheme(theme) {
        var body = document.body;
        if (!body) {
            return;
        }

        if (theme === 'dark') {
            body.classList.add('dark-mode');
        } else {
            body.classList.remove('dark-mode');
        }

        var icon = document.getElementById('themeIcon');
        var label = document.getElementById('themeLabel');

        if (icon) {
            icon.className = theme === 'dark' ? 'bi bi-sun' : 'bi bi-moon-stars';
        }

        if (label) {
            label.textContent = theme === 'dark' ? 'Light Mode' : 'Dark Mode';
        }

        document.dispatchEvent(new CustomEvent('themeChanged', {
            detail: { theme: theme }
        }));
    }

    function getSavedTheme() {
        var savedTheme = localStorage.getItem(THEME_KEY);
        if (savedTheme) {
            return savedTheme;
        }

        return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
    }

    function toggleTheme() {
        var currentTheme = document.body.classList.contains('dark-mode') ? 'dark' : 'light';
        var nextTheme = currentTheme === 'dark' ? 'light' : 'dark';

        localStorage.setItem(THEME_KEY, nextTheme);
        applyTheme(nextTheme);
    }

    function initTheme() {
        applyTheme(getSavedTheme());
    }

    window.toggleTheme = toggleTheme;
    window.initTheme = initTheme;
})();
