let eventCount = 0;
let threatLevel = "LOW";

const terminal = document.getElementById("terminal");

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

document.getElementById("threatBtn").onclick = function() {
  threatLevel = "HIGH";

  document.getElementById("threat").textContent = "HIGH";
  document.getElementById("threat").style.color = "#ff496c";

  document.getElementById("score").innerHTML = "42<span>%</span>";

  log("Simulated suspicious activity detected!", "ALERT");
  log("Threat level increased to HIGH.", "WARNING");
  log("Physical alert integration pending.", "HARDWARE");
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

document.getElementById("resetBtn").onclick = function() {
  threatLevel = "LOW";
  eventCount = 0;

  document.getElementById("threat").textContent = "LOW";
  document.getElementById("threat").style.color = "#00e5a0";

  document.getElementById("score").innerHTML = "98<span>%</span>";

  document.getElementById("events").textContent = "000";

  document.getElementById("accessStatus").innerHTML =
    '<span class="access-dot"></span> AWAITING AUTHENTICATION';

  document.getElementById("accessStatus").style.color = "#8294aa";

  terminal.innerHTML = "";

  log("Security environment reset.", "SYSTEM");
  log("All demo indicators restored.", "SYSTEM");
};

log("CYBERPHANTOM dashboard initialised.", "SYSTEM");
log("All simulation modules operational.", "SYSTEM");
