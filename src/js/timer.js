const timerDisplay = document.querySelector("#timerDisplay");

let timeLeft = 25 * 60;
let timerInterval = null;


//update display
function updateTimer(){
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    timerDisplay.textContent = `${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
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
            alert("Focus session complete!");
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
    timeLeft = 25*60;
    updateTimer();
}

//button events
document.querySelector("#startTimer").addEventListener("click", startTimer);
document.querySelector("#pauseTimer").addEventListener("click", pauseTimer);
document.querySelector("#resetTimer").addEventListener("click", resetTimer);

updateTimer();