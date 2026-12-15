
let currentAudio = null;
let fadeInterval = null;

const soundButtons = document.querySelectorAll(".sound-btn");
const stopSoundBtn = document.querySelector("#stopSound");
const volumeSlider = document.querySelector("#volumeSlider");
const volumeValue = document.querySelector("#volumeValue");

const sounds = {
    rain: "./assets/audio/rain.mp3",
    fireplace: "./assets/audio/fireplace.mp3",
    forest: "./assets/audio/forest.mp3",
    "white-noise": "./assets/audio/white-noise.mp3"
};

function fadeOut(audio, callback) {
    clearInterval(fadeInterval);

    fadeInterval = setInterval(() => {
        if (audio.volume > 0.05) {
            audio.volume = Math.max(0, audio.volume - 0.05);
        } else {
            clearInterval(fadeInterval);
            audio.pause();
            callback();
        }
    }, 100);
}

function playSound(soundName, button) {
    if (currentAudio) {
        const oldAudio = currentAudio;

        fadeOut(oldAudio, () => {
            startNewSound(soundName, button);
        });

        return;
    }

    startNewSound(soundName, button);
}

function startNewSound(soundName, button) {
    currentAudio = new Audio(sounds[soundName]);
    currentAudio.loop = true;
    currentAudio.volume = 0;

    currentAudio.play().then(() => {
        soundButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        const targetVolume = volumeSlider.value / 100;

        clearInterval(fadeInterval);

        fadeInterval = setInterval(() => {
            if (currentAudio.volume < targetVolume) {
                currentAudio.volume = Math.min(
                    targetVolume,
                    currentAudio.volume + 0.05
                );
            } else {
                clearInterval(fadeInterval);
            }
        }, 100);
    }).catch(error => {
        console.error("Audio playback failed:", error);
    });
}

soundButtons.forEach(button => {
    button.addEventListener("click", () => {
        playSound(button.dataset.sound, button);
    });
});

volumeSlider.addEventListener("input", () => {
    volumeValue.textContent = `${volumeSlider.value}%`;

    if (currentAudio) {
        currentAudio.volume = volumeSlider.value / 100;
    }
});

stopSoundBtn.addEventListener("click", () => {
    if (currentAudio) {
        const audio = currentAudio;
        currentAudio = null;

        fadeOut(audio, () => {
            soundButtons.forEach(btn => btn.classList.remove("active"));
        });
    }
});
