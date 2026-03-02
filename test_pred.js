const mongoose = require('mongoose');

mongoose.connect('mongodb://127.0.0.1:27017/smartTransport').then(async () => {
    try {
        const crowdDataSchema = new mongoose.Schema({
            locationId: { type: String, required: true },
            timestamp: { type: Date, default: Date.now },
            crowdLevel: { type: Number, required: true },
            capacity: { type: Number, required: true }
        });
        const CrowdData = mongoose.model('CrowdData', crowdDataSchema);

        const locationId = 'Zone 1';
        const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);

        const history = await CrowdData.find({
            locationId: locationId,
            timestamp: { $gte: oneHourAgo }
        }).sort({ timestamp: 1 });

        console.log("History length:", history.length);

        if (history.length < 2) {
            console.log("Insufficient data");
            process.exit(0);
        }

        const startTimestamp = history[0].timestamp.getTime();
        let sumX = 0, sumY = 0, sumXY = 0, sumX2 = 0;
        const n = history.length;

        history.forEach(data => {
            const x = (data.timestamp.getTime() - startTimestamp) / (60 * 1000);
            const y = data.crowdLevel;
            sumX += x;
            sumY += y;
            sumXY += (x * y);
            sumX2 += (x * x);
        });

        const denominator = (n * sumX2 - sumX * sumX);
        const m = denominator === 0 ? 0 : (n * sumXY - sumX * sumY) / denominator;
        const b = (sumY - m * sumX) / n;

        const lastX = (history[n - 1].timestamp.getTime() - startTimestamp) / (60 * 1000);
        const futureX = lastX + 30;

        let predictedCrowd = Math.round(m * futureX + b);
        const capacity = history[n - 1].capacity;
        predictedCrowd = Math.max(0, Math.min(capacity, predictedCrowd));
        const trendDelta = Math.round(m * 30);

        console.log({
            locationId,
            currentCrowd: history[n - 1].crowdLevel,
            predictedCrowd,
            trendDelta,
            capacity
        });

    } catch (err) {
        console.error(err);
    }
    process.exit(0);
});
