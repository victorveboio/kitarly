// app.js - Main application initialization with fixed routing
document.addEventListener('DOMContentLoaded', function() {
    console.log('App initializing...');
    
    // Make sure router exists
    if (typeof router === 'undefined') {
        console.error('Router not loaded!');
        return;
    }
    
    // Register routes
    router.register('/', () => {
        console.log('Loading home page');
        document.getElementById('app').innerHTML = Pages.home();
    });

    router.register('/offers', () => {
        console.log('Loading offers page');
        document.getElementById('app').innerHTML = Pages.offers();
    });

    router.register('/offer/:id', (offerId) => {
        console.log('Loading offer detail:', offerId);
        document.getElementById('app').innerHTML = Pages.offerDetail(offerId);
    });

    router.register('/dest/:slug', (slug) => {
        console.log('Loading destination:', slug);
        document.getElementById('app').innerHTML = Pages.destinationDetail(slug);
    });

    // Global navigation functions
    window.navigateToOffer = function(offerId) {
        console.log('Navigating to offer:', offerId);
        router.navigate('/offer/' + offerId);
    };

    window.navigateToDestination = function(slug) {
        console.log('Navigating to destination:', slug);
        router.navigate('/dest/' + slug);
    };

    // Initialize the router
    router.handleRoute();

    // Add smooth scroll behavior
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            if (this.getAttribute('href').includes('/')) return;
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({ behavior: 'smooth' });
            }
        });
    });

    console.log('App initialized successfully!');
});

// Make navigation functions globally available immediately
window.navigateToOffer = function(offerId) {
    console.log('Direct navigation to offer:', offerId);
    if (window.router && window.router.navigate) {
        window.router.navigate('/offer/' + offerId);
    } else {
        window.location.hash = '/offer/' + offerId;
    }
};

window.navigateToDestination = function(slug) {
    console.log('Direct navigation to destination:', slug);
    if (window.router && window.router.navigate) {
        window.router.navigate('/dest/' + slug);
    } else {
        window.location.hash = '/dest/' + slug;
    }
};
