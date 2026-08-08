// Mobile nav toggle (accessible)
(function () {
    const navToggle = document.querySelector('.nav-toggle');
    const nav = document.getElementById('primary-navigation');

    if (!navToggle || !nav) return;

    navToggle.addEventListener('click', function () {
        const expanded = navToggle.getAttribute('aria-expanded') === 'true';
        navToggle.setAttribute('aria-expanded', String(!expanded));
        nav.dataset.visible = String(!expanded);
    });

    // Close menu when link clicked (mobile)
    nav.addEventListener('click', (e) => {
        if (e.target.tagName === 'A' && window.matchMedia('(max-width: 768px)').matches) {
            nav.dataset.visible = "false";
            navToggle.setAttribute('aria-expanded', "false");
        }
    });
})();
