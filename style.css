@import url('https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&display=swap');

:root {
    --background: #080d18;
    --panel: #111a2b;
    --panel-light: #17243a;
    --border: #263650;
    --text: #edf3ff;
    --muted: #8da1bd;
    --blue: #4c9fff;
    --cyan: #35d6e6;
    --orange: #ff9d3d;
    --green: #43d99b;
    --red: #ff687a;
}

* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    background: var(--background);
    color: var(--text);
    font-family: 'Inter', sans-serif;
    padding: 30px 18px;
}

.dashboard {
    max-width: 1400px;
    margin: auto;
}

.main-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 20px;
    flex-wrap: wrap;
    padding: 25px 5px 35px;
}

.eyebrow {
    color: var(--cyan);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 2px;
    margin-bottom: 12px;
}

h1 {
    font-size: clamp(22px, 3vw, 34px);
    font-weight: 800;
    letter-spacing: -0.8px;
}

.subtitle {
    color: var(--muted);
    margin-top: 10px;
    font-size: 14px;
}

.system-status,
.live-label,
.offline-label {
    padding: 10px 15px;
    border-radius: 8px;
    background: #172b32;
    color: var(--green);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1px;
}

.status-dot {
    display: inline-block;
    width: 8px;
    height: 8px;
    background: var(--green);
    border-radius: 50%;
    margin-right: 7px;
    box-shadow: 0 0 10px var(--green);
}

.panel {
    background: var(--panel);
    border: 1px solid var(--border);
    border-radius: 15px;
    padding: 25px;
    margin-bottom: 22px;
    box-shadow: 0 8px 30px rgba(0, 0, 0, 0.15);
}

.section-heading {
    display: flex;
    justify-content: space-between;
    align-items: center;
    gap: 15px;
    flex-wrap: wrap;
    margin-bottom: 25px;
}

.section-heading > div {
    display: flex;
    align-items: center;
    gap: 13px;
}

.section-number {
    background: #1d3b5b;
    color: var(--cyan);
    padding: 8px 10px;
    border-radius: 7px;
    font-size: 12px;
    font-weight: 800;
}

h2 {
    font-size: 19px;
    font-weight: 700;
}

h3 {
    font-size: 13px;
    letter-spacing: 1px;
}

.live-label {
    background: #18333a;
}

.offline-label {
    background: #35232b;
    color: var(--red);
}


/* FLUORESCENT TUBE */

.tube-container {
    min-height: 210px;
    display: flex;
    flex-direction: column;
    justify-content: center;
    align-items: center;
    gap: 14px;
    padding: 25px 10px;
    background: radial-gradient(ellipse, #172d49, #0d1728 65%);
    border: 1px solid #233a59;
    border-radius: 12px;
}

.tube-assembly {
    display: flex;
    align-items: center;
    width: min(750px, 90%);
    height: 55px;
}

.tube-body {
    height: 28px;
    flex: 1;
    border-radius: 30px;
    background: linear-gradient(180deg, #26374c, #142238);
    border: 2px solid #60748b;
    display: flex;
    justify-content: center;
    align-items: center;
    transition: all 0.5s ease;
    box-shadow: inset 0 0 10px #080d18;
}

.tube-text {
    font-size: 9px;
    color: #8296b0;
    letter-spacing: 2px;
    font-weight: 800;
}

.tube-body.lamp-on {
    background: linear-gradient(180deg, #ffffff, #bceeff);
    border-color: #e8fbff;
    box-shadow:
        0 0 15px #b8edff,
        0 0 35px #5abfff,
        0 0 65px rgba(65, 170, 255, 0.5);
}

.tube-body.lamp-on .tube-text {
    color: #174267;
}

.electrode {
    width: 16px;
    height: 35px;
    background: #52647a;
    border-radius: 5px;
    transition: 0.3s;
}

.electrode.glowing {
    background: var(--orange);
    box-shadow:
        0 0 10px var(--orange),
        0 0 25px var(--orange);
}

.tube-label {
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 2px;
    color: var(--muted);
}

.tube-status {
    text-align: center;
    color: var(--cyan);
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 2px;
    margin: 20px 0 25px;
}

.subheading {
    margin-bottom: 15px;
    color: var(--muted);
}

.sequence-grid {
    display: grid;
    grid-template-columns: repeat(5, 1fr);
    gap: 12px;
}

.stage {
    background: var(--panel-light);
    border: 1px solid var(--border);
    border-radius: 10px;
    padding: 16px 12px;
    opacity: 0.55;
    transition: 0.3s;
}

.stage span {
    display: block;
    color: var(--muted);
    font-size: 11px;
    margin-bottom: 12px;
}

.stage strong {
    display: block;
    font-size: 12px;
    margin-bottom: 7px;
}

.stage small {
    color: var(--muted);
    font-size: 10px;
}

.stage.active {
    opacity: 1;
    border-color: var(--cyan);
    background: #163047;
    box-shadow: 0 0 15px rgba(53, 214, 230, 0.12);
}

.stage.completed {
    opacity: 1;
    border-color: var(--green);
}


/* COMPONENTS */

.component-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 15px;
}

.component-card {
    background: var(--panel-light);
    border: 1px solid var(--border);
    border-radius: 11px;
    padding: 20px;
    text-align: center;
}

.component-icon {
    display: block;
    color: var(--cyan);
    font-size: 25px;
    margin-bottom: 12px;
}

.component-card strong {
    font-size: 11px;
    letter-spacing: 1px;
}

.component-card p {
    color: var(--green);
    font-size: 17px;
    font-weight: 800;
    margin-top: 12px;
}


/* PARAMETERS */

.parameter-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 18px;
}

.parameter-card {
    padding: 20px;
    background: var(--panel-light);
    border: 1px solid var(--border);
    border-radius: 11px;
}

.parameter-card label {
    display: block;
    color: var(--muted);
    font-size: 11px;
    font-weight: 800;
    letter-spacing: 1px;
    margin-bottom: 15px;
}

.input-row {
    display: flex;
    align-items: center;
    gap: 10px;
    margin-bottom: 15px;
}

.input-row input {
    width: 100%;
    background: #0b1423;
    border: 1px solid var(--border);
    border-radius: 7px;
    padding: 11px;
    color: white;
    font-size: 18px;
    font-weight: 700;
}

.input-row span {
    color: var(--cyan);
    font-weight: 800;
}

input[type="range"] {
    width: 100%;
    accent-color: var(--cyan);
    cursor: pointer;
}


/* MEASUREMENTS */

.measurement-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
}

