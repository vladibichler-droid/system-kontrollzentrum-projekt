const currentTimeElement = document.getElementById("currentTime");
const lastCheckElement = document.getElementById("lastCheck");

const overallStatusElement = document.getElementById("overallStatus");
const overallStatusTextElement = document.getElementById("overallStatusText");

const cpuValueElement = document.getElementById("cpuValue");
const ramValueElement = document.getElementById("ramValue");
const storageValueElement = document.getElementById("storageValue");

const cpuBarElement = document.getElementById("cpuBar");
const ramBarElement = document.getElementById("ramBar");
const storageBarElement = document.getElementById("storageBar");

const cpuStatValueElement = document.getElementById("cpuStatValue");
const ramStatValueElement = document.getElementById("ramStatValue");
const storageStatValueElement = document.getElementById("storageStatValue");
const networkStatValueElement = document.getElementById("networkStatValue");

const cpuStatBarElement = document.getElementById("cpuStatBar");
const ramStatBarElement = document.getElementById("ramStatBar");
const storageStatBarElement = document.getElementById("storageStatBar");
const networkStatBarElement = document.getElementById("networkStatBar");

const stabilityValueElement = document.getElementById("stabilityValue");
const uptimeValueElement = document.getElementById("uptimeValue");
const averageResponseValueElement = document.getElementById("averageResponseValue");
const checksTodayValueElement = document.getElementById("checksTodayValue");

const alertCounterElement = document.getElementById("alertCounter");
const openAlertsElement = document.getElementById("openAlerts");
const alertsListElement = document.getElementById("alertsList");

const eventLogElement = document.getElementById("eventLog");

const simulationStatusElement = document.getElementById("simulationStatus");

const checkSystemButton = document.getElementById("checkSystemButton");
const testNetworkButton = document.getElementById("testNetworkButton");
const triggerWarningButton = document.getElementById("triggerWarningButton");
const resetSystemButton = document.getElementById("resetSystemButton");

const serverBadgeElement = document.getElementById("serverBadge");
const serverTextElement = document.getElementById("serverText");
const serverResponseElement = document.getElementById("serverResponse");

const networkBadgeElement = document.getElementById("networkBadge");
const networkTextElement = document.getElementById("networkText");
const networkSignalElement = document.getElementById("networkSignal");

const cpuBadgeElement = document.getElementById("cpuBadge");
const ramBadgeElement = document.getElementById("ramBadge");

const storageBadgeElement = document.getElementById("storageBadge");
const storageTextElement = document.getElementById("storageText");

const securityBadgeElement = document.getElementById("securityBadge");
const securityTextElement = document.getElementById("securityText");
const threatCountElement = document.getElementById("threatCount");

let cpuValue = 32;
let ramValue = 46;
let storageValue = 61;
let networkQuality = 98;
let responseTime = 24;
let stability = 96;
let checksToday = 1;

let alerts = [
  {
    type: "success-alert",
    icon: "✅",
    title: "Systemprüfung abgeschlossen",
    message: "Alle Hauptmodule wurden erfolgreich geladen.",
    label: "Typ: Erfolg",
    open: false
  },
  {
    type: "info-alert",
    icon: "ℹ️",
    title: "Neue Statusdaten geladen",
    message: "Die Systemwerte wurden beim Start der Seite aktualisiert.",
    label: "Typ: Information",
    open: false
  },
  {
    type: "warning-alert",
    icon: "⚠️",
    title: "Speicherplatz beobachten",
    message: "Der Speicher liegt bei über 60 Prozent und sollte weiter überwacht werden.",
    label: "Typ: Warnung",
    open: true
  },
  {
    type: "error-alert",
    icon: "⛔",
    title: "Backup noch nicht geprüft",
    message: "Die automatische Backup-Prüfung ist nur als Beispielmeldung eingetragen.",
    label: "Typ: Offen",
    open: true
  }
];

function getFormattedTime() {
  const now = new Date();

  return now.toLocaleTimeString("de-DE", {
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit"
  });
}

function updateCurrentTime() {
  currentTimeElement.textContent = getFormattedTime();
}

function setProgressValue(valueElement, barElement, value) {
  valueElement.textContent = value + "%";
  barElement.style.width = value + "%";
}

function setBadge(element, text, className) {
  element.textContent = text;
  element.className = "status-badge " + className;
}

