let userScore=0;
let compScore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector(".msg");
const userScorePara=document.querySelector("#user-score");
const compScorePara=document.querySelector("#computer-score");
const genComputerChoice=()=>{
    // rock paper scissors
    const options=["rock","paper","scissors"];
    const randomIndex=Math.floor(Math.random()*3);
    return options[randomIndex];
}
const drawGame=()=>{
    console.log("It's a draw!");
    msg.innerText="It's a draw! play again";
    msg.style.backgroundColor="#081b31";
}
const showWinner=(userWin,userChoice,compChoice)=>{
    if(userWin==="true"){
        userScore++;
        userScorePara.innerText=userScore;
        console.log("you win");
        msg.innerText=`you win! your ${userChoice} beats ${compChoice}`;
        msg.style.backgroundColor="green";
    }
    else{
        compScore++;
        compScorePara.innerText=compScore;
        console.log("you lose");
        msg.innerText=`you lose! ${compChoice} beats your ${userChoice}`;
        msg.style.backgroundColor="red";
    }
}
const playGame=(userChoice)=>{
 //generate choice of computer
 const compChoice=genComputerChoice();
 console.log("user choice=",userChoice);
 console.log("computer choice=",compChoice);
 
    if(userChoice===compChoice){
   drawGame();
    }
    else{
        let userWin="true";
        
        if(userChoice==="rock"){
            userWin=compChoice==="paper"?"false":"true";
        }
        else if(userChoice==="paper"){
            userWin=compChoice==="rock"?"true":"false";
                }
        else{
                userWin=compChoice==="paper"?"true":"false";
        }   
        
        showWinner(userWin,userChoice,compChoice);     
    }
    

}
choices.forEach((k)=> {
    k.addEventListener("click",()=>{
        const userChoice=k.getAttribute("id");
        playGame(userChoice);
    });
});
