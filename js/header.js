// header.js - Reusable header component for Kitarly
(function() {
    const headerHTML = `
        <nav class="bg-white shadow-lg sticky top-0 z-50">
            <div class="max-w-7xl mx-auto px-4">
                <div class="flex justify-between items-center h-16">
                    <!-- Logo and Main Nav -->
                    <div class="flex items-center gap-8">
                        <a href="/" class="font-bold text-2xl text-kitarly-pink">
                            Kitarly
                        </a>
                        <div class="hidden md:flex gap-6">
                            <a href="/" class="text-gray-700 hover:text-kitarly-pink transition-colors">Home</a>
                            <a href="/offers/" class="text-gray-700 hover:text-kitarly-pink transition-colors">Offers</a>
                            <a href="/about/" class="text-gray-700 hover:text-kitarly-pink transition-colors">About</a>
                            <a href="/contact/" class="text-gray-700 hover:text-kitarly-pink transition-colors">Contact</a>
                        </div>
                    </div>
                    
                    <!-- Right Side Menu -->
                    <div class="flex items-center gap-4">
                        <button class="text-gray-700 hover:text-kitarly-pink transition-colors">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"></path>
                            </svg>
                        </button>
                        <select class="text-gray-700 bg-transparent outline-none cursor-pointer hover:text-kitarly-pink">
                            <option>EUR €</option>
                            <option>USD $</option>
                            <option>GBP £</option>
                        </select>
                        <button class="text-gray-700 hover:text-kitarly-pink transition-colors">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path>
                            </svg>
                        </button>
                        <button id="mobile-menu-btn" class="md:hidden text-gray-700">
                            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16"></path>
                            </svg>
                        </button>
                    </div>
                </div>
                
                <!-- Mobile Menu -->
                <div id="mobile-menu" class="hidden md:hidden pb-4">
                    <a href="/" class="block py-2 text-gray-700 hover:text-kitarly-pink">Home</a>
                    <a href="/offers/" class="block py-2 text-gray-700 hover:text-kitarly-pink">Offers</a>
                    <a href="/about/" class="block py-2 text-gray-700 hover:text-kitarly-pink">About</a>
                    <a href="/contact/" class="block py-2 text-gray-700 hover:text-kitarly-pink">Contact</a>
                </div>
            </div>
        </nav>
        
        <!-- Special Offers Banner -->
        <div class="bg-gradient-to-r from-kitarly-pink to-kitarly-orange text-white text-center py-2 text-sm">
            <p>🎉 Limited Time: Save up to 40% on Summer Destinations! <a href="/offers/" class="underline font-semibold">Book Now</a></p>
        </div>
    `;

    // Insert header HTML
    const headerContainer = document.getElementById('header-container');
    if (headerContainer) {
        headerContainer.innerHTML = headerHTML;
        
        // Mobile menu toggle
        const mobileMenuBtn = document.getElementById('mobile-menu-btn');
        const mobileMenu = document.getElementById('mobile-menu');
        
        if (mobileMenuBtn && mobileMenu) {
            mobileMenuBtn.addEventListener('click', function() {
                mobileMenu.classList.toggle('hidden');
            });
        }
    }
    
    // Add active state to current page
    const currentPath = window.location.pathname;
    const navLinks = document.querySelectorAll('nav a[href]');
    navLinks.forEach(link => {
        if (link.getAttribute('href') === currentPath) {
            link.classList.add('text-kitarly-pink', 'font-semibold');
            link.classList.remove('text-gray-700');
        }
    });
})();