function updateMainProgressValues() {
  setProgressValue(cpuValueElement, cpuBarElement, cpuValue);
  setProgressValue(ramValueElement, ramBarElement, ramValue);
  setProgressValue(storageValueElement, storageBarElement, storageValue);

  setProgressValue(cpuStatValueElement, cpuStatBarElement, cpuValue);
  setProgressValue(ramStatValueElement, ramStatBarElement, ramValue);
  setProgressValue(storageStatValueElement, storageStatBarElement, storageValue);
  setProgressValue(networkStatValueElement, networkStatBarElement, networkQuality);
}

function updateStatistics() {
  stabilityValueElement.textContent = stability + "%";
  uptimeValueElement.textContent = "12 h 24 min";
  averageResponseValueElement.textContent = responseTime + " ms";
  checksTodayValueElement.textContent = checksToday;
}

function renderAlerts() {
  alertsListElement.innerHTML = "";

  alerts.forEach(function(alert) {
    const alertCard = document.createElement("article");
    alertCard.className = "alert-card " + alert.type;

    alertCard.innerHTML = `
      <div class="alert-icon">${alert.icon}</div>
      <div>
        <h3>${alert.title}</h3>
        <p>${alert.message}</p>
        <span>${alert.label}</span>
      </div>
    `;

    alertsListElement.appendChild(alertCard);
  });

  const openAlertCount = alerts.filter(function(alert) {
    return alert.open === true;
  }).length;

  alertCounterElement.textContent = alerts.length;
  openAlertsElement.textContent = openAlertCount;
}

function addAlert(type, icon, title, message, label, isOpen) {
  alerts.unshift({
    type: type,
    icon: icon,
    title: title,
    message: message,
    label: label + " · " + getFormattedTime(),
    open: isOpen
  });

  renderAlerts();
}

function addEventLog(type, message) {
  const logItem = document.createElement("li");

  logItem.innerHTML = `
    <span>${type}</span>
    ${message}
  `;

  eventLogElement.prepend(logItem);
}

function setSimulationStatus(text, mode) {
  simulationStatusElement.textContent = text;

  if (mode === "warning") {
    simulationStatusElement.style.background = "rgba(251, 191, 36, 0.16)";
    simulationStatusElement.style.borderColor = "rgba(251, 191, 36, 0.3)";
    simulationStatusElement.style.color = "#fde68a";
    return;
  }

  if (mode === "danger") {
    simulationStatusElement.style.background = "rgba(248, 113, 113, 0.16)";
    simulationStatusElement.style.borderColor = "rgba(248, 113, 113, 0.3)";
    simulationStatusElement.style.color = "#fecaca";
    return;
  }

  simulationStatusElement.style.background = "rgba(34, 197, 94, 0.16)";
  simulationStatusElement.style.borderColor = "rgba(34, 197, 94, 0.28)";
  simulationStatusElement.style.color = "#86efac";
}

function loadSystemValues() {
  updateMainProgressValues();
  updateStatistics();
  lastCheckElement.textContent = getFormattedTime();
}

function runSystemCheck() {
  cpuValue = 28;
  ramValue = 42;
  storageValue = 61;
  networkQuality = 98;
  responseTime = 22;
  stability = 98;
  checksToday = checksToday + 1;

  updateMainProgressValues();
  updateStatistics();

  setBadge(cpuBadgeElement, "Normal", "online");
  setBadge(ramBadgeElement, "Stabil", "stable");
  setBadge(storageBadgeElement, "Beobachten", "warning");

  overallStatusElement.textContent = "Stabil";
  overallStatusTextElement.textContent = "Systemprüfung abgeschlossen. Keine kritischen Fehler gefunden.";

  lastCheckElement.textContent = getFormattedTime();
  setSimulationStatus("Systemprüfung erledigt", "success");

  addAlert(
    "success-alert",
    "✅",
    "Manuelle Systemprüfung ausgeführt",
    "CPU, RAM, Speicher und Sicherheit wurden erfolgreich geprüft.",
    "Typ: Erfolg",
    false
  );

  addEventLog("Prüfung", "Systemprüfung wurde manuell gestartet und abgeschlossen.");
}

function runNetworkTest() {
  networkQuality = 100;
  responseTime = 18;
  stability = 99;

  networkSignalElement.textContent = "100%";
  networkTextElement.textContent = "Netzwerktest erfolgreich. Verbindung ist sehr stabil.";
  setBadge(networkBadgeElement, "Sehr stabil", "online");

  serverResponseElement.textContent = "18 ms";
  serverTextElement.textContent = "Serverantwort wurde verbessert gemessen.";

  updateMainProgressValues();
  updateStatistics();

  lastCheckElement.textContent = getFormattedTime();
  setSimulationStatus("Netzwerktest erfolgreich", "success");

  addAlert(
    "info-alert",
    "🌐",
    "Netzwerktest abgeschlossen",
    "Die Verbindung wurde geprüft. Signal und Antwortzeit sind sehr gut.",
    "Typ: Information",
    false
  );

  addEventLog("Netzwerk", "Netzwerkqualität wurde auf 100 Prozent gesetzt.");
}

