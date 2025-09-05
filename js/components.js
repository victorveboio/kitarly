// components.js - Reusable UI components with fixed navigation
const Components = {
    // Loading skeleton
    loadingSkeleton: () => `
        <div class="animate-pulse">
            <div class="h-64 bg-gray-200 rounded-lg mb-4"></div>
            <div class="h-8 bg-gray-200 rounded w-3/4 mb-2"></div>
            <div class="h-4 bg-gray-200 rounded w-1/2 mb-4"></div>
            <div class="space-y-2">
                <div class="h-4 bg-gray-200 rounded"></div>
                <div class="h-4 bg-gray-200 rounded"></div>
                <div class="h-4 bg-gray-200 rounded w-5/6"></div>
            </div>
        </div>
    `,

    // Fixed Offer card component with working navigation
    offerCard: (offer) => {
        const ratingStars = '<i class="fas fa-star text-yellow-400"></i>'.repeat(Math.floor(offer.rating));
        const badge = offer.badge 
            ? `<span class="absolute top-4 right-4 bg-orange-500 text-white px-3 py-1 rounded-full text-sm font-semibold">${offer.badge}</span>` 
            : offer.discount 
            ? `<span class="absolute top-4 right-4 bg-kitarly-pink text-white px-3 py-1 rounded-full text-sm font-semibold">-${offer.discount}%</span>` 
            : '';
        
        const priceHTML = offer.originalPrice 
            ? `<span class="text-gray-500 line-through text-sm">€${offer.originalPrice}</span>
               <span class="text-2xl font-bold text-kitarly-pink ml-2">€${offer.price}</span>`
            : `<span class="text-2xl font-bold text-kitarly-pink">€${offer.price}</span>`;

        return `
            <div class="bg-white rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:-translate-y-1 cursor-pointer">
                <div class="relative">
                    <img src="${offer.image}" alt="${offer.title}" class="w-full h-48 object-cover">
                    ${badge}
                </div>
                <div class="p-4">
                    <h3 class="font-bold text-lg mb-1">${offer.title}</h3>
                    <p class="text-gray-600 text-sm mb-2">${offer.duration} • ${offer.type}</p>
                    <div class="flex items-center gap-1 mb-3">
                        ${ratingStars}
                        <span class="text-gray-500 text-xs ml-1">(${offer.reviews})</span>
                    </div>
                    <div class="flex items-center justify-between">
                        <div>${priceHTML}</div>
                        <button onclick="window.navigateToOffer('${offer.id}')" class="bg-kitarly-pink text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-kitarly-hot-pink transition-colors">
                            View
                        </button>
                    </div>
                </div>
            </div>
        `;
    },

    // Fixed Destination card component with working navigation
    destinationCard: (destination) => `
        <div onclick="window.navigateToDestination('${destination.slug}')" class="relative rounded-xl overflow-hidden h-64 cursor-pointer group">
            <img src="${destination.image}" alt="${destination.city}" class="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300">
            <div class="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent"></div>
            <div class="absolute bottom-4 left-4 text-white">
                <h3 class="text-xl font-bold">${destination.city}, ${destination.country}</h3>
            </div>
            <span class="absolute top-4 right-4 bg-kitarly-pink text-white px-3 py-1 rounded-full text-sm font-semibold">
                ${destination.priceRange || 'Explore'}
            </span>
        </div>
    `,

    // Breadcrumbs
    breadcrumbs: (items) => `
        <nav class="flex items-center space-x-2 text-sm text-gray-600 mb-4">
            <a href="#/" class="hover:text-kitarly-pink transition">
                <i class="fas fa-home"></i>
            </a>
            ${items.map((item, index) => `
                <i class="fas fa-chevron-right text-xs"></i>
                ${index === items.length - 1 
                    ? `<span class="text-gray-900 font-semibold">${item.label}</span>`
                    : `<a href="#${item.path}" class="hover:text-kitarly-pink transition">${item.label}</a>`
                }
            `).join('')}
        </nav>
    `,

    // Image gallery
    imageGallery: (images, title) => `
        <div class="relative">
            <div class="main-image relative h-96 rounded-xl overflow-hidden mb-4">
                <img src="${images[0]}" alt="${title}" class="w-full h-full object-cover" id="main-gallery-image">
            </div>
            <div class="grid grid-cols-3 gap-2">
                ${images.map((img, index) => `
                    <img src="${img}" alt="${title} ${index + 1}" 
                         class="h-24 object-cover rounded-lg cursor-pointer hover:opacity-75 transition ${index === 0 ? 'ring-2 ring-kitarly-pink' : ''}"
                         onclick="document.getElementById('main-gallery-image').src='${img}'; 
                                  document.querySelectorAll('.grid img').forEach(el => el.classList.remove('ring-2', 'ring-kitarly-pink'));
                                  this.classList.add('ring-2', 'ring-kitarly-pink');">
                `).join('')}
            </div>
        </div>
    `,

    // Price box
    priceBox: (offer) => `
        <div class="bg-white rounded-xl shadow-lg p-6 sticky top-20">
            <div class="mb-4">
                ${offer.originalPrice 
                    ? `<span class="text-gray-500 line-through text-lg">€${offer.originalPrice}</span>` 
                    : ''}
                <div class="text-3xl font-bold text-kitarly-pink">€${offer.price}</div>
                <p class="text-gray-600 text-sm">per person</p>
            </div>
            
            <div class="space-y-3 mb-6">
                <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-calendar-alt text-kitarly-pink"></i>
                    <span>${offer.duration}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-plane text-kitarly-pink"></i>
                    <span>${offer.type}</span>
                </div>
                <div class="flex items-center gap-2 text-sm">
                    <i class="fas fa-users text-kitarly-pink"></i>
                    <span>Min. 2 persons</span>
                </div>
            </div>
            
            <button onclick="alert('Booking functionality would be implemented here!')" 
                    class="w-full bg-kitarly-pink text-white py-3 rounded-lg font-semibold hover:bg-kitarly-hot-pink transition mb-2">
                <i class="fas fa-shopping-cart mr-2"></i>
                Book Now
            </button>
            
            <button onclick="alert('Added to wishlist!')" 
                    class="w-full border border-kitarly-pink text-kitarly-pink py-3 rounded-lg font-semibold hover:bg-kitarly-pink hover:text-white transition">
                <i class="far fa-heart mr-2"></i>
                Save to Wishlist
            </button>
            
            <p class="text-xs text-gray-500 text-center mt-4">
                <i class="fas fa-check-circle text-green-500"></i>
                Free cancellation up to 48 hours
            </p>
        </div>
    `,

    // Tab component
    tabs: (tabs, activeTab = 0) => {
        const tabId = 'tabs-' + Math.random().toString(36).substr(2, 9);
        return `
            <div class="tabs-container">
                <div class="flex border-b mb-6">
                    ${tabs.map((tab, index) => `
                        <button onclick="Components.switchTab('${tabId}', ${index})" 
                                class="tab-btn px-6 py-3 font-semibold transition ${index === activeTab 
                                    ? 'border-b-2 border-kitarly-pink text-kitarly-pink' 
                                    : 'text-gray-600 hover:text-gray-900'}">
                            ${tab.label}
                        </button>
                    `).join('')}
                </div>
                <div class="tab-content">
                    ${tabs.map((tab, index) => `
                        <div class="tab-pane ${index === activeTab ? '' : 'hidden'}" data-tab="${tabId}-${index}">
                            ${tab.content}
                        </div>
                    `).join('')}
                </div>
            </div>
        `;
    },

    switchTab: (tabId, index) => {
        document.querySelectorAll(`[data-tab^="${tabId}"]`).forEach(pane => {
            pane.classList.add('hidden');
        });
        document.querySelector(`[data-tab="${tabId}-${index}"]`).classList.remove('hidden');
        
        const buttons = document.querySelectorAll('.tab-btn');
        buttons.forEach((btn, i) => {
            if (i === index) {
                btn.classList.add('border-b-2', 'border-kitarly-pink', 'text-kitarly-pink');
                btn.classList.remove('text-gray-600');
            } else {
                btn.classList.remove('border-b-2', 'border-kitarly-pink', 'text-kitarly-pink');
                btn.classList.add('text-gray-600');
            }
        });
    }
};

// Add global navigation functions
window.navigateToOffer = function(offerId) {
    if (window.router) {
        window.router.navigate('/offer/' + offerId);
    } else {
        window.location.hash = '/offer/' + offerId;
    }
};

window.navigateToDestination = function(slug) {
    if (window.router) {
        window.router.navigate('/dest/' + slug);
    } else {
        window.location.hash = '/dest/' + slug;
    }
};

// Export for global use
window.Components = Components;
