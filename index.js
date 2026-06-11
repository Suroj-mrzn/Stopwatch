const display = document.getElementById('display');
const lapslist = document.getElementById('lapslist')
let time = null;
let isRunning = false;
let elapsedTime = 0;
let startTime = 0;

function start(){
    if (!isRunning) {
        isRunning = true;
        startTime = Date.now() - elapsedTime;
        time = setInterval(update, 10);
    }
}
function stop(){
    if (isRunning) {
        isRunning = false;
        clearInterval(time);
    }
}
function reset(){
    stop();
    elapsedTime = 0;
    display.textContent = "00:00:00.00";
    // CLEAR THE LAPS: This wipes the HTML inside the list
    lapsList.textContent = "";
}

//adding laps
function lap(){
    if (isRunning) {
        // Grab the exact text currently showing on your display
        const currentLapTime = display.textContent;
        
        // Create a new list item element
        const li = document.createElement("li");
        li.textContent = currentLapTime;
        
        // Add it to our laps list
        lapsList.appendChild(li);
    }
}
function update(){
    
    const currentTime = Date.now();
    elapsedTime = currentTime - startTime;
    let hours = Math.floor(elapsedTime / 3600000);
    let minutes = Math.floor((elapsedTime % 3600000) / 60000);
    let seconds = Math.floor((elapsedTime % 60000) / 1000);
    let milliseconds = Math.floor((elapsedTime % 1000) / 10);
    hours = String(hours).padStart(2, '0');
    minutes = String(minutes).padStart(2, '0');
    seconds = String(seconds).padStart(2, '0');
    milliseconds = String(milliseconds).padStart(2, '0');
    display.textContent = `${hours}:${minutes}:${seconds}.${milliseconds}`;
}