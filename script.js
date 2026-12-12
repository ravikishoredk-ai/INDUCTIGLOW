// ==========================================
// FLUORESCENT TUBE ELECTRICAL SIMULATION
// JavaScript simulation controller
// ==========================================

const $ = (id) => document.getElementById(id);

// Simulation settings
let simulationRunning = false;
let simulationTimer = null;
let elapsedTime = 0;

const SAMPLE_INTERVAL = 100;
const MODELLED_CURRENT_FALL_TIME = 0.005; // 5 ms assumption

// Input elements
const voltageInput = $("voltageInput");
const voltageSlider = $("voltageSlider");

const inductanceInput = $("inductanceInput");
const inductanceSlider = $("inductanceSlider");

const currentInput = $("currentInput");
const currentSlider = $("currentSlider");

const starterControl = $("starterControl");

// Display elements
const supplyDisplay = $("supplyDisplay");
const starterDisplay = $("starterDisplay");
const inductorDisplay = $("inductorDisplay");
const controllerStatus = $("controllerStatus");

const inputVoltageValue = $("inputVoltageValue");
const inductorVoltageValue = $("inductorVoltageValue");
const currentValue = $("currentValue");
const peakVoltageValue = $("peakVoltageValue");
const energyValue = $("energyValue");
const measuredInductance = $("measuredInductance");

const tubeStatus = $("tubeStatus");
const tubeIllumination = $("tubeIllumination");
const leftFilament = $("leftFilament");
const rightFilament = $("rightFilament");

const simulationStatus = $("simulationStatus");

const startButton = $("startButton");
const pauseButton = $("pauseButton");
const resetButton = $("resetButton");

// Hardware display
const espStatus = $("espStatus");
const hardwareVoltage = $("hardwareVoltage");
const hardwareCurrent = $("hardwareCurrent");

// ==========================================
// CHART CONFIGURATION
// ==========================================

const timeLabels = [];
const voltageData = [];
const currentData = [];

const voltageChart = new Chart($("voltageChart"), {
    type: "line",

    data: {
        labels: timeLabels,

        datasets: [{
            label: "Modelled Voltage (V)",
            data: voltageData,
            borderWidth: 2,
            pointRadius: 0,
            tension: 0.25
        }]
    },

    options: {
        responsive: true,
        animation: false,

        scales: {
            x: {
                title: {
                    display: true,
                    text: "Time (seconds)"
                }
            },

            y: {
                title: {
                    display: true,
                    text: "Voltage (V)"
                },
                beginAtZero: true
            }
        }
    }
});

const currentChart = new Chart($("currentChart"), {
    type: "line",

    data: {
        labels: [],
        
        datasets: [{
            label: "Modelled Current (A)",
            data: currentData,
            borderWidth: 2,
            pointRadius: 0,
            tension: 0.25
        }]
    },

    options: {
        responsive: true,
        animation: false,

        scales: {
            x: {
                title: {
                    display: true,
                    text: "Time (seconds)"
                }
            },

            y: {
                title: {
                    display: true,
                    text: "Current (A)"
                },
                beginAtZero: true
            }
        }
    }
});

// ==========================================
// READ SIMULATION PARAMETERS
// ==========================================

function getParameters() {

    return {
        voltage: Number(voltageInput.value),
        inductance: Number(inductanceInput.value),
        current: Number(currentInput.value),
        starter: starterControl.value
    };

}

// ==========================================
// CALCULATE ELECTRICAL VALUES
// ==========================================

function calculateValues() {

    const p = getParameters();

    // Convert millihenry to henry
    const inductanceH = p.inductance / 1000;

    // Inductor energy: E = 1/2 LI²
    const energy = 0.5 * inductanceH * p.current * p.current;

    // Simplified illustrative model:
    // V = L × change in current / assumed fall time
    const modelledTransient =
        (inductanceH * p.current) / MODELLED_CURRENT_FALL_TIME;

    return {
        energy: energy,
        transient: modelledTransient,
        inductanceH: inductanceH
    };

}

// ==========================================
// UPDATE DIGITAL MEASUREMENTS
// ==========================================

function updateMeasurements() {

    const p = getParameters();
    const values = calculateValues();

    inputVoltageValue.textContent =
        p.voltage.toFixed(2) + " V";

    inductorVoltageValue.textContent =
        p.voltage.toFixed(2) + " V";

    currentValue.textContent =
        p.current.toFixed(3) + " A";

    peakVoltageValue.textContent =
        values.transient.toFixed(2) + " V";

    energyValue.textContent =
        values.energy.toFixed(4) + " J";

    measuredInductance.textContent =
        p.inductance.toFixed(2) + " mH";

    supplyDisplay.textContent =
        p.voltage.toFixed(2) + " V";

    starterDisplay.textContent =
        p.starter.toUpperCase();

    inductorDisplay.textContent =
        p.inductance.toFixed(2) + " mH";

    controllerStatus.textContent = "SIMULATION ACTIVE";

    espStatus.textContent = "NOT CONNECTED";

    hardwareVoltage.textContent = "-- V";
    hardwareCurrent.textContent = "-- A";

}

