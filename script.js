// ==========================================
// FLUORESCENT TUBE ELECTRICAL SIMULATION
// ==========================================


// PARAMETERS

const voltageInput = document.getElementById("voltageInput");
const voltageSlider = document.getElementById("voltageSlider");

const inductanceInput = document.getElementById("inductanceInput");
const inductanceSlider = document.getElementById("inductanceSlider");

const currentInput = document.getElementById("currentInput");
const currentSlider = document.getElementById("currentSlider");


// DISPLAY ELEMENTS

const tube = document.getElementById("tubeIllumination");

const leftFilament = document.getElementById("leftFilament");
const rightFilament = document.getElementById("rightFilament");

const tubeStatus = document.getElementById("tubeStatus");

const starterDisplay = document.getElementById("starterDisplay");
const inductorDisplay = document.getElementById("inductorDisplay");
const controllerStatus = document.getElementById("controllerStatus");

const inputVoltageValue = document.getElementById("inputVoltageValue");
const inductorVoltageValue = document.getElementById("inductorVoltageValue");
const currentValue = document.getElementById("currentValue");

const peakVoltageValue = document.getElementById("peakVoltageValue");
const energyValue = document.getElementById("energyValue");
const measuredInductance = document.getElementById("measuredInductance");

const graphPeakValue = document.getElementById("graphPeakValue");
const graphPeakTime = document.getElementById("graphPeakTime");

const simulationStatus = document.getElementById("simulationStatus");


// BUTTONS

const startButton = document.getElementById("startButton");
const pauseButton = document.getElementById("pauseButton");
const resetButton = document.getElementById("resetButton");


// SIMULATION VARIABLES

let running = false;
let paused = false;

let simulationStartTime = 0;
let elapsedBeforePause = 0;

let currentStage = 0;
let animationTimer = null;

let voltageChart = null;

const simulationDuration = 8;
const peakTime = 4.35;


// ==========================================
// READ PARAMETERS
// ==========================================

function getParameters() {

    return {
        voltage: Number(voltageInput.value),
        inductance: Number(inductanceInput.value) / 1000,
        current: Number(currentInput.value)
    };

}


// ==========================================
// CALCULATE STORED ENERGY
// E = 1/2 L I²
// ==========================================

function calculateEnergy(L, I) {

    return 0.5 * L * I * I;

}


// ==========================================
// CALCULATE ILLUSTRATIVE TRANSIENT
// V = L × di/dt
//
// Assumed current fall time = 5 ms.
// This is a simplified mathematical model.
// ==========================================

function calculateTransient(L, I) {

    const assumedFallTime = 0.005;

    return (L * I) / assumedFallTime;

}


// ==========================================
// UPDATE MEASUREMENTS
// ==========================================

function updateMeasurements() {

    const p = getParameters();

    const energy = calculateEnergy(
        p.inductance,
        p.current
    );

    const transient = calculateTransient(
        p.inductance,
        p.current
    );

    const peak = p.voltage + transient;

    inputVoltageValue.textContent =
        p.voltage.toFixed(2) + " V";

    currentValue.textContent =
        p.current.toFixed(2) + " A";

    measuredInductance.textContent =
        (p.inductance * 1000).toFixed(0) + " mH";

    energyValue.textContent =
        energy.toFixed(6) + " J";

    peakVoltageValue.textContent =
        peak.toFixed(2) + " V";

    graphPeakValue.textContent =
        peak.toFixed(2) + " V";

    graphPeakTime.textContent =
        peakTime.toFixed(2) + " s";

    document.getElementById("supplyDisplay").textContent =
        p.voltage.toFixed(2) + " V";

    let displayedVoltage = p.voltage;

    if (currentStage === 4) {
        displayedVoltage = peak;
    }

    inductorVoltageValue.textContent =
        displayedVoltage.toFixed(2) + " V";

}


// ==========================================
// UPDATE ALL PARAMETER DISPLAYS
// ==========================================

function updateParameters() {

    updateMeasurements();

    if (voltageChart && !running) {
        createVoltageChart();
    }

}


// ==========================================
// SYNCHRONIZE INPUTS AND SLIDERS
// ==========================================

function connectInputs(input, slider) {

    input.addEventListener("input", function () {

        slider.value = input.value;
        updateParameters();

    });

    slider.addEventListener("input", function () {

        input.value = slider.value;
        updateParameters();

    });

}

connectInputs(voltageInput, voltageSlider);
connectInputs(inductanceInput, inductanceSlider);
connectInputs(currentInput, currentSlider);


// ==========================================
// STAGE DISPLAY
// ==========================================

