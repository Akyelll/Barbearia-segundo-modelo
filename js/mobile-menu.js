document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.mobile-menu-toggle');
    const mobileMenu = document.getElementById('mobileMenu');
    const closeBtn = mobileMenu ? mobileMenu.querySelector('.mobile-menu-close') : null;

    if (!toggle || !mobileMenu) return;

    function openMenu() {
        mobileMenu.classList.add('open');
        mobileMenu.setAttribute('aria-hidden', 'false');
    }

    function closeMenu() {
        mobileMenu.classList.remove('open');
        mobileMenu.setAttribute('aria-hidden', 'true');
    }

    toggle.addEventListener('click', (e) => {
        e.stopPropagation();
        const isOpen = mobileMenu.classList.contains('open');
        if (isOpen) closeMenu(); else openMenu();
    });

    if (closeBtn) closeBtn.addEventListener('click', closeMenu);

    // Close when clicking a link inside the menu
    mobileMenu.addEventListener('click', (e) => {
        const tgt = e.target.closest('a');
        if (tgt) closeMenu();
    });

    // Close when clicking outside the menu
    document.addEventListener('click', (e) => {
        if (!mobileMenu.classList.contains('open')) return;
        const inside = e.target.closest('#mobileMenu') || e.target.closest('.mobile-menu-toggle');
        if (!inside) closeMenu();
    });

    // Close on Escape
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('open')) closeMenu();
    });
});
