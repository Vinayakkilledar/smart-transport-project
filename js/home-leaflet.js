// Smart Transport Home Page - Leaflet.js Implementation
class SmartTransportHomeLeaflet {
    constructor() {
        this.map = null;
        this.heatmap = null;
        this.markers = [];
        this.charts = {};
        this.updateInterval = null;
        this.systemStatus = 'normal';
        
        // Simulated data points for NYC area
        this.dataPoints = [
            { lat: 40.7128, lng: -74.0060, name: 'Central Station', crowd: 120, capacity: 150 },
            { lat: 40.7580, lng: -73.9855, name: 'Times Square', crowd: 200, capacity: 250 },
            { lat: 40.7489, lng: -73.9680, name: 'Grand Central', crowd: 180, capacity: 200 },
            { lat: 40.7282, lng: -73.9942, name: 'Union Square', crowd: 90, capacity: 120 },
            { lat: 40.7794, lng: -73.9632, name: 'Upper East Side', crowd: 60, capacity: 100 },
            { lat: 40.6892, lng: -74.0445, name: 'Brooklyn Bridge', crowd: 150, capacity: 180 },
            { lat: 40.7061, lng: -73.9969, name: 'City Hall', crowd: 110, capacity: 140 },
            { lat: 40.7480, lng: -73.9857, name: 'Empire State', crowd: 95, capacity: 110 }
        ];
        
        this.init();
    }

    init() {
        this.initializeMap();
        this.setupEventListeners();
        this.initializeCharts();
        this.startRealTimeUpdates();
        this.updateSystemMetrics();
        
        // Initial render
        setTimeout(() => this.updateAllData(), 1000);
    }

    initializeMap() {
        // Initialize Leaflet map
        this.map = L.map('cityMap').setView([40.7128, -74.0060], 12);
        
        // Add OpenStreetMap tiles
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
            attribution: '© OpenStreetMap contributors',
            maxZoom: 19
        }).addTo(this.map);
        
        // Initialize heatmap
        this.heatmap = L.heatLayer([], {
            radius: 60,
            blur: 15,
            maxZoom: 17,
            gradient: {
                0.0: '#10b981',
                0.3: '#10b981',
                0.5: '#f59e0b',
                0.7: '#f59e0b',
                1.0: '#ef4444'
            }
        }).addTo(this.map);
        
        this.updateHeatmap();
        this.createMarkers();
    }

    createMarkers() {
        this.dataPoints.forEach(point => {
            const intensity = point.crowd / point.capacity;
            const color = this.getCrowdColor(intensity);
            
            // Create custom icon
            const icon = L.divIcon({
                html: `
                    <div style="
                        background: ${color};
                        width: 32px;
                        height: 32px;
                        border-radius: 50%;
                        border: 3px solid white;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                        font-size: 14px;
                    ">📍</div>
                `,
                className: 'custom-marker',
                iconSize: [32, 32],
                iconAnchor: [16, 16]
            });

            const marker = L.marker([point.lat, point.lng], { icon })
                .addTo(this.map)
                .bindPopup(`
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
                    </div>
                `);

            this.markers.push({ marker, point });
        });
    }

    getCrowdColor(intensity) {
        if (intensity >= 0.8) return '#ef4444';
        if (intensity >= 0.5) return '#f59e0b';
        return '#10b981';
    }

    getCrowdLevel(intensity) {
        if (intensity >= 0.8) return 'CRITICAL';
        if (intensity >= 0.5) return 'MODERATE';
        return 'NORMAL';
    }

    updateHeatmap() {
        const heatmapData = this.dataPoints.map(point => {
            const intensity = point.crowd / point.capacity;
            return [point.lat, point.lng, intensity];
        });
        
        this.heatmap.setLatLngs(heatmapData);
    }

    setupEventListeners() {
        // Heatmap toggle
        document.getElementById('heatmapToggle').addEventListener('click', (e) => {
            const isActive = e.currentTarget.classList.contains('active');
            
            if (isActive) {
                this.map.removeLayer(this.heatmap);
                e.currentTarget.classList.remove('active');
            } else {
                this.heatmap.addTo(this.map);
                e.currentTarget.classList.add('active');
            }
        });

        // Markers toggle
        document.getElementById('markersToggle').addEventListener('click', (e) => {
            const isActive = e.currentTarget.classList.contains('active');
            
            this.markers.forEach(({ marker }) => {
                if (isActive) {
                    this.map.removeLayer(marker);
                } else {
                    marker.addTo(this.map);
                }
            });
            
            e.currentTarget.classList.toggle('active');
        });

        // Refresh map
        document.getElementById('refreshMap').addEventListener('click', () => {
            this.updateAllData();
            this.showRefreshAnimation();
        });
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
        // Update every 3 seconds
        this.updateInterval = setInterval(() => {
            this.updateAllData();
        }, 3000);
    }

    updateAllData() {
        this.simulateCrowdData();
        this.updateSystemMetrics();
        this.updateCharts();
        this.updateSystemStatus();
        this.updateLastUpdated();
    }

    simulateCrowdData() {
        this.dataPoints.forEach(point => {
            // Simulate crowd changes
            const change = (Math.random() - 0.5) * 20;
            point.crowd = Math.max(10, Math.min(point.capacity, point.crowd + change));
        });
        
        this.updateHeatmap();
        this.updateMarkers();
    }

    updateMarkers() {
        this.markers.forEach(({ marker, point }) => {
            const intensity = point.crowd / point.capacity;
            const color = this.getCrowdColor(intensity);
            
            // Update marker icon
            const icon = L.divIcon({
                html: `
                    <div style="
                        background: ${color};
                        width: 32px;
                        height: 32px;
                        border-radius: 50%;
                        border: 3px solid white;
                        display: flex;
                        align-items: center;
                        justify-content: center;
                        box-shadow: 0 2px 8px rgba(0,0,0,0.3);
                        font-size: 14px;
                    ">📍</div>
                `,
                className: 'custom-marker',
                iconSize: [32, 32],
                iconAnchor: [16, 16]
            });
            
            marker.setIcon(icon);
            
            // Update popup content
            marker.setPopupContent(`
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
                </div>
            `);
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
        
        if (systemLoad >= 80) {
            this.systemStatus = 'critical';
            statusElement.classList.add('critical');
            statusText.textContent = 'Critical';
        } else if (systemLoad >= 50) {
            this.systemStatus = 'moderate';
            statusElement.classList.add('moderate');
            statusText.textContent = 'Moderate';
        } else {
            this.systemStatus = 'normal';
            statusElement.classList.add('normal');
            statusText.textContent = 'Normal';
        }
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

// Initialize when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    new SmartTransportHomeLeaflet();
});

// Add CSS animation for refresh button
const style = document.createElement('style');
style.textContent = `
    @keyframes spin {
        from { transform: rotate(0deg); }
        to { transform: rotate(360deg); }
    }
`;
document.head.appendChild(style);
