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

const simulationStatus = document.getElementById("simulationStatus");


// BUTTONS

const startButton = document.getElementById("startButton");
const pauseButton = document.getElementById("pauseButton");
const resetButton = document.getElementById("resetButton");


// SIMULATION VARIABLES

let running = false;
let paused = false;
let lampOn = false;

let simulationStartTime = 0;
let elapsedBeforePause = 0;

let starterState = "OPEN";
let currentStage = 0;

let voltageChart;
let currentChart;

let chartLabels = [];
let voltageData = [];
let currentData = [];

let animationTimer = null;


// ==========================================
// READ PARAMETERS
// ==========================================

function getParameters() {

    const voltage = Number(voltageInput.value);
    const inductance = Number(inductanceInput.value) / 1000;
    const current = Number(currentInput.value);

    return {
        voltage,
        inductance,
        current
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
// ==========================================

function calculateTransient(L, I) {

    const assumedFallTime = 0.005;

    return (L * I) / assumedFallTime;

}


// ==========================================
// UPDATE PARAMETER DISPLAYS
// ==========================================

function updateParameters() {

    const p = getParameters();

    const energy = calculateEnergy(
        p.inductance,
        p.current
    );

    inputVoltageValue.textContent =
        p.voltage.toFixed(2) + " V";

    currentValue.textContent =
        p.current.toFixed(2) + " A";

    measuredInductance.textContent =
        (p.inductance * 1000).toFixed(0) + " mH";

    energyValue.textContent =
        energy.toFixed(6) + " J";

    document.getElementById("supplyDisplay").textContent =
        p.voltage.toFixed(2) + " V";

    updateMeasurements();
}


// ==========================================
// UPDATE MEASUREMENTS
// ==========================================

function updateMeasurements() {

    const p = getParameters();

    const transient = calculateTransient(
        p.inductance,
        p.current
    );

    let displayedVoltage = p.voltage;

    if (currentStage === 4) {
        displayedVoltage = p.voltage + transient;
    }

    inductorVoltageValue.textContent =
        displayedVoltage.toFixed(2) + " V";

    peakVoltageValue.textContent =
        (p.voltage + transient).toFixed(2) + " V";

}


// ==========================================
// PARAMETER INPUT SYNCHRONIZATION
// ==========================================

function connectInputs(input, slider, callback) {

    input.addEventListener("input", function () {

        slider.value = input.value;
        callback();

    });

    slider.addEventListener("input", function () {

        input.value = slider.value;
        callback();

    });

}


connectInputs(
    voltageInput,
    voltageSlider,
    updateParameters
);

connectInputs(
    inductanceInput,
    inductanceSlider,
    updateParameters
);

connectInputs(
    currentInput,
    currentSlider,
    updateParameters
);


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

    starterState = state;

    starterDisplay.textContent = state;

    if (state === "CLOSED") {

        starterDisplay.style.color = "#ffb454";

    } else {

        starterDisplay.style.color = "#43d99b";

    }

}


// ==========================================
// ELECTRODE GLOW
// ==========================================

function setElectrodeGlow(enabled) {

    if (enabled) {

        leftFilament.classList.add("glowing");
        rightFilament.classList.add("glowing");

    } else {

        leftFilament.classList.remove("glowing");
        rightFilament.classList.remove("glowing");

    }

}


// ==========================================
// LAMP ILLUMINATION
// ==========================================

function setLamp(enabled) {

    lampOn = enabled;

    if (enabled) {

        tube.classList.add("lamp-on");

        tubeStatus.textContent = "LAMP ILLUMINATED";

    } else {

        tube.classList.remove("lamp-on");

        tubeStatus.textContent = "LAMP OFF";

    }

}


// ==========================================
// CHART INITIALIZATION
// ==========================================

function createCharts() {

    const voltageContext =
        document.getElementById("voltageChart");

    const currentContext =
        document.getElementById("currentChart");


    voltageChart = new Chart(voltageContext, {

        type: "line",

        data: {

            labels: chartLabels,

            datasets: [{

                label: "Voltage (V)",

                data: voltageData,

                borderColor: "#35d6e6",

                backgroundColor: "rgba(53,214,230,0.12)",

                borderWidth: 2,

                fill: true,

                tension: 0.3

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: true,

            animation: false,

            plugins: {

                legend: {
                    labels: {
                        color: "#edf3ff"
                    }
                }

            },

            scales: {

                x: {
                    ticks: {
                        color: "#8da1bd"
                    },
                    grid: {
                        color: "#263650"
                    }
                },

                y: {
                    beginAtZero: true,
                    ticks: {
                        color: "#8da1bd"
                    },
                    grid: {
                        color: "#263650"
                    }
                }

            }

        }

    });


    currentChart = new Chart(currentContext, {

        type: "line",

        data: {

            labels: chartLabels,

            datasets: [{

                label: "Current (A)",

                data: currentData,

                borderColor: "#ff9d3d",

                backgroundColor: "rgba(255,157,61,0.12)",

                borderWidth: 2,

                fill: true,

                tension: 0.3

            }]

        },

        options: {

            responsive: true,

            maintainAspectRatio: true,

            animation: false,

            plugins: {

                legend: {
                    labels: {
                        color: "#edf3ff"
                    }
                }

            },

            scales: {

                x: {
                    ticks: {
                        color: "#8da1bd"
                    },
                    grid: {
                        color: "#263650"
                    }
                },

                y: {
                    beginAtZero: true,
                    ticks: {
                        color: "#8da1bd"
                    },
                    grid: {
                        color: "#263650"
                    }
                }

            }

        }

    });

}


// ==========================================
// UPDATE CHART DATA
// ==========================================

function updateCharts(voltage, current) {

    const time = (Date.now() - simulationStartTime) / 1000;

    chartLabels.push(time.toFixed(1));

    voltageData.push(voltage);

    currentData.push(current);

    if (chartLabels.length > 40) {

        chartLabels.shift();
        voltageData.shift();
        currentData.shift();

    }

    voltageChart.update("none");

    currentChart.update("none");

}


// ==========================================
// SIMULATION SEQUENCE
// ==========================================

function runSimulation() {

    if (!running || paused) {
        return;
    }

    const elapsed =
        (Date.now() - simulationStartTime) / 1000;

    const p = getParameters();

    const transient = calculateTransient(
        p.inductance,
        p.current
    );

    let voltage = p.voltage;
    let current = 0;

    // STAGE 1: INITIAL STATE

    if (elapsed < 0.5) {

        currentStage = 1;

        updateStage(1);

        setStarter("OPEN");

        setElectrodeGlow(false);

        setLamp(false);

        inductorDisplay.textContent = "READY";

        controllerStatus.textContent = "INITIALIZING";

        tubeStatus.textContent = "INITIAL STATE";

        simulationStatus.textContent =
            "STAGE 1 — STARTER INITIALLY OPEN";

    }

    // STAGE 2: GLOW DISCHARGE

    else if (elapsed < 1.5) {

        currentStage = 2;

        updateStage(2);

        setStarter("OPEN");

        setElectrodeGlow(true);

        setLamp(false);

        inductorDisplay.textContent = "ENERGIZING";

        controllerStatus.textContent = "GLOW PHASE";

        tubeStatus.textContent = "STARTER ACTIVATION";

        simulationStatus.textContent =
            "STAGE 2 — GLOW DISCHARGE";

    }

    // STAGE 3: PREHEATING

    else if (elapsed < 4.0) {

        currentStage = 3;

        updateStage(3);

        setStarter("CLOSED");

        setElectrodeGlow(true);

        setLamp(false);

        current = p.current;

        inductorDisplay.textContent = "ENERGIZED";

        controllerStatus.textContent = "PREHEATING";

        tubeStatus.textContent = "ELECTRODES PREHEATING";

        simulationStatus.textContent =
            "STAGE 3 — STARTER CLOSED; PREHEATING";

    }

    // STAGE 4: STARTER OPENS AND TRANSIENT OCCURS

    else if (elapsed < 4.7) {

        currentStage = 4;

        updateStage(4);

        setStarter("OPEN");

        setElectrodeGlow(true);

        setLamp(false);

        voltage = p.voltage + transient;

        current = p.current * 0.5;

        inductorDisplay.textContent = "TRANSIENT";

        controllerStatus.textContent = "VOLTAGE EVENT";

        tubeStatus.textContent = "INDUCTIVE TRANSIENT";

        simulationStatus.textContent =
            "STAGE 4 — STARTER REOPENS; TRANSIENT MODEL";

    }

    // STAGE 5: NORMAL LAMP OPERATION

    else {

        currentStage = 5;

        updateStage(5);

        setStarter("OPEN");

        setElectrodeGlow(false);

        setLamp(true);

        voltage = p.voltage;

        current = p.current;

        inductorDisplay.textContent = "OPERATING";

        controllerStatus.textContent = "RUNNING";

        tubeStatus.textContent = "LAMP ILLUMINATED";

        simulationStatus.textContent =
            "STAGE 5 — NORMAL OPERATION; LAMP REMAINS ON";

    }


    updateMeasurements();

    if (currentStage === 4) {

        inductorVoltageValue.textContent =
            voltage.toFixed(2) + " V";

    } else if (currentStage === 5) {

        inductorVoltageValue.textContent =
            p.voltage.toFixed(2) + " V";

    } else {

        inductorVoltageValue.textContent =
            p.voltage.toFixed(2) + " V";

    }


    updateCharts(voltage, current);

}


// ==========================================
// START SIMULATION
// ==========================================

function startSimulation() {

    if (running && !paused) {
        return;
    }

    if (paused) {

        simulationStartTime =
            Date.now() - elapsedBeforePause * 1000;

        paused = false;

    } else {

        simulationStartTime = Date.now();

        elapsedBeforePause = 0;

        chartLabels.length = 0;
        voltageData.length = 0;
        currentData.length = 0;

        voltageChart.update();
        currentChart.update();

        running = true;

    }

    simulationStatus.textContent =
        "SIMULATION RUNNING";

    animationTimer = setInterval(runSimulation, 100);

    runSimulation();

}


// ==========================================
// PAUSE SIMULATION
// ==========================================

function pauseSimulation() {

    if (!running || paused) {
        return;
    }

    elapsedBeforePause =
        (Date.now() - simulationStartTime) / 1000;

    paused = true;

    clearInterval(animationTimer);

    simulationStatus.textContent =
        "SIMULATION PAUSED";

}


// ==========================================
// RESET SIMULATION
// ==========================================

function resetSimulation() {

    clearInterval(animationTimer);

    running = false;
    paused = false;
    lampOn = false;

    currentStage = 0;

    elapsedBeforePause = 0;

    setStarter("OPEN");

    setElectrodeGlow(false);

    setLamp(false);

    inductorDisplay.textContent = "READY";

    controllerStatus.textContent = "STANDBY";

    tubeStatus.textContent = "LAMP OFF";

    simulationStatus.textContent =
        "SYSTEM RESET — WAITING FOR INPUT";

    for (let i = 1; i <= 5; i++) {

        const stage = document.getElementById("stage" + i);

        stage.classList.remove("active");
        stage.classList.remove("completed");

    }

    chartLabels.length = 0;
    voltageData.length = 0;
    currentData.length = 0;

    voltageChart.update();
    currentChart.update();

    updateParameters();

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
// INITIALIZATION
// ==========================================

createCharts();

updateParameters();

setStarter("OPEN");

setElectrodeGlow(false);

setLamp(false);
