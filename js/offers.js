// offers.js - Updated for SPA with router integration
(function() {
    // This file now works with the main data.js
    // Additional offer-related functions can be added here
    
    // Function to search offers
    window.searchOffers = function(query) {
        const results = KitarlyData.offers.filter(offer => 
            offer.title.toLowerCase().includes(query.toLowerCase()) ||
            offer.location.toLowerCase().includes(query.toLowerCase())
        );
        return results;
    };

    // Function to filter offers by price
    window.filterOffersByPrice = function(minPrice, maxPrice) {
        return KitarlyData.offers.filter(offer => 
            offer.price >= minPrice && offer.price <= maxPrice
        );
    };

    // Function to get featured offers
    window.getFeaturedOffers = function() {
        return KitarlyData.offers.filter(offer => offer.badge || offer.discount);
    };

    // Function to sort offers
    window.sortOffers = function(sortBy) {
        const offers = [...KitarlyData.offers];
        switch(sortBy) {
            case 'price-low':
                return offers.sort((a, b) => a.price - b.price);
            case 'price-high':
                return offers.sort((a, b) => b.price - a.price);
            case 'rating':
                return offers.sort((a, b) => b.rating - a.rating);
            case 'discount':
                return offers.sort((a, b) => (b.discount || 0) - (a.discount || 0));
            default:
                return offers;
        }
    };

    console.log('Offers module loaded');
})();
