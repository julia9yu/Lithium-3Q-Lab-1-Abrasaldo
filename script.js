const e = 2.7183;
const r = (8.4611) * (10 ** (-5));

function calculateRateOfGrowth() {
    let time = parseFloat(document.getElementById("input-time").value);
    let initialpopulation = parseFloat(document.getElementById("input-population").value);
    let rateofgrowth = initialpopulation * e ** (r * time);

    let output = `The rate of growth is ${rateofgrowth}`;
    document.getElementById("result-rate").innerText = output;
}