// Friendly and well-commented site interactions
(function siteScripts() {
    // 1) Put the current year in the footer
    const yearElement = document.getElementById('year');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }

    // 2) Theme toggle (saves choice in localStorage)
    // - data-theme attribute controls CSS variables
    const themeButton = document.getElementById('themeToggle');
    function setTheme(name) {
        document.documentElement.setAttribute('data-theme', name);
    }
    const storedTheme = localStorage.getItem('theme') || 'dark';
    setTheme(storedTheme);
    if (themeButton) {
        themeButton.addEventListener('click', function () {
            const current = document.documentElement.getAttribute('data-theme');
            const next = current === 'dark' ? 'light' : 'dark';
            setTheme(next);
            localStorage.setItem('theme', next);
            // small visual feedback in the button
            themeButton.textContent = next === 'dark' ? '🌙' : '☀️';
        });
    }

    // 3) "This & More" panel: simple show/hide, keeps aria-hidden correct
    const showMoreButton = document.getElementById('thisMoreBtn');
    const moreInfoPanel = document.getElementById('morePanel');
    if (showMoreButton && moreInfoPanel) {
        showMoreButton.addEventListener('click', function () {
            const opened = moreInfoPanel.classList.toggle('open');
            moreInfoPanel.setAttribute('aria-hidden', String(!opened));
        });
    }

    // 4) Simple project filters (click a button to highlight matching tiles)
    const filterButtons = Array.from(document.querySelectorAll('.filter'));
    const projectTiles = Array.from(document.querySelectorAll('.tile'));
    filterButtons.forEach(function (btn) {
        btn.addEventListener('click', function () {
            filterButtons.forEach((b) => b.classList.remove('active'));
            btn.classList.add('active');
            const filterId = btn.dataset.filter; // '*' or tag name
            projectTiles.forEach(function (tile) {
                const tags = tile.dataset.tags || '';
                if (filterId === '*' || tags.includes(filterId)) {
                    tile.style.opacity = '1';
                    tile.style.transform = 'none';
                    tile.style.pointerEvents = '';
                } else {
                    tile.style.opacity = '.18';
                    tile.style.transform = 'scale(.96)';
                    tile.style.pointerEvents = 'none';
                }
            });
        });
    });

    // 5) Contact form behaviour (no backend here—just friendly feedback)
    const contactForm = document.getElementById('contactForm');
    const messageElement = document.getElementById('formMsg');
    if (contactForm) {
        contactForm.addEventListener('submit', function (event) {
            event.preventDefault();
            const data = new FormData(contactForm);
            const name = String(data.get('name') || '').trim();
            const email = String(data.get('email') || '').trim();
            const message = String(data.get('message') || '').trim();
            if (!name || !email || !message) {
                if (messageElement) messageElement.textContent = 'Please fill all fields before sending.';
                return;
            }
            // Simulate sending
            if (messageElement) messageElement.textContent = 'Thanks! Message received (simulated).';
            contactForm.reset();
            setTimeout(function () {
                if (messageElement) messageElement.textContent = '';
            }, 3500);
        });
    }

    // 6) Copy email button: writes a configured email to the clipboard
    const copyEmailBtn = document.getElementById('copyEmail');
    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', function () {
            const email = 'youremail@example.com';
            // navigator.clipboard may fail in older browsers; handle errors
            navigator.clipboard
                .writeText(email)
                .then(function () {
                    if (messageElement) messageElement.textContent = 'Email copied to clipboard.';
                    setTimeout(function () {
                        if (messageElement) messageElement.textContent = '';
                    }, 2500);
                })
                .catch(function () {
                    if (messageElement) messageElement.textContent = 'Copy failed — email: ' + email;
                });
        });
    }

    // 7) Gentle tilt interaction for tiles (optional, very simple math)
    const tiles = document.querySelectorAll('.tile');
    tiles.forEach(function (tile) {
        tile.addEventListener('mousemove', function (ev) {
            const rect = tile.getBoundingClientRect();
            const px = (ev.clientX - rect.left) / rect.width - 0.5; // -0.5 .. 0.5
            const py = (ev.clientY - rect.top) / rect.height - 0.5; // -0.5 .. 0.5
            // small rotation values so it's subtle
            const rotateX = (-py * 6).toFixed(2);
            const rotateY = (px * 6).toFixed(2);
            tile.style.transform = 'perspective(600px) rotateX(' + rotateX + 'deg) rotateY(' + rotateY + 'deg)';
        });
        tile.addEventListener('mouseleave', function () {
            tile.style.transform = 'none';
        });
    });
})();
