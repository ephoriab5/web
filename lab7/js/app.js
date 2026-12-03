const API_URL = "https://6b0021637fc363ccff09d6a9.mockapi.io/api/v1/sensors";

const sensorList = document.querySelector("#sensors-list") || document.querySelector(".sensor-list");
const districtFilter = document.querySelector("#district-filter");
const criticalFilter = document.querySelector("#critical-filter");

let sensorsData = [];

function getStatusColor(status) {
    switch (status) {
        case "normal":
        case "active":   return "#16a34a";
        case "warning":  return "#eab308";
        case "critical": return "#dc2626";
        case "inactive": return "#9ca3af";
        default:         return "#6b7280";
    }
}

function getNoiseColor(status) {
    switch (status) {
        case "normal":
        case "active":   return "#16a34a";
        case "warning":  return "#d97706";
        case "critical": return "#dc2626";
        default:         return "#2d2d2d";
    }
}

function createSensorCard(sensor) {
    const card = document.createElement("article");
    card.className = `sensor-card sensor-card--${sensor.status}`;

    const header = document.createElement("div");
    header.className = "sensor-card__header";

    const sensorId = document.createElement("h3");
    sensorId.className = "sensor-card__id";
    sensorId.textContent = sensor.id || sensor.name;

    const badge = document.createElement("span");
    badge.className = `sensor-card__badge sensor-card__badge--${sensor.status}`;
    badge.textContent = sensor.status;

    const dot = document.createElement("span");
    dot.className = "sensor-card__dot";
    dot.style.backgroundColor = getStatusColor(sensor.status);
    badge.prepend(dot);

    header.appendChild(sensorId);
    header.appendChild(badge);

    const body = document.createElement("div");
    body.className = "sensor-card__body";

    const districtLine = document.createElement("p");
    districtLine.className = "sensor-card__info";
    districtLine.innerHTML = `<span class="sensor-card__icon">📍</span> ${sensor.district}`;

    const locationLine = document.createElement("p");
    locationLine.className = "sensor-card__info";
    locationLine.innerHTML = `<span class="sensor-card__icon">🏠</span> ${sensor.location || sensor.name}`;

    const noiseLine = document.createElement("p");
    noiseLine.className = "sensor-card__noise";
    noiseLine.innerHTML = `<span class="sensor-card__icon">🔊</span> Рівень шуму: <strong style="color: ${getNoiseColor(sensor.status)}">${sensor.noiseLevel} дБ</strong>`;

    body.appendChild(districtLine);
    body.appendChild(locationLine);
    body.appendChild(noiseLine);

    card.appendChild(header);
    card.appendChild(body);

    return card;
}

function renderSensors(sensors) {
    if (!sensorList) return;
    sensorList.innerHTML = "";

    if (sensors.length === 0) {
        const empty = document.createElement("p");
        empty.className = "sensor-list__empty";
        empty.textContent = "Сенсорів за вибраними фільтрами не знайдено.";
        sensorList.appendChild(empty);
        return;
    }

    sensors.forEach((sensor) => {
        const card = createSensorCard(sensor);
        sensorList.append(card);
    });
}

function populateDistrictFilter(sensors) {
    if (!districtFilter) return;
    districtFilter.innerHTML = '<option value="">Усі райони</option>';
    const districts = [...new Set(sensors.map(s => s.district).filter(Boolean))];
    districts.forEach(district => {
        const option = document.createElement("option");
        option.value = district;
        option.textContent = district;
        districtFilter.appendChild(option);
    });
}

function applyFilters() {
    const selectedDistrict = districtFilter ? districtFilter.value : "";
    const onlyCritical = criticalFilter ? criticalFilter.checked : false;

    const filtered = sensorsData.filter(sensor => {
        const matchesDistrict = selectedDistrict === "" || sensor.district === selectedDistrict;
        const matchesStatus = !onlyCritical || sensor.status === "critical";
        return matchesDistrict && matchesStatus;
    });

    renderSensors(filtered);
}

if (districtFilter) {
    districtFilter.addEventListener("change", applyFilters);
}
if (criticalFilter) {
    criticalFilter.addEventListener("change", applyFilters);
}

async function loadSensors() {
    try {
        const response = await fetch(API_URL);
        if (!response.ok) {
            throw new Error(`HTTP error: ${response.status}`);
        }
        sensorsData = await response.json();
        populateDistrictFilter(sensorsData);
        renderSensors(sensorsData);
    } catch (error) {
        console.error("Не вдалося завантажити сенсори:", error);
        if (sensorList) {
            sensorList.innerHTML = "<p class='sensor-list__empty'>Не вдалося завантажити дані з сервера.</p>";
        }
    }
}

loadSensors();
