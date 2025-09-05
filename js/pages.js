// pages.js - Page templates for the SPA
const Pages = {
    // Home page (keep existing as is)
    home: () => {
        const featuredOffers = KitarlyData.offers.slice(0, 8);
        const destinations = KitarlyData.destinations;
        
        return `
            <!-- Hero Section -->
            <section class="relative bg-gradient-to-br from-kitarly-pink to-kitarly-coral min-h-[600px] pt-20 pb-12">
                <div class="max-w-7xl mx-auto px-4">
                    <div class="text-center mb-6">
                        <span class="inline-block bg-white text-kitarly-pink px-4 py-1 rounded-full text-sm font-semibold">
                            LATE SUMMER DEALS
                        </span>
                    </div>

                    <h1 class="text-white text-4xl md:text-6xl font-bold text-center mb-4">
                        Holiday reminders everywhere?
                    </h1>
                    <p class="text-white text-xl text-center mb-12">
                        It's never too late till <span class="bg-white/20 px-2 py-1 rounded">5 days</span>
                    </p>

                    <!-- Search Widget -->
                    <div class="bg-white rounded-2xl p-6 shadow-2xl max-w-6xl mx-auto">
                        <div class="grid grid-cols-1 md:grid-cols-12 gap-4">
                            <div class="md:col-span-5">
                                <label class="text-xs text-gray-500 block mb-1">Destination</label>
                                <div class="border rounded-lg px-3 py-2 hover:border-kitarly-pink cursor-pointer">
                                    <input type="text" placeholder="Where do you want to go?" class="w-full outline-none">
                                </div>
                            </div>
                            <div class="md:col-span-3">
                                <label class="text-xs text-gray-500 block mb-1">When?</label>
                                <div class="border rounded-lg px-3 py-2 hover:border-kitarly-pink cursor-pointer">
                                    <input type="date" class="w-full outline-none">
                                </div>
                            </div>
                            <div class="md:col-span-3">
                                <label class="text-xs text-gray-500 block mb-1">Travelers</label>
                                <select class="w-full border rounded-lg px-3 py-2 outline-none">
                                    <option>2 Adults</option>
                                    <option>3 Adults</option>
                                    <option>4 Adults</option>
                                    <option>Family (2+2)</option>
                                </select>
                            </div>
                            <div class="md:col-span-1 flex items-end">
                                <button onclick="alert('Search functionality would be implemented here!')" class="w-full bg-kitarly-pink hover:bg-kitarly-hot-pink text-white rounded-lg py-3 font-semibold transition-colors">
                                    <i class="fas fa-search"></i>
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Featured Offers -->
            <section class="py-12 bg-white">
                <div class="max-w-7xl mx-auto px-4">
                    <div class="flex items-center justify-between mb-8">
                        <h2 class="text-2xl md:text-3xl font-bold">Last Minute Deals</h2>
                        <a href="#/offers" class="text-kitarly-pink font-semibold hover:underline flex items-center">
                            View All Offers
                            <i class="fas fa-arrow-right ml-2"></i>
                        </a>
                    </div>
                    <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        ${featuredOffers.map(offer => Components.offerCard(offer)).join('')}
                    </div>
                </div>
            </section>

            <!-- Hot Destinations -->
            <section class="py-12 bg-gray-50">
                <div class="max-w-7xl mx-auto px-4">
                    <h2 class="text-2xl md:text-3xl font-bold mb-8">Hot Holiday Destinations</h2>
                    <div class="grid grid-cols-1 md:grid-cols-3 gap-6">
                        ${destinations.map(dest => Components.destinationCard(dest)).join('')}
                    </div>
                </div>
            </section>

            <!-- Call to Action -->
            <section class="py-16 bg-gradient-to-br from-kitarly-pink to-kitarly-orange">
                <div class="max-w-4xl mx-auto px-4 text-center text-white">
                    <h2 class="text-3xl font-bold mb-4">Ready to Start Your Journey?</h2>
                    <p class="text-xl mb-8">Join thousands of happy travelers who booked with Kitarly</p>
                    <button onclick="router.navigate('/offers')" class="bg-white text-kitarly-pink px-8 py-3 rounded-full font-semibold hover:shadow-lg transition">
                        Explore All Offers
                    </button>
                </div>
            </section>
        `;
    },

    // NEW Offers page with sidebar filters and refined layout
    offers: () => {
        // Extended offers data
        const allOffers = [
            ...KitarlyData.offers,
            {
                id: "venice-romance",
                title: "Romantic Venice Getaway",
                location: "Venice, Italy",
                duration: "3 nights",
                type: "Flight + Hotel",
                price: 389,
                originalPrice: 489,
                discount: 20,
                rating: 4.6,
                reviews: 423,
                image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=400"
            },
            {
                id: "london-explorer",
                title: "London City Explorer",
                location: "London, UK",
                duration: "4 nights",
                type: "Flight + Hotel",
                price: 449,
                rating: 4.7,
                reviews: 612,
                image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400"
            },
            {
                id: "prague-winter",
                title: "Magical Prague",
                location: "Prague, Czech Republic",
                duration: "3 nights",
                type: "Flight + Hotel",
                price: 259,
                originalPrice: 359,
                discount: 28,
                rating: 4.5,
                reviews: 334,
                image: "https://images.unsplash.com/photo-1549918867-79a88213afc3?w=400"
            },
            {
                id: "berlin-culture",
                title: "Berlin Culture & History",
                location: "Berlin, Germany",
                duration: "3 nights",
                type: "Flight + Hotel",
                price: 319,
                rating: 4.4,
                reviews: 287,
                image: "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=400"
            },
            {
                id: "lisbon-sunshine",
                title: "Sunny Lisbon Escape",
                location: "Lisbon, Portugal",
                duration: "4 nights",
                type: "Flight + Hotel",
                price: 369,
                originalPrice: 469,
                discount: 21,
                rating: 4.6,
                reviews: 445,
                image: "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=400"
            },
            {
                id: "vienna-imperial",
                title: "Imperial Vienna Tour",
                location: "Vienna, Austria",
                duration: "3 nights",
                type: "Flight + Hotel",
                price: 399,
                rating: 4.7,
                reviews: 356,
                image: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=400"
            },
            {
                id: "copenhagen-hygge",
                title: "Copenhagen Hygge Experience",
                location: "Copenhagen, Denmark",
                duration: "3 nights",
                type: "Flight + Hotel",
                price: 429,
                originalPrice: 529,
                discount: 19,
                rating: 4.5,
                reviews: 298,
                image: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=400"
            },
            {
                id: "budapest-thermal",
                title: "Budapest Thermal Spa Break",
                location: "Budapest, Hungary",
                duration: "4 nights",
                type: "Flight + Hotel",
                price: 289,
                rating: 4.6,
                reviews: 412,
                badge: "Hot Deal",
                image: "https://images.unsplash.com/photo-1549877452-9c387954fbc2?w=400"
            },
            {
                id: "dublin-craic",
                title: "Dublin City & Guinness",
                location: "Dublin, Ireland",
                duration: "3 nights",
                type: "Flight + Hotel",
                price: 359,
                rating: 4.5,
                reviews: 278,
                image: "https://images.unsplash.com/photo-1555881028-7f13e801c7d8?w=400"
            },
            {
                id: "stockholm-nordic",
                title: "Stockholm Nordic Beauty",
                location: "Stockholm, Sweden",
                duration: "4 nights",
                type: "Flight + Hotel",
                price: 479,
                originalPrice: 579,
                discount: 17,
                rating: 4.6,
                reviews: 334,
                image: "https://images.unsplash.com/photo-1509356843151-3e7d96241e11?w=400"
            },
            {
                id: "krakow-history",
                title: "Historic Krakow",
                location: "Krakow, Poland",
                duration: "3 nights",
                type: "Flight + Hotel",
                price: 229,
                rating: 4.5,
                reviews: 256,
                badge: "Best Value",
                image: "https://images.unsplash.com/photo-1519197924294-4ba991a11128?w=400"
            },
            {
                id: "madrid-tapas",
                title: "Madrid Tapas & Culture",
                location: "Madrid, Spain",
                duration: "4 nights",
                type: "Flight + Hotel",
                price: 379,
                originalPrice: 449,
                discount: 16,
                rating: 4.6,
                reviews: 423,
                image: "https://images.unsplash.com/photo-1539037116277-4db20889f2d4?w=400"
            }
        ];
        
        return `
            <!-- Page Header -->
            <section class="bg-gradient-to-r from-kitarly-pink to-kitarly-coral py-8">
                <div class="max-w-7xl mx-auto px-4 text-white">
                    <div class="flex items-center gap-2 text-sm mb-2">
                        <a href="#/" class="hover:underline">Home</a>
                        <i class="fas fa-chevron-right text-xs"></i>
                        <span>All Offers</span>
                    </div>
                    <h1 class="text-3xl md:text-4xl font-bold">Explore All Destinations</h1>
                    <p class="mt-2 mb-6 opacity-90">Find your perfect European getaway from ${allOffers.length}+ curated experiences</p>
                    
                    <!-- Search Bar -->
                    <div class="max-w-md">
                        <div class="relative">
                            <input 
                                type="text" 
                                id="offer-search"
                                placeholder="Search destinations, cities..." 
                                class="w-full px-4 py-3 pl-10 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-white"
                                onkeyup="searchOffers(this.value)"
                            >
                            <i class="fas fa-search absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"></i>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Main Content Area -->
            <section class="py-8 bg-gray-50 min-h-screen">
                <div class="max-w-7xl mx-auto px-4">
                    <div class="flex flex-col lg:flex-row gap-8">
                        
                        <!-- Left Sidebar Filters -->
                        <aside class="lg:w-64 flex-shrink-0">
                            <div class="bg-white rounded-lg shadow-sm p-6 sticky top-20">
                                <div class="flex items-center justify-between mb-4">
                                    <h3 class="font-bold text-lg">Filters</h3>
                                    <button onclick="clearAllFilters()" class="text-sm text-kitarly-pink hover:underline">
                                        Clear all
                                    </button>
                                </div>
                                
                                <!-- Price Range -->
                                <div class="mb-6">
                                    <h4 class="font-semibold mb-3">Price Range</h4>
                                    <div class="space-y-2">
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink" onchange="applyFilters()">
                                            <span class="text-sm">Under €200</span>
                                            <span class="text-xs text-gray-500 ml-auto">(3)</span>
                                        </label>
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink" onchange="applyFilters()">
                                            <span class="text-sm">€200 - €300</span>
                                            <span class="text-xs text-gray-500 ml-auto">(5)</span>
                                        </label>
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink" onchange="applyFilters()">
                                            <span class="text-sm">€300 - €500</span>
                                            <span class="text-xs text-gray-500 ml-auto">(8)</span>
                                        </label>
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink" onchange="applyFilters()">
                                            <span class="text-sm">€500+</span>
                                            <span class="text-xs text-gray-500 ml-auto">(2)</span>
                                        </label>
                                    </div>
                                </div>

                                <!-- Duration -->
                                <div class="mb-6">
                                    <h4 class="font-semibold mb-3">Duration</h4>
                                    <div class="space-y-2">
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <span class="text-sm">2-3 nights</span>
                                            <span class="text-xs text-gray-500 ml-auto">(7)</span>
                                        </label>
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <span class="text-sm">4-5 nights</span>
                                            <span class="text-xs text-gray-500 ml-auto">(9)</span>
                                        </label>
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <span class="text-sm">6-7 nights</span>
                                            <span class="text-xs text-gray-500 ml-auto">(3)</span>
                                        </label>
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <span class="text-sm">7+ nights</span>
                                            <span class="text-xs text-gray-500 ml-auto">(1)</span>
                                        </label>
                                    </div>
                                </div>

                                <!-- Destinations -->
                                <div class="mb-6">
                                    <h4 class="font-semibold mb-3">Destinations</h4>
                                    <div class="space-y-2 max-h-48 overflow-y-auto">
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <span class="text-sm">Italy</span>
                                            <span class="text-xs text-gray-500 ml-auto">(3)</span>
                                        </label>
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <span class="text-sm">France</span>
                                            <span class="text-xs text-gray-500 ml-auto">(1)</span>
                                        </label>
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <span class="text-sm">Greece</span>
                                            <span class="text-xs text-gray-500 ml-auto">(1)</span>
                                        </label>
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <span class="text-sm">Spain</span>
                                            <span class="text-xs text-gray-500 ml-auto">(2)</span>
                                        </label>
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <span class="text-sm">Portugal</span>
                                            <span class="text-xs text-gray-500 ml-auto">(1)</span>
                                        </label>
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <span class="text-sm">Netherlands</span>
                                            <span class="text-xs text-gray-500 ml-auto">(1)</span>
                                        </label>
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <span class="text-sm">Czech Republic</span>
                                            <span class="text-xs text-gray-500 ml-auto">(1)</span>
                                        </label>
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <span class="text-sm">United Kingdom</span>
                                            <span class="text-xs text-gray-500 ml-auto">(1)</span>
                                        </label>
                                    </div>
                                </div>

                                <!-- Rating -->
                                <div class="mb-6">
                                    <h4 class="font-semibold mb-3">Guest Rating</h4>
                                    <div class="space-y-2">
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <div class="flex items-center gap-1">
                                                <span class="text-sm">4.5+</span>
                                                <i class="fas fa-star text-yellow-400 text-xs"></i>
                                            </div>
                                            <span class="text-xs text-gray-500 ml-auto">(10)</span>
                                        </label>
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <div class="flex items-center gap-1">
                                                <span class="text-sm">4.0+</span>
                                                <i class="fas fa-star text-yellow-400 text-xs"></i>
                                            </div>
                                            <span class="text-xs text-gray-500 ml-auto">(15)</span>
                                        </label>
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <div class="flex items-center gap-1">
                                                <span class="text-sm">3.5+</span>
                                                <i class="fas fa-star text-yellow-400 text-xs"></i>
                                            </div>
                                            <span class="text-xs text-gray-500 ml-auto">(18)</span>
                                        </label>
                                    </div>
                                </div>

                                <!-- Special Offers -->
                                <div class="mb-6">
                                    <h4 class="font-semibold mb-3">Special Offers</h4>
                                    <div class="space-y-2">
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <span class="text-sm">On Sale</span>
                                            <span class="text-xs text-gray-500 ml-auto">(7)</span>
                                        </label>
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <span class="text-sm">Last Minute</span>
                                            <span class="text-xs text-gray-500 ml-auto">(4)</span>
                                        </label>
                                        <label class="flex items-center gap-2 cursor-pointer">
                                            <input type="checkbox" class="rounded text-kitarly-pink focus:ring-kitarly-pink">
                                            <span class="text-sm">Free Cancellation</span>
                                            <span class="text-xs text-gray-500 ml-auto">(12)</span>
                                        </label>
                                    </div>
                                </div>

                                <!-- Apply Filters Button -->
                                <button onclick="applyFilters()" class="w-full bg-kitarly-pink text-white py-2 rounded-lg font-semibold hover:bg-kitarly-hot-pink transition">
                                    Apply Filters
                                </button>
                            </div>
                        </aside>

                        <!-- Right Content Area -->
                        <div class="flex-1">
                            <!-- Top Bar -->
                            <div class="bg-white rounded-lg shadow-sm p-4 mb-6">
                                <div class="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
                                    <div>
                                        <p class="text-gray-600">
                                            Showing <span class="font-bold text-gray-900">${allOffers.length}</span> offers
                                        </p>
                                        <div class="flex flex-wrap gap-2 mt-2">
                                            <span class="inline-block bg-gray-100 px-3 py-1 rounded-full text-xs">
                                                Europe
                                                <button class="ml-2 text-gray-500 hover:text-gray-700">×</button>
                                            </span>
                                            <span class="inline-block bg-gray-100 px-3 py-1 rounded-full text-xs">
                                                Flight + Hotel
                                                <button class="ml-2 text-gray-500 hover:text-gray-700">×</button>
                                            </span>
                                        </div>
                                    </div>
                                    <div class="flex items-center gap-4">
                                        <select onchange="sortOffers(this.value)" class="px-4 py-2 border rounded-lg text-sm focus:outline-none focus:border-kitarly-pink">
                                            <option value="recommended">Recommended</option>
                                            <option value="price-low">Price: Low to High</option>
                                            <option value="price-high">Price: High to Low</option>
                                            <option value="rating">Best Rated</option>
                                            <option value="discount">Biggest Savings</option>
                                        </select>
                                        <div class="flex gap-1">
                                            <button onclick="setViewMode('grid')" class="p-2 border rounded hover:bg-gray-100 text-kitarly-pink">
                                                <i class="fas fa-th"></i>
                                            </button>
                                            <button onclick="setViewMode('list')" class="p-2 border rounded hover:bg-gray-100">
                                                <i class="fas fa-list"></i>
                                            </button>
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <!-- Offers Grid -->
                            <div class="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
                                ${allOffers.map(offer => `
                                    <div class="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer">
                                        <div class="relative">
                                            <img src="${offer.image}" alt="${offer.title}" class="w-full h-48 object-cover">
                                            ${offer.discount ? `
                                                <span class="absolute top-3 left-3 bg-kitarly-pink text-white px-3 py-1 rounded-full text-xs font-semibold">
                                                    -${offer.discount}%
                                                </span>
                                            ` : ''}
                                            ${offer.badge ? `
                                                <span class="absolute top-3 left-3 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                                                    ${offer.badge}
                                                </span>
                                            ` : ''}
                                            <button onclick="toggleWishlist('${offer.id}')" class="absolute top-3 right-3 bg-white/90 backdrop-blur p-2 rounded-full hover:bg-white transition">
                                                <i class="far fa-heart text-kitarly-pink"></i>
                                            </button>
                                        </div>
                                        <div class="p-4">
                                            <div class="flex items-start justify-between mb-2">
                                                <h3 class="font-bold text-lg text-gray-900">${offer.title}</h3>
                                                <div class="flex items-center gap-1">
                                                    <i class="fas fa-star text-yellow-400 text-sm"></i>
                                                    <span class="text-sm font-semibold">${offer.rating}</span>
                                                </div>
                                            </div>
                                            <p class="text-gray-600 text-sm mb-1">
                                                <i class="fas fa-map-marker-alt text-kitarly-pink mr-1"></i>
                                                ${offer.location}
                                            </p>
                                            <p class="text-gray-500 text-sm mb-3">
                                                <i class="far fa-calendar-alt text-gray-400 mr-1"></i>
                                                ${offer.duration} • ${offer.type}
                                            </p>
                                            <div class="flex items-center justify-between pt-3 border-t">
                                                <div>
                                                    ${offer.originalPrice ? `
                                                        <span class="text-gray-400 line-through text-sm">€${offer.originalPrice}</span>
                                                    ` : ''}
                                                    <div class="text-2xl font-bold text-kitarly-pink">€${offer.price}</div>
                                                    <span class="text-xs text-gray-500">per person</span>
                                                </div>
                                                <button onclick="router.navigate('/offer/${offer.id}')" class="bg-kitarly-pink text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-kitarly-hot-pink transition">
                                                    View Deal
                                                </button>
                                            </div>
                                        </div>
                                    </div>
                                `).join('')}
                            </div>

                            <!-- Pagination -->
                            <div class="mt-8 flex justify-center">
                                <nav class="flex gap-2">
                                    <button class="px-3 py-2 border rounded-lg hover:bg-gray-100">
                                        <i class="fas fa-chevron-left"></i>
                                    </button>
                                    <button class="px-4 py-2 bg-kitarly-pink text-white rounded-lg">1</button>
                                    <button class="px-4 py-2 border rounded-lg hover:bg-gray-100">2</button>
                                    <button class="px-4 py-2 border rounded-lg hover:bg-gray-100">3</button>
                                    <span class="px-4 py-2">...</span>
                                    <button class="px-4 py-2 border rounded-lg hover:bg-gray-100">8</button>
                                    <button class="px-3 py-2 border rounded-lg hover:bg-gray-100">
                                        <i class="fas fa-chevron-right"></i>
                                    </button>
                                </nav>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            <!-- Newsletter Section -->
            <section class="bg-gradient-to-r from-kitarly-pink to-kitarly-coral py-12">
                <div class="max-w-4xl mx-auto px-4 text-center text-white">
                    <h2 class="text-3xl font-bold mb-4">
                        <i class="fas fa-bell mr-2"></i>
                        Never Miss a Deal!
                    </h2>
                    <p class="text-lg mb-6 opacity-90">Get exclusive offers and travel tips delivered to your inbox</p>
                    <form class="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
                        <input type="email" placeholder="Enter your email" class="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none">
                        <button type="submit" class="bg-white text-kitarly-pink px-8 py-3 rounded-lg font-bold hover:shadow-lg transition">
                            Subscribe
                        </button>
                    </form>
                    <p class="text-sm mt-4 opacity-75">Join 50,000+ happy travelers</p>
                </div>
            </section>
        `;
    },

    // Keep other pages as they are
    offerDetail: (offerId) => {
        const offer = KitarlyData.offers.find(o => o.id === offerId);
        
        if (!offer) {
            return `
                <div class="min-h-screen flex items-center justify-center">
                    <div class="text-center">
                        <i class="fas fa-exclamation-triangle text-6xl text-kitarly-pink mb-4"></i>
                        <h1 class="text-2xl font-bold mb-2">Offer Not Found</h1>
                        <p class="text-gray-600 mb-4">Sorry, we couldn't find this offer.</p>
                        <button onclick="router.navigate('/offers')" class="bg-kitarly-pink text-white px-6 py-2 rounded-full font-semibold hover:bg-kitarly-hot-pink">
                            View All Offers
                        </button>
                    </div>
                </div>
            `;
        }

        const ratingStars = '<i class="fas fa-star text-yellow-400"></i>'.repeat(Math.floor(offer.rating));
        const priceHTML = offer.originalPrice 
            ? `<span class="text-gray-500 line-through text-lg">€${offer.originalPrice}</span>
               <span class="text-3xl font-bold text-kitarly-pink ml-2">€${offer.price}</span>`
            : `<span class="text-3xl font-bold text-kitarly-pink">€${offer.price}</span>`;

        const badge = offer.discount 
            ? `<span class="bg-kitarly-pink text-white px-3 py-1 rounded-full text-sm font-semibold">-${offer.discount}% OFF</span>` 
            : '';

        return `
            <div class="pt-20 pb-12">
                <div class="max-w-7xl mx-auto px-4">
                    ${Components.breadcrumbs([
                        { label: 'Offers', path: '/offers' },
                        { label: offer.title, path: `/offer/${offer.id}` }
                    ])}
                    
                    <!-- Offer Header -->
                    <div class="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                        <!-- Image Gallery -->
                        <div>
                            ${offer.images ? Components.imageGallery(offer.images, offer.title) : `
                                <div class="h-96 rounded-xl overflow-hidden">
                                    <img src="${offer.image}" alt="${offer.title}" class="w-full h-full object-cover">
                                </div>
                            `}
                        </div>
                        
                        <!-- Offer Info -->
                        <div class="lg:pl-8">
                            <div class="flex items-center gap-3 mb-4">
                                <h1 class="text-3xl font-bold">${offer.title}</h1>
                                ${badge}
                            </div>
                            
                            <div class="flex items-center gap-2 mb-4">
                                <i class="fas fa-map-marker-alt text-kitarly-pink"></i>
                                <span class="text-gray-600">${offer.location}</span>
                            </div>
                            
                            <div class="flex items-center gap-4 mb-6">
                                <div class="flex items-center gap-1">
                                    ${ratingStars}
                                    <span class="ml-2 text-gray-600">${offer.rating}/5 (${offer.reviews} reviews)</span>
                                </div>
                            </div>
                            
                            <div class="bg-gray-50 rounded-lg p-6 mb-6">
                                <div class="flex items-center justify-between mb-4">
                                    <div>
                                        <p class="text-gray-600 text-sm">Price per person</p>
                                        <div class="flex items-center">
                                            ${priceHTML}
                                        </div>
                                    </div>
                                    <div class="text-right">
                                        <p class="text-gray-600 text-sm">Duration</p>
                                        <p class="font-semibold">${offer.duration}</p>
                                    </div>
                                </div>
                                
                                <button onclick="alert('Booking functionality would be implemented here!')" class="w-full bg-kitarly-pink text-white py-3 rounded-lg font-semibold hover:bg-kitarly-hot-pink transition-colors">
                                    <i class="fas fa-calendar-check mr-2"></i>
                                    Book Now
                                </button>
                            </div>
                            
                            <!-- Quick Info -->
                            <div class="grid grid-cols-2 gap-4 text-sm">
                                <div class="flex items-center gap-2">
                                    <i class="fas fa-plane text-kitarly-pink"></i>
                                    <span>Flights Included</span>
                                </div>
                                <div class="flex items-center gap-2">
                                    <i class="fas fa-bed text-kitarly-pink"></i>
                                    <span>Hotel Included</span>
                                </div>
                                <div class="flex items-center gap-2">
                                    <i class="fas fa-utensils text-kitarly-pink"></i>
                                    <span>Breakfast Included</span>
                                </div>
                                <div class="flex items-center gap-2">
                                    <i class="fas fa-shield-alt text-kitarly-pink"></i>
                                    <span>Free Cancellation</span>
                                </div>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Offer Details Tabs -->
                    <div class="bg-white rounded-xl shadow-lg p-6">
                        <div class="border-b border-gray-200 mb-6">
                            <nav class="flex space-x-8">
                                <button onclick="showTab('overview')" class="tab-button active py-2 px-1 border-b-2 border-kitarly-pink text-kitarly-pink font-medium">
                                    Overview
                                </button>
                                ${offer.itinerary ? `
                                    <button onclick="showTab('itinerary')" class="tab-button py-2 px-1 border-b-2 border-transparent text-gray-500 hover:text-gray-700">
                                        Itinerary
                                    </button>
                                ` : ''}
                                ${offer.included ? `
                                    <button onclick="showTab('included')" class="tab-button py-2 px-1 border-b-2 border-transparent text-gray-500 hover:text-gray-700">
                                        What's Included
                                    </button>
                                ` : ''}
                            </nav>
                        </div>
                        
                        <!-- Overview Tab -->
                        <div id="overview-tab" class="tab-content">
                            <h3 class="text-xl font-bold mb-4">About This Experience</h3>
                            <p class="text-gray-600 mb-6">${offer.description || 'Discover amazing experiences with this carefully curated travel package.'}</p>
                            
                            ${offer.highlights ? `
                                <h4 class="font-semibold mb-3">Highlights</h4>
                                <ul class="space-y-2 mb-6">
                                    ${offer.highlights.map(highlight => `
                                        <li class="flex items-start gap-2">
                                            <i class="fas fa-check-circle text-kitarly-pink mt-1"></i>
                                            <span class="text-gray-600">${highlight}</span>
                                        </li>
                                    `).join('')}
                                </ul>
                            ` : ''}
                        </div>
                        
                        <!-- Itinerary Tab -->
                        ${offer.itinerary ? `
                            <div id="itinerary-tab" class="tab-content hidden">
                                <h3 class="text-xl font-bold mb-4">Day by Day Itinerary</h3>
                                <div class="space-y-6">
                                    ${offer.itinerary.map(day => `
                                        <div class="border-l-4 border-kitarly-pink pl-6">
                                            <h4 class="font-bold text-lg mb-2">Day ${day.day}: ${day.title}</h4>
                                            <ul class="space-y-1">
                                                ${day.activities.map(activity => `
                                                    <li class="text-gray-600">• ${activity}</li>
                                                `).join('')}
                                            </ul>
                                        </div>
                                    `).join('')}
                                </div>
                            </div>
                        ` : ''}
                        
                        <!-- What's Included Tab -->
                        ${offer.included ? `
                            <div id="included-tab" class="tab-content hidden">
                                <div class="grid grid-cols-1 md:grid-cols-2 gap-8">
                                    <div>
                                        <h4 class="font-bold text-lg mb-4 text-green-600">✓ Included</h4>
                                        <ul class="space-y-2">
                                            ${offer.included.map(item => `
                                                <li class="flex items-start gap-2">
                                                    <i class="fas fa-check text-green-500 mt-1"></i>
                                                    <span class="text-gray-600">${item}</span>
                                                </li>
                                            `).join('')}
                                        </ul>
                                    </div>
                                    
                                    ${offer.notIncluded ? `
                                        <div>
                                            <h4 class="font-bold text-lg mb-4 text-red-600">✗ Not Included</h4>
                                            <ul class="space-y-2">
                                                ${offer.notIncluded.map(item => `
                                                    <li class="flex items-start gap-2">
                                                        <i class="fas fa-times text-red-500 mt-1"></i>
                                                        <span class="text-gray-600">${item}</span>
                                                    </li>
                                                `).join('')}
                                            </ul>
                                        </div>
                                    ` : ''}
                                </div>
                                
                                ${offer.importantInfo ? `
                                    <div class="mt-8 p-4 bg-yellow-50 rounded-lg">
                                        <h5 class="font-semibold mb-2">Important Information</h5>
                                        <ul class="space-y-1 text-sm text-gray-600">
                                            ${offer.importantInfo.map(info => `
                                                <li>• ${info}</li>
                                            `).join('')}
                                        </ul>
                                    </div>
                                ` : ''}
                            </div>
                        ` : ''}
                    </div>
                </div>
            </div>
            
            <script>
                function showTab(tabName) {
                    // Hide all tabs
                    document.querySelectorAll('.tab-content').forEach(tab => tab.classList.add('hidden'));
                    // Remove active class from all buttons
                    document.querySelectorAll('.tab-button').forEach(btn => {
                        btn.classList.remove('border-kitarly-pink', 'text-kitarly-pink');
                        btn.classList.add('border-transparent', 'text-gray-500');
                    });
                    
                    // Show selected tab
                    document.getElementById(tabName + '-tab').classList.remove('hidden');
                    // Add active class to clicked button
                    event.target.classList.remove('border-transparent', 'text-gray-500');
                    event.target.classList.add('border-kitarly-pink', 'text-kitarly-pink');
                }
            </script>
        `;
    },

    destinationDetail: (slug) => {
        const destination = KitarlyData.destinations.find(d => d.slug === slug);
        
        if (!destination) {
            return `
                <div class="min-h-screen flex items-center justify-center">
                    <div class="text-center">
                        <i class="fas fa-exclamation-triangle text-6xl text-kitarly-pink mb-4"></i>
                        <h1 class="text-2xl font-bold mb-2">Destination Not Found</h1>
                        <p class="text-gray-600 mb-4">Sorry, we couldn't find this destination.</p>
                        <button onclick="router.navigate('/')" class="bg-kitarly-pink text-white px-6 py-2 rounded-full font-semibold hover:bg-kitarly-hot-pink">
                            Back to Home
                        </button>
                    </div>
                </div>
            `;
        }

        // Get offers for this destination
        const destinationOffers = KitarlyData.offers.filter(offer => 
            offer.location.toLowerCase().includes(destination.name.toLowerCase())
        );

        return `
            <div class="pt-20 pb-12">
                <div class="max-w-7xl mx-auto px-4">
                    ${Components.breadcrumbs([
                        { label: 'Destinations', path: '/' },
                        { label: destination.name, path: `/dest/${destination.slug}` }
                    ])}
                    
                    <!-- Destination Hero -->
                    <div class="relative h-96 rounded-2xl overflow-hidden mb-8">
                        <img src="${destination.image}" alt="${destination.name}" class="w-full h-full object-cover">
                        <div class="absolute inset-0 bg-black bg-opacity-40 flex items-end">
                            <div class="p-8 text-white">
                                <h1 class="text-4xl font-bold mb-2">${destination.name}</h1>
                                <p class="text-lg">${destination.description}</p>
                            </div>
                        </div>
                    </div>
                    
                    <!-- Available Offers -->
                    ${destinationOffers.length > 0 ? `
                        <section class="mb-12">
                            <h2 class="text-2xl font-bold mb-6">Available Offers in ${destination.name}</h2>
                            <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                                ${destinationOffers.map(offer => Components.offerCard(offer)).join('')}
                            </div>
                        </section>
                    ` : `
                        <section class="mb-12 text-center py-12">
                            <i class="fas fa-search text-6xl text-gray-300 mb-4"></i>
                            <h2 class="text-2xl font-bold mb-2">No offers available</h2>
                            <p class="text-gray-600 mb-6">We're working on adding amazing offers for ${destination.name}. Check back soon!</p>
                            <button onclick="router.navigate('/offers')" class="bg-kitarly-pink text-white px-6 py-3 rounded-full font-semibold hover:bg-kitarly-hot-pink">
                                View All Offers
                            </button>
                        </section>
                    `}
                </div>
            </div>
        `;
    }
};

