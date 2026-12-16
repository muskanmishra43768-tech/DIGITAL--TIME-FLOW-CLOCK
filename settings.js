// DEFAULT SETTINGS

const defaultSettings = {
    timeFormat: "12",
    timezone: "Asia/Kolkata",
    dateFormat: "DD/MM/YYYY",
    theme: "dark",
    lightColor: "pink"
};

// GET SAVED SETTINGS

function getSettings() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("timeflowSettings")
        );

        return { ...defaultSettings, ...(saved || {}) };

    } catch (error) {
        return { ...defaultSettings };
    }
}

// HTML ELEMENTS

const timeFormat = document.getElementById("timeFormat");
const timezone = document.getElementById("timezone");
const dateFormat = document.getElementById("dateFormat");
const theme = document.getElementById("theme");
const lightColor = document.getElementById("lightColor");

const colorSection = document.getElementById("colorSection");
const message = document.getElementById("message");

// APPLY THEME

function applyTheme(settings) {

    document.body.classList.toggle(
        "light-theme",
        settings.theme === "light"
    );

    document.body.dataset.color = settings.lightColor;

    colorSection.style.display =
        settings.theme === "light" ? "block" : "none";
}

// LOAD SETTINGS

function loadSettings() {

    const settings = getSettings();

    timeFormat.value = settings.timeFormat;
    timezone.value = settings.timezone;
    dateFormat.value = settings.dateFormat;
    theme.value = settings.theme;
    lightColor.value = settings.lightColor;

    applyTheme(settings);
}

// SAVE SETTINGS

function saveSettings() {

    const settings = {

        timeFormat: timeFormat.value,
        timezone: timezone.value,
        dateFormat: dateFormat.value,
        theme: theme.value,
        lightColor: lightColor.value

    };

    localStorage.setItem(
        "timeflowSettings",
        JSON.stringify(settings)
    );

    applyTheme(settings);

    message.textContent = "Settings saved successfully! 💖";

}

// RESET SETTINGS

function resetSettings() {

    localStorage.removeItem("timeflowSettings");

    loadSettings();

    message.textContent = "Settings reset successfully! ✨";

}

// THEME CHANGE PREVIEW

theme.addEventListener("change", function () {

    applyTheme({
        theme: theme.value,
        lightColor: lightColor.value
    });

});

// COLOR CHANGE PREVIEW

lightColor.addEventListener("change", function () {

    applyTheme({
        theme: theme.value,
        lightColor: lightColor.value
    });

});

// BUTTON EVENTS

document.getElementById("saveSettings")
    .addEventListener("click", saveSettings);

document.getElementById("resetSettings")
    .addEventListener("click", resetSettings);

// INITIALIZE

loadSettings();
