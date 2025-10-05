let countHome = 0;
let countGuest = 0;

let btnOne = document.getElementById("one");
let btnTwo = document.getElementById("two");
let btnThree = document.getElementById("three");

let newCountHome = document.getElementById("score-home");
let newCountGuest = document.getElementById("score-guest");

function newGame(){
  countGuest = 0;
  countHome = 0;
 newCountGuest.textContent = countGuest;
 newCountHome.textContent = countHome;
 newCountGuest.style.color = "#F94F6D";
  newCountHome.style.color = "#F94F6D";
}

function checkScore(){
  if(countHome > countGuest){
  newCountHome.style.color = "#FBBF24"
  newCountGuest.style.color = "#F94F6D";
}else if(countHome < countGuest){
  newCountGuest.style.color = "#FBBF24"
  newCountHome.style.color = "#F94F6D";
}else{
  newCountGuest.style.color = "#F94F6D";
  newCountHome.style.color = "#F94F6D";
  }
}

function oneUpHome(){
  countHome += 1
  newCountHome.textContent = countHome;
  checkScore()
}

function oneUpGuest(){
  countGuest += 1
  newCountGuest.textContent = countGuest;
    checkScore()
}

function twoUpHome(){
  countHome += 2
  newCountHome.textContent = countHome;
    checkScore()
}

function twoUpGuest(){
  countGuest += 2
  newCountGuest.textContent = countGuest;
    checkScore()
}

function threeUpHome(){
  countHome += 3
  newCountHome.textContent = countHome;
    checkScore()
}

function threeUpGuest(){
  countGuest += 3
  newCountGuest.textContent = countGuest;
    checkScore()
}




