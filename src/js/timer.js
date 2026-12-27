const timerDisplay = document.querySelector("#timerDisplay");
const sessionLabel = document.querySelector("#sessionLabel");
const sessionCount = document.querySelector("#sessionCount");
const timerProgress = document.querySelector("#timerProgress");

const FULL_DASH_ARRAY = 597;

let timeLeft = 25 * 60;
let timerInterval = null;
let endTime = 0;

const alarmSound = new Audio("./assests/audio/alarm.mp3");
alarmSound.preload = "auto";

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

    stopAlarm();

    // use the real clock, because browsers slow down setInterval in background tabs
    endTime = Date.now() + timeLeft * 1000;

    timerInterval = setInterval(function() {
        timeLeft = Math.max(0, Math.ceil((endTime - Date.now()) / 1000));

        if (timeLeft > 0){
            updateTimer();
        } else{
            clearInterval(timerInterval);
            timerInterval = null;
            
            playAlarm();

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
    stopAlarm();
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

//alarm
function playAlarm() {
    alarmSound.currentTime = 0;
    alarmSound.play().catch(error => {
        console.error("Alarm playback failed:", error);
    });
}

function stopAlarm() {
    alarmSound.pause();
}

//button events
document.querySelector("#startTimer").addEventListener("click", startTimer);
document.querySelector("#pauseTimer").addEventListener("click", pauseTimer);
document.querySelector("#resetTimer").addEventListener("click", resetTimer);

updateTimer();