function loadLayout() {
    return fetch('data/site.json')
        .then(response => response.json())
        .then(site => {
            const page = location.pathname.split('/').pop();

            let links = '';
            for (let i = 0; i < site.nav.length; i++) {
                const item = site.nav[i];
                let className = '';
                if (item.cta) {
                    className = 'nav-cta';
                } else if (item.href === page) {
                    className = 'current';
                }
                links += '<li><a class="' + className + '" href="' + item.href + '">' + item.label + '</a></li>';
            }

            let footerLinks = '';
            for (let i = 0; i < site.footer.links.length; i++) {
                const link = site.footer.links[i];
                footerLinks += '<a href="' + link.href + '">' + link.label + '</a>';
            }

            document.getElementById('site-header').innerHTML =
                '<nav class="navbar">' +
                    '<a class="logo" href="index.html">' +
                        '<span class="logo-text">' + site.brand + '</span>' +
                        '<span class="logo-sub">' + site.brandSub + '</span>' +
                    '</a>' +
                    '<button class="nav-toggle"><span></span><span></span><span></span></button>' +
                    '<ul class="nav-links">' + links + '</ul>' +
                '</nav>';

            document.getElementById('site-footer').innerHTML =
                '<div class="container footer-content">' +
                    '<div class="footer-logo">' +
                        '<span class="logo-text">' + site.brand + '</span>' +
                        '<p>' + site.footer.tagline + '</p>' +
                    '</div>' +
                    '<div class="footer-links">' + footerLinks + '</div>' +
                    '<div class="footer-extra"><p>' + site.footer.extra + '</p></div>' +
                '</div>';
        });
}

function heroHtml(eyebrow, heading, intro) {
    return '<section class="goal-page-hero">' +
        '<div class="goal-page-hero-content">' +
            '<span class="goal-page-number">' + eyebrow + '</span>' +
            '<h1>' + heading + '</h1>' +
            '<p>' + intro + '</p>' +
        '</div>' +
    '</section>';
}

function loadSiteScript() {
    const script = document.createElement('script');
    script.src = 'script.js';
    document.body.appendChild(script);
}
