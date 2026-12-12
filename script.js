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
let currentChart = null;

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
// ILLUSTRATIVE TRANSIENT MODEL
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

    const displayedVoltage =
        currentStage === 4 ? peak : p.voltage;

    inductorVoltageValue.textContent =
        displayedVoltage.toFixed(2) + " V";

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


// ==========================================
// UPDATE PARAMETERS
// ==========================================

function updateParameters() {

    updateMeasurements();

    if (!running) {
        createVoltageChart();
    }

}


connectInputs(voltageInput, voltageSlider);
connectInputs(inductanceInput, inductanceSlider);
connectInputs(currentInput, currentSlider);


// ==========================================
// UPDATE STAGE DISPLAY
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

    starterDisplay.style.color =
        state === "CLOSED" ? "#d87919" : "#159b68";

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

    tubeStatus.textContent =
        enabled ? "LAMP ILLUMINATED" : "LAMP OFF";

}


// ==========================================
// GENERATE BOTH WAVEFORMS
// ==========================================

function generateWaveformData() {

    const p = getParameters();

    const transient = calculateTransient(
        p.inductance,
        p.current
    );

    const peak = p.voltage + transient;

    const voltagePoints = [];
    const currentPoints = [];

    const sampleInterval = 0.01;

    for (
        let time = 0;
        time <= simulationDuration + 0.0001;
        time += sampleInterval
    ) {

        const distance = (time - peakTime) / 0.035;

        const pulse = Math.exp(
            -0.5 * distance * distance
        );

        const voltage =
            p.voltage + transient * pulse;

        let current = 0;

        if (time >= 1.5 && time < 4) {

            current = p.current;

        } else if (time >= 4 && time < 4.7) {

            current = p.current * 0.5;

        } else if (time >= 4.7) {

            current = p.current;

        }

        voltagePoints.push({
            x: Number(time.toFixed(2)),
            y: voltage
        });

        currentPoints.push({
            x: Number(time.toFixed(2)),
            y: current
        });

    }

    return {
        voltagePoints,
        currentPoints,
        peak
    };

}


// ==========================================
// COMMON CHART OPTIONS
// ==========================================

function chartOptions(yAxisTitle, maximum) {

    return {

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
                    padding: 15
                }
            },

            tooltip: {

                callbacks: {

                    title: function(items) {

                        return "Time: " +
                            items[0].parsed.x.toFixed(2) + " s";

                    },

                    label: function(item) {

                        return "Value: " +
                            item.parsed.y.toFixed(3);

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

                suggestedMax: maximum,

                title: {
                    display: true,
                    text: yAxisTitle,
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

    };

}


// ==========================================
// CREATE VOLTAGE AND CURRENT CHARTS
// ==========================================

function createVoltageChart() {

    const voltageCanvas =
        document.getElementById("voltageChart");

    const currentCanvas =
        document.getElementById("currentChart");

    if (voltageChart) {
        voltageChart.destroy();
    }

    if (currentChart) {
        currentChart.destroy();
    }

    const waveform = generateWaveformData();

    const p = getParameters();

    const peakPoint = [{
        x: peakTime,
        y: waveform.peak
    }];


    // VOLTAGE GRAPH

    voltageChart = new Chart(voltageCanvas, {

        type: "line",

        data: {

            datasets: [

                {
                    label: "Voltage (V)",

                    data: waveform.voltagePoints,

                    borderColor: "#159bb4",

                    backgroundColor: "rgba(21,155,180,0.12)",

                    borderWidth: 2,

                    pointRadius: 0,

                    pointHoverRadius: 4,

                    fill: true,

                    tension: 0
                },

                {
                    label: "Peak Voltage",

                    data: peakPoint,

                    showLine: false,

                    pointRadius: 7,

                    pointHoverRadius: 10,

                    pointBackgroundColor: "#f08a24",

                    pointBorderColor: "#ffffff",

                    pointBorderWidth: 2
                }

            ]

        },

        options: chartOptions(
            "VOLTAGE (V)",
            waveform.peak * 1.15
        )

    });


    // CURRENT GRAPH

    currentChart = new Chart(currentCanvas, {

        type: "line",

        data: {

            datasets: [

                {
                    label: "Current (A)",

                    data: waveform.currentPoints,

                    borderColor: "#f08a24",

                    backgroundColor: "rgba(240,138,36,0.12)",

                    borderWidth: 2,

                    pointRadius: 1,

                    pointHoverRadius: 4,

                    fill: true,

                    tension: 0
                }

            ]

        },

        options: chartOptions(
            "CURRENT (A)",
            Math.max(p.current * 1.2, 0.01)
        )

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

        inductorVoltageValue.textContent =
            p.voltage.toFixed(2) + " V";

    } else if (elapsed < 1.5) {

        currentStage = 2;

        updateStage(2);

        setStarter("OPEN");
        setElectrodeGlow(true);
        setLamp(false);

        inductorDisplay.textContent = "INITIALISING";

        simulationStatus.textContent =
            "Stage 2: Glow discharge";

        inductorVoltageValue.textContent =
            p.voltage.toFixed(2) + " V";

    } else if (elapsed < 4) {

        currentStage = 3;

        updateStage(3);

        setStarter("CLOSED");
        setElectrodeGlow(true);
        setLamp(false);

        inductorDisplay.textContent = "ENERGIZED";

        simulationStatus.textContent =
            "Stage 3: Preheating";

        inductorVoltageValue.textContent =
            p.voltage.toFixed(2) + " V";

    } else if (elapsed < 4.7) {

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

    } else {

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

updateMeasurements();

createVoltageChart();

setStarter("OPEN");

setElectrodeGlow(false);

setLamp(false);