function triggerWarning() {
  cpuValue = 74;
  ramValue = 69;
  storageValue = 83;
  networkQuality = 91;
  responseTime = 41;
  stability = 72;

  updateMainProgressValues();
  updateStatistics();

  setBadge(cpuBadgeElement, "Erhöht", "warning");
  setBadge(ramBadgeElement, "Erhöht", "warning");
  setBadge(storageBadgeElement, "Kritisch", "danger");

  storageTextElement.textContent = "Speicherplatz ist stark belegt und sollte geprüft werden.";

  overallStatusElement.textContent = "Warnung";
  overallStatusTextElement.textContent = "Einige Werte sind erhöht. Das System sollte beobachtet werden.";

  lastCheckElement.textContent = getFormattedTime();
  setSimulationStatus("Warnung aktiv", "warning");

  addAlert(
    "warning-alert",
    "⚠️",
    "Simulation: Speicherwarnung ausgelöst",
    "Die Speicherbelegung wurde testweise auf einen kritischen Wert gesetzt.",
    "Typ: Warnung",
    true
  );

  addEventLog("Warnung", "Speicherwarnung wurde ausgelöst. Statistikwerte wurden angepasst.");
}

function resetSystem() {
  cpuValue = 32;
  ramValue = 46;
  storageValue = 61;
  networkQuality = 98;
  responseTime = 24;
  stability = 96;
  checksToday = 1;

  updateMainProgressValues();
  updateStatistics();

  setBadge(serverBadgeElement, "Online", "online");
  setBadge(networkBadgeElement, "Stabil", "stable");
  setBadge(cpuBadgeElement, "Normal", "online");
  setBadge(ramBadgeElement, "Stabil", "stable");
  setBadge(storageBadgeElement, "Beobachten", "warning");
  setBadge(securityBadgeElement, "Geschützt", "online");

  serverTextElement.textContent = "Hauptserver ist erreichbar und arbeitet normal.";
  networkTextElement.textContent = "Die Netzwerkverbindung ist aktiv und stabil.";
  storageTextElement.textContent = "Speicherstatus wird überwacht. Noch keine kritische Meldung.";
  securityTextElement.textContent = "Firewall und Grundschutz sind aktiv.";

  serverResponseElement.textContent = "24 ms";
  networkSignalElement.textContent = "98%";
  threatCountElement.textContent = "0";

  overallStatusElement.textContent = "Stabil";
  overallStatusTextElement.textContent = "Alle wichtigen Systeme sind erreichbar.";

  alerts = [
    {
      type: "success-alert",
      icon: "✅",
      title: "Systemprüfung abgeschlossen",
      message: "Alle Hauptmodule wurden erfolgreich geladen.",
      label: "Typ: Erfolg",
      open: false
    },
    {
      type: "info-alert",
      icon: "ℹ️",
      title: "Neue Statusdaten geladen",
      message: "Die Systemwerte wurden beim Start der Seite aktualisiert.",
      label: "Typ: Information",
      open: false
    },
    {
      type: "warning-alert",
      icon: "⚠️",
      title: "Speicherplatz beobachten",
      message: "Der Speicher liegt bei über 60 Prozent und sollte weiter überwacht werden.",
      label: "Typ: Warnung",
      open: true
    },
    {
      type: "error-alert",
      icon: "⛔",
      title: "Backup noch nicht geprüft",
      message: "Die automatische Backup-Prüfung ist nur als Beispielmeldung eingetragen.",
      label: "Typ: Offen",
      open: true
    }
  ];

  renderAlerts();

  lastCheckElement.textContent = getFormattedTime();
  setSimulationStatus("Simulation bereit", "success");

  addAlert(
    "info-alert",
    "↩️",
    "System zurückgesetzt",
    "Die Statuswerte wurden wieder auf den normalen Zustand gesetzt.",
    "Typ: Information",
    false
  );

  addEventLog("Reset", "System wurde auf die Grundwerte zurückgesetzt.");
}

updateCurrentTime();
loadSystemValues();
renderAlerts();

setInterval(updateCurrentTime, 1000);

checkSystemButton.addEventListener("click", runSystemCheck);
testNetworkButton.addEventListener("click", runNetworkTest);
triggerWarningButton.addEventListener("click", triggerWarning);
resetSystemButton.addEventListener("click", resetSystem);