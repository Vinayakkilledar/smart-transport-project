const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = process.env.PORT || 3000;

// Middleware
app.use(cors());
app.use(express.json());

// Serve static files from the current directory
app.use(express.static(path.join(__dirname, '.')));

// MongoDB Connection
mongoose.connect('mongodb://127.0.0.1:27017/smartTransport').then(() => {
    console.log('Connected to MongoDB');
    // Seed some initial data if empty
    seedMockData();
}).catch(err => console.error('MongoDB connection error:', err));

// Mongoose Schemas and Models
const crowdDataSchema = new mongoose.Schema({
    locationId: { type: String, required: true },
    timestamp: { type: Date, default: Date.now },
    crowdLevel: { type: Number, required: true },
    capacity: { type: Number, required: true }
});

const predictionLogSchema = new mongoose.Schema({
    locationId: { type: String, required: true },
    predictedAt: { type: Date, default: Date.now },
    predictionsArray: [
        {
            futureMinutes: Number,
            predictedCrowd: Number
        }
    ],
    confidenceScore: { type: Number },
    recommendation: { type: String }
});

const CrowdData = mongoose.model('CrowdData', crowdDataSchema);
const PredictionLog = mongoose.model('PredictionLog', predictionLogSchema);

// Helper function to seed initial data for the AI model (Advanced 3-week data)
async function seedMockData() {
    const count = await CrowdData.countDocuments();
    if (count > 0) return; // Already seeded

    console.log('Seeding advanced 3-week mock data. This might take a moment...');
    const locations = [
        { id: 'Zone 1', baseCrowd: 150, capacity: 300, peakHour: 8, peakMultiplier: 1.8 }, // Morning Peak
        { id: 'Zone 2', baseCrowd: 200, capacity: 300, peakHour: 17, peakMultiplier: 1.5 }, // Evening Peak
        { id: 'Zone 3', baseCrowd: 50, capacity: 300, peakHour: 13, peakMultiplier: 2.0 }, // Lunch Peak
        { id: 'Zone 4', baseCrowd: 180, capacity: 300, peakHour: 18, peakMultiplier: 1.9 }, // Heavy Evening Peak
        { id: 'Zone 5', baseCrowd: 100, capacity: 300, peakHour: 10, peakMultiplier: 1.4 }
    ];

    const now = new Date();
    const threeWeeksAgo = new Date(now.getTime() - 21 * 24 * 60 * 60 * 1000);

    let docs = [];

    for (const loc of locations) {
        // We will generate data points every 30 minutes for the past 3 weeks
        for (let d = new Date(threeWeeksAgo); d <= now; d.setMinutes(d.getMinutes() + 30)) {
            const hour = d.getHours();
            const day = d.getDay(); // 0 (Sun) to 6 (Sat)

            let currentCrowd = loc.baseCrowd;

            // Apply Time-of-Day modifier (Bell curve around peakHour)
            const hourDiff = Math.abs(hour - loc.peakHour);
            const timeModifier = Math.max(0.3, 1 - (hourDiff * 0.15));
            currentCrowd *= (1 + (timeModifier * (loc.peakMultiplier - 1)));

            // Apply Day-of-Week modifier (less crowd on weekends)
            if (day === 0 || day === 6) {
                currentCrowd *= 0.6; // 40% less on weekends
            }

            // Add some realistic noise (random variance)
            const noise = (Math.random() - 0.5) * 40;
            currentCrowd += noise;

            docs.push({
                locationId: loc.id,
                timestamp: new Date(d),
                crowdLevel: Math.round(Math.max(0, Math.min(loc.capacity, currentCrowd))),
                capacity: loc.capacity
            });

            // Batch insert to prevent memory overflow
            if (docs.length > 5000) {
                await CrowdData.insertMany(docs);
                docs = [];
            }
        }
    }

    if (docs.length > 0) {
        await CrowdData.insertMany(docs);
    }
    console.log('Advanced Mock data seeding complete.');
}

