/* ===================================================================
 * Centralia : scripts du site
 * D'après le main.js du template Booth (styleshout.com), allégé :
 * préchargement, en-tête collant, menu mobile, retour en haut, formulaire.
 * ------------------------------------------------------------------- */
(function (html) {
    'use strict';

    const EMAIL = 'contact@centralia.ch';

    // Préchargement + animation d'entrée du héros
    const preloader = function () {
        const body = document.body;
        const pre = document.querySelector('#preloader');
        if (!pre) return;
        html.classList.add('ss-preload');
        window.addEventListener('load', function () {
            html.classList.remove('ss-preload');
            html.classList.add('ss-loaded');
            pre.addEventListener('transitionend', function done(e) {
                if (e.target.matches('#preloader')) {
                    body.classList.add('ss-show');
                    e.target.style.display = 'none';
                    pre.removeEventListener(e.type, done);
                }
            });
        });
        // sécurité : si la transition ne se déclenche pas
        setTimeout(function () { body.classList.add('ss-show'); pre.style.display = 'none'; }, 2500);
    };

    // En-tête qui devient collant après le héros
    const moveHeader = function () {
        const hdr = document.querySelector('.s-header');
        const hero = document.querySelector('#intro');
        if (!(hdr && hero)) return;
        let trigger = hero.offsetHeight - 170;
        window.addEventListener('resize', function () { trigger = hero.offsetHeight - 170; });
        window.addEventListener('scroll', function () {
            const y = window.scrollY;
            hdr.classList.toggle('sticky', y > trigger);
            hdr.classList.toggle('offset', y > trigger + 20);
            hdr.classList.toggle('scrolling', y > trigger + 150);
        });
    };

    // Menu mobile
    const mobileMenu = function () {
        const btn = document.querySelector('.s-header__menu-toggle');
        const nav = document.querySelector('.s-header__nav');
        if (!(btn && nav)) return;
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            btn.classList.toggle('is-clicked');
            document.body.classList.toggle('menu-is-open');
        });
        window.addEventListener('resize', function () {
            if (window.matchMedia('(min-width: 801px)').matches) {
                document.body.classList.remove('menu-is-open');
                btn.classList.remove('is-clicked');
            }
        });
    };

    // Bouton retour en haut
    const backToTop = function () {
        const b = document.querySelector('.ss-go-top');
        if (!b) return;
        const check = function () { b.classList.toggle('link-is-visible', window.scrollY >= 900); };
        check();
        window.addEventListener('scroll', check);
    };

    // Formulaire de contact : présélection du sujet + ouverture de la messagerie
    const contactForm = function () {
        const form = document.getElementById('contact-form');
        if (!form) return;
        const sujet = new URLSearchParams(location.search).get('sujet');
        if (sujet && form.sujet.querySelector('option[value="' + sujet + '"]')) form.sujet.value = sujet;
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            if (!form.reportValidity()) return;
            const label = form.sujet.options[form.sujet.selectedIndex].text;
            const subject = '[Site] ' + label + (form.lieu.value ? ' – ' + form.lieu.value : '');
            const body = form.message.value + '\n\n—\n' + form.nom.value + '\n' + form.email.value;
            location.href = 'mailto:' + EMAIL + '?subject=' + encodeURIComponent(subject) + '&body=' + encodeURIComponent(body);
        });
    };

    document.documentElement.style.scrollBehavior = 'smooth';
    preloader();
    moveHeader();
    mobileMenu();
    backToTop();
    contactForm();

})(document.documentElement);
