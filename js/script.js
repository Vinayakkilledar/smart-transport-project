// Smart Public Transport Crowd Management with Google Maps
class SmartTransportMap {
    constructor() {
        this.map = null;
        this.busStops = [
            {
                id: 'BS001',
                name: 'Central Station',
                location: 'Downtown',
                baseCapacity: 150,
                lat: 40.7128,
                lng: -74.0060
            },
            {
                id: 'BS002',
                name: 'University Gate',
                location: 'Academic Area',
                baseCapacity: 120,
                lat: 40.7190,
                lng: -73.9980
            },
            {
                id: 'BS003',
                name: 'Shopping Mall',
                location: 'Commercial District',
                baseCapacity: 180,
                lat: 40.7260,
                lng: -73.9890
            },
            {
                id: 'BS004',
                name: 'Hospital Entrance',
                location: 'Medical District',
                baseCapacity: 100,
                lat: 40.7050,
                lng: -74.0150
            },
            {
                id: 'BS005',
                name: 'Airport Terminal',
                location: 'Transport Hub',
                baseCapacity: 200,
                lat: 40.6413,
                lng: -73.7781
            },
            {
                id: 'BS006',
                name: 'Tech Park',
                location: 'Business District',
                baseCapacity: 140,
                lat: 40.7350,
                lng: -73.9900
            },
            {
                id: 'BS007',
                name: 'Stadium',
                location: 'Sports Complex',
                baseCapacity: 250,
                lat: 40.7505,
                lng: -73.9934
            },
            {
                id: 'BS008',
                name: 'Beach Road',
                location: 'Tourist Area',
                baseCapacity: 160,
                lat: 40.5785,
                lng: -73.9650
            }
        ];

        this.buses = [];
        this.markers = {};
        this.busMarkers = {};
        this.heatmap = null;
        this.alerts = [];
        this.updateInterval = null;
        this.busAnimationInterval = null;
        this.heatmapVisible = true;
        this.busesVisible = true;

        this.init();
    }

    init() {
        this.initializeMap();
        this.initializeBuses();
        this.renderBusStops();
        this.startSimulation();
        this.updateCurrentTime();
        this.setupModalHandlers();
        this.setupMapControls();

        // Update time every second
        setInterval(() => this.updateCurrentTime(), 1000);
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

        this.map = new google.maps.Map(document.getElementById('map'), mapOptions);

        // Initialize heatmap
        this.heatmap = new google.maps.visualization.HeatmapLayer({
            data: [],
            map: this.map,
            radius: 50,
            opacity: 0.6
        });
    }

    initializeBuses() {
        // Create 12 buses with different routes
        for (let i = 0; i < 12; i++) {
            const routeIndex = i % 4; // 4 different routes
            const bus = {
                id: `BUS${String(i + 1).padStart(3, '0')}`,
                route: routeIndex,
                position: this.getRandomPosition(routeIndex),
                targetPosition: null,
                speed: 0.0005 + Math.random() * 0.0003,
                passengers: Math.floor(Math.random() * 50) + 10,
                capacity: 60,
                moving: true
            };

            this.buses.push(bus);
            this.createBusMarker(bus);
        }
    }

    getRandomPosition(route) {
        const routes = [
            // Route 0: Downtown to Airport
            { lat: 40.7128 + (Math.random() - 0.5) * 0.1, lng: -74.0060 + (Math.random() - 0.5) * 0.1 },
            // Route 1: University to Stadium
            { lat: 40.7190 + (Math.random() - 0.5) * 0.08, lng: -73.9980 + (Math.random() - 0.5) * 0.08 },
            // Route 2: Shopping to Tech Park
            { lat: 40.7260 + (Math.random() - 0.5) * 0.06, lng: -73.9890 + (Math.random() - 0.5) * 0.06 },
            // Route 3: Hospital to Beach
            { lat: 40.7050 + (Math.random() - 0.5) * 0.15, lng: -74.0150 + (Math.random() - 0.5) * 0.15 }
        ];

        return routes[route];
    }

