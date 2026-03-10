let speedData = [];
let timeData = [];
let chart;

const texts = [

`Typing is one of the most useful skills in the modern digital world. 
Fast typing allows people to write ideas quickly without losing focus.
Technology has transformed the way people communicate and work. 
From emails to programming, typing has become an essential daily skill.
Practice is the key to mastering any skill. Typing regularly improves 
speed, accuracy, and confidence while using a computer.`,

`Computers have changed the way people work, learn, and communicate. 
Typing quickly allows individuals to express ideas faster and complete 
tasks efficiently. Regular practice can significantly improve typing 
speed and accuracy over time.`

];

const text = texts[Math.floor(Math.random() * texts.length)];

const textDisplay = document.getElementById("text-display");
const input = document.getElementById("text-input");

let time = 60;
let timer = null;
let started = false;

let leaderboard = JSON.parse(localStorage.getItem("leaderboard")) || [];

function renderText(){

textDisplay.innerHTML = "";

text.split("").forEach(char => {

const span = document.createElement("span");
span.innerText = char;

textDisplay.appendChild(span);

});

textDisplay.childNodes[0].classList.add("current");

}

renderText();
displayLeaderboard();

function startTest(){

time = 60;
started = false;

document.getElementById("time").innerText = time;

input.disabled = false;
input.value = "";
input.focus();

clearInterval(timer);

speedData = [];
timeData = [];

if(chart){
chart.destroy();
}

createChart();

}

input.addEventListener("input",()=>{

if(!started){
startTimer();
started = true;
}

const chars = textDisplay.querySelectorAll("span");
const typed = input.value.split("");

let correct = 0;

chars.forEach((char,index)=>{

if(typed[index] == null){

char.classList.remove("correct","wrong","current");

}

else if(typed[index] === char.innerText){

char.classList.add("correct");
char.classList.remove("wrong");

correct++;

}

else{

char.classList.add("wrong");
char.classList.remove("correct");

}

});

chars.forEach(c => c.classList.remove("current"));

if(chars[typed.length]){
chars[typed.length].classList.add("current");
}

let accuracy = ((correct / typed.length) * 100) || 0;

document.getElementById("accuracy").innerText =
accuracy.toFixed(0) + "%";

let words = typed.length / 5;
let timeElapsed = (60 - time) / 60;

let wpm = Math.round(words / timeElapsed) || 0;

document.getElementById("wpm").innerText = wpm;

if(typed.length === text.length){
finishTest();
}

});

function updateProgress(){

let percent = ((60 - time) / 60) * 100;

document.getElementById("progress").style.width = percent + "%";

}

function finishTest(){

clearInterval(timer);
input.disabled = true;

let name = document.getElementById("name").value || "Player";
let wpm = parseInt(document.getElementById("wpm").innerText);
let accuracy = document.getElementById("accuracy").innerText;

leaderboard.push({name,wpm,accuracy});
leaderboard.sort((a,b)=>b.wpm - a.wpm);

localStorage.setItem("leaderboard", JSON.stringify(leaderboard));

displayLeaderboard();

}

function displayLeaderboard(){

let html = "";

leaderboard.forEach((p,i)=>{

html += `<li>${i+1}. ${p.name} - ${p.wpm} WPM - ${p.accuracy}</li>`;

});

document.getElementById("leaderboard").innerHTML = html;

}

function resetLeaderboard(){

leaderboard = [];
localStorage.removeItem("leaderboard");

displayLeaderboard();

}

function createChart(){

const ctx = document.getElementById("speedChart");

chart = new Chart(ctx, {
type: "line",
data: {
labels: timeData,
datasets: [{
label: "WPM Speed",
data: speedData,
borderWidth: 2,
tension: 0.3
}]
},
options: {
responsive: true,
scales: {
y: {
beginAtZero: true
}
}
}
});

}

function startTimer(){

timer = setInterval(()=>{

time--;

document.getElementById("time").innerText = time;

updateProgress();

let currentWPM = parseInt(document.getElementById("wpm").innerText);

speedData.push(currentWPM);
timeData.push(60 - time);

if(chart){
chart.update();
}

if(time <= 0){
finishTest();
}

},1000);

}