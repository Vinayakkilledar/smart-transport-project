// Smart Transport Home Page - Real-time System Management
class SmartTransportHome {
    constructor() {
        this.map = null;
        this.heatmap = null;
        this.markers = [];
        this.userMarkers = {}; // New dictionary for active users
        this.charts = {};
        this.updateInterval = null;
        this.systemStatus = 'normal';
        this.currentUserLocation = null;
        this.lastTrackSentTime = 0;

        this.initializeGeoData();
        this.dataPoints = []; // Start empty until selection


        this.init();
    }

    init() {
        this.initializeMap();
        this.setupEventListeners();
        this.setupAdminPanel();
        this.setupLocationFilters();
        this.initializeCharts();
        this.startRealTimeUpdates();
        this.updateSystemMetrics();
        this.startLiveUserTracking();

        // Mobile Menu Setup
        this.setupMobileMenu();

        // Default selection logic
        setTimeout(() => {
            const countrySelect = document.getElementById('countrySelect');
            if (countrySelect) {
                countrySelect.value = 'India';
                countrySelect.dispatchEvent(new Event('change'));

                const stateSelect = document.getElementById('stateSelect');
                stateSelect.value = 'Maharashtra';
                stateSelect.dispatchEvent(new Event('change'));

                const districtSelect = document.getElementById('districtSelect');
                districtSelect.value = 'Mumbai';
                districtSelect.dispatchEvent(new Event('change'));
            }
        }, 500);
    }

    setupMobileMenu() {
        const menuBtn = document.getElementById('mobileMenuBtn');
        const navMenu = document.getElementById('navMenu');

        if (menuBtn && navMenu) {
            menuBtn.addEventListener('click', () => {
                navMenu.classList.toggle('active');
            });

            // Close menu if user clicks outside
            document.addEventListener('click', (e) => {
                if (!menuBtn.contains(e.target) && !navMenu.contains(e.target)) {
                    navMenu.classList.remove('active');
                }
            });
        }
    }

