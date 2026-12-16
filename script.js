function getSettings() {
    const defaults = {
        timeFormat: "12",
        timezone: "Asia/Kolkata",
        dateFormat: "DD/MM/YYYY",
        theme: "dark",
        lightColor: "pink"
    };

    try {
        const saved = JSON.parse(
            localStorage.getItem("timeflowSettings")
        );

        return { ...defaults, ...(saved || {}) };
    } catch (error) {
        return defaults;
    }
}

function updateClock() {
    const settings = getSettings();
    const now = new Date();

    const formattedTime = new Intl.DateTimeFormat("en-US", {
        timeZone: settings.timezone,
        hour: "2-digit",
        minute: "2-digit",
        second: "2-digit",
        hour12: settings.timeFormat === "12"
    }).format(now);

    const timeElement = document.getElementById("time");
    const ampmElement = document.getElementById("ampm");

    if (timeElement) {
        timeElement.textContent = formattedTime.replace(/\s?(AM|PM)/i, "");
    }

    if (ampmElement) {
        ampmElement.textContent =
            settings.timeFormat === "12"
                ? (formattedTime.match(/AM|PM/i) || [""])[0]
                : "";
    }

    const dayElement = document.getElementById("day");

    if (dayElement) {
        dayElement.textContent = new Intl.DateTimeFormat("en-US", {
            timeZone: settings.timezone,
            weekday: "long"
        }).format(now);
    }

    const partsArray = new Intl.DateTimeFormat("en-GB", {
        timeZone: settings.timezone,
        day: "2-digit",
        month: "2-digit",
        year: "numeric"
    }).formatToParts(now);

    const parts = {};

    partsArray.forEach(function (part) {
        parts[part.type] = part.value;
    });

    let formattedDate;

    if (settings.dateFormat === "MM/DD/YYYY") {
        formattedDate = `${parts.month}/${parts.day}/${parts.year}`;
    } else if (settings.dateFormat === "YYYY-MM-DD") {
        formattedDate = `${parts.year}-${parts.month}-${parts.day}`;
    } else {
        formattedDate = `${parts.day}/${parts.month}/${parts.year}`;
    }

    const dateElement = document.getElementById("date");

    if (dateElement) {
        dateElement.textContent = formattedDate;
    }

    const hour = Number(new Intl.DateTimeFormat("en-US", {
        timeZone: settings.timezone,
        hour: "2-digit",
        hourCycle: "h23"
    }).format(now));

    let greeting = "Good Evening 🌙";

    if (hour >= 5 && hour < 12) {
        greeting = "Good Morning ☀️";
    } else if (hour >= 12 && hour < 17) {
        greeting = "Good Afternoon 🌸";
    }

    const greetingElement = document.getElementById("greeting");

    if (greetingElement) {
        greetingElement.textContent = greeting;
    }
}

function applySavedTheme() {
    const settings = getSettings();

    document.body.classList.toggle(
        "light-theme",
        settings.theme === "light"
    );

    document.body.dataset.color = settings.lightColor;
}

applySavedTheme();
updateClock();

setInterval(updateClock, 1000);

window.addEventListener("storage", function (event) {
    if (event.key === "timeflowSettings") {
        applySavedTheme();
        updateClock();
    }
});
