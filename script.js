let userscore=0;
let compscore=0;

const choices=document.querySelectorAll(".choice");
const msg=document.querySelector("#msg");

let user_score=document.querySelector("#user-score");
let comp_score=document.querySelector("#comp-score");


const drawGame=()=>{
    console.log("Game was Draw");
    msg.innerText="Game was Draw";
    msg.style.backgroundColor="black";
}

const genComputerchoice=()=>{
    const option=["rock","paper","scissor"];
    const randIdx= Math.floor(Math.random()*3);
    return option[randIdx];
    
}

const showWinner=(userwin)=>{
    if(userwin){
        console.log("Congratulation,you won!");
        msg.innerText="Congratulation,you won!";
        msg.style.backgroundColor="green";
        userscore++;
        user_score.innerText=userscore;
    }else {
       console.log("Oops!!,computer won") ;
       console.log("try again");
       msg.innerText="Oops!!,computer won.Try again";
       msg.style.backgroundColor="red";
       compscore++;
       comp_score.innerText=compscore;
    }
}

const playgame=(userchoice)=>{
    console.log("user choice= ",userchoice);
    const compchoice=genComputerchoice();
    console.log("computer choice= ",compchoice);

    if(userchoice===compchoice){
        drawGame();
    }else{
        let userwin=true;
        if(userchoice==="rock"){
            userwin=compchoice==="paper"?false:true;
        }else if(userchoice==="paper"){
            userwin=compchoice==="rock"?true:false;
        }else{
            userwin=compchoice==="rock"?false:true;
        }
        showWinner(userwin);
    }
}

choices.forEach((choice)=>{
    choice.addEventListener("click",()=>{
        let userchoice=choice.getAttribute("id");
        playgame(userchoice);
    })
})