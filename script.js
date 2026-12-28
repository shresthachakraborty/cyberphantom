
// ==========================================
// CYBERPHANTOM - CYBER DEFENCE COMMAND CENTER
// ==========================================

let eventCount = 0;
let threatLevel = "LOW";

let arduinoPort = null;
let arduinoWriter = null;
let arduinoReader = null;
let keepReading = false;

const terminal = document.getElementById("terminal");
const clock = document.getElementById("clock");
const threat = document.getElementById("threat");
const score = document.getElementById("score");
const arduinoStatus = document.getElementById("arduino");
const connectButton = document.getElementById("connectArduino");

// ==========================================
// TERMINAL SYSTEM
// ==========================================

function log(message, type = "SYSTEM") {
    if (!terminal) return;

    const time = new Date().toLocaleTimeString();

    const line = document.createElement("p");
    const label = document.createElement("span");

    label.textContent = `[${type}] `;

    line.appendChild(document.createTextNode(`[${time}] `));
    line.appendChild(label);
    line.appendChild(document.createTextNode(message));

    terminal.appendChild(line);
    terminal.scrollTop = terminal.scrollHeight;

    eventCount++;

    const events = document.getElementById("events");

    if (events) {
        events.textContent = String(eventCount).padStart(3, "0");
    }
}

// ==========================================
// LIVE CLOCK
// ==========================================

function updateClock() {
    if (clock) {
        clock.textContent = new Date().toLocaleTimeString();
    }
}

updateClock();
setInterval(updateClock, 1000);

// ==========================================
// ARDUINO COMMUNICATION
// ==========================================

async function sendArduinoCommand(command) {

    if (!arduinoWriter) {
        log("Arduino hardware is offline.", "WARNING");
        return;
    }

    try {
        await arduinoWriter.write(
            new TextEncoder().encode(command + "\n")
        );

        log(`Command transmitted: ${command}`, "HARDWARE");

    } catch (error) {
        log(`Transmission error: ${error.message}`, "ERROR");
    }
}

// ==========================================
// READ ARDUINO SERIAL MESSAGES
// ==========================================

async function readArduinoMessages() {

    if (!arduinoPort || !arduinoPort.readable) return;

    keepReading = true;

    try {
        arduinoReader = arduinoPort.readable.getReader();

        const decoder = new TextDecoder();
        let buffer = "";

        while (keepReading) {

            const { value, done } = await arduinoReader.read();

            if (done) break;

            if (value) {
                buffer += decoder.decode(value, { stream: true });

                const lines = buffer.split(/\r?\n/);
                buffer = lines.pop();

                lines.forEach(message => {
                    if (message.trim()) {
                        log(message.trim(), "ARDUINO");
                    }
                });
            }
        }

    } catch (error) {
        if (keepReading) {
            log(`Serial read error: ${error.message}`, "ERROR");
        }

    } finally {
        if (arduinoReader) {
            arduinoReader.releaseLock();
            arduinoReader = null;
        }
    }
}

// ==========================================
// CONNECT ARDUINO BUTTON
// ==========================================

if (connectButton) {

    connectButton.addEventListener("click", async () => {

        try {

            if (!("serial" in navigator)) {
                log("Web Serial API unavailable. Use Chrome or Edge over HTTPS.", "ERROR");
                return;
            }

            if (arduinoPort) {
                log("Arduino is already connected.", "INFO");
                return;
            }

            log("Requesting Arduino connection...", "HARDWARE");

            arduinoPort = await navigator.serial.requestPort();

            await arduinoPort.open({
                baudRate: 115200
            });

            arduinoWriter = arduinoPort.writable.getWriter();

            if (arduinoStatus) {
                arduinoStatus.textContent = "ONLINE";
                arduinoStatus.style.color = "#00e5a0";
            }

            connectButton.textContent = "ARDUINO CONNECTED";

            log("Hardware connection established.", "SUCCESS");

            readArduinoMessages();

            await sendArduinoCommand("STATUS");

        } catch (error) {

            arduinoPort = null;
            arduinoWriter = null;

            log(`Connection failed: ${error.message}`, "ERROR");

            if (arduinoStatus) {
                arduinoStatus.textContent = "OFFLINE";
            }
        }
    });
}

// ==========================================
// SECURITY SCAN
// ==========================================

document.getElementById("scanBtn")?.addEventListener("click", () => {

    log("Security scan initiated.", "SCAN");

    setTimeout(() => {
        log("Scanning simulated security indicators...", "SCAN");
    }, 500);

    setTimeout(() => {
        log("Checking system status...", "SCAN");
    }, 1000);

    setTimeout(() => {
        log("No real system inspection performed.", "INFO");
        log("Security scan completed.", "SUCCESS");
    }, 1600);
});

// ==========================================
// SIMULATED THREAT DETECTION
// ==========================================

document.getElementById("threatBtn")?.addEventListener("click", async () => {

    threatLevel = "HIGH";

    if (threat) {
        threat.textContent = "HIGH";
        threat.style.color = "#ff496c";
    }

    if (score) {
        score.innerHTML = "42<span>%</span>";
    }

    log("Suspicious activity simulated!", "ALERT");
    log("Threat level elevated to HIGH.", "WARNING");
    log("Activating hardware alert...", "HARDWARE");

    await sendArduinoCommand("LED_ON");
});

// ==========================================
// ACCESS GRANTED
// ==========================================

document.getElementById("grantBtn")?.addEventListener("click", () => {

    const status = document.getElementById("accessStatus");

    if (status) {
        status.innerHTML =
            '<span class="access-dot"></span> ACCESS GRANTED';

        status.style.color = "#00e5a0";
    }

    log("Demo authentication: ACCESS GRANTED.", "ACCESS");
});

// ==========================================
// ACCESS DENIED
// ==========================================

document.getElementById("denyBtn")?.addEventListener("click", () => {

    const status = document.getElementById("accessStatus");

    if (status) {
        status.innerHTML =
            '<span class="access-dot"></span> ACCESS DENIED';

        status.style.color = "#ff496c";
    }

    log("Demo authentication: ACCESS DENIED.", "ACCESS");
});

// ==========================================
// RESET SYSTEM
// ==========================================

document.getElementById("resetBtn")?.addEventListener("click", async () => {

    threatLevel = "LOW";
    eventCount = 0;

    if (threat) {
        threat.textContent = "LOW";
        threat.style.color = "#00e5a0";
    }

    if (score) {
        score.innerHTML = "98<span>%</span>";
    }

    const events = document.getElementById("events");

    if (events) {
        events.textContent = "000";
    }

    const status = document.getElementById("accessStatus");

    if (status) {
        status.innerHTML =
            '<span class="access-dot"></span> AWAITING AUTHENTICATION';

        status.style.color = "#8294aa";
    }

    if (terminal) {
        terminal.innerHTML = "";
    }

    log("Security environment reset.", "SYSTEM");
    log("All demo indicators restored.", "SYSTEM");

    await sendArduinoCommand("LED_OFF");
});

// ==========================================
// STARTUP
// ==========================================

log("CYBERPHANTOM command center initialized.", "SYSTEM");
log("Security modules operational.", "SYSTEM");
log("Hardware interface awaiting connection.", "HARDWARE");