// Add helper functions
window.clearAllFilters = function() {
    document.querySelectorAll('input[type="checkbox"]').forEach(cb => cb.checked = false);
    console.log('Filters cleared');
    // Trigger a re-render of offers
    window.filterAndDisplayOffers();
};

window.applyFilters = function() {
    console.log('Filters applied');
    window.filterAndDisplayOffers();
};

window.toggleWishlist = function(offerId) {
    console.log('Toggle wishlist for:', offerId);
    event.stopPropagation();
    
    // Get the heart icon
    const heartIcon = event.target.closest('button').querySelector('i');
    
    // Toggle between filled and empty heart
    if (heartIcon.classList.contains('far')) {
        heartIcon.classList.remove('far');
        heartIcon.classList.add('fas');
        heartIcon.style.color = '#E91E63';
    } else {
        heartIcon.classList.remove('fas');
        heartIcon.classList.add('far');
        heartIcon.style.color = '';
    }
};

window.sortOffers = function(sortBy) {
    console.log('Sort by:', sortBy);
    window.currentSort = sortBy;
    window.filterAndDisplayOffers();
};

window.setViewMode = function(mode) {
    console.log('View mode:', mode);
    const gridContainer = document.querySelector('.grid');
    const buttons = document.querySelectorAll('[onclick*="setViewMode"]');
    
    // Update button states
    buttons.forEach(btn => {
        btn.classList.remove('text-kitarly-pink');
        btn.classList.add('text-gray-500');
    });
    event.target.classList.remove('text-gray-500');
    event.target.classList.add('text-kitarly-pink');
    
    // Update grid layout
    if (mode === 'list') {
        gridContainer.className = 'space-y-4';
        // Re-render offers in list view (simplified)
        window.filterAndDisplayOffers(mode);
    } else {
        gridContainer.className = 'grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6';
        window.filterAndDisplayOffers(mode);
    }
};

