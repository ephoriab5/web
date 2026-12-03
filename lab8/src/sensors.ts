interface Sensor {
    id: string;
    name: string;
    district: string;
    noiseLevel: number;
    status: "normal" | "warning" | "critical" | "active" | "inactive";
}

const API_URL = "https://6b0021637fc363ccff09d6a9.mockapi.io/api/v1/sensors";

const container = document.querySelector<HTMLDivElement>("#sensors-list");
const districtFilter = document.querySelector<HTMLSelectElement>("#district-filter");
const criticalFilter = document.querySelector<HTMLInputElement>("#critical-filter");

let allSensors: Sensor[] = [];

function renderSensors(sensors: Sensor[]): void {
    if (!container) {
        return;
    }

    container.innerHTML = "";

    if (sensors.length === 0) {
        container.innerHTML = '<p class="sensor-list__empty">Сенсорів за вибраними фільтрами не знайдено.</p>';
        return;
    }

    sensors.forEach((sensor) => {
        const card = document.createElement("div");
        card.className = `sensor-card sensor-card--${sensor.status}`;

        card.innerHTML = `
            <div class="sensor-card__header">
                <h3 class="sensor-card__id">${sensor.id}</h3>
                <span class="sensor-card__badge sensor-card__badge--${sensor.status}">${sensor.status}</span>
            </div>
            <div class="sensor-card__body">
                <p class="sensor-card__info">Район: ${sensor.district}</p>
                <p class="sensor-card__info">Локація: ${sensor.name}</p>
                <p class="sensor-card__noise">Рівень шуму: <strong>${sensor.noiseLevel} дБ</strong></p>
            </div>
        `;

        container.appendChild(card);
    });
}

function fillDistrictFilter(sensors: Sensor[]): void {
    if (!districtFilter) {
        return;
    }

    districtFilter.innerHTML = '<option value="all">Усі райони</option>';
    const districts: string[] = [];

    sensors.forEach((sensor) => {
        if (!districts.includes(sensor.district)) {
            districts.push(sensor.district);
            const option = document.createElement("option");
            option.value = sensor.district;
            option.textContent = sensor.district;
            districtFilter.appendChild(option);
        }
    });
}

function applyFilters(): void {
    const selectedDistrict = districtFilter ? districtFilter.value : "all";
    const onlyCritical = criticalFilter ? criticalFilter.checked : false;

    const filtered = allSensors.filter((sensor) => {
        const matchesDistrict = selectedDistrict === "all" || sensor.district === selectedDistrict;
        const matchesCritical = !onlyCritical || sensor.status === "critical";
        return matchesDistrict && matchesCritical;
    });

    renderSensors(filtered);
}

async function loadSensors(): Promise<void> {
    try {
        const response = await fetch(API_URL);

        if (!response.ok) {
            throw new Error("Не вдалося завантажити сенсори");
        }

        const sensors: Sensor[] = await response.json();
        allSensors = sensors;
        fillDistrictFilter(sensors);
        renderSensors(sensors);
    } catch (error) {
        console.error("Помилка:", error);
        if (container) {
            container.innerHTML = '<p class="sensor-list__empty">Не вдалося завантажити сенсори.</p>';
        }
    }
}

if (districtFilter) {
    districtFilter.addEventListener("change", applyFilters);
}

if (criticalFilter) {
    criticalFilter.addEventListener("change", applyFilters);
}

loadSensors();