function updateStage(stageNumber) {

    for (let i = 1; i <= 5; i++) {

        const stage = document.getElementById("stage" + i);

        stage.classList.remove("active");
        stage.classList.remove("completed");

        if (i < stageNumber) {
            stage.classList.add("completed");
        }

        if (i === stageNumber) {
            stage.classList.add("active");
        }

    }

}


// ==========================================
// STARTER CONTROL
// ==========================================

function setStarter(state) {

    starterDisplay.textContent = state;

    if (state === "CLOSED") {
        starterDisplay.style.color = "#d87919";
    } else {
        starterDisplay.style.color = "#159b68";
    }

}


// ==========================================
// ELECTRODE GLOW
// ==========================================

function setElectrodeGlow(enabled) {

    leftFilament.classList.toggle("glowing", enabled);
    rightFilament.classList.toggle("glowing", enabled);

}


// ==========================================
// LAMP ILLUMINATION
// ==========================================

function setLamp(enabled) {

    tube.classList.toggle("lamp-on", enabled);

    if (enabled) {
        tubeStatus.textContent = "LAMP ILLUMINATED";
    } else {
        tubeStatus.textContent = "LAMP OFF";
    }

}


// ==========================================
// GENERATE VOLTAGE WAVEFORM
//
// The short peak is illustrative.
// It is not a measured hardware waveform.
// ==========================================

function generateVoltageData() {

    const p = getParameters();

    const transient = calculateTransient(
        p.inductance,
        p.current
    );

    const peak = p.voltage + transient;

    const points = [];

    const sampleInterval = 0.01;

    for (
        let time = 0;
        time <= simulationDuration;
        time += sampleInterval
    ) {

        const distance = (time - peakTime) / 0.035;

        const pulse = Math.exp(
            -0.5 * distance * distance
        );

        const voltage = p.voltage + transient * pulse;

        points.push({
            x: Number(time.toFixed(2)),
            y: voltage
        });

    }

    return {
        points,
        peak,
        transient
    };

}


// ==========================================
// CREATE VOLTAGE CHART
// ==========================================

function createVoltageChart() {

    const canvas = document.getElementById("voltageChart");

    if (voltageChart) {
        voltageChart.destroy();
    }

    const waveform = generateVoltageData();

    const peakPoint = [{
        x: peakTime,
        y: waveform.peak
    }];

    voltageChart = new Chart(canvas, {

        type: "line",

        data: {

            datasets: [

                {
                    label: "Inductor Voltage",
                    data: waveform.points,

                    borderColor: "#2878df",
                    borderWidth: 2.5,

                    pointRadius: 0,
                    pointHoverRadius: 4,

                    fill: true,

                    backgroundColor: "rgba(40, 120, 223, 0.08)",

                    tension: 0
                },

                {
                    label: "Peak Voltage",
                    data: peakPoint,

                    showLine: false,

                    pointRadius: 8,
                    pointHoverRadius: 11,

                    pointBackgroundColor: "#f08a24",
                    pointBorderColor: "#ffffff",
                    pointBorderWidth: 3
                }

            ]

        },

        options: {

            responsive: false,

            animation: false,

            maintainAspectRatio: false,

            interaction: {
                mode: "nearest",
                intersect: false
            },

            plugins: {

                legend: {
                    display: true,
                    position: "top",

                    labels: {
                        color: "#52647a",
                        usePointStyle: true,
                        padding: 20
                    }
                },

                tooltip: {

                    callbacks: {

                        title: function (items) {
                            return "Time: " +
                                items[0].parsed.x.toFixed(2) + " s";
                        },

                        label: function (item) {
                            return "Voltage: " +
                                item.parsed.y.toFixed(2) + " V";
                        }

                    }

                }

            },

            scales: {

                x: {

                    type: "linear",

                    min: 0,
                    max: simulationDuration,

                    title: {
                        display: true,
                        text: "TIME (SECONDS)",
                        color: "#52647a",
                        font: {
                            weight: "bold"
                        }
                    },

                    ticks: {
                        color: "#718096",
                        stepSize: 0.5
                    },

                    grid: {
                        color: "#edf1f6"
                    }

                },

                y: {

                    beginAtZero: true,

                    suggestedMax: waveform.peak * 1.15,

                    title: {
                        display: true,
                        text: "INDUCTOR VOLTAGE (V)",
                        color: "#52647a",
                        font: {
                            weight: "bold"
                        }
                    },

                    ticks: {
                        color: "#718096"
                    },

                    grid: {
                        color: "#edf1f6"
                    }

                }

            }

        }

    });

}


// ==========================================
// UPDATE SIMULATION STAGE
// ==========================================

