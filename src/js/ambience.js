let currentAudio = null;

const soundButtons = document.querySelectorAll(".sound-btn");
const stopSoundBtn = document.querySelector("#stopSound");

const sounds = {
    rain: "./assests/sounds/rain.mp3",
    fireplace: "./assests/sounds/fireplace.mp3",
    forest: "./assests/sounds/forest.mp3",
    "white-noise": "./assests/sounds/white-noise.mp3"
};

soundButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        if (currentAudio) {
            currentAudio.pause();
        }

        soundButtons.forEach(function(btn) {
            btn.classList.remove("active");
        });

        currentAudio = new Audio(sounds[button.dataset.sound]);
        currentAudio.loop = true;
        currentAudio.play();

        button.classList.add("active");
    });
});

stopSoundBtn.addEventListener("click", function() {
    if (currentAudio) {
        currentAudio.pause();
        currentAudio = null;
    }

    soundButtons.forEach(function(button) {
        button.classList.remove("active");
    });
});