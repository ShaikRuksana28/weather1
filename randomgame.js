let n=prompt("Enter a max value")
let random=Math.ceil(Math.random()*n);
let guess=prompt("Enter a number");
// while(true){
//         if(guess>random){
//         guess=prompt("wrong Answer! Guess again");
//     }
//     else if(guess==random){
//         console.log("congrats");
//         break;
//     }
//     if(guess=="quit"){
//         console.log("Your quit");
//         break;
//     }
   
// }
while(true){
        if(guess>random){
        console.log("guess is big guess");
    }
    else if(guess==random){
        console.log("congrats");
        break;
    }
     else if(guess<random){
        console.log("guess is small guess again");
        break;
    }
    if(guess=="quit"){
        console.log("Your quit");
        break;
    }
   
}