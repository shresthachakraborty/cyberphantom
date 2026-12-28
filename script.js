
let eventCount = 0;
let threatLevel = "LOW";

const terminal = document.getElementById("terminal");
const arduinoStatus = document.getElementById("arduino");
const connectButton = document.getElementById("connectArduino");

let serialPort = null;
let serialWriter = null;
let serialReader = null;
let isConnected = false;

function log(message, type = "SYSTEM") {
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
  document.getElementById("events").textContent =
    String(eventCount).padStart(3, "0");
}

function updateClock() {
  document.getElementById("clock").textContent =
    new Date().toLocaleTimeString();
}

setInterval(updateClock, 1000);
updateClock();

// ARDUINO CONNECTION

async function sendArduinoCommand(command) {
  if (!isConnected || !serialPort || !serialPort.writable) {
    log("Arduino is not connected.", "HARDWARE");
    return;
  }

  try {
    const writer = serialPort.writable.getWriter();

    await writer.write(
      new TextEncoder().encode(command + "\n")
    );

    writer.releaseLock();

    log("Command sent: " + command, "HARDWARE");

  } catch (error) {
    log("Command failed: " + error.message, "ERROR");
  }
}

async function readArduinoMessages() {
  if (!serialPort || !serialPort.readable) return;

  serialReader = serialPort.readable.getReader();

  const decoder = new TextDecoder();
  let receivedText = "";

  try {
    while (true) {
      const { value, done } = await serialReader.read();

      if (done) break;

      receivedText += decoder.decode(value, { stream: true });

      const lines = receivedText.split("\n");
      receivedText = lines.pop();

      for (const message of lines) {
        const cleanMessage = message.trim();

        if (cleanMessage) {
          log(cleanMessage, "ARDUINO");
        }
      }
    }
  } catch (error) {
    log("Serial reading stopped: " + error.message, "HARDWARE");
  } finally {
    if (serialReader) {
      serialReader.releaseLock();
      serialReader = null;
    }
  }
}

connectButton.onclick = async function() {

  if (!("serial" in navigator)) {
    log("Web Serial is not supported in this browser.", "ERROR");
    return;
  }

  try {
    log("Requesting Arduino connection...", "HARDWARE");

    serialPort = await navigator.serial.requestPort();

    await serialPort.open({
      baudRate: 115200
    });

    isConnected = true;

    arduinoStatus.textContent = "ONLINE";
    arduinoStatus.style.color = "#00e5a0";

    connectButton.textContent = "ARDUINO CONNECTED";
    connectButton.disabled = true;

    log("Arduino USB connection established.", "HARDWARE");

    readArduinoMessages();

    await new Promise(resolve => setTimeout(resolve, 1500));

    await sendArduinoCommand("STATUS");

  } catch (error) {
    isConnected = false;

    arduinoStatus.textContent = "OFFLINE";
    arduinoStatus.style.color = "#ff496c";

    log("Connection failed: " + error.message, "ERROR");
  }
};

// SECURITY SCAN

document.getElementById("scanBtn").onclick = function() {
  log("Security scan initiated.", "SCAN");

  setTimeout(() => {
    log("Checking simulated security indicators.", "SCAN");
    log("No real system inspection performed.", "INFO");
    log("Demo scan completed.", "SCAN");
  }, 1200);
};

// SIMULATED THREAT

document.getElementById("threatBtn").onclick = async function() {
  threatLevel = "HIGH";

  document.getElementById("threat").textContent = "HIGH";
  document.getElementById("threat").style.color = "#ff496c";

  document.getElementById("score").innerHTML = "42<span>%</span>";

  log("Simulated suspicious activity detected!", "ALERT");
  log("Threat level increased to HIGH.", "WARNING");

  if (isConnected) {
    await sendArduinoCommand("LED_ON");
  } else {
    log("Connect Arduino to activate physical alert.", "HARDWARE");
  }
};

// ACCESS GRANTED

document.getElementById("grantBtn").onclick = function() {
  const status = document.getElementById("accessStatus");

  status.innerHTML =
    '<span class="access-dot"></span> ACCESS GRANTED';

  status.style.color = "#00e5a0";

  log("Demo authentication: ACCESS GRANTED.", "ACCESS");
};

// ACCESS DENIED

document.getElementById("denyBtn").onclick = function() {
  const status = document.getElementById("accessStatus");

  status.innerHTML =
    '<span class="access-dot" style="background:#ff496c;box-shadow:0 0 12px #ff496c"></span> ACCESS DENIED';

  status.style.color = "#ff496c";

  log("Demo authentication: ACCESS DENIED.", "ACCESS");
};

// RESET

document.getElementById("resetBtn").onclick = async function() {
  threatLevel = "LOW";

  document.getElementById("threat").textContent = "LOW";
  document.getElementById("threat").style.color = "#00e5a0";

  document.getElementById("score").innerHTML = "98<span>%</span>";

  document.getElementById("accessStatus").innerHTML =
    '<span class="access-dot"></span> AWAITING AUTHENTICATION';

  document.getElementById("accessStatus").style.color = "#8294aa";

  if (isConnected) {
    await sendArduinoCommand("LED_OFF");
  }

  terminal.innerHTML = "";
  eventCount = 0;
  document.getElementById("events").textContent = "000";

  log("Security environment reset.", "SYSTEM");
  log("All demo indicators restored.", "SYSTEM");
};

log("CYBERPHANTOM dashboard initialised.", "SYSTEM");
log("All simulation modules operational.", "SYSTEM");
