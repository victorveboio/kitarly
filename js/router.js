// router.js - Client-side routing system for Kitarly SPA
class Router {
    constructor() {
        this.routes = {};
        this.currentRoute = null;
        this.init();
    }

    init() {
        // Listen to hash changes
        window.addEventListener('hashchange', () => this.handleRoute());
        window.addEventListener('load', () => this.handleRoute());
        
        // Handle back/forward buttons
        window.addEventListener('popstate', () => this.handleRoute());
    }

    register(path, handler) {
        this.routes[path] = handler;
    }

    navigate(path) {
        window.location.hash = path;
    }

    handleRoute() {
        const hash = window.location.hash.slice(1) || '/';
        const [path, ...params] = hash.split('/').filter(Boolean);
        
        // Show loading state
        this.showLoading();
        
        // Scroll to top
        window.scrollTo(0, 0);
        
        // Route handling
        if (!path || path === '') {
            this.routes['/']();
        } else if (path === 'offer' && params[0]) {
            this.routes['/offer/:id'](params[0]);
        } else if (path === 'dest' && params[0]) {
            this.routes['/dest/:slug'](params[0]);
        } else if (this.routes[`/${path}`]) {
            this.routes[`/${path}`]();
        } else {
            this.show404();
        }
        
        // Focus management for accessibility
        setTimeout(() => {
            const heading = document.querySelector('h1');
            if (heading) {
                heading.setAttribute('tabindex', '-1');
                heading.focus();
            }
        }, 100);
    }

    showLoading() {
        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="min-h-screen flex items-center justify-center">
                <div class="text-center">
                    <div class="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-kitarly-pink"></div>
                    <p class="mt-4 text-gray-600">Loading amazing experiences...</p>
                </div>
            </div>
        `;
    }

    show404() {
        const app = document.getElementById('app');
        app.innerHTML = `
            <div class="min-h-screen flex items-center justify-center bg-gray-50">
                <div class="text-center px-4">
                    <i class="fas fa-map-marked-alt text-6xl text-kitarly-pink mb-4"></i>
                    <h1 class="text-4xl font-bold mb-2">Oops! Lost in Europe?</h1>
                    <p class="text-gray-600 mb-8">The page you're looking for seems to have taken a wrong turn.</p>
                    <button onclick="router.navigate('/')" class="bg-kitarly-pink text-white px-6 py-3 rounded-full font-semibold hover:bg-kitarly-hot-pink transition">
                        <i class="fas fa-home mr-2"></i>
                        Back to Home
                    </button>
                </div>
            </div>
        `;
    }
}

// Initialize router
const router = new Router();