// Enhanced filtering function
window.filterAndDisplayOffers = function(viewMode = 'grid') {
    // Get all offers (this should match the allOffers array from the offers page)
    const allOffers = [
        ...KitarlyData.offers,
        {
            id: "venice-romance",
            title: "Romantic Venice Getaway",
            location: "Venice, Italy",
            duration: "3 nights",
            type: "Flight + Hotel",
            price: 389,
            originalPrice: 489,
            discount: 20,
            rating: 4.6,
            reviews: 423,
            image: "https://images.unsplash.com/photo-1523906834658-6e24ef2386f9?w=400"
        },
        {
            id: "london-explorer",
            title: "London City Explorer",
            location: "London, UK",
            duration: "4 nights",
            type: "Flight + Hotel",
            price: 449,
            rating: 4.7,
            reviews: 612,
            image: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?w=400"
        },
        {
            id: "prague-winter",
            title: "Magical Prague",
            location: "Prague, Czech Republic",
            duration: "3 nights",
            type: "Flight + Hotel",
            price: 259,
            originalPrice: 359,
            discount: 28,
            rating: 4.5,
            reviews: 334,
            image: "https://images.unsplash.com/photo-1549918867-79a88213afc3?w=400"
        },
        {
            id: "berlin-culture",
            title: "Berlin Culture & History",
            location: "Berlin, Germany",
            duration: "3 nights",
            type: "Flight + Hotel",
            price: 319,
            rating: 4.4,
            reviews: 287,
            image: "https://images.unsplash.com/photo-1560969184-10fe8719e047?w=400"
        },
        {
            id: "lisbon-sunshine",
            title: "Sunny Lisbon Escape",
            location: "Lisbon, Portugal",
            duration: "4 nights",
            type: "Flight + Hotel",
            price: 369,
            originalPrice: 469,
            discount: 21,
            rating: 4.6,
            reviews: 445,
            image: "https://images.unsplash.com/photo-1585208798174-6cedd86e019a?w=400"
        },
        {
            id: "vienna-imperial",
            title: "Imperial Vienna Tour",
            location: "Vienna, Austria",
            duration: "3 nights",
            type: "Flight + Hotel",
            price: 399,
            rating: 4.7,
            reviews: 356,
            image: "https://images.unsplash.com/photo-1516550893923-42d28e5677af?w=400"
        },
        {
            id: "copenhagen-hygge",
            title: "Copenhagen Hygge Experience",
            location: "Copenhagen, Denmark",
            duration: "3 nights",
            type: "Flight + Hotel",
            price: 429,
            originalPrice: 529,
            discount: 19,
            rating: 4.5,
            reviews: 298,
            image: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?w=400"
        },
        {
            id: "budapest-thermal",
            title: "Budapest Thermal Spa Break",
            location: "Budapest, Hungary",
            duration: "4 nights",
            type: "Flight + Hotel",
            price: 289,
            rating: 4.6,
            reviews: 412,
            badge: "Hot Deal",
            image: "https://images.unsplash.com/photo-1549877452-9c387954fbc2?w=400"
        }
    ];
    
    let filteredOffers = [...allOffers];
    
    // Apply search filter first
    if (window.currentSearch && window.currentSearch.trim() !== '') {
        filteredOffers = filteredOffers.filter(offer => 
            offer.title.toLowerCase().includes(window.currentSearch) ||
            offer.location.toLowerCase().includes(window.currentSearch) ||
            offer.type.toLowerCase().includes(window.currentSearch)
        );
    }
    
    // Apply filters based on checkboxes
    const checkedFilters = document.querySelectorAll('input[type="checkbox"]:checked');
    
    // Filter by price range
    checkedFilters.forEach(filter => {
        const label = filter.nextElementSibling.textContent;
        if (label.includes('Under €200')) {
            filteredOffers = filteredOffers.filter(offer => offer.price < 200);
        } else if (label.includes('€200 - €300')) {
            filteredOffers = filteredOffers.filter(offer => offer.price >= 200 && offer.price <= 300);
        } else if (label.includes('€300 - €500')) {
            filteredOffers = filteredOffers.filter(offer => offer.price >= 300 && offer.price <= 500);
        } else if (label.includes('€500+')) {
            filteredOffers = filteredOffers.filter(offer => offer.price > 500);
        }
        // Add more filter logic for duration, destinations, etc.
    });
    
    // Apply sorting
    const sortBy = window.currentSort || 'recommended';
    switch (sortBy) {
        case 'price-low':
            filteredOffers.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            filteredOffers.sort((a, b) => b.price - a.price);
            break;
        case 'rating':
            filteredOffers.sort((a, b) => b.rating - a.rating);
            break;
        case 'discount':
            filteredOffers.sort((a, b) => (b.discount || 0) - (a.discount || 0));
            break;
    }
    
    // Update the offers grid
    const gridContainer = document.querySelector('.grid, .space-y-4');
    if (gridContainer) {
        gridContainer.innerHTML = filteredOffers.map(offer => `
            <div class="bg-white rounded-lg overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 cursor-pointer">
                <div class="relative">
                    <img src="${offer.image}" alt="${offer.title}" class="w-full h-48 object-cover">
                    ${offer.discount ? `
                        <span class="absolute top-3 left-3 bg-kitarly-pink text-white px-3 py-1 rounded-full text-xs font-semibold">
                            -${offer.discount}%
                        </span>
                    ` : ''}
                    ${offer.badge ? `
                        <span class="absolute top-3 left-3 bg-orange-500 text-white px-3 py-1 rounded-full text-xs font-semibold">
                            ${offer.badge}
                        </span>
                    ` : ''}
                    <button onclick="toggleWishlist('${offer.id}')" class="absolute top-3 right-3 bg-white/90 backdrop-blur p-2 rounded-full hover:bg-white transition">
                        <i class="far fa-heart text-kitarly-pink"></i>
                    </button>
                </div>
                <div class="p-4">
                    <div class="flex items-start justify-between mb-2">
                        <h3 class="font-bold text-lg text-gray-900">${offer.title}</h3>
                        <div class="flex items-center gap-1">
                            <i class="fas fa-star text-yellow-400 text-sm"></i>
                            <span class="text-sm font-semibold">${offer.rating}</span>
                        </div>
                    </div>
                    <p class="text-gray-600 text-sm mb-1">
                        <i class="fas fa-map-marker-alt text-kitarly-pink mr-1"></i>
                        ${offer.location}
                    </p>
                    <p class="text-gray-500 text-sm mb-3">
                        <i class="far fa-calendar-alt text-gray-400 mr-1"></i>
                        ${offer.duration} • ${offer.type}
                    </p>
                    <div class="flex items-center justify-between pt-3 border-t">
                        <div>
                            ${offer.originalPrice ? `
                                <span class="text-gray-400 line-through text-sm">€${offer.originalPrice}</span>
                            ` : ''}
                            <div class="text-2xl font-bold text-kitarly-pink">€${offer.price}</div>
                            <span class="text-xs text-gray-500">per person</span>
                        </div>
                        <button onclick="router.navigate('/offer/${offer.id}')" class="bg-kitarly-pink text-white px-6 py-2 rounded-lg text-sm font-semibold hover:bg-kitarly-hot-pink transition">
                            View Deal
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Update the results count
    const resultsCount = document.querySelector('p.text-gray-600');
    if (resultsCount) {
        resultsCount.innerHTML = `Showing <span class="font-bold text-gray-900">${filteredOffers.length}</span> offers`;
    }
};

// Initialize current sort
window.currentSort = 'recommended';

// Add search functionality
window.searchOffers = function(searchTerm) {
    window.currentSearch = searchTerm.toLowerCase();
    window.filterAndDisplayOffers();
};

// Export for global use
window.Pages = Pages;
