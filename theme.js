
// =================================
// TIMEFLOW - COMMON THEME SYSTEM
// =================================

const defaultThemeSettings = {
    theme: "dark",
    lightColor: "pink"
};

// GET SAVED SETTINGS

function getThemeSettings() {
    try {
        const saved = JSON.parse(
            localStorage.getItem("timeflowSettings")
        );

        return {
            ...defaultThemeSettings,
            ...(saved || {})
        };

    } catch (error) {
        return { ...defaultThemeSettings };
    }
}

// APPLY THEME

function applyTimeFlowTheme() {

    const settings = getThemeSettings();

    document.body.classList.remove("light-theme");

    if (settings.theme === "light") {
        document.body.classList.add("light-theme");
    }

    document.body.dataset.color = settings.lightColor;
}

// APPLY THEME WHEN PAGE LOADS

document.addEventListener("DOMContentLoaded", function () {

    applyTimeFlowTheme();

});

// UPDATE THEME WHEN SETTINGS CHANGE IN ANOTHER TAB

window.addEventListener("storage", function (event) {

    if (event.key === "timeflowSettings") {
        applyTimeFlowTheme();
    }

});
