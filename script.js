
let eventCount = 0;
let threatLevel = "LOW";

const terminal = document.getElementById("terminal");
const clock = document.getElementById("clock");
const threat = document.getElementById("threat");
const score = document.getElementById("score");
const arduinoStatus = document.getElementById("arduino");
const connectButton = document.getElementById("connectArduino");

let port = null;
let writer = null;
let reader = null;

function log(message, type = "SYSTEM") {
  const time = new Date().toLocaleTimeString();

  if (!terminal) return;

  const line = document.createElement("p");
  line.textContent = `[${time}] [${type}] ${message}`;

  terminal.appendChild(line);
  terminal.scrollTop = terminal.scrollHeight;

  eventCount++;

  const events = document.getElementById("events");
  if (events) {
    events.textContent = String(eventCount).padStart(3, "0");
  }
}

function updateClock() {
  if (clock) {
    clock.textContent = new Date().toLocaleTimeString();
  }
}

setInterval(updateClock, 1000);
updateClock();

// ARDUINO COMMAND

async function sendArduinoCommand(command) {
  if (!writer) {
    log("Arduino is not connected.", "WARNING");
    return;
  }

  try {
    await writer.write(
      new TextEncoder().encode(command + "\n")
    );

    log("Arduino command sent: " + command, "HARDWARE");
  } catch (error) {
    log("Command failed: " + error.message, "ERROR");
  }
}

// CONNECT ARDUINO

if (connectButton) {
  connectButton.addEventListener("click", async () => {
    try {
      if (!("serial" in navigator)) {
        log("Web Serial is unavailable. Open this page in Chrome or Edge.", "ERROR");
        return;
      }

      log("Requesting Arduino connection...", "HARDWARE");

      port = await navigator.serial.requestPort();

      await port.open({ baudRate: 115200 });

      writer = port.writable.getWriter();

      if (arduinoStatus) {
        arduinoStatus.textContent = "ONLINE";
        arduinoStatus.style.color = "#00e5a0";
      }

      connectButton.textContent = "ARDUINO CONNECTED";

      log("Arduino connected successfully.", "SUCCESS");

      readArduinoMessages();

      await sendArduinoCommand("STATUS");

    } catch (error) {
      log("Connection failed: " + error.message, "ERROR");
    }
  });
}

// READ ARDUINO RESPONSES

async function readArduinoMessages() {
  if (!port || !port.readable) return;

  try {
    reader = port.readable.getReader();

    const decoder = new TextDecoder();

    while (true) {
      const { value, done } = await reader.read();

      if (done) break;

      if (value) {
        const message = decoder.decode(value);
        message.split(/\r?\n/).filter(Boolean).forEach(line => {
          log("Arduino: " + line, "HARDWARE");
        });
      }
    }
  } catch (error) {
    log("Arduino reading stopped: " + error.message, "WARNING");
  } finally {
    if (reader) {
      reader.releaseLock();
      reader = null;
    }
  }
}

// SECURITY SCAN

document.getElementById("scanBtn")?.addEventListener("click", () => {
  log("Security scan initiated.", "SCAN");

  setTimeout(() => {
    log("Checking simulated security indicators.", "SCAN");
    log("No real system inspection performed.", "INFO");
    log("Demo scan completed.", "SCAN");
  }, 1200);
});

// SIMULATED THREAT

document.getElementById("threatBtn")?.addEventListener("click", async () => {
  threatLevel = "HIGH";

  if (threat) {
    threat.textContent = "HIGH";
    threat.style.color = "#ff496c";
  }

  if (score) score.innerHTML = "42<span>%</span>";

  log("Simulated suspicious activity detected!", "ALERT");
  log("Threat level increased to HIGH.", "WARNING");

  await sendArduinoCommand("LED_ON");
});

// ACCESS GRANTED

document.getElementById("grantBtn")?.addEventListener("click", () => {
  const status = document.getElementById("accessStatus");

  if (status) {
    status.textContent = "ACCESS GRANTED";
    status.style.color = "#00e5a0";
  }

  log("Demo authentication: ACCESS GRANTED.", "ACCESS");
});

// ACCESS DENIED

document.getElementById("denyBtn")?.addEventListener("click", () => {
  const status = document.getElementById("accessStatus");

  if (status) {
    status.textContent = "ACCESS DENIED";
    status.style.color = "#ff496c";
  }

  log("Demo authentication: ACCESS DENIED.", "ACCESS");
});

// RESET

document.getElementById("resetBtn")?.addEventListener("click", async () => {
  threatLevel = "LOW";
  eventCount = 0;

  if (threat) {
    threat.textContent = "LOW";
    threat.style.color = "#00e5a0";
  }

  if (score) score.innerHTML = "98<span>%</span>";

  const events = document.getElementById("events");
  if (events) events.textContent = "000";

  const status = document.getElementById("accessStatus");
  if (status) {
    status.textContent = "AWAITING AUTHENTICATION";
    status.style.color = "#8294aa";
  }

  if (terminal) terminal.innerHTML = "";

  log("Security environment reset.", "SYSTEM");
  log("All demo indicators restored.", "SYSTEM");

  await sendArduinoCommand("LED_OFF");
});

// STARTUP

log("CYBERPHANTOM dashboard initialised.", "SYSTEM");
log("All simulation modules operational.", "SYSTEM");