    createBusMarker(bus) {
        const icon = {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="24" height="24" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="12" cy="12" r="10" fill="#2563eb" stroke="#1e40af" stroke-width="2"/>
                    <text x="12" y="16" text-anchor="middle" fill="white" font-size="10" font-weight="bold">🚌</text>
                </svg>
            `),
            scaledSize: new google.maps.Size(30, 30),
            anchor: new google.maps.Point(15, 15)
        };

        const marker = new google.maps.Marker({
            position: bus.position,
            map: this.map,
            icon: icon,
            title: `Bus ${bus.id} - ${bus.passengers}/${bus.capacity} passengers`
        });

        const infoWindow = new google.maps.InfoWindow({
            content: `
                <div style="padding: 8px;">
                    <strong>Bus ${bus.id}</strong><br>
                    Passengers: ${bus.passengers}/${bus.capacity}<br>
                    Route: ${bus.route + 1}<br>
                    Status: <span style="color: green;">Active</span>
                </div>
            `
        });

        marker.addListener('click', () => {
            infoWindow.open(this.map, marker);
        });

        this.busMarkers[bus.id] = { marker, infoWindow };
    }

    createBusStopMarker(stop) {
        const congestionLevel = this.getCongestionLevel(stop.currentCrowd, stop.baseCapacity);
        const colors = {
            low: '#10b981',
            medium: '#f59e0b',
            high: '#ef4444'
        };

        const icon = {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="14" fill="${colors[congestionLevel]}" stroke="white" stroke-width="2"/>
                    <text x="16" y="20" text-anchor="middle" fill="white" font-size="12" font-weight="bold">📍</text>
                </svg>
            `),
            scaledSize: new google.maps.Size(40, 40),
            anchor: new google.maps.Point(20, 20)
        };

        const marker = new google.maps.Marker({
            position: { lat: stop.lat, lng: stop.lng },
            map: this.map,
            icon: icon,
            title: `${stop.name} - ${stop.currentCrowd} people (${congestionLevel})`
        });

        const infoWindow = new google.maps.InfoWindow({
            content: `
                <div style="padding: 10px; min-width: 200px;">
                    <h4 style="margin: 0 0 8px 0;">${stop.name}</h4>
                    <p style="margin: 4px 0;"><strong>ID:</strong> ${stop.id}</p>
                    <p style="margin: 4px 0;"><strong>Crowd:</strong> ${stop.currentCrowd}/${stop.baseCapacity}</p>
                    <p style="margin: 4px 0;"><strong>Status:</strong> <span style="color: ${colors[congestionLevel]}; font-weight: bold;">${congestionLevel.toUpperCase()}</span></p>
                    <p style="margin: 4px 0;"><strong>Utilization:</strong> ${Math.round((stop.currentCrowd / stop.baseCapacity) * 100)}%</p>
                </div>
            `
        });

        marker.addListener('click', () => {
            infoWindow.open(this.map, marker);
        });

