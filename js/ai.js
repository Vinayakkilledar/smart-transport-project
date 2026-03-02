
function generateCrowd() {
    return Math.floor(Math.random() * 200);
}

function predictCrowd(current) {
    return current + Math.floor(Math.random() * 30);
}

function checkAlert(value) {
    if (value > 150) {
        return "🔴 High Congestion! Deploy Extra Vehicles!";
    } else if (value > 80) {
        return "🟡 Moderate Crowd - Monitor Closely";
    } else {
        return "🟢 Normal Crowd Level";
    }
}