function updateSimulation(elapsed) {

    const p = getParameters();

    const peak = p.voltage + calculateTransient(
        p.inductance,
        p.current
    );


    if (elapsed < 0.5) {

        currentStage = 1;

        updateStage(1);

        setStarter("OPEN");
        setElectrodeGlow(false);
        setLamp(false);

        inductorDisplay.textContent = "READY";

        simulationStatus.textContent =
            "Stage 1: Initial state";

    }


    else if (elapsed < 1.5) {

        currentStage = 2;

        updateStage(2);

        setStarter("OPEN");
        setElectrodeGlow(true);
        setLamp(false);

        inductorDisplay.textContent = "INITIALISING";

        simulationStatus.textContent =
            "Stage 2: Glow discharge";

    }


    else if (elapsed < 4) {

        currentStage = 3;

        updateStage(3);

        setStarter("CLOSED");
        setElectrodeGlow(true);
        setLamp(false);

        inductorDisplay.textContent = "ENERGIZED";

        simulationStatus.textContent =
            "Stage 3: Preheating";

    }


    else if (elapsed < 4.7) {

        currentStage = 4;

        updateStage(4);

        setStarter("OPEN");
        setElectrodeGlow(true);
        setLamp(false);

        inductorDisplay.textContent = "TRANSIENT";

        inductorVoltageValue.textContent =
            peak.toFixed(2) + " V";

        simulationStatus.textContent =
            "Stage 4: Inductive voltage transient";

    }


    else {

        currentStage = 5;

        updateStage(5);

        setStarter("OPEN");
        setElectrodeGlow(false);
        setLamp(true);

        inductorDisplay.textContent = "NORMAL";

        inductorVoltageValue.textContent =
            p.voltage.toFixed(2) + " V";

        simulationStatus.textContent =
            "Stage 5: Normal operation";

    }

}


// ==========================================
// SIMULATION TIMER
// ==========================================

function simulationLoop() {

    if (!running) {
        return;
    }

    const elapsed =
        (performance.now() - simulationStartTime) / 1000
        + elapsedBeforePause;

    updateSimulation(elapsed);

    if (elapsed >= simulationDuration) {

        running = false;

        clearInterval(animationTimer);

        animationTimer = null;

        simulationStatus.textContent =
            "Simulation completed";

        controllerStatus.textContent = "COMPLETED";

        startButton.disabled = false;

        return;

    }

}


// ==========================================
// START SIMULATION
// ==========================================

function startSimulation() {

    if (running) {
        return;
    }

    if (paused) {

        simulationStartTime = performance.now();

        running = true;
        paused = false;

    } else {

        elapsedBeforePause = 0;

        simulationStartTime = performance.now();

        running = true;

        createVoltageChart();

    }

    controllerStatus.textContent = "RUNNING";

    startButton.disabled = true;

    animationTimer = setInterval(
        simulationLoop,
        30
    );

    simulationLoop();

}


// ==========================================
// PAUSE SIMULATION
// ==========================================

function pauseSimulation() {

    if (!running) {
        return;
    }

    elapsedBeforePause +=
        (performance.now() - simulationStartTime) / 1000;

    running = false;
    paused = true;

    clearInterval(animationTimer);

    animationTimer = null;

    controllerStatus.textContent = "PAUSED";

    simulationStatus.textContent =
        "Simulation paused";

    startButton.disabled = false;

}


// ==========================================
// RESET SIMULATION
// ==========================================

function resetSimulation() {

    running = false;
    paused = false;

    elapsedBeforePause = 0;
    currentStage = 0;

    clearInterval(animationTimer);

    animationTimer = null;

    for (let i = 1; i <= 5; i++) {

        const stage = document.getElementById("stage" + i);

        stage.classList.remove("active");
        stage.classList.remove("completed");

    }

    setStarter("OPEN");

    setElectrodeGlow(false);

    setLamp(false);

    inductorDisplay.textContent = "READY";

    controllerStatus.textContent = "STANDBY";

    simulationStatus.textContent =
        "Simulation ready";

    startButton.disabled = false;

    updateMeasurements();

    createVoltageChart();

    document.getElementById("chartScroll").scrollLeft = 0;

}


// ==========================================
// BUTTON EVENTS
// ==========================================

startButton.addEventListener(
    "click",
    startSimulation
);

pauseButton.addEventListener(
    "click",
    pauseSimulation
);

resetButton.addEventListener(
    "click",
    resetSimulation
);


// ==========================================
// INITIALISE
// ==========================================

updateParameters();

createVoltageChart();

setStarter("OPEN");

setElectrodeGlow(false);

setLamp(false);