.measurement-card {
    background: var(--panel-light);
    border: 1px solid var(--border);
    padding: 20px;
    border-radius: 10px;
}

.measurement-card span {
    display: block;
    color: var(--muted);
    font-size: 10px;
    font-weight: 800;
    letter-spacing: 1px;
    margin-bottom: 12px;
}

.measurement-card strong {
    font-size: 21px;
    color: var(--cyan);
}

.measurement-card.highlight {
    border-color: #6b4b2d;
}

.measurement-card.highlight strong {
    color: var(--orange);
}

.note {
    color: var(--muted);
    font-size: 11px;
    line-height: 1.7;
    margin-top: 18px;
}


/* CHARTS */

.chart-grid {
    display: grid;
    grid-template-columns: repeat(2, 1fr);
    gap: 20px;
}

.chart-card {
    background: var(--panel-light);
    border: 1px solid var(--border);
    border-radius: 11px;
    padding: 20px;
    min-width: 0;
}

.chart-card h3 {
    margin-bottom: 20px;
    color: var(--muted);
}


/* CONTROLS */

.control-buttons {
    display: flex;
    flex-wrap: wrap;
    gap: 12px;
}

button {
    border: none;
    padding: 14px 22px;
    border-radius: 8px;
    font-weight: 800;
    font-size: 11px;
    letter-spacing: 1px;
    cursor: pointer;
    transition: 0.2s;
}

button:hover {
    transform: translateY(-2px);
    filter: brightness(1.15);
}

.start-button {
    background: var(--green);
    color: #071c16;
}

.pause-button {
    background: #e6b64e;
    color: #251b08;
}

.reset-button {
    background: #34445d;
    color: white;
}

.simulation-status {
    margin-top: 20px;
    color: var(--cyan);
    font-size: 12px;
    font-weight: 700;
    letter-spacing: 1px;
}


/* CIRCUIT OVERVIEW */

.diagram-description {
    color: var(--muted);
    font-size: 13px;
    margin-bottom: 20px;
}

.circuit-flow {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-wrap: wrap;
    gap: 12px;
}

.circuit-component,
.connection-card {
    background: var(--panel-light);
    border: 1px solid var(--border);
    border-radius: 9px;
    padding: 18px;
    text-align: center;
}

.circuit-component strong,
.connection-card strong {
    display: block;
    font-size: 11px;
    letter-spacing: 0.5px;
}

.circuit-component small,
.connection-card small {
    display: block;
    color: var(--muted);
    font-size: 10px;
    margin-top: 8px;
}

.flow-arrow {
    color: var(--cyan);
    font-size: 23px;
    font-weight: 800;
}

.connection-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 13px;
}

.connection-card {
    border-left: 3px solid var(--cyan);
}


/* HARDWARE */

.hardware-grid {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 14px;
}


/* FOOTER */

footer {
    text-align: center;
    padding: 30px 10px;
    color: var(--muted);
    line-height: 2;
}

footer p {
    color: var(--cyan);
    font-size: 12px;
    font-weight: 800;
    letter-spacing: 2px;
}

footer small {
    font-size: 10px;
}


/* RESPONSIVE */

@media (max-width: 900px) {

    .sequence-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .component-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    .parameter-grid,
    .chart-grid {
        grid-template-columns: 1fr;
    }

    .connection-grid {
        grid-template-columns: repeat(2, 1fr);
    }
}

@media (max-width: 550px) {

    body {
        padding: 12px;
    }

    .panel {
        padding: 17px;
    }

    .sequence-grid,
    .measurement-grid,
    .hardware-grid,
    .connection-grid {
        grid-template-columns: 1fr;
    }

    .component-grid {
        grid-template-columns: repeat(2, 1fr);
    }

    h2 {
        font-size: 16px;
    }

    .circuit-flow {
        flex-direction: column;
    }

    .flow-arrow {
        transform: rotate(90deg);
    }

    .control-buttons button {
        width: 100%;
    }
}