    initializeGeoData() {
        this.geoLocations = {
            "India": {
                "Andhra Pradesh": {
                    "Anantapur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chittoor": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "East Godavari": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Guntur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Krishna": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kurnool": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nellore": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Prakasam": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Srikakulam": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Visakhapatnam": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Vizianagaram": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "West Godavari": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "YSR Kadapa": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Arunachal Pradesh": {
                    "Tawang": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "West Kameng": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "East Kameng": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Papum Pare": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kurung Kumey": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kra Daadi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Lower Subansiri": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Upper Subansiri": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "West Siang": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "East Siang": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Siang": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Upper Siang": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Lower Siang": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Lower Dibang Valley": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dibang Valley": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Anjaw": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Lohit": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Namsai": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Changlang": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Tirap": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Longding": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Assam": {
                    "Baksa": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Barpeta": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Biswanath": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bongaigaon": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Cachar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Charaideo": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chirang": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Darrang": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dhemaji": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dhubri": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dibrugarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Goalpara": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Golaghat": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Hailakandi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Hojai": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jorhat": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kamrup Metropolitan": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kamrup": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Karbi Anglong": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Karimganj": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kokrajhar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Lakhimpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Majuli": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Morigaon": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nagaon": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nalbari": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dima Hasao": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sivasagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sonitpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "South Salmara-Mankachar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Tinsukia": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Udalguri": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "West Karbi Anglong": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Bihar": {
                    "Araria": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Arwal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Aurangabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Banka": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Begusarai": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bhagalpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bhojpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Buxar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Darbhanga": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "East Champaran (Motihari)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Gaya": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Gopalganj": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jamui": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jehanabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kaimur (Bhabua)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Katihar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Khagaria": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kishanganj": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Lakhisarai": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Madhepura": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Madhubani": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Munger (Monghyr)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Muzaffarpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nalanda": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nawada": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Patna": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Purnia (Purnea)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Rohtas": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Saharsa": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Samastipur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Saran": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sheikhpura": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sheohar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sitamarhi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Siwan": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Supaul": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Vaishali": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "West Champaran": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Chandigarh (UT)": {
                    "Chandigarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Chhattisgarh": {
                    "Balod": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Baloda Bazar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Balrampur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bastar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bemetara": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bijapur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bilaspur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dantewada (South Bastar)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dhamtari": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Durg": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Gariyaband": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Janjgir-Champa": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jashpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kabirdham (Kawardha)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kanker (North Bastar)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kondagaon": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Korba": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Korea (Koriya)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mahasamund": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mungeli": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Narayanpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Raigarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Raipur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Rajnandgaon": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sukma": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Surajpur  ": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Surguja": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Dadra and Nagar Haveli (UT)": {
                    "Dadra & Nagar Haveli": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Daman and Diu (UT)": {
                    "Daman": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Diu": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Delhi (NCT)": {
                    "Central Delhi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "East Delhi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "New Delhi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "North Delhi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "North East  Delhi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "North West  Delhi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Shahdara": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "South Delhi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "South East Delhi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "South West  Delhi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "West Delhi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Goa": {
                    "North Goa": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "South Goa": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Gujarat": {
                    "Ahmedabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Amreli": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Anand": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Aravalli": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Banaskantha (Palanpur)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bharuch": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bhavnagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Botad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chhota Udepur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dahod": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dangs (Ahwa)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Devbhoomi Dwarka": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Gandhinagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Gir Somnath": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jamnagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Junagadh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kachchh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kheda (Nadiad)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mahisagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mehsana": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Morbi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Narmada (Rajpipla)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Navsari": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Panchmahal (Godhra)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Patan": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Porbandar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Rajkot": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sabarkantha (Himmatnagar)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Surat": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Surendranagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Tapi (Vyara)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Vadodara": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Valsad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Haryana": {
                    "Ambala": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bhiwani": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Charkhi Dadri": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Faridabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Fatehabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Gurgaon": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Hisar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jhajjar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jind": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kaithal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Karnal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kurukshetra": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mahendragarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mewat": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Palwal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Panchkula": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Panipat": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Rewari": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Rohtak": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sirsa": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sonipat": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Yamunanagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Himachal Pradesh": {
                    "Bilaspur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chamba": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Hamirpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kangra": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kinnaur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kullu": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Lahaul &amp; Spiti": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mandi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Shimla": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sirmaur (Sirmour)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Solan": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Una": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Jammu and Kashmir": {
                    "Anantnag": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bandipore": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Baramulla": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Budgam": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Doda": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ganderbal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jammu": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kargil": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kathua": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kishtwar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kulgam": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kupwara": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Leh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Poonch": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Pulwama": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Rajouri": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ramban": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Reasi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Samba": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Shopian": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Srinagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Udhampur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Jharkhand": {
                    "Bokaro": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chatra": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Deoghar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dhanbad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dumka": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "East Singhbhum": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Garhwa": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Giridih": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Godda": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Gumla": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Hazaribag": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jamtara": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Khunti": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Koderma": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Latehar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Lohardaga": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Pakur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Palamu": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ramgarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ranchi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sahibganj": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Seraikela-Kharsawan": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Simdega": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "West Singhbhum": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Karnataka": {
                    "Bagalkot": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ballari (Bellary)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Belagavi (Belgaum)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bengaluru (Bangalore) Rural": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bengaluru (Bangalore) Urban": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bidar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chamarajanagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chikballapur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chikkamagaluru (Chikmagalur)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chitradurga": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dakshina Kannada": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Davangere": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dharwad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Gadag": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Hassan": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Haveri": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kalaburagi (Gulbarga)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kodagu": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kolar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Koppal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mandya": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mysuru (Mysore)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Raichur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ramanagara": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Shivamogga (Shimoga)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Tumakuru (Tumkur)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Udupi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Uttara Kannada (Karwar)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Vijayapura (Bijapur)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Yadgir": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Kerala": {
                    "Alappuzha": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ernakulam": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Idukki": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kannur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kasaragod": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kollam": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kottayam": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kozhikode": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Malappuram": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Palakkad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Pathanamthitta": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Thiruvananthapuram": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Thrissur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Wayanad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Lakshadweep (UT)": {
                    "Agatti": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Amini": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Androth": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bithra": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chethlath": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kavaratti": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kadmath": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kalpeni": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kilthan": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Minicoy": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Madhya Pradesh": {
                    "Agar Malwa": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Alirajpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Anuppur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ashoknagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Balaghat": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Barwani": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Betul": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bhind": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bhopal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Burhanpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chhatarpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chhindwara": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Damoh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Datia": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dewas": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dhar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dindori": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Guna": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Gwalior": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Harda": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Hoshangabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Indore": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jabalpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jhabua": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Katni": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Khandwa": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Khargone": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mandla": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mandsaur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Morena": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Narsinghpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Neemuch": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Panna": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Raisen": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Rajgarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ratlam": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Rewa": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Satna": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sehore": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Seoni": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Shahdol": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Shajapur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sheopur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Shivpuri": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sidhi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Singrauli": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Tikamgarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ujjain": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Umaria": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Vidisha": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Maharashtra": {
                    "Ahmednagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Akola": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Amravati": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Aurangabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Beed": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bhandara": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Buldhana": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chandrapur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dhule": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Gadchiroli": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Gondia": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Hingoli": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jalgaon": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jalna": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kolhapur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Latur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mumbai City": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mumbai Suburban": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nagpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nanded": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nandurbar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nashik": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Osmanabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Palghar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Parbhani": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Pune": {
                        "center": {
                            "lat": 18.5204,
                            "lng": 73.8567
                        },
                        "points": [
                            {
                                "lat": 18.5284,
                                "lng": 73.8739,
                                "name": "Pune Junction",
                                "crowd": 400,
                                "capacity": 600
                            },
                            {
                                "lat": 18.5323,
                                "lng": 73.8475,
                                "name": "Shivajinagar",
                                "crowd": 150,
                                "capacity": 400
                            },
                            {
                                "lat": 18.5018,
                                "lng": 73.8636,
                                "name": "Swargate Bus Stand",
                                "crowd": 500,
                                "capacity": 700
                            }
                        ]
                    },
                    "Raigad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ratnagiri": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sangli": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Satara": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sindhudurg": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Solapur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Thane": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Wardha": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Washim": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Yavatmal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mumbai": {
                        "center": {
                            "lat": 19.076,
                            "lng": 72.8777
                        },
                        "points": [
                            {
                                "lat": 19.1197,
                                "lng": 72.8468,
                                "name": "Andheri Station",
                                "crowd": 450,
                                "capacity": 500
                            },
                            {
                                "lat": 19.0544,
                                "lng": 72.8402,
                                "name": "Bandra Station",
                                "crowd": 380,
                                "capacity": 500
                            },
                            {
                                "lat": 19.0178,
                                "lng": 72.8438,
                                "name": "Dadar Station",
                                "crowd": 850,
                                "capacity": 900
                            },
                            {
                                "lat": 18.9398,
                                "lng": 72.8354,
                                "name": "CSMT",
                                "crowd": 600,
                                "capacity": 1000
                            },
                            {
                                "lat": 19.033,
                                "lng": 72.8645,
                                "name": "Sion Station",
                                "crowd": 200,
                                "capacity": 400
                            }
                        ]
                    }
                },
                "Manipur": {
                    "Bishnupur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chandel": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Churachandpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Imphal East": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Imphal West": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jiribam": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kakching": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kamjong": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kangpokpi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Noney": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Pherzawl": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Senapati": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Tamenglong": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Tengnoupal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Thoubal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ukhrul": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Meghalaya": {
                    "East Garo Hills": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "East Jaintia Hills": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "East Khasi Hills": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "North Garo Hills": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ri Bhoi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "South Garo Hills": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "South West Garo Hills ": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "South West Khasi Hills": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "West Garo Hills": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "West Jaintia Hills": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "West Khasi Hills": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Mizoram": {
                    "Aizawl": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Champhai": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kolasib": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Lawngtlai": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Lunglei": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mamit": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Saiha": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Serchhip": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Nagaland": {
                    "Dimapur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kiphire": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kohima": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Longleng": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mokokchung": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mon": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Peren": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Phek": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Tuensang": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Wokha": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Zunheboto": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Odisha": {
                    "Angul": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Balangir": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Balasore": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bargarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bhadrak": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Boudh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Cuttack": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Deogarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dhenkanal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Gajapati": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ganjam": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jagatsinghapur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jajpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jharsuguda": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kalahandi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kandhamal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kendrapara": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kendujhar (Keonjhar)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Khordha": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Koraput": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Malkangiri": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mayurbhanj": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nabarangpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nayagarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nuapada": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Puri": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Rayagada": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sambalpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sonepur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sundargarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Puducherry (UT)": {
                    "Karaikal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mahe": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Pondicherry": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Yanam": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Punjab": {
                    "Amritsar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Barnala": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bathinda": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Faridkot": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Fatehgarh Sahib": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Fazilka": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ferozepur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Gurdaspur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Hoshiarpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jalandhar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kapurthala": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ludhiana": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mansa": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Moga": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Muktsar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nawanshahr (Shahid Bhagat Singh Nagar)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Pathankot": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Patiala": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Rupnagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sahibzada Ajit Singh Nagar (Mohali)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sangrur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Tarn Taran": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Rajasthan": {
                    "Ajmer": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Alwar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Banswara": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Baran": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Barmer": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bharatpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bhilwara": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bikaner": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bundi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chittorgarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Churu": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dausa": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dholpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dungarpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Hanumangarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jaipur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jaisalmer": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jalore": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jhalawar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jhunjhunu": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jodhpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Karauli": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kota": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nagaur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Pali": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Pratapgarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Rajsamand": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sawai Madhopur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sikar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sirohi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sri Ganganagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Tonk": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Udaipur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Sikkim": {
                    "East Sikkim": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "North Sikkim": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "South Sikkim": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "West Sikkim": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Tamil Nadu": {
                    "Ariyalur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chennai": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Coimbatore": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Cuddalore": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dharmapuri": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dindigul": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Erode": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kanchipuram": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kanyakumari": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Karur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Krishnagiri": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Madurai": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nagapattinam": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Namakkal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nilgiris": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Perambalur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Pudukkottai": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ramanathapuram": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Salem": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sivaganga": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Thanjavur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Theni": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Thoothukudi (Tuticorin)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Tiruchirappalli": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Tirunelveli": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Tiruppur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Tiruvallur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Tiruvannamalai": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Tiruvarur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Vellore": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Viluppuram": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Virudhunagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Telangana": {
                    "Adilabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bhadradri Kothagudem": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Hyderabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jagtial": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jangaon": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jayashankar Bhoopalpally": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jogulamba Gadwal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kamareddy": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Karimnagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Khammam": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Komaram Bheem Asifabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mahabubabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mahabubnagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mancherial": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Medak": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Medchal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nagarkurnool": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nalgonda": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nirmal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nizamabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Peddapalli": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Rajanna Sircilla": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Rangareddy": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sangareddy": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Siddipet": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Suryapet": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Vikarabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Wanaparthy": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Warangal (Rural)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Warangal (Urban)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Yadadri Bhuvanagiri": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Tripura": {
                    "Dhalai": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Gomati": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Khowai": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "North Tripura": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sepahijala": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "South Tripura": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Unakoti": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "West Tripura": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Uttarakhand": {
                    "Almora": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bageshwar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chamoli": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Champawat": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dehradun": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Haridwar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nainital": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Pauri Garhwal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Pithoragarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Rudraprayag": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Tehri Garhwal": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Udham Singh Nagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Uttarkashi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Uttar Pradesh": {
                    "Agra": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Aligarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Allahabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ambedkar Nagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Amethi (Chatrapati Sahuji Mahraj Nagar)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Amroha (J.P. Nagar)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Auraiya": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Azamgarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Baghpat": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bahraich": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ballia": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Balrampur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Banda": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Barabanki": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bareilly": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Basti": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bhadohi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bijnor": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Budaun": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bulandshahr": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chandauli": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Chitrakoot": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Deoria": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Etah": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Etawah": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Faizabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Farrukhabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Fatehpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Firozabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Gautam Buddha Nagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ghaziabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Ghazipur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Gonda": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Gorakhpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Hamirpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Hapur (Panchsheel Nagar)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Hardoi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Hathras": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jalaun": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jaunpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jhansi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kannauj": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kanpur Dehat": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kanpur Nagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kanshiram Nagar (Kasganj)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kaushambi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kushinagar (Padrauna)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Lakhimpur - Kheri": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Lalitpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Lucknow": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Maharajganj": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mahoba": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mainpuri": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mathura": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mau": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Meerut": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Mirzapur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Moradabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Muzaffarnagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Pilibhit": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Pratapgarh": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "RaeBareli": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Rampur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Saharanpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sambhal (Bhim Nagar)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sant Kabir Nagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Shahjahanpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Shamali (Prabuddh Nagar)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Shravasti": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Siddharth Nagar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sitapur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sonbhadra": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Sultanpur": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Unnao": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Varanasi": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "West Bengal": {
                    "Alipurduar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Bankura": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Birbhum": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Burdwan (Bardhaman)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Cooch Behar": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Dakshin Dinajpur (South Dinajpur)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Darjeeling": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Hooghly": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Howrah": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Jalpaiguri": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kalimpong": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Kolkata": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Malda": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Murshidabad": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Nadia": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "North 24 Parganas": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Paschim Medinipur (West Medinipur)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Purba Medinipur (East Medinipur)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Purulia": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "South 24 Parganas": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    },
                    "Uttar Dinajpur (North Dinajpur)": {
                        "center": {
                            "lat": 20.5937,
                            "lng": 78.9629
                        },
                        "points": []
                    }
                },
                "Delhi": {
                    "New Delhi": {
                        "center": {
                            "lat": 28.6139,
                            "lng": 77.209
                        },
                        "points": [
                            {
                                "lat": 28.6429,
                                "lng": 77.2191,
                                "name": "NDLS",
                                "crowd": 900,
                                "capacity": 1200
                            },
                            {
                                "lat": 28.6328,
                                "lng": 77.2197,
                                "name": "Rajiv Chowk",
                                "crowd": 400,
                                "capacity": 500
                            },
                            {
                                "lat": 28.583,
                                "lng": 77.2223,
                                "name": "INA",
                                "crowd": 300,
                                "capacity": 600
                            }
                        ]
                    }
                }
            },
            "USA": {
                "New York": {
                    "New York City": {
                        "center": {
                            "lat": 40.7128,
                            "lng": -74.006
                        },
                        "points": [
                            {
                                "lat": 40.7128,
                                "lng": -74.006,
                                "name": "Central Station",
                                "crowd": 120,
                                "capacity": 150
                            },
                            {
                                "lat": 40.758,
                                "lng": -73.9855,
                                "name": "Times Square",
                                "crowd": 200,
                                "capacity": 250
                            },
                            {
                                "lat": 40.7489,
                                "lng": -73.968,
                                "name": "Grand Central",
                                "crowd": 180,
                                "capacity": 200
                            },
                            {
                                "lat": 40.7282,
                                "lng": -73.9942,
                                "name": "Union Square",
                                "crowd": 90,
                                "capacity": 120
                            },
                            {
                                "lat": 40.7794,
                                "lng": -73.9632,
                                "name": "Upper East Side",
                                "crowd": 60,
                                "capacity": 100
                            },
                            {
                                "lat": 40.6892,
                                "lng": -74.0445,
                                "name": "Brooklyn Bridge",
                                "crowd": 150,
                                "capacity": 180
                            },
                            {
                                "lat": 40.7061,
                                "lng": -73.9969,
                                "name": "City Hall",
                                "crowd": 110,
                                "capacity": 140
                            },
                            {
                                "lat": 40.748,
                                "lng": -73.9857,
                                "name": "Empire State",
                                "crowd": 95,
                                "capacity": 110
                            }
                        ]
                    }
                }
            }
        };
    }

    setupLocationFilters() {
        const countrySelect = document.getElementById('countrySelect');
        const stateSelect = document.getElementById('stateSelect');
        const districtSelect = document.getElementById('districtSelect');

        if (!countrySelect || !stateSelect || !districtSelect) return;

        // Populate countries
        Object.keys(this.geoLocations).forEach(country => {
            const option = document.createElement('option');
            option.value = country;
            option.textContent = country;
            countrySelect.appendChild(option);
        });

        countrySelect.addEventListener('change', (e) => {
            const country = e.target.value;
            stateSelect.innerHTML = '<option value="">Select State</option>';
            districtSelect.innerHTML = '<option value="">Select District</option>';
            districtSelect.disabled = true;

            if (country && this.geoLocations[country]) {
                Object.keys(this.geoLocations[country]).forEach(state => {
                    const option = document.createElement('option');
                    option.value = state;
                    option.textContent = state;
                    stateSelect.appendChild(option);
                });
                stateSelect.disabled = false;
            } else {
                stateSelect.disabled = true;
            }
        });

        stateSelect.addEventListener('change', (e) => {
            const country = countrySelect.value;
            const state = e.target.value;
            districtSelect.innerHTML = '<option value="">Select District</option>';

            if (country && state && this.geoLocations[country][state]) {
                Object.keys(this.geoLocations[country][state]).forEach(district => {
                    const option = document.createElement('option');
                    option.value = district;
                    option.textContent = district;
                    districtSelect.appendChild(option);
                });
                districtSelect.disabled = false;
            } else {
                districtSelect.disabled = true;
            }
        });

        districtSelect.addEventListener('change', (e) => {
            const district = e.target.value;
            const submitBtn = document.getElementById('locationSubmitBtn');
            if (submitBtn) {
                submitBtn.disabled = !district;
                if (district) {
                    // Auto trigger location loading when district selected
                    submitBtn.click();
                }
            }
        });

        const submitBtn = document.getElementById('locationSubmitBtn');
        if (submitBtn) {
            submitBtn.addEventListener('click', () => {
                const country = countrySelect.value;
                const state = stateSelect.value;
                const district = districtSelect.value;

                if (country && state && district && this.geoLocations[country][state][district]) {
                    const locationInfo = this.geoLocations[country][state][district];

                    submitBtn.disabled = true;
                    submitBtn.textContent = 'Loading...';

                    // If the default center is present, try to geocode the actual district location
                    if (locationInfo.center.lat === 20.5937 && locationInfo.center.lng === 78.9629) {
                        const geocoder = new google.maps.Geocoder();
                        const address = `${district}, ${state}, ${country}`;

                        geocoder.geocode({ 'address': address }, (results, status) => {
                            if (status === 'OK') {
                                const newLocation = results[0].geometry.location;
                                locationInfo.center = {
                                    lat: newLocation.lat(),
                                    lng: newLocation.lng()
                                };
                                this.loadLocationData(locationInfo, district);
                                submitBtn.disabled = false;
                                submitBtn.textContent = 'Enter';
                            } else {
                                console.warn('Google Geocoding failed: ' + status + '. Trying fallback...');
                                // Fallback to free Nominatim API if Google Maps Geocoding is restricted
                                fetch(`https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(address)}`)
                                    .then(response => response.json())
                                    .then(data => {
                                        if (data && data.length > 0) {
                                            locationInfo.center = {
                                                lat: parseFloat(data[0].lat),
                                                lng: parseFloat(data[0].lon)
                                            };
                                        } else {
                                            console.warn('Fallback geocoding also returned no results.');
                                        }
                                        this.loadLocationData(locationInfo, district);
                                        submitBtn.disabled = false;
                                        submitBtn.textContent = 'Enter';
                                    })
                                    .catch(err => {
                                        console.error('Geocode fallback network error:', err);
                                        this.loadLocationData(locationInfo, district);
                                        submitBtn.disabled = false;
                                        submitBtn.textContent = 'Enter';
                                    });
                            }
                        });
                    } else {
                        // Location already has real coordinates
                        this.loadLocationData(locationInfo, district);
                        submitBtn.disabled = false;
                        submitBtn.textContent = 'Enter';
                    }
                }
            });
        }
    }

    loadLocationData(locationInfo, districtName = null) {
        // Clear existing markers recursively
        this.markers.forEach(({ marker }) => marker.setMap(null));
        this.markers = [];

        if (this.centerMarker) {
            this.centerMarker.setMap(null);
            this.centerMarker = null;
        }

        // Reset heatmap data
        if (this.heatmap) {
            this.heatmap.setData([]);
        }

        // 1. Update existing Map Center & Zoom without re-initialization
        const newCenter = new google.maps.LatLng(locationInfo.center.lat, locationInfo.center.lng);
        this.map.setCenter(newCenter);
        this.map.setZoom(locationInfo.points && locationInfo.points.length > 0 ? 12 : 11);

        // 2. Put a center marker if no custom points exist
        if ((!locationInfo.points || locationInfo.points.length === 0) && districtName) {
            this.centerMarker = new google.maps.Marker({
                position: newCenter,
                map: this.map,
                title: `${districtName} Center`,
                icon: {
                    url: 'http://maps.google.com/mapfiles/ms/icons/red-dot.png'
                }
            });
        }

        // 3. Load Points and reset histories
        if (!locationInfo.points || locationInfo.points.length === 0) {
            // Generate some mock points around the center for demonstration
            locationInfo.points = [];
            for (let i = 0; i < 5; i++) {
                const latOffset = (Math.random() - 0.5) * 0.05;
                const lngOffset = (Math.random() - 0.5) * 0.05;
                locationInfo.points.push({
                    name: `Zone ${i + 1}`,
                    lat: locationInfo.center.lat + latOffset,
                    lng: locationInfo.center.lng + lngOffset,
                    crowd: Math.floor(Math.random() * 200) + 50,
                    capacity: 300
                });
            }
        }

        this.dataPoints = JSON.parse(JSON.stringify(locationInfo.points || []));
        this.historicalData = {};

        // 4. Create markers for backend mock data points
        this.createMarkers();

        // 5. Force update cycle (polls backend, updates metrics/dashboard) gracefully 
        setTimeout(() => {
            if (this.dataPoints.length > 0) {
                this.updateAllData();
            } else {
                // If it's a completely empty district, blank out the UI stats
                document.getElementById('totalPeople').textContent = '0';
                document.getElementById('crowdDensity').textContent = '0';
                document.getElementById('systemLoad').textContent = '0';
                document.getElementById('activeZones').textContent = '0';
                document.getElementById('dataPoints').textContent = '0';
                document.getElementById('activeAlerts').textContent = '0';
                this.systemStatus = 'normal';

                const statusElement = document.getElementById('systemStatus');
                statusElement.className = 'status-indicator normal';
                statusElement.querySelector('.status-text').textContent = 'Normal';
            }
        }, 200);
    }

    initializeMap() {
        const mapOptions = {
            center: { lat: 40.7128, lng: -74.0060 },
            zoom: 12,
            styles: [
                {
                    featureType: "poi",
                    elementType: "labels",
                    stylers: [{ visibility: "off" }]
                },
                {
                    featureType: "landscape",
                    elementType: "geometry",
                    stylers: [{ color: "#f5f5f5" }]
                },
                {
                    featureType: "water",
                    elementType: "geometry",
                    stylers: [{ color: "#c9e4f7" }]
                }
            ],
            mapTypeId: 'satellite',
            mapTypeControl: true,
            mapTypeControlOptions: {
                mapTypeIds: ['roadmap', 'satellite', 'hybrid', 'terrain'],
                position: google.maps.ControlPosition.TOP_RIGHT
            },
            streetViewControl: false,
            fullscreenControl: false
        };

        this.map = new google.maps.Map(document.getElementById('cityMap'), mapOptions);

        // Initialize heatmap
        this.heatmap = new google.maps.visualization.HeatmapLayer({
            data: [],
            map: this.map,
            radius: 60,
            opacity: 0.7,
            gradient: [
                'rgba(16, 185, 129, 0.0)',
                'rgba(16, 185, 129, 0.4)',
                'rgba(245, 158, 11, 0.6)',
                'rgba(239, 68, 68, 0.8)',
                'rgba(239, 68, 68, 1.0)'
            ]
        });

        this.updateHeatmap();
        this.createMarkers();
    }

    createMarkers() {
        this.dataPoints.forEach(point => {
            const intensity = point.crowd / point.capacity;
            const color = this.getCrowdColor(intensity);

            const icon = {
                url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
                    <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                        <circle cx="12" cy="12" r="10" fill="${color}" stroke="white" stroke-width="2"/>
                        <text x="12" y="16" text-anchor="middle" fill="white" font-size="8" font-weight="bold">📍</text>
                    </svg>
                `)}`,
                scaledSize: new google.maps.Size(32, 32),
                anchor: new google.maps.Point(16, 16)
            };

            const marker = new google.maps.Marker({
                position: { lat: point.lat, lng: point.lng },
                map: this.map,
                icon: icon,
                title: `${point.name}: ${point.crowd} people (${Math.round(intensity * 100)}% capacity)`
            });

            const infoWindow = new google.maps.InfoWindow({
                content: this.generateInfoWindowContent(point, intensity, color)
            });

            marker.addListener('click', () => {
                const currentIntensity = point.crowd / point.capacity;
                infoWindow.setContent(this.generateInfoWindowContent(point, currentIntensity, this.getCrowdColor(currentIntensity)));
                infoWindow.open(this.map, marker);
            });

            this.markers.push({ marker, infoWindow, point });
        });
    }

    generateInfoWindowContent(point, intensity, color) {
        const lastUpdated = new Date().toLocaleTimeString();
        return `
            <div style="padding: 8px; min-width: 180px;">
                <h4 style="margin: 0 0 8px 0; color: #1e293b;">${point.name}</h4>
                <p style="margin: 4px 0; font-size: 14px;">
                    <strong>Crowd:</strong> ${point.crowd}/${point.capacity}
                </p>
                <p style="margin: 4px 0; font-size: 14px;">
                    <strong>Status:</strong> 
                    <span style="color: ${color}; font-weight: bold;">
                        ${this.getCrowdLevel(intensity)}
                    </span>
                </p>
                <p style="margin: 4px 0; font-size: 14px;">
                    <strong>Utilization:</strong> ${Math.round(intensity * 100)}%
                </p>
                <p style="margin: 4px 0; font-size: 12px; color: #64748b;">
                    <strong>Last Updated:</strong> ${lastUpdated}
                </p>
            </div>
        `;
    }

    getCrowdColor(intensity) {
        if (intensity * 100 >= this.critThreshold) return '#ef4444';
        if (intensity * 100 >= this.modThreshold) return '#f59e0b';
        return '#10b981';
    }

    getCrowdLevel(intensity) {
        if (intensity * 100 >= this.critThreshold) return 'CRITICAL';
        if (intensity * 100 >= this.modThreshold) return 'MODERATE';
        return 'NORMAL';
    }

    updateHeatmap() {
        // If predictive heatmap is toggled, build the heatmap using `predictedCrowd` from `this.latestPredictions`
        if (this.isPredictiveHeatmapEnabled && this.latestPredictions) {
            const predictiveData = this.dataPoints.map(point => {
                const aiData = this.latestPredictions.find(p => p.locationId === point.name);
                const crowd = aiData && !aiData.error ? aiData.predictedCrowd : point.crowd;
                const capacity = aiData && !aiData.error ? aiData.capacity : point.capacity;
                const intensity = crowd / capacity;
                return new google.maps.LatLng(point.lat, point.lng, intensity);
            });
            this.heatmap.setData(predictiveData);
        } else {
            // Live heatmap
            const heatmapData = this.dataPoints.map(point => {
                const intensity = point.crowd / point.capacity;
                return new google.maps.LatLng(point.lat, point.lng, intensity);
            });
            this.heatmap.setData(heatmapData);
        }
    }

    setupEventListeners() {
        // Heatmap toggle
        document.getElementById('heatmapToggle').addEventListener('click', (e) => {
            const isActive = e.currentTarget.classList.contains('active');

            if (isActive) {
                this.heatmap.setMap(null);
                e.currentTarget.classList.remove('active');
            } else {
                this.heatmap.setMap(this.map);
                e.currentTarget.classList.add('active');
            }
        });

        // Markers toggle
        document.getElementById('markersToggle').addEventListener('click', (e) => {
            const isActive = e.currentTarget.classList.contains('active');

            this.markers.forEach(({ marker }) => {
                marker.setMap(isActive ? null : this.map);
            });

            e.currentTarget.classList.toggle('active');
        });

        // Refresh map
        document.getElementById('refreshMap').addEventListener('click', () => {
            this.updateAllData();
            this.showRefreshAnimation();
        });

        // Predictive Map Toggle
        const predictiveToggle = document.getElementById('predictiveMapToggle');
        if (predictiveToggle) {
            predictiveToggle.addEventListener('click', (e) => {
                this.isPredictiveHeatmapEnabled = !this.isPredictiveHeatmapEnabled;

                if (this.isPredictiveHeatmapEnabled) {
                    e.currentTarget.classList.add('active');
                    e.currentTarget.innerHTML = '<i class="fas fa-backward"></i> Return to Live Map';
                    e.currentTarget.style.background = 'var(--primary-color)';
                    e.currentTarget.style.color = '#fff';
                } else {
                    e.currentTarget.classList.remove('active');
                    e.currentTarget.innerHTML = '<i class="fas fa-forward"></i> Preview +30m Map State';
                    e.currentTarget.style.background = 'rgba(37, 99, 235, 0.1)';
                    e.currentTarget.style.color = 'var(--primary-color)';
                }

                this.updateHeatmap(); // Re-render heatmap
            });
        }
    }

    setupAdminPanel() {
        const modal = document.getElementById('adminModal');
        const btn = document.getElementById('settingsBtn');
        const closeBtn = document.getElementById('closeSettings');
        const saveBtn = document.getElementById('saveSettingsBtn');

        btn.onclick = (e) => {
            e.preventDefault();
            modal.style.display = 'block';
            document.getElementById('settingPollInterval').value = this.pollInterval / 1000;
            document.getElementById('settingModThreshold').value = this.modThreshold;
            document.getElementById('settingCritThreshold').value = this.critThreshold;
        };

        closeBtn.onclick = () => modal.style.display = 'none';
        window.onclick = (e) => {
            if (e.target === modal) modal.style.display = 'none';
        };

        saveBtn.onclick = () => {
            const newInterval = parseInt(document.getElementById('settingPollInterval').value) * 1000;
            this.modThreshold = parseInt(document.getElementById('settingModThreshold').value);
            this.critThreshold = parseInt(document.getElementById('settingCritThreshold').value);

            if (newInterval !== this.pollInterval && newInterval > 0) {
                this.pollInterval = newInterval;
                clearInterval(this.updateInterval);
                this.startRealTimeUpdates();
            }

            modal.style.display = 'none';
            this.updateAllData(); // Force refresh with new thresholds
        };
    }

    showRefreshAnimation() {
        const btn = document.getElementById('refreshMap');
        const icon = btn.querySelector('i');
        icon.style.animation = 'spin 1s linear';

        setTimeout(() => {
            icon.style.animation = '';
        }, 1000);
    }

    initializeCharts() {
        // Crowd Density Chart
        const crowdCtx = document.getElementById('crowdChart').getContext('2d');
        this.charts.crowd = new Chart(crowdCtx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Crowd Density',
                    data: [],
                    borderColor: '#2563eb',
                    backgroundColor: 'rgba(37, 99, 235, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: { display: false },
                    y: { display: false }
                }
            }
        });

        // System Load Chart
        const loadCtx = document.getElementById('loadChart').getContext('2d');
        this.charts.load = new Chart(loadCtx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'System Load',
                    data: [],
                    borderColor: '#10b981',
                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: { display: false },
                    y: { display: false }
                }
            }
        });

        // Response Time Chart
        const responseCtx = document.getElementById('responseChart').getContext('2d');
        this.charts.response = new Chart(responseCtx, {
            type: 'line',
            data: {
                labels: [],
                datasets: [{
                    label: 'Response Time',
                    data: [],
                    borderColor: '#f59e0b',
                    backgroundColor: 'rgba(245, 158, 11, 0.1)',
                    fill: true,
                    tension: 0.4,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { display: false }
                },
                scales: {
                    x: { display: false },
                    y: { display: false }
                }
            }
        });
    }

    startRealTimeUpdates() {
        this.updateInterval = setInterval(() => {
            this.updateAllData();
        }, this.pollInterval);
    }

    async updateAllData() {
        await this.fetchLiveCrowdData();
        await this.fetchActiveUsers();
        this.updateSystemMetrics();
        this.updateCharts();
        this.updateSystemStatus();
        this.checkSmartAlerts();
        this.calculateAIPredictions();
        this.optimizeRoutes();
        this.updateLastUpdated();
    }

    startLiveUserTracking() {
        if ('geolocation' in navigator) {
            navigator.geolocation.watchPosition(
                (position) => {
                    this.currentUserLocation = {
                        lat: position.coords.latitude,
                        lng: position.coords.longitude
                    };
                    this.sendUserLocation();
                },
                (error) => console.warn('Geolocation error:', error),
                { enableHighAccuracy: true, maximumAge: 10000, timeout: 5000 }
            );
        } else {
            console.warn('Geolocation not supported by this browser.');
        }
    }

    async sendUserLocation() {
        if (!this.currentUserLocation) return;

        const now = Date.now();
        // Throttle tracking locally based on polling
        if (now - this.lastTrackSentTime < 4000) return;

        this.lastTrackSentTime = now;

        try {
            await fetch('/api/track-location', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(this.currentUserLocation)
            });
        } catch (error) {
            // Silently fail if offline/mocked
        }
    }

    async fetchActiveUsers() {
        try {
            const response = await fetch('/api/live-users');
            if (!response.ok) throw new Error('API unavailable');
            const activeUsers = await response.json();
            this.updateUserMapMarkers(activeUsers);
        } catch (error) {
            this.simulateActiveUsers();
        }
    }

    simulateActiveUsers() {
        // Mock fallback for active users if the backend is down
        if (!this.mockUsers) {
            this.mockUsers = [
                { id: 'user_1', lat: 40.7130, lng: -74.0050, lastSeen: Date.now() },
                { id: 'user_2', lat: 40.7300, lng: -73.9900, lastSeen: Date.now() }
            ];
        }

        // Add the current user if location is known
        const allUsers = [...this.mockUsers];
        if (this.currentUserLocation) {
            allUsers.push({
                id: 'me',
                lat: this.currentUserLocation.lat,
                lng: this.currentUserLocation.lng,
                lastSeen: Date.now()
            });
        }

        // Randomly "move" mock users slightly
        this.mockUsers.forEach(u => {
            u.lat += (Math.random() - 0.5) * 0.001;
            u.lng += (Math.random() - 0.5) * 0.001;
            u.lastSeen = Date.now();
        });

        this.updateUserMapMarkers(allUsers);
    }

    updateUserMapMarkers(activeUsers) {
        const now = Date.now();
        const activeIds = new Set();

        activeUsers.forEach(user => {
            activeIds.add(user.id);

            if (this.userMarkers[user.id]) {
                // Animate position update
                this.userMarkers[user.id].setPosition({ lat: user.lat, lng: user.lng });
                this.userMarkers[user.id].lastSeen = user.lastSeen || now;
            } else {
                // Create new blue dot marker
                const icon = {
                    url: `data:image/svg+xml;charset=UTF-8,${encodeURIComponent(`
                        <svg width="20" height="20" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                            <circle cx="10" cy="10" r="8" fill="#3b82f6" stroke="white" stroke-width="2"/>
                        </svg>
                    `)}`,
                    scaledSize: new google.maps.Size(20, 20),
                    anchor: new google.maps.Point(10, 10)
                };

                const marker = new google.maps.Marker({
                    position: { lat: user.lat, lng: user.lng },
                    map: this.map,
                    icon: icon,
                    title: user.id === 'me' ? 'You' : ('User: ' + user.id),
                    zIndex: 100 // Ensure users render above crowd and heatmap
                });

                this.userMarkers[user.id] = marker;
                this.userMarkers[user.id].lastSeen = user.lastSeen || now;
            }
        });

        // Automatically remove inactive users (15 seconds threshold)
        Object.keys(this.userMarkers).forEach(id => {
            if (!activeIds.has(id) || (now - this.userMarkers[id].lastSeen > 15000)) {
                this.userMarkers[id].setMap(null);
                delete this.userMarkers[id];
            }
        });
    }

    async fetchLiveCrowdData() {
        try {
            const response = await fetch('/api/crowd-data');
            if (!response.ok) throw new Error('API unavailable');
            const newData = await response.json();

            if (Array.isArray(newData)) {
                newData.forEach(point => {
                    const existing = this.dataPoints.find(p => p.name === point.name);
                    if (existing) {
                        existing.crowd = point.crowd;
                        if (point.capacity) existing.capacity = point.capacity;
                    }
                });
            }
            this.updateHeatmap();
            this.updateMarkers();
        } catch (error) {
            console.warn('Falling back to simulated data:', error.message);
            this.simulateCrowdData();
        }
    }

    simulateCrowdData() {
        this.dataPoints.forEach(point => {
            // Simulate crowd changes
            const change = (Math.random() - 0.5) * 20;
            point.crowd = Math.max(10, Math.min(point.capacity, point.crowd + change));
        });

        // Update Data Histories for AI Processing
        this.dataPoints.forEach(point => {
            if (!this.historicalData[point.name]) this.historicalData[point.name] = [];
            this.historicalData[point.name].push(point.crowd);
            // Keep maximum last 10 ticks for cleanly moving averages
            if (this.historicalData[point.name].length > 10) {
                this.historicalData[point.name].shift();
            }
        });

        this.updateHeatmap();
        this.updateMarkers();
    }

    updateMarkers() {
        this.markers.forEach(({ marker, infoWindow, point }) => {
            const intensity = point.crowd / point.capacity;
            const color = this.getCrowdColor(intensity);

            const icon = {
                url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent('<svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><circle cx="12" cy="12" r="10" fill="' + color + '" stroke="white" stroke-width="2"/><text x="12" y="16" text-anchor="middle" fill="white" font-size="8" font-weight="bold">📍</text></svg>'),
                scaledSize: new google.maps.Size(32, 32),
                anchor: new google.maps.Point(16, 16)
            };

            marker.setIcon(icon);
            marker.setTitle(point.name + ': ' + point.crowd + ' people (' + Math.round(intensity * 100) + '% capacity)');

            // Update InfoWindow content if it's already generated but without opening it
            infoWindow.setContent(this.generateInfoWindowContent(point, intensity, color));
        });
    }

    updateSystemMetrics() {
        // Calculate total people
        const totalPeople = this.dataPoints.reduce((sum, point) => sum + point.crowd, 0);
        document.getElementById('totalPeople').textContent = totalPeople.toLocaleString();

        // Calculate average crowd density
        const avgDensity = Math.round(totalPeople / this.dataPoints.length);
        document.getElementById('crowdDensity').textContent = avgDensity;

        // Calculate system load
        const totalCapacity = this.dataPoints.reduce((sum, point) => sum + point.capacity, 0);
        const systemLoad = Math.round((totalPeople / totalCapacity) * 100);
        document.getElementById('systemLoad').textContent = systemLoad;

        // Simulate response time
        const responseTime = (Math.random() * 2 + 0.5).toFixed(1);
        document.getElementById('responseTime').textContent = responseTime;

        // Update other metrics
        document.getElementById('activeZones').textContent = this.dataPoints.length;
        document.getElementById('dataPoints').textContent = this.dataPoints.length;

        // Simulate active alerts
        const highCongestionPoints = this.dataPoints.filter(p => p.crowd / p.capacity >= 0.8).length;
        document.getElementById('activeAlerts').textContent = highCongestionPoints;
    }

    updateSystemStatus() {
        const totalCapacity = this.dataPoints.reduce((sum, point) => sum + point.capacity, 0);
        const totalPeople = this.dataPoints.reduce((sum, point) => sum + point.crowd, 0);
        const systemLoad = (totalPeople / totalCapacity) * 100;

        const statusElement = document.getElementById('systemStatus');
        const statusText = statusElement.querySelector('.status-text');

        // Remove all status classes
        statusElement.classList.remove('normal', 'moderate', 'critical');

        if (systemLoad >= this.critThreshold) {
            this.systemStatus = 'critical';
            statusElement.classList.add('critical');
            statusText.textContent = 'Critical';
        } else if (systemLoad >= this.modThreshold) {
            this.systemStatus = 'moderate';
            statusElement.classList.add('moderate');
            statusText.textContent = 'Moderate';
        } else {
            this.systemStatus = 'normal';
            statusElement.classList.add('normal');
            statusText.textContent = 'Normal';
        }
    }

    checkSmartAlerts() {
        this.dataPoints.forEach(point => {
            const intensity = (point.crowd / point.capacity) * 100;
            if (intensity >= this.critThreshold) {
                if (!this.alertedStations.has(point.name)) {
                    this.showToastAlert('CRITICAL: ' + point.name + ' is severely congested(' + Math.round(intensity) + ' %)');
                    this.alertedStations.add(point.name);
                }
            } else {
                // Station recovered, remove from flagged list
                this.alertedStations.delete(point.name);
            }
        });
    }

    showToastAlert(message) {
        const container = document.getElementById('toastContainer');
        const audio = document.getElementById('alertSound');

        const toast = document.createElement('div');
        toast.className = 'toast';
        toast.innerHTML = '<i class="fas fa-exclamation-circle"></i><span>' + message + '</span>';

        container.appendChild(toast);
        if (audio) {
            audio.currentTime = 0;
            audio.play().catch(e => console.log('Audio autoplay blocked'));
        }

        setTimeout(() => {
            toast.classList.add('fade-out');
            setTimeout(() => toast.remove(), 300);
        });
    }

    async calculateAIPredictions() {
        const suggestionText = document.getElementById('routeSuggestionText');
        if (!suggestionPanel) return;

        // Find closest station
        let closestDist = Infinity;
        let closestStation = null;
        let altStation = null;

        this.dataPoints.forEach(point => {
            const dist = this.getDistance(this.currentUserLocation.lat, this.currentUserLocation.lng, point.lat, point.lng);
            if (dist < closestDist) {
                closestDist = dist;
                closestStation = point;
            }
        });

        if (!closestStation) return;

        const isCongested = (closestStation.crowd / closestStation.capacity) * 100 >= this.modThreshold;

        if (isCongested) {
            // Find a nearby green station
            let bestAltDist = Infinity;
            this.dataPoints.forEach(point => {
                const pointIntensity = (point.crowd / point.capacity) * 100;
                if (point.name !== closestStation.name && pointIntensity < this.modThreshold) {
                    const altDist = this.getDistance(this.currentUserLocation.lat, this.currentUserLocation.lng, point.lat, point.lng);
                    if (altDist < bestAltDist) {
                        bestAltDist = altDist;
                        altStation = point;
                    }
                }
            });

            if (altStation) {
                suggestionPanel.style.display = 'flex';
                suggestionText.innerHTML = '<strong>' + closestStation.name + '</strong> is congested.Walk to <strong>' + altStation.name + '</strong> for faster boarding.';
            } else {
                suggestionPanel.style.display = 'none';
            }
        } else {
            suggestionPanel.style.display = 'none';
        }
    }

    getDistance(lat1, lon1, lat2, lon2) {
        // Simple euclidean for local mock
        const dx = lat1 - lat2;
        const dy = lon1 - lon2;
        return Math.sqrt(dx * dx + dy * dy);
    }

    updateCharts() {
        const maxDataPoints = 20;
        const currentTime = new Date().toLocaleTimeString();

        // Update Crowd Chart
        const crowdData = this.charts.crowd.data;
        crowdData.labels.push(currentTime);
        crowdData.datasets[0].data.push(parseInt(document.getElementById('crowdDensity').textContent));

        if (crowdData.labels.length > maxDataPoints) {
            crowdData.labels.shift();
            crowdData.datasets[0].data.shift();
        }
        this.charts.crowd.update('none');

        // Update Load Chart
        const loadData = this.charts.load.data;
        loadData.labels.push(currentTime);
        loadData.datasets[0].data.push(parseInt(document.getElementById('systemLoad').textContent));

        if (loadData.labels.length > maxDataPoints) {
            loadData.labels.shift();
            loadData.datasets[0].data.shift();
        }
        this.charts.load.update('none');

        // Update Response Chart
        const responseData = this.charts.response.data;
        responseData.labels.push(currentTime);
        responseData.datasets[0].data.push(parseFloat(document.getElementById('responseTime').textContent));

        if (responseData.labels.length > maxDataPoints) {
            responseData.labels.shift();
            responseData.datasets[0].data.shift();
        }
        this.charts.response.update('none');
    }

    updateLastUpdated() {
        const now = new Date();
        const timeString = now.toLocaleTimeString();
        document.getElementById('lastUpdated').textContent = timeString;
    }
}

// Global function for Google Maps callback
window.initMap = function () {
    new SmartTransportHome();
};

// Add CSS animation for refresh button
const style = document.createElement('style');
style.textContent = '@keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }';
document.head.appendChild(style);