// ==========================================
// UPDATE FLUORESCENT TUBE ANIMATION
// ==========================================

function updateTube(glowLevel) {

    const p = getParameters();

    const illumination = Math.max(
        0,
        Math.min(1, glowLevel)
    );

    tubeIllumination.style.opacity = illumination;

    leftFilament.style.opacity = illumination;
    rightFilament.style.opacity = illumination;

    if (p.starter === "open") {

        tubeStatus.textContent = "STARTER OPEN";

    } else {

        tubeStatus.textContent = "STARTER CLOSED";

    }

}

// ==========================================
// SYNCHRONISE SLIDERS AND INPUTS
// ==========================================

function connectInputs(input, slider) {

    input.addEventListener("input", () => {

        slider.value = input.value;

        updateMeasurements();

        if (!simulationRunning) {
            updateTube(0);
        }

    });

    slider.addEventListener("input", () => {

        input.value = slider.value;

        updateMeasurements();

        if (!simulationRunning) {
            updateTube(0);
        }

    });

}

connectInputs(voltageInput, voltageSlider);
connectInputs(inductanceInput, inductanceSlider);
connectInputs(currentInput, currentSlider);

// Starter control
starterControl.addEventListener("change", () => {

    updateMeasurements();

    if (!simulationRunning) {
        updateTube(0);
    }

});

// ==========================================
// ADD DATA TO LIVE GRAPHS
// ==========================================

function updateGraphs(time, voltage, current) {

    timeLabels.push(time.toFixed(1));

    voltageData.push(voltage);
    currentData.push(current);

    // Keep only the latest 60 readings
    if (timeLabels.length > 60) {

        timeLabels.shift();
        voltageData.shift();
        currentData.shift();

    }

    voltageChart.update("none");
    currentChart.update("none");

}

// ==========================================
// SIMULATION ENGINE
// ==========================================

function simulationStep() {

    const p = getParameters();
    const values = calculateValues();

    elapsedTime += SAMPLE_INTERVAL / 1000;

    let modelledVoltage = p.voltage;
    let modelledCurrent = p.current;
    let glow = 0;

    if (p.starter === "open") {

        // Illustrative transient response
        const transient =
            values.transient *
            Math.exp(-elapsedTime / 0.7);

        modelledVoltage += transient;

        glow = Math.exp(-elapsedTime / 1.2);

    } else {

        // Starter closed: no starting transient
        modelledVoltage = p.voltage;

        glow = 0.15;

    }

    // Simplified visual model only
    updateTube(glow);

    updateGraphs(
        elapsedTime,
        modelledVoltage,
        modelledCurrent
    );

    inductorVoltageValue.textContent =
        modelledVoltage.toFixed(2) + " V";

    peakVoltageValue.textContent =
        values.transient.toFixed(2) + " V";

    simulationStatus.textContent =
        "RUNNING — EDUCATIONAL MODEL";

}

// ==========================================
// START SIMULATION
// ==========================================

startButton.addEventListener("click", () => {

    if (simulationRunning) return;

    simulationRunning = true;

    simulationStatus.textContent =
        "SIMULATION RUNNING";

    startButton.disabled = true;
    pauseButton.disabled = false;

    simulationTimer = setInterval(
        simulationStep,
        SAMPLE_INTERVAL
    );

});

// ==========================================
// PAUSE SIMULATION
// ==========================================

pauseButton.addEventListener("click", () => {

    simulationRunning = false;

    clearInterval(simulationTimer);

    startButton.disabled = false;
    pauseButton.disabled = true;

    simulationStatus.textContent =
        "SIMULATION PAUSED";

});

// ==========================================
// RESET SIMULATION
// ==========================================

resetButton.addEventListener("click", () => {

    simulationRunning = false;

    clearInterval(simulationTimer);

    elapsedTime = 0;

    timeLabels.length = 0;
    voltageData.length = 0;
    currentData.length = 0;

    voltageChart.update();
    currentChart.update();

    startButton.disabled = false;
    pauseButton.disabled = true;

    simulationStatus.textContent =
        "SIMULATION RESET";

    updateTube(0);
    updateMeasurements();

});

// ==========================================
// INITIAL DASHBOARD STATE
// ==========================================

pauseButton.disabled = true;

updateMeasurements();
updateTube(0);

simulationStatus.textContent =
    "READY TO START";
