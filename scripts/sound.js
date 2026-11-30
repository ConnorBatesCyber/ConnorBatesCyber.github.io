
/* ==========================================
   Website Sound Effects
   ========================================== */

// 1. Get Audio and Toggle Button
const interfaceSound = document.getElementById("interface-sound");
const soundToggle = document.getElementById("sound-toggle");

// 2. Load Saved Sound Preference
let soundEnabled = true;

try {
    soundEnabled = localStorage.getItem("portfolioSound") !== "off";
} catch (error) {
    // Use the default preference if storage is unavailable.
}

// 3. Update Sound Toggle Button
function updateSoundToggle() {
    if (!soundToggle) {
        return;
    }

    soundToggle.textContent = soundEnabled
        ? "🔊 Sound On"
        : "🔇 Sound Off";

    soundToggle.setAttribute("aria-pressed", String(soundEnabled));
    soundToggle.setAttribute("aria-label", "Website sound");
}

// 4. Play Interface Sound
function playInterfaceSound() {
    if (!soundEnabled || !interfaceSound) {
        return;
    }

    interfaceSound.volume = 0.15;
    interfaceSound.currentTime = 0;

    interfaceSound.play().catch(() => {
        // Playback may be blocked by the browser.
    });
}

// 5. Toggle Website Sound
if (soundToggle) {
    soundToggle.addEventListener("click", function () {
        soundEnabled = !soundEnabled;

        try {
            localStorage.setItem(
                "portfolioSound",
                soundEnabled ? "on" : "off"
            );
        } catch (error) {
            // Sound can still be toggled if storage is unavailable.
        }

        if (!soundEnabled && interfaceSound) {
            interfaceSound.pause();
            interfaceSound.currentTime = 0;
        }

        updateSoundToggle();
    });
}

// 6. Play Sound Before Navigating
document.querySelectorAll("nav a").forEach(function (link) {
    link.addEventListener("click", function (event) {
        if (!soundEnabled || !interfaceSound) {
            return;
        }

        if (event.defaultPrevented ||
            event.button !== 0 || event.ctrlKey ||
            event.metaKey || event.shiftKey || event.altKey ||
            link.hasAttribute("download") ||
            (link.target && link.target !== "_self")) {
            return;
        }

        event.preventDefault();

        playInterfaceSound();

        setTimeout(function () {
            window.location.href = link.href;
        }, 250);
    });
});

// 7. Initialize Sound Button
updateSoundToggle();