        this.markers[stop.id] = { marker, infoWindow };
    }

    renderBusStops() {
        const grid = document.getElementById('busStopsGrid');
        grid.innerHTML = '';

        this.busStops.forEach(stop => {
            const currentCrowd = this.generateRealisticCrowd(stop);
            const congestionLevel = this.getCongestionLevel(currentCrowd, stop.baseCapacity);

            stop.currentCrowd = currentCrowd;
            stop.congestionLevel = congestionLevel;

            // Create or update map marker
            if (this.markers[stop.id]) {
                this.updateBusStopMarker(stop);
            } else {
                this.createBusStopMarker(stop);
            }

            // Create dashboard card
            const card = document.createElement('div');
            card.className = `bus-stop-card ${congestionLevel}-congestion`;
            card.innerHTML = `
                <div class="bus-stop-header">
                    <div class="bus-stop-name">${stop.name}</div>
                    <div class="bus-stop-id">${stop.id}</div>
                </div>
                <div class="crowd-info">
                    <div>
                        <div class="crowd-count">${currentCrowd}</div>
                        <div class="crowd-label">People Waiting</div>
                    </div>
                    <div class="congestion-badge ${congestionLevel}">
                        ${congestionLevel.toUpperCase()}
                    </div>
                </div>
                <div class="bus-stop-stats">
                    <div class="stat">
                        <div class="stat-value">${stop.baseCapacity}</div>
                        <div class="stat-label">Capacity</div>
                    </div>
                    <div class="stat">
                        <div class="stat-value">${Math.round((currentCrowd / stop.baseCapacity) * 100)}%</div>
                        <div class="stat-label">Utilization</div>
                    </div>
                </div>
            `;

            card.addEventListener('click', () => this.showBusStopDetails(stop));
            grid.appendChild(card);
        });

        this.updateHeatmap();
    }

    updateBusStopMarker(stop) {
        const colors = {
            low: '#10b981',
            medium: '#f59e0b',
            high: '#ef4444'
        };

        const icon = {
            url: 'data:image/svg+xml;charset=UTF-8,' + encodeURIComponent(`
                <svg width="32" height="32" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
                    <circle cx="16" cy="16" r="14" fill="${colors[stop.congestionLevel]}" stroke="white" stroke-width="2"/>
                    <text x="16" y="20" text-anchor="middle" fill="white" font-size="12" font-weight="bold">📍</text>
                </svg>
            `),
            scaledSize: new google.maps.Size(40, 40),
            anchor: new google.maps.Point(20, 20)
        };

        this.markers[stop.id].marker.setIcon(icon);
        this.markers[stop.id].marker.setTitle(`${stop.name} - ${stop.currentCrowd} people (${stop.congestionLevel})`);
    }

    generateRealisticCrowd(stop) {
        const hour = new Date().getHours();
        const dayOfWeek = new Date().getDay();
        let baseCrowd = stop.baseCapacity * 0.6;

        // Time-based variations
        if (hour >= 7 && hour <= 9) baseCrowd *= 1.8;
        else if (hour >= 11 && hour <= 14) baseCrowd *= 1.3;
        else if (hour >= 17 && hour <= 19) baseCrowd *= 2.0;
        else if (hour >= 22 || hour <= 5) baseCrowd *= 0.2;

        // Weekend variations
        if (dayOfWeek === 0 || dayOfWeek === 6) {
            if (stop.name.includes('Shopping') || stop.name.includes('Beach') || stop.name.includes('Stadium')) {
                baseCrowd *= 1.5;
            } else {
                baseCrowd *= 0.7;
            }
        }

        const variation = (Math.random() - 0.5) * baseCrowd * 0.4;
        return Math.max(10, Math.floor(baseCrowd + variation));
    }

    getCongestionLevel(crowd, capacity) {
        const percentage = (crowd / capacity) * 100;
        if (percentage >= 80) return 'high';
        if (percentage >= 50) return 'medium';
        return 'low';
    }

    updateHeatmap() {
        if (!this.heatmapVisible) return;

        const heatmapData = this.busStops.map(stop => {
            const intensity = stop.currentCrowd / stop.baseCapacity;
            return new google.maps.LatLng(stop.lat, stop.lng, intensity);
        });

        this.heatmap.setData(heatmapData);
    }

    animateBuses() {
        this.buses.forEach(bus => {
            if (!bus.moving) return;

            // Simple movement pattern - buses move between random points
            if (!bus.targetPosition || this.distance(bus.position, bus.targetPosition) < 0.001) {
                bus.targetPosition = this.getRandomPosition(bus.route);
            }

            // Move towards target
            const dx = bus.targetPosition.lng - bus.position.lng;
            const dy = bus.targetPosition.lat - bus.position.lat;
            const distance = Math.sqrt(dx * dx + dy * dy);

            if (distance > 0) {
                bus.position.lng += (dx / distance) * bus.speed;
                bus.position.lat += (dy / distance) * bus.speed;

                // Update marker position
                if (this.busMarkers[bus.id]) {
                    this.busMarkers[bus.id].marker.setPosition(bus.position);

                    // Update passenger count randomly
                    if (Math.random() < 0.1) {
                        bus.passengers = Math.max(5, Math.min(bus.capacity,
                            bus.passengers + Math.floor((Math.random() - 0.5) * 10)));

                        this.busMarkers[bus.id].marker.setTitle(
                            `Bus ${bus.id} - ${bus.passengers}/${bus.capacity} passengers`
                        );
                    }
                }
            }
        });
    }

    distance(pos1, pos2) {
        const dx = pos1.lng - pos2.lng;
        const dy = pos1.lat - pos2.lat;
        return Math.sqrt(dx * dx + dy * dy);
    }

    startSimulation() {
        // Update bus stops every 3 seconds
        this.updateInterval = setInterval(() => {
            this.updateBusStops();
            this.generateAlerts();
        }, 3000);

        // Animate buses every 100ms
        this.busAnimationInterval = setInterval(() => {
            this.animateBuses();
        }, 100);
    }

    updateBusStops() {
        this.busStops.forEach(stop => {
            const oldCrowd = stop.currentCrowd;
            const newCrowd = this.generateRealisticCrowd(stop);
            const trend = newCrowd > oldCrowd ? 'increasing' : 'decreasing';

            stop.currentCrowd = newCrowd;
            stop.congestionLevel = this.getCongestionLevel(newCrowd, stop.baseCapacity);
            stop.trend = trend;
        });

        this.renderBusStops();
    }

    generateAlerts() {
        this.alerts = [];
        const highCongestionStops = this.busStops.filter(stop => stop.congestionLevel === 'high');
        const mediumCongestionStops = this.busStops.filter(stop => stop.congestionLevel === 'medium');

        if (highCongestionStops.length > 0) {
            this.alerts.push({
                level: 'high',
                message: `🚨 High congestion at ${highCongestionStops.map(s => s.name).join(', ')}. Deploy extra buses!`,
                stops: highCongestionStops
            });
        }

        if (mediumCongestionStops.length >= 3) {
            this.alerts.push({
                level: 'medium',
                message: `⚠️ Moderate congestion at multiple stops: ${mediumCongestionStops.map(s => s.name).join(', ')}`,
                stops: mediumCongestionStops
            });
        }

        const hour = new Date().getHours();
        if ((hour >= 6 && hour <= 7) || (hour >= 16 && hour <= 17)) {
            this.alerts.push({
                level: 'low',
                message: `📊 Peak hour approaching. Increased demand expected.`,
                stops: []
            });
        }

        this.renderAlerts();
    }

    renderAlerts() {
        const container = document.getElementById('alertsContainer');
        container.innerHTML = '';

        if (this.alerts.length === 0) {
            container.innerHTML = '<div class="alert low">✅ All systems operating normally</div>';
            return;
        }

        this.alerts.forEach(alert => {
            const alertDiv = document.createElement('div');
            alertDiv.className = `alert ${alert.level}`;
            alertDiv.innerHTML = `<span>${alert.message}</span>`;
            container.appendChild(alertDiv);
        });
    }

    showBusStopDetails(stop) {
        const modal = document.getElementById('detailModal');
        const modalTitle = document.getElementById('modalTitle');
        const predictionContent = document.getElementById('predictionContent');

        modalTitle.textContent = `${stop.name} (${stop.id}) - Detailed Analytics`;

        const predictions = this.generateAIPredictions(stop);
        predictionContent.innerHTML = predictions.map(pred => `
            <div class="prediction-item">
                <span class="prediction-time">${pred.time}</span>
                <span class="prediction-value">${pred.crowd} people (${pred.level})</span>
            </div>
        `).join('');

        modal.style.display = 'block';
        this.createDetailedChart(stop);
    }

    generateAIPredictions(stop) {
        const predictions = [];
        const currentHour = new Date().getHours();
        const currentCrowd = stop.currentCrowd;

        for (let i = 1; i <= 4; i++) {
            const futureHour = (currentHour + i) % 24;
            let predictedCrowd = currentCrowd;

            if (futureHour >= 7 && futureHour <= 9) predictedCrowd *= 1.8;
            else if (futureHour >= 17 && futureHour <= 19) predictedCrowd *= 2.0;
            else if (futureHour >= 22 || futureHour <= 5) predictedCrowd *= 0.3;
            else predictedCrowd *= 0.9;

            if (stop.trend === 'increasing') predictedCrowd *= 1.1;
            else if (stop.trend === 'decreasing') predictedCrowd *= 0.9;

            predictedCrowd += (Math.random() - 0.5) * 20;

            const level = this.getCongestionLevel(Math.floor(predictedCrowd), stop.baseCapacity);

            predictions.push({
                time: `${futureHour}:00`,
                crowd: Math.floor(predictedCrowd),
                level: level.toUpperCase()
            });
        }

        return predictions;
    }

    createDetailedChart(stop) {
        const ctx = document.getElementById('crowdChart').getContext('2d');

        if (this.currentChart) {
            this.currentChart.destroy();
        }

        // Generate sample historical data
        const labels = [];
        const data = [];
        for (let i = 19; i >= 0; i--) {
            const time = new Date(Date.now() - i * 3 * 60 * 1000);
            labels.push(time.toLocaleTimeString());
            data.push(Math.floor(stop.currentCrowd + (Math.random() - 0.5) * 40));
        }

        this.currentChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: labels,
                datasets: [{
                    label: 'Current Crowd',
                    data: data,
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    fill: true,
                    tension: 0.4
                }, {
                    label: 'Capacity',
                    data: Array(labels.length).fill(stop.baseCapacity),
                    borderColor: '#ef4444',
                    borderDash: [5, 5],
                    fill: false,
                    pointRadius: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    title: {
                        display: true,
                        text: 'Real-time Crowd Monitoring'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        title: {
                            display: true,
                            text: 'Number of People'
                        }
                    }
                }
            }
        });
    }

    setupModalHandlers() {
        const modal = document.getElementById('detailModal');
        const closeBtn = document.querySelector('.close');

        closeBtn.onclick = () => {
            modal.style.display = 'none';
        };

        window.onclick = (event) => {
            if (event.target === modal) {
                modal.style.display = 'none';
            }
        };
    }

    setupMapControls() {
        document.getElementById('toggleHeatmap').addEventListener('click', () => {
            this.heatmapVisible = !this.heatmapVisible;
            this.heatmap.setMap(this.heatmapVisible ? this.map : null);
        });

        document.getElementById('toggleBuses').addEventListener('click', () => {
            this.busesVisible = !this.busesVisible;
            Object.values(this.busMarkers).forEach(({ marker }) => {
                marker.setMap(this.busesVisible ? this.map : null);
            });
        });

        document.getElementById('resetView').addEventListener('click', () => {
            this.map.setCenter({ lat: 40.7128, lng: -74.0060 });
            this.map.setZoom(12);
        });
    }

    updateCurrentTime() {
        const timeElement = document.getElementById('currentTime');
        const now = new Date();
        timeElement.textContent = now.toLocaleString('en-US', {
            weekday: 'short',
            hour: '2-digit',
            minute: '2-digit',
            second: '2-digit'
        });
    }
}

// Global function for Google Maps callback
function initMap() {
    new SmartTransportMap();
}
