let userScore=0;
let comScore=0;
const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");
const userScorepara=document.querySelector("#user-score")
const comScorepara=document.querySelector("#computer-score")

const genComputerChoice=()=>{
    const options=["rock","paper","scissors"];
    const randomX= Math.floor(Math.random()*3)
    return options[randomX];
}
const drawGame=(userWin)=>{
    msg.innerText="game was draw 🫱, play again";
    msg.style.backgroundColor="orange";
}
const showWinner=(userWin,userChoice, comChoice)=>{
    if (userWin){
        userScore++;
        userScorepara.innerText=userScore;
        msg.innerText=`you win👏 your ${userChoice} beats ${comChoice}`
        msg.style.backgroundColor="green";

    }else{
        comScore++;
        comScorepara.innerText=comScore;
        msg.innerText=`you loose👎 ${comChoice} beats your ${userChoice}`
        msg.style.backgroundColor="red";
    }
}
const playGame=(userChoice)=>{
    console.log("user choice=",userChoice);
    const comChoice=genComputerChoice();
    console.log("computer Choic=", comChoice)
    if(userChoice==comChoice){
        drawGame();
    
    }else{
        let userWin=true;
        if(userChoice=="rock"){
            userWin=comChoice=="paper" ? false: true

        }else if(userChoice=="paper"){
            userWin=comChoice=="scissors" ? false:true;


        }else{
            userWin=comChoice=="rock" ? false : true;
        }
        showWinner(userWin,userChoice, comChoice)
    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        const userChoice=choice.getAttribute("id")
        playGame(userChoice)


    });
});
