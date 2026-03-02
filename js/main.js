
let ctx = document.getElementById("crowdChart").getContext("2d");

let crowdData = [];
let labels = [];

let chart = new Chart(ctx, {
    type: "line",
    data: {
        labels: labels,
        datasets: [{
            label: "Crowd Density",
            data: crowdData,
            borderColor: "blue",
            fill: false
        }]
    }
});

setInterval(() => {

    let crowd = generateCrowd();
    let prediction = predictCrowd(crowd);
    let alertMessage = checkAlert(crowd);

    document.getElementById("crowdCount").innerText = crowd;
    document.getElementById("prediction").innerText = prediction;
    document.getElementById("crowdStatus").innerText = alertMessage;
    document.getElementById("alertBox").innerText = alertMessage;

    crowdData.push(crowd);
    labels.push(new Date().toLocaleTimeString());

    if (crowdData.length > 10) {
        crowdData.shift();
        labels.shift();
    }

    chart.update();

}, 3000);
