let h1 = document.createElement("h1");
h1.innerHTML = "<b>Simon Game</b>";
h1.classList.add("pad");
let h3 = document.createElement("h3");
h3.textContent = "Press any key to start the game";
let h2 = document.createElement("h2");

h3.classList.add("pad");
document.body.classList.add("center")

let div = document.querySelector(".container");
div.before(h1, h3,h2);

let started = false;
let level = 0;

let gameseq = [];
let userseq = [];
let highScore =0;

let btns = ['red', 'blue', 'yellow', 'green'];

document.body.addEventListener("keypress", () => {
    if (started === false) {
        started = true;
        console.log("Game Started");
        levelUp();
    }
})

function gameFlash(btn) {
    btn.classList.add("white");
    setTimeout(() => {
        btn.classList.remove("white");
    }, 500);
}

function userFlash(btn) {
    btn.classList.add("grey");
    setTimeout(() => {
        btn.classList.remove("grey");
    }, 205);
}

function levelUp() {
    userseq = [];
    level++;
    h3.textContent = `level ${level}`;
    let idx = Math.floor(Math.random() * btns.length);
    let randomcolor = btns[idx];
    gameseq.push(randomcolor);
    let btn = document.getElementById(randomcolor)
    gameFlash(btn);
    console.log(gameseq);
}

function check(idx) {
    if (userseq[idx] === gameseq[idx]) {
        if (userseq.length === gameseq.length) {
            setTimeout(levelUp, 1000);
        }
    } else {
        gameOver()
        h3.innerHTML = `Game Over!<b> your score :  ${level}</b>
        <br>press any key to start the game`;
          reset();
    }

}
function btnpress() {
    let btn = this;
    userFlash(btn);
    let color = btn.getAttribute("id")
    userseq.push(color);
    console.log(userseq);
    check(userseq.length - 1);

}


let allbtn = document.querySelectorAll(".btn");
for (let i = 0; i < allbtn.length; i++) {
    allbtn[i].addEventListener("click", btnpress)

}

function reset() {
    started = false;
    level = 0;
    userseq = [];
    gameseq = [];

}
function gameOver(){
    document.body.classList.add("red");
    setTimeout(()=>{
        document.body.classList.remove("red");
    },700);
}
function HighScore(){
    if(highScore < level)
    highScore = level;
   h2.innerText = `Your HighScore : ${highScore}`

}