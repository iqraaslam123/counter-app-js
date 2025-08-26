        let userScore=0;
function increment(){
userScore++;
document.getElementById("userScore").innerText = "userScore : " + userScore;
}
function decrement(){
userScore--;
document.getElementById("userScore").innerText = "userScore : " + userScore;
}
function reset(){
userScore=0;
document.getElementById("userScore").innerText = "userScore : " + userScore;
}