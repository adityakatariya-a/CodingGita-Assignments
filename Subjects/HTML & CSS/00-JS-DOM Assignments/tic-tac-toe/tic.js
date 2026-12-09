const btn = document.getElementsByClassName("btn");
const reset = document.getElementById("reb");
const result = document.getElementById("result");
const xStart = document.getElementById("startx");
const oStart = document.getElementById("starto");
const winningCond = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
let isX = true;
let gameOver = false;

for (let i = 0; i < btn.length; i++) btn[i].addEventListener("click", () => play(i));
function play(i) {
    if (gameOver || btn[i].textContent) return;
    const mark = isX ? "X" : "O";
    btn[i].textContent = mark;
    btn[i].classList.add(mark === "X" ? "x-mark" : "o-mark");
    btn[i].setAttribute("aria-label", `Cell ${i + 1}: ${mark}`);
    const winner = win();
    if (winner) return endGame(`${mark} wins!`, winner);
    if ([...btn].every(cell => cell.textContent)) return endGame("It's a draw — play again!");
    isX = !isX;
    result.textContent = `${isX ? "X" : "O"}'s turn`;
}
function win() { return winningCond.find(combo => combo.every(index => btn[index].textContent === (isX ? "X" : "O"))); }
function endGame(message, winner) { gameOver = true; result.textContent = message; if (winner) winner.forEach(index => btn[index].classList.add("win")); [...btn].forEach(cell => cell.disabled = true); }
function rese() { [...btn].forEach((cell, index) => { cell.textContent = ""; cell.disabled = false; cell.className = "btn"; cell.setAttribute("aria-label", `Cell ${index + 1}`); }); gameOver = false; result.textContent = `${isX ? "X" : "O"} goes first`; }
function chooseStarter(startsWithX) { isX = startsWithX; rese(); }
reset.addEventListener("click", rese);
xStart.addEventListener("click", () => chooseStarter(true));
oStart.addEventListener("click", () => chooseStarter(false));