// Routes to support existing frontend functionality
app.get('/api/live-users', (req, res) => {
    res.json([
        { id: 'user_1', lat: 40.7130, lng: -74.0050, lastSeen: Date.now() },
        { id: 'user_2', lat: 40.7300, lng: -73.9900, lastSeen: Date.now() }
    ]);
});

app.post('/api/track-location', (req, res) => {
    res.status(200).json({ status: 'ok' });
});

app.get('/api/crowd-data', async (req, res) => {
    try {
        const latestData = await CrowdData.aggregate([
            { $sort: { timestamp: -1 } },
            {
                $group: {
                    _id: "$locationId",
                    crowdLevel: { $first: "$crowdLevel" },
                    capacity: { $first: "$capacity" },
                    timestamp: { $first: "$timestamp" }
                }
            }
        ]);

        res.json(latestData.map(d => ({
            name: d._id,
            crowd: d.crowdLevel,
            capacity: d.capacity
        })));
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to fetch crowd data' });
    }
});

// ==========================================
// Advanced AI Prediction Endpoint
// ==========================================
app.get('/api/predict/:locationId', async (req, res) => {
    const { locationId } = req.params;

    try {
        const now = new Date();
        const currentHour = now.getHours();
        const currentDay = now.getDay();

        // Fetch recent data (last 2 hours for immediate trend)
        const recentTime = new Date(now.getTime() - 2 * 60 * 60 * 1000);
        // Fetch historical data (same day of week, same hour window, over past 3 weeks)
        const threeWeeksAgo = new Date(now.getTime() - 21 * 24 * 60 * 60 * 1000);

        const allData = await CrowdData.find({
            locationId: locationId,
            timestamp: { $gte: threeWeeksAgo }
        }).sort({ timestamp: 1 });

        // Filter and weight the datasets
        const weightedPoints = [];
        let latestCapacity = 300;
        let latestCrowd = 0;

        allData.forEach(data => {
            const dataHour = data.timestamp.getHours();
            const dataDay = data.timestamp.getDay();
            const ageStringency = now.getTime() - data.timestamp.getTime();

            latestCapacity = data.capacity;

            // If it's very recent (last 2 hours), high weight
            if (ageStringency <= 2 * 60 * 60 * 1000) {
                weightedPoints.push({ x: data.timestamp.getTime(), y: data.crowdLevel, weight: 2.0 });
                latestCrowd = data.crowdLevel;
            }
            // If it's historical but matches the pattern (Day of Week AND Time of Day window +/- 1 hr)
            else if (dataDay === currentDay && Math.abs(dataHour - currentHour) <= 1) {
                // Decay weight slightly for older weeks mapping to 1.0 (recent week) -> 0.5 (older weeks)
                const weeksOld = ageStringency / (7 * 24 * 60 * 60 * 1000);
                const historicalWeight = Math.max(0.5, 1.0 - (weeksOld * 0.15));
                weightedPoints.push({ x: data.timestamp.getTime(), y: data.crowdLevel, weight: historicalWeight });
            }
        });

        if (weightedPoints.length < 5) {
            return res.json({
                locationId,
                predictedCrowd: latestCrowd,
                message: "Insufficient historical pattern data for advanced prediction"
            });
        }

        // Weighted Linear Regression Calculation
        // Normalizing X to minutes from the oldest valid point for numerical stability
        const startX = weightedPoints[0].x;

        let sumW = 0, sumWX = 0, sumWY = 0, sumWXY = 0, sumWX2 = 0;

        weightedPoints.forEach(pt => {
            const x = (pt.x - startX) / (60 * 1000); // Minutes
            const y = pt.y;
            const w = pt.weight;

            sumW += w;
            sumWX += w * x;
            sumWY += w * y;
            sumWXY += w * x * y;
            sumWX2 += w * x * x;
        });

        const denominator = (sumW * sumWX2 - sumWX * sumWX);
        const m = denominator === 0 ? 0 : (sumW * sumWXY - sumWX * sumWY) / denominator;
        const b = (sumWY - m * sumWX) / sumW;

        // Calculate Variance / Confidence Score (R-squared proxy)
        let sumErrorSq = 0;
        let sumTotalSq = 0;
        const meanY = sumWY / sumW;

        weightedPoints.forEach(pt => {
            const x = (pt.x - startX) / (60 * 1000);
            const predictedY = m * x + b;
            sumErrorSq += pt.weight * Math.pow(pt.y - predictedY, 2);
            sumTotalSq += pt.weight * Math.pow(pt.y - meanY, 2);
        });

        // Safe R^2 calculation. If perfectly flat, data varies 0. So R^2 is undefined/1
        let rSquared = sumTotalSq === 0 ? 1 : 1 - (sumErrorSq / sumTotalSq);
        rSquared = Math.max(0, Math.min(1, rSquared)); // Clamp 0-1

        // Our 'Confidence Score' formula: We blend R^2 fit heavily favoring the number of historical points matched. 
        // 0.8 * R^2 + 0.2 * (points matched normalized)
        const densityScore = Math.min(1, weightedPoints.length / 30);
        const confidenceScore = Math.round((0.8 * rSquared + 0.2 * densityScore) * 100);

        // Generate Forecast Array (+5m, +10m... +30m)
        const lastX = (now.getTime() - startX) / (60 * 1000);
        const predictionsArray = [];

        for (let i = 5; i <= 30; i += 5) {
            const futureX = lastX + i;
            let predY = Math.round(m * futureX + b);
            predY = Math.max(0, Math.min(latestCapacity, predY)); // Clamp within physical limits
            predictionsArray.push({
                futureMinutes: i,
                predictedCrowd: predY
            });
        }

        const predictedCrowd30m = predictionsArray[predictionsArray.length - 1].predictedCrowd;
        const trendDelta = Math.round(m * 30);

        // Generate Actionable Deployment Recommendations if Critical
        let recommendation = "Operations normal. No action required.";
        const predictedIntensity = (predictedCrowd30m / latestCapacity) * 100;

        if (predictedIntensity >= 85) { // Critical Threshold Hit
            if (trendDelta > 20) {
                recommendation = "URGENT SURGE: Deploy 2 additional standby buses immediately and activate crowd control at gates.";
            } else {
                recommendation = "SUSTAINED CRITICAL: Capacity capping recommended. Reroute incoming traffic to alternative zones.";
            }
        } else if (predictedIntensity >= 70) { // Moderate Warning
            recommendation = "ELEVATED CROWDS: Alert standby personnel to prepare for potential surge.";
        }

        // Asynchronously log the prediction to MongoDB
        PredictionLog.create({
            locationId,
            predictedAt: now,
            predictionsArray,
            confidenceScore,
            recommendation
        }).catch(err => console.error("Failed to save PredictionLog:", err));

        // Return rich response
        res.json({
            locationId,
            currentCrowd: latestCrowd,
            predictedCrowd: predictedCrowd30m,
            predictionsArray,
            trendDelta,
            confidenceScore,
            recommendation,
            capacity: latestCapacity,
            timestamp: now
        });

    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Failed to generate advanced prediction' });
    }
});

// Fallback all other routes to index.html or dashboard.html based on preference 
// but we just serve static so no need to intercept specific html files.

const os = require('os');

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server is running on http://localhost:${PORT}`);

    // Get local network IP addresses
    const interfaces = os.networkInterfaces();
    let localIp = '';

    for (const name of Object.keys(interfaces)) {
        for (const interface of interfaces[name]) {
            const { address, family, internal } = interface;
            if (family === 'IPv4' && !internal) {
                localIp = address;
            }
        }
    }

    if (localIp) {
        console.log(`Network access: http://${localIp}:${PORT}`);
    }
});
