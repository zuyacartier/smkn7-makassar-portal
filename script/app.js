(() => {
    const themeToggle = document.getElementById('themeToggle');
    const themeToggleLabel = document.getElementById('themeToggleLabel');
    const themeToggleIcon = themeToggle?.querySelector('i');

    if (themeToggle && themeToggleLabel && themeToggleIcon) {
        const setTheme = (isDark) => {
            document.documentElement.dataset.theme = isDark ? 'dark' : 'light';
            themeToggle.setAttribute('aria-pressed', String(isDark));
            themeToggle.setAttribute('aria-label', isDark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap');
            themeToggle.title = isDark ? 'Aktifkan tema terang' : 'Aktifkan tema gelap';
            themeToggleLabel.textContent = isDark ? 'Tema terang' : 'Tema gelap';
            themeToggleIcon.className = isDark ? 'bi bi-sun-fill' : 'bi bi-moon-stars-fill';

            try {
                localStorage.setItem('school-theme', isDark ? 'dark' : 'light');
            } catch {
                // Tema tetap dapat digunakan meski penyimpanan lokal tidak tersedia.
            }
        };

        setTheme(document.documentElement.dataset.theme === 'dark');
        themeToggle.addEventListener('click', () => {
            setTheme(document.documentElement.dataset.theme !== 'dark');
        });
    }

    const schoolNav = document.getElementById('schoolNav');
    if (schoolNav && window.bootstrap?.Collapse) {
        schoolNav.querySelectorAll('.nav-link').forEach((link) => {
            link.addEventListener('click', () => {
                if (window.matchMedia('(max-width: 991.98px)').matches) {
                    window.bootstrap.Collapse.getOrCreateInstance(schoolNav).hide();
                }
            });
        });
    }
})();
