// data.js - Data store for offers and destinations
const KitarlyData = {
    offers: [
        {
            id: "rome-city-break",
            title: "Rome City Break",
            location: "Rome, Italy",
            duration: "3 nights / 4 days",
            type: "Flight + Hotel",
            price: 299,
            originalPrice: 399,
            discount: 25,
            rating: 4.5,
            reviews: 342,
            image: "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800",
            images: [
                "https://images.unsplash.com/photo-1552832230-c0197dd311b5?w=800",
                "https://images.unsplash.com/photo-1529260830199-42c24126f198?w=800",
                "https://images.unsplash.com/photo-1525874684015-58379d421a52?w=800"
            ],
            description: "Experience the eternal city with this exclusive package including flights, accommodation, and guided tours of Rome's most iconic landmarks.",
            highlights: [
                "Return flights from major European cities",
                "3 nights in 4-star hotel near city center",
                "Daily breakfast buffet",
                "Skip-the-line Colosseum tour",
                "Vatican Museums guided visit",
                "Free Wi-Fi and airport transfers"
            ],
            itinerary: [
                {
                    day: 1,
                    title: "Arrival & Roman Evening",
                    activities: [
                        "Airport pickup and hotel check-in",
                        "Welcome drink at rooftop bar",
                        "Evening stroll through Trastevere",
                        "Traditional Roman dinner"
                    ]
                },
                {
                    day: 2,
                    title: "Ancient Rome",
                    activities: [
                        "Colosseum skip-the-line tour",
                        "Roman Forum exploration",
                        "Palatine Hill visit",
                        "Afternoon at leisure"
                    ]
                },
                {
                    day: 3,
                    title: "Vatican City",
                    activities: [
                        "Vatican Museums guided tour",
                        "Sistine Chapel visit",
                        "St. Peter's Basilica",
                        "Castel Sant'Angelo optional visit"
                    ]
                },
                {
                    day: 4,
                    title: "Departure",
                    activities: [
                        "Hotel checkout",
                        "Last-minute shopping",
                        "Airport transfer"
                    ]
                }
            ],
            included: [
                "Return economy flights",
                "3 nights accommodation",
                "Daily breakfast",
                "Airport transfers",
                "2 guided tours",
                "24/7 support"
            ],
            notIncluded: [
                "Travel insurance",
                "Lunch and dinner",
                "Personal expenses",
                "City tourist tax (paid locally)"
            ],
            importantInfo: [
                "Valid passport required",
                "Check-in from 14:00",
                "City tax: €6 per person per night",
                "Free cancellation up to 48 hours"
            ]
        },
        {
            id: "paris-romance",
            title: "Paris Romance Package",
            location: "Paris, France",
            duration: "4 nights / 5 days",
            type: "Flight + Hotel",
            price: 459,
            originalPrice: null,
            discount: null,
            rating: 4.8,
            reviews: 567,
            image: "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800",
            images: [
                "https://images.unsplash.com/photo-1499856871958-5b9627545d1a?w=800",
                "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800",
                "https://images.unsplash.com/photo-1549144511-f099e773c147?w=800"
            ],
            description: "Fall in love with the City of Light. This romantic package includes luxury accommodation, Seine river cruise, and unforgettable experiences.",
            highlights: [
                "Boutique hotel in Marais district",
                "Champagne sunset at Eiffel Tower",
                "Seine river dinner cruise",
                "Louvre Museum skip-the-line",
                "Versailles day trip",
                "Montmartre walking tour"
            ],
            itinerary: [
                {
                    day: 1,
                    title: "Bonjour Paris",
                    activities: [
                        "Arrival and hotel check-in",
                        "Welcome champagne",
                        "Evening at leisure in Marais"
                    ]
                },
                {
                    day: 2,
                    title: "Iconic Landmarks",
                    activities: [
                        "Eiffel Tower morning visit",
                        "Champs-Élysées walk",
                        "Arc de Triomphe",
                        "Seine river dinner cruise"
                    ]
                },
                {
                    day: 3,
                    title: "Art & Culture",
                    activities: [
                        "Louvre Museum guided tour",
                        "Musée d'Orsay visit",
                        "Latin Quarter exploration",
                        "Optional cabaret show"
                    ]
                },
                {
                    day: 4,
                    title: "Royal Versailles",
                    activities: [
                        "Full day at Versailles Palace",
                        "Gardens and Trianon palaces",
                        "Return to Paris",
                        "Farewell dinner"
                    ]
                },
                {
                    day: 5,
                    title: "Au Revoir",
                    activities: [
                        "Hotel checkout",
                        "Optional morning market visit",
                        "Airport transfer"
                    ]
                }
            ],
            included: [
                "Return flights",
                "4 nights boutique hotel",
                "Daily breakfast",
                "Seine cruise with dinner",
                "Museum passes",
                "Versailles tour"
            ],
            notIncluded: [
                "Travel insurance",
                "Most meals",
                "Metro tickets",
                "Optional activities"
            ],
            importantInfo: [
                "Valid ID required for EU citizens",
                "Museum passes included",
                "Hotel in central location",
                "Free cancellation available"
            ]
        },
        {
            id: "santorini-dreams",
            title: "Santorini Dreams",
            location: "Santorini, Greece",
            duration: "5 nights / 6 days",
            type: "Flight + Hotel",
            price: 689,
            originalPrice: null,
            discount: null,
            rating: 4.9,
            reviews: 891,
            badge: "Bestseller",
            image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800",
            images: [
                "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800",
                "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800",
                "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=800"
            ],
            description: "Discover the magic of Santorini with breathtaking sunsets, crystal-clear waters, and authentic Greek hospitality in this dream package.",
            highlights: [
                "Cave hotel with caldera view",
                "Sunset catamaran cruise",
                "Wine tasting tour",
                "Oia sunset experience",
                "Beach day at Red Beach",
                "Traditional Greek cooking class"
            ],
            itinerary: [
                {
                    day: 1,
                    title: "Welcome to Paradise",
                    activities: [
                        "Airport transfer to hotel",
                        "Check-in with welcome drink",
                        "Orientation walk in Fira",
                        "Sunset dinner"
                    ]
                },
                {
                    day: 2,
                    title: "Catamaran Adventure",
                    activities: [
                        "Full day catamaran cruise",
                        "Swimming at Hot Springs",
                        "BBQ lunch on board",
                        "Snorkeling at White Beach"
                    ]
                },
                {
                    day: 3,
                    title: "Wine & Dine",
                    activities: [
                        "Winery tour (3 wineries)",
                        "Wine tasting with local snacks",
                        "Traditional taverna lunch",
                        "Free evening"
                    ]
                },
                {
                    day: 4,
                    title: "Explore Oia",
                    activities: [
                        "Morning trip to Oia village",
                        "Blue dome churches photo spots",
                        "Shopping and lunch",
                        "Famous Oia sunset viewing"
                    ]
                },
                {
                    day: 5,
                    title: "Beach & Relax",
                    activities: [
                        "Red Beach visit",
                        "Perissa Black Beach",
                        "Optional water sports",
                        "Farewell dinner"
                    ]
                },
                {
                    day: 6,
                    title: "Departure",
                    activities: [
                        "Hotel checkout",
                        "Last photos at caldera",
                        "Airport transfer"
                    ]
                }
            ],
            included: [
                "Return flights",
                "5 nights cave hotel",
                "Daily breakfast",
                "Catamaran cruise",
                "Wine tour",
                "All transfers"
            ],
            notIncluded: [
                "Travel insurance",
                "Lunches and dinners",
                "Personal expenses",
                "Tips and gratuities"
            ],
            importantInfo: [
                "Best time: April to October",
                "Bring comfortable walking shoes",
                "Sun protection essential",
                "Drone photography restricted"
            ]
        }
    ],
    
    destinations: [
        {
            slug: "prague-cz",
            city: "Prague",
            country: "Czech Republic",
            title: "Prague: The City of a Hundred Spires",
            description: "Step into a fairy tale in Prague, where Gothic spires, baroque buildings, and medieval squares create an enchanting atmosphere.",
            image: "https://images.unsplash.com/photo-1549918867-79a88213afc3?w=1200",
            images: [
                "https://images.unsplash.com/photo-1549918867-79a88213afc3?w=800",
                "https://images.unsplash.com/photo-1541849546-216549ae216d?w=800",
                "https://images.unsplash.com/photo-1519677100203-a0e668c92439?w=800"
            ],
            whyGo: [
                "Stunning medieval architecture",
                "Affordable luxury experiences",
                "World-famous Czech beer",
                "Rich cultural heritage",
                "Vibrant nightlife",
                "Christmas markets magic"
            ],
            topSights: [
                {
                    name: "Prague Castle",
                    description: "Largest ancient castle complex in the world"
                },
                {
                    name: "Charles Bridge",
                    description: "Iconic 14th-century stone bridge"
                },
                {
                    name: "Old Town Square",
                    description: "Heart of historic Prague with Astronomical Clock"
                },
                {
                    name: "Jewish Quarter",
                    description: "Historic synagogues and cemetery"
                },
                {
                    name: "Petřín Tower",
                    description: "Mini Eiffel Tower with panoramic views"
                }
            ],
            bestTime: "April to May and September to October for pleasant weather and fewer crowds. December for magical Christmas markets.",
            localTips: [
                "Try traditional goulash and trdelník",
                "Use public transport - it's excellent and cheap",
                "Avoid exchange offices on main streets",
                "Book restaurants in advance during peak season",
                "Climb towers for best city views"
            ],
            averageTemp: {
                summer: "22°C",
                winter: "2°C"
            },
            currency: "Czech Koruna (CZK)",
            language: "Czech",
            priceRange: "€€",
            relatedOffers: ["prague-magic", "eastern-europe-tour"]
        },
        {
            slug: "santorini-gr",
            city: "Santorini",
            country: "Greece",
            title: "Santorini: Island of Dreams",
            description: "Experience the ultimate Greek island paradise with its iconic blue-domed churches, dramatic caldera views, and legendary sunsets.",
            image: "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=1200",
            images: [
                "https://images.unsplash.com/photo-1533105079780-92b9be482077?w=800",
                "https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?w=800",
                "https://images.unsplash.com/photo-1594736797933-d0501ba2fe65?w=800"
            ],
            whyGo: [
                "World's most famous sunset",
                "Unique volcanic beaches",
                "Romantic cave hotels",
                "Excellent local wines",
                "Ancient ruins of Akrotiri",
                "Incredible Greek cuisine"
            ],
            topSights: [
                {
                    name: "Oia Village",
                    description: "Picture-perfect village with sunset views"
                },
                {
                    name: "Red Beach",
                    description: "Unique volcanic red sand beach"
                },
                {
                    name: "Akrotiri",
                    description: "Ancient Minoan Bronze Age settlement"
                },
                {
                    name: "Fira Town",
                    description: "Capital with caldera-edge restaurants"
                },
                {
                    name: "Santo Winery",
                    description: "Wine tasting with panoramic views"
                }
            ],
            bestTime: "April to early June and September to October. July-August is peak season with crowds and high prices.",
            localTips: [
                "Book sunset restaurants well in advance",
                "Rent an ATV to explore the island",
                "Try local Assyrtiko wine",
                "Visit beaches early to avoid crowds",
                "Stay in Oia or Imerovigli for best views"
            ],
            averageTemp: {
                summer: "28°C",
                winter: "12°C"
            },
            currency: "Euro (€)",
            language: "Greek",
            priceRange: "€€€€",
            relatedOffers: ["santorini-dreams", "greek-island-hopping"]
        },
        {
            slug: "amsterdam-nl",
            city: "Amsterdam",
            country: "Netherlands",
            title: "Amsterdam: Venice of the North",
            description: "Discover a city of canals, culture, and character where historic charm meets modern innovation and liberal attitudes.",
            image: "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=1200",
            images: [
                "https://images.unsplash.com/photo-1534351590666-13e3e96b5017?w=800",
                "https://images.unsplash.com/photo-1512470876302-972faa2aa9a4?w=800",
                "https://images.unsplash.com/photo-1584003860035-0d80c3dc0604?w=800"
            ],
            whyGo: [
                "Picturesque canal system",
                "World-class museums",
                "Vibrant cycling culture",
                "Historic architecture",
                "Liberal atmosphere",
                "Tulip season beauty"
            ],
            topSights: [
                {
                    name: "Anne Frank House",
                    description: "Moving historical museum"
                },
                {
                    name: "Van Gogh Museum",
                    description: "Largest collection of Van Gogh's works"
                },
                {
                    name: "Rijksmuseum",
                    description: "Dutch Golden Age masterpieces"
                },
                {
                    name: "Jordaan District",
                    description: "Trendy neighborhood with cafes and boutiques"
                },
                {
                    name: "Vondelpark",
                    description: "City's green heart for relaxation"
                }
            ],
            bestTime: "April to May for tulip season, June to August for warm weather. December for festive atmosphere.",
            localTips: [
                "Rent a bike to explore like a local",
                "Book museum tickets online in advance",
                "Try Dutch cheese at local markets",
                "Take a canal cruise at sunset",
                "Respect the bike lanes!"
            ],
            averageTemp: {
                summer: "20°C",
                winter: "5°C"
            },
            currency: "Euro (€)",
            language: "Dutch",
            priceRange: "€€€",
            relatedOffers: ["amsterdam-adventure", "benelux-tour"]
        }
    ]
};

// Export for use in other modules
window.KitarlyData = KitarlyData;
