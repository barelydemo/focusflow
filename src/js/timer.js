const timerDisplay = document.querySelector("#timerDisplay");
const sessionLabel = document.querySelector("#sessionLabel");
const sessionCount = document.querySelector("#sessionCount");
const timerProgress = document.querySelector("#timerProgress");

const FULL_DASH_ARRAY = 597;

let timeLeft = 25 * 60;
let timerInterval = null;

let isFocusSession = true;
let completedSessions = 0;

//update display
function updateTimer(){
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;

    const totalTime = isFocusSession ? 25*60 : 5*60;
    const progress = timeLeft / totalTime;

    const offset = FULL_DASH_ARRAY * (1 - progress);
    timerProgress.style.strokeDashoffset = offset;
}


//start timer
function startTimer() {
    if (timerInterval !== null) return;

    timerInterval = setInterval(function() {
        if (timeLeft > 0){
            timeLeft--;
            updateTimer();
        } else{
            clearInterval(timerInterval);
            timerInterval = null;
            
            playNotification();

            if (isFocusSession){
                completedSessions++;
                sessionCount.textContent = `Sessions completed: ${completedSessions}`;

                isFocusSession = false;
                timeLeft = 5*60;
                sessionLabel.textContent = "BREAK TIME";
            } else {
                isFocusSession = true;
                timeLeft = 25*60;
                sessionLabel.textContent = "FOCUS SESSION";
            }
            updateTimer();
        }
    }, 1000);
}

//pause timer
function pauseTimer(){
    clearInterval(timerInterval);
    timerInterval = null;
}

//reset timer
function resetTimer(){
    pauseTimer();

    isFocusSession = true;
    timeLeft = 25*60;

    sessionLabel.textContent = "FOCUS SESSION";

    updateTimer();
}

function playNotification() {
    const audioContext = new AudioContext();

    const oscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    oscillator.connect(gain);
    gain.connect(audioContext.destination);

    oscillator.frequency.value = 800;
    oscillator.type = "sine";

    gain.gain.value = 0.2;

    oscillator.start();

    oscillator.stop(audioContext.currentTime + 0.4);
}

//button events
document.querySelector("#startTimer").addEventListener("click", startTimer);
document.querySelector("#pauseTimer").addEventListener("click", pauseTimer);
document.querySelector("#resetTimer").addEventListener("click", resetTimer);
document.addEventListener("click", playNotification, {once: true});

updateTimer();