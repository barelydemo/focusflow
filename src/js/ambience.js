let currentAudio = null;

const soundButtons = document.querySelectorAll(".sound-btn");
const stopSoundBtn = document.querySelector("#stopSound");
const volumeSlider = document.querySelector("#volumeSlider");
const volumeValue = document.querySelector("#volumeValue");

const sounds = {
    rain: "./assests/audio/rain.mp3",
    fireplace: "./assests/audio/fireplace.mp3",
    forest: "./assests/audio/forest.mp3",
    "white-noise": "./assests/audio/white-noise.mp3"
};

// one Audio per sound, created on first use and then reused
const players = {};

function getPlayer(soundName) {
    if (!players[soundName]) {
        players[soundName] = new Audio(sounds[soundName]);
        players[soundName].loop = true;
        players[soundName].volume = 0;
    }

    return players[soundName];
}

function getVolume() {
    return volumeSlider.value / 100;
}

function setActiveButton(activeButton) {
    soundButtons.forEach(btn => btn.classList.toggle("active", btn === activeButton));
}

// each audio keeps its own fade timer, so two sounds can fade at the same time
function fadeTo(audio, targetVolume, onDone) {
    clearInterval(audio.fadeTimer);

    audio.fadeTimer = setInterval(() => {
        const difference = targetVolume - audio.volume;

        if (Math.abs(difference) > 0.05) {
            audio.volume += Math.sign(difference) * 0.05;
        } else {
            clearInterval(audio.fadeTimer);
            audio.volume = targetVolume;
            if (onDone) onDone();
        }
    }, 100);
}

function stopSound() {
    if (!currentAudio) return;

    const oldAudio = currentAudio;
    currentAudio = null;

    setActiveButton(null);
    fadeTo(oldAudio, 0, () => oldAudio.pause());
}

function playSound(soundName, button) {
    // the old sound fades out while the new one fades in
    stopSound();

    const audio = getPlayer(soundName);
    clearInterval(audio.fadeTimer);

    currentAudio = audio;
    setActiveButton(button);

    audio.play().then(() => {
        // user may have stopped or switched while it was loading
        if (currentAudio === audio) fadeTo(audio, getVolume());
    }).catch(error => {
        // switching before a sound has loaded cancels it, that is fine
        if (error.name === "AbortError") return;

        console.error("Audio playback failed:", error);

        if (currentAudio === audio) {
            currentAudio = null;
            setActiveButton(null);
        }
    });
}

soundButtons.forEach(button => {
    button.addEventListener("click", () => {
        // already playing this one
        if (currentAudio && button.classList.contains("active")) return;

        playSound(button.dataset.sound, button);
    });
});

volumeSlider.addEventListener("input", () => {
    volumeValue.textContent = `${volumeSlider.value}%`;

    if (currentAudio) {
        clearInterval(currentAudio.fadeTimer);
        currentAudio.volume = getVolume();
    }
});

stopSoundBtn.addEventListener("click", stopSound);
