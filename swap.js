let a=40;
let b=30;
[a,b]=[b,a]
console.log(a);
console.log(b);
        
        
let arr=[1,2,3,4,5];
arr.reverse();
console.log(arr);


let arr1=["Apple","Banana","Mango"];
console.log(arr1);
console.log(arr1[1]);
console.log(arr1.push("orange"))
console.log(arr1);
console.log(arr1.pop());
console.log(arr1);


//objects
const person={
    name:"Asra",
    age:19,
    city:"gajwel",
}
console.log(person);
const player={
    match1:45,
    match2:110,
    match3:85,
}
console.log(player);
//console.log(player.match1+player.match2+player.match3);//we can use function method also
function totalScore(player){
    return player.match1+player.match2+player.match3;
}
console.log("Total Score:", totalScore(player));

function iseligible(score){
    if(score >=100){
        return "eligible";
    } else{
        return "not eligible";
    }
}
console.log(iseligible(90));
console.log(iseligible(180));

//game mode
let gameMode="easy";
if(gameMode=="easy"){
    console.log("you are playing in easy mode");
}
else if(gameMode=="medium"){
    console.log("you are playing in medium mode"); 
}
else if(gameMode=="hard"){
    console.log("you are playing in hard mode"); 
}
else{
    console.log("unknown level");
}