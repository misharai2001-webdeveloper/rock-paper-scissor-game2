
let userpoints = parseInt(localStorage.getItem("userpoints")) || 0;
let pcpoints = parseInt(localStorage.getItem("pcpoints")) || 0;

const choices = ["stone", "paper ", "scissor "];


function updatescore() {
  const user1 = document.getElementById("userpoints");
  const pc1 = document.getElementById("pcpoints");

  if (user1 && pc1) {
    user1.innerText = userpoints;
    pc1.innerText = pcpoints;
  }

  const user2 = document.getElementById("userpoints2");
  const pc2 = document.getElementById("pcpoints2");

  if (user2 && pc2) {
    user2.innerText = userpoints;
    pc2.innerText = pcpoints;
  }
}


document.addEventListener("DOMContentLoaded", updatescore);


function play(userChoice) {
  const pcChoice = choices[Math.floor(Math.random() * 3)];

  
  document.getElementById("gamepage").classList.add("hidden");
  document.getElementById("resultScreen").classList.remove("hidden");

  const userselect = document.getElementById("userselect");
  const pcselect = document.getElementById("pcselect");

  
  userselect.className = "choice-circle";
  pcselect.className = "choice-circle";

 
  userselect.innerHTML = getIcon(userChoice);
  pcselect.innerHTML = getIcon(pcChoice);

  let resultText = "";

  
  if (userChoice === pcChoice) {
    resultText = "IT'S A TIE";
  } 
  else if (
    (userChoice === "stone" && pcChoice === "scissor") ||
    (userChoice === "paper" && pcChoice === "stone") ||
    (userChoice === "scissor" && pcChoice === "paper")
  ) {
    resultText = "YOU WIN";
    userselect.classList.add("winner");
    userpoints++;
    document.getElementById("nextbutton").classList.remove("hidden");
  } 
  else {
    resultText = "YOU LOST";
    pcselect.classList.add("winner");
    pcpoints++;
  }

  
  localStorage.setItem("userpoints", userpoints);
  localStorage.setItem("pcpoints", pcpoints);

  updatescore();
  document.getElementById("resultMessage").innerText = resultText;
}


function playAgain() {
  document.getElementById("resultScreen").classList.add("hidden");
  document.getElementById("hurraypage").classList.add("hidden");
  document.getElementById("gamepage").classList.remove("hidden");

  document.getElementById("nextbutton").classList.add("hidden");
}


function hurray() {
  document.getElementById("resultScreen").classList.add("hidden");
  document.getElementById("hurraypage").classList.remove("hidden");
}


function showrules() {
  document.getElementById("rulesBox").classList.remove("hidden");
}

function closerules() {
  document.getElementById("rulesBox").classList.add("hidden");
}


function getIcon(choice) {
  if (choice === "stone") {
    return '<i class="fa-solid fa-hand-back-fist"></i>';
  }
  if (choice === "paper") {
    return '<i class="fa-solid fa-hand"></i>';
  }
  return '<i class="fa-solid fa-hand-scissors"></i>';
}

