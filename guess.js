

const theMaxNum = 70
const theMinNum = 1
let answer = Math.floor(Math.random() * (theMaxNum - theMinNum + 1)) + theMinNum

let attempt = 0;
let game = true

document.getElementById("myButton").onclick = function(){
    let guess = document.getElementById("myInput").value;
    guess = Number(guess)
    if (game) {
        if (guess === "") {
            // alert("")
            document.getElementById("show").textContent = "enter a valid num"
            return;
        } 

        else if (isNaN(guess)) {
            // alert("enter a valid num")
            document.getElementById("show").textContent = "enter a valid num"

            return;
            
        }

        else if(guess > theMaxNum || guess < theMinNum){
            // alert("enter a valid number between the minimum and the maximum")
            document.getElementById("show").textContent = `enter a valid number between ${theMinNum} and ${theMaxNum}`

            return;

        }

        else{
            attempt++
        if (guess > answer) {
            // alert("Too high ! Try Again") 
            document.getElementById("show").textContent = "Too high ! Try Again"
            document.getElementById("show").style.color = "red"

        }

        else if (guess < answer) {
            // alert("Too low ! Try Again") 
            document.getElementById("show").textContent = "Too low ! Try Again"
            document.getElementById("show").style.color = "red"


        }

         else {
            // alert(`Correct! And it took you ${attempt} attempts`)
            document.getElementById("show").textContent = `Correct! And it took you ${attempt} attempts`
            document.getElementById("show").style.color = "green"

            game = false     
            document.getElementById("myButton").disabled = true;
            document.getElementById("myReplay").style.display = "inline";

            
        }
    }
    } 

};


document.getElementById("myReplay").onclick = function () {
    answer = Math.floor(Math.random() * (theMaxNum - theMinNum + 1)) + theMinNum;
    attempt = 0;
    game = true
     document.getElementById("myButton").disabled = false;
    document.getElementById("myReplay").style.display = "none";
    document.getElementById("myInput").value = "";
    // alert("Get started")
            document.getElementById("show").textContent = "Get started"

}