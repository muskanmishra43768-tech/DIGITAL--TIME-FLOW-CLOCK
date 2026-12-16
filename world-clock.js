```javascript
const countries = [
    { name: "India", flag: "🇮🇳", timezone: "Asia/Kolkata" },
    { name: "USA", flag: "🇺🇸", timezone: "America/New_York" },
    { name: "United Kingdom", flag: "🇬🇧", timezone: "Europe/London" },
    { name: "Dubai", flag: "🇦🇪", timezone: "Asia/Dubai" },
    { name: "Japan", flag: "🇯🇵", timezone: "Asia/Tokyo" },
    { name: "Australia", flag: "🇦🇺", timezone: "Australia/Sydney" }
];

function getWorldSettings() {
    const defaults = {
        timeFormat: "12",
        dateFormat: "DD/MM/YYYY"
    };

    try {
        const saved = localStorage.getItem("timeflowSettings");

        if (saved) {
            return Object.assign(defaults, JSON.parse(saved));
        }
    } catch (error) {
        console.error("Settings loading error:", error);
    }

    return defaults;
}

function createWorldClocks() {
    const container = document.getElementById("worldClocks");

    if (!container) {
        return;
    }

    container.innerHTML = "";

    countries.forEach(function(country, index) {
        const card = document.createElement("div");

        card.className = "world-card";

        card.innerHTML =
            "<h3>" + country.flag + " " + country.name + "</h3>" +
            '<div class="world-time" id="worldTime' + index + '">00:00:00</div>' +
            '<div class="world-date" id="worldDate' + index + '">Loading...</div>';

        container.appendChild(card);
    });

    updateWorldClock();
}

function updateWorldClock() {
    const now = new Date();
    const settings = getWorldSettings();

    countries.forEach(function(country, index) {

        // Time Format
        const time = new Intl.DateTimeFormat("en-US", {
            timeZone: country.timezone,
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: settings.timeFormat === "12"
        }).format(now);

        // Date Parts
        const dateParts = new Intl.DateTimeFormat("en-GB", {
            timeZone: country.timezone,
            weekday: "long",
            day: "2-digit",
            month: "2-digit",
            year: "numeric"
        }).formatToParts(now);

        const parts = {};

        dateParts.forEach(function(part) {
            parts[part.type] = part.value;
        });

        // Date Format
        let formattedDate;

        if (settings.dateFormat === "MM/DD/YYYY") {
            formattedDate = parts.month + "/" + parts.day + "/" + parts.year;
        } else if (settings.dateFormat === "YYYY-MM-DD") {
            formattedDate = parts.year + "-" + parts.month + "-" + parts.day;
        } else {
            formattedDate = parts.day + "/" + parts.month + "/" + parts.year;
        }

        const finalDate = parts.weekday + ", " + formattedDate;

        const timeElement = document.getElementById("worldTime" + index);
        const dateElement = document.getElementById("worldDate" + index);

        if (timeElement) {
            timeElement.textContent = time;
        }

        if (dateElement) {
            dateElement.textContent = finalDate;
        }
    });
}

// Start World Clock
createWorldClocks();

setInterval(updateWorldClock, 1000);

// Update when settings change in another tab
window.addEventListener("storage", function(event) {
    if (event.key === "timeflowSettings") {
        updateWorldClock();
    }
});
```
